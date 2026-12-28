'use client'

import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from '@/components/Icon'
import { LAClock } from '@/components/LAClock'
import { get, type Listing, type ListingType } from '@/lib/api'
import { TYPE_LABEL, usd } from '@/lib/format'
import { rememberListing } from '@/lib/peek'

const TYPES: { id: ListingType; label: string; words: RegExp }[] = [
  { id: 'sublease', label: 'Sublease', words: /\bsub-?le(ase|t)|\bgoing abroad\b/i },
  { id: 'room', label: 'Room', words: /\broom\b|bedroom in|private room/i },
  { id: 'lease_takeover', label: 'Takeover', words: /take ?over|whole (place|unit|lease)|entire/i },
  { id: 'roommate_replacement', label: 'Roommate', words: /roommate|replace/i },
]
const EASE = [0.16, 1, 0.3, 1] as const
const SHORT: Record<ListingType, string> = { sublease: 'Sublease', room: 'Room', lease_takeover: 'Takeover', roommate_replacement: 'Roommate' }

/** Reads a plain-English request just well enough to re-lay the wall as you type. The full
 *  scoring (dates, habits, personality, buildings) happens on Find my match. */
function rankPool(pool: Listing[], text: string, type: ListingType | null) {
  const q = text.toLowerCase()
  // A budget is a $ amount, or a number right after under/below/max/budget. A bare 2027 is a year.
  const money = [...q.matchAll(/(\$\s?|(?:under|below|max|budget|up to|less than)\s+\$?)(\d{1,2},?\d{3}|\d{3,4})\b/g)]
    .map((m) => Number(m[2].replace(',', '')))
    .filter((n) => n >= 400 && n <= 8000)
  const cap = money.length ? Math.max(...money) : null
  const wantsClose = /walk|close|near|campus|minutes?/.test(q)
  const typed = type ?? TYPES.find((t) => t.words.test(q))?.id ?? null
  const words = q.split(/[^a-z]+/).filter((w) => w.length > 3)
  return pool
    .filter((l) => !typed || l.listing_type === typed)
    .filter((l) => !cap || l.monthly_rent <= cap)
    .map((l) => {
      const hay = `${l.title} ${l.description} ${l.neighborhood ?? ''}`.toLowerCase()
      let s = words.reduce((n, w) => n + (hay.includes(w) ? 2 : 0), 0)
      if (wantsClose && l.travel) s += Math.max(0, 25 - l.travel.walk_minutes) / 2
      if (cap) s += (cap - l.monthly_rent) / cap
      // The fit, carved on the brick: the reasons this place ranked where it did.
      const why: string[] = []
      if (cap) why.push(cap - l.monthly_rent >= 25 ? `${usd(cap - l.monthly_rent)} under budget` : 'At your budget')
      const hits = words.filter((w) => hay.includes(w) && !/^(under|below|with|from|near|campus|walk|walking|minutes?|room|rooms)$/.test(w))
      if (hits.length) why.push(`mentions ${hits.slice(0, 2).join(', ')}`)
      if (wantsClose && l.travel && l.travel.walk_minutes <= 12) why.push('close walk')
      if (!why.length && typed) why.push(`a ${TYPES.find((t) => t.id === typed)!.label.toLowerCase()}`)
      return { l, s, why: why.join(' · ') }
    })
    .sort((a, b) => b.s - a.s || (a.l.travel?.walk_minutes ?? 99) - (b.l.travel?.walk_minutes ?? 99))
    .map((x) => ({ ...x.l, fit: x.why }))
}
type Ranked = Listing & { fit: string }

function Brick({ listing, i, side, active }: { listing: Ranked; i: number; side: 'left' | 'right' | 'below'; active: boolean }) {
  // Alternate courses step in and out by half a brick, like running bond.
  const offset = side === 'below' ? 0 : (i % 2 === 0 ? 0 : 1) * (side === 'left' ? -1 : 1)
  return (
    <motion.li
      layout
      initial={{ y: -14, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 10, opacity: 0, transition: { duration: 0.18 } }}
      transition={{ duration: 0.45, ease: EASE, delay: i * 0.05 }}
      className={offset ? (offset < 0 ? 'lg:-translate-x-5' : 'lg:translate-x-5') : ''}
    >
      <Link
        href={`/listings/${listing.id}`}
        onClick={() => rememberListing(listing)}
        className="group block overflow-hidden lg:min-w-[13rem] rounded-[3px] border border-[#3a0c08] bg-[linear-gradient(180deg,#a8301f,#8c2015_55%,#76180f)] text-left shadow-[inset_0_1px_0_rgba(255,190,150,0.28),inset_0_-2px_0_rgba(40,6,2,0.45),0_10px_20px_-12px_rgba(0,0,0,0.8)] transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:-translate-y-0.5"
      >
        <span className="flex items-baseline justify-between gap-3 px-3.5 pt-2.5">
          <span className="display gilt text-[1.45rem] leading-none">{usd(listing.monthly_rent)}</span>
          <span className="text-[11px] font-semibold whitespace-nowrap text-[#ffd9c4]/85">{SHORT[listing.listing_type]}</span>
        </span>
        <span className={`block truncate px-3.5 pt-1 pb-2 text-[12px] ${active && listing.fit ? 'font-semibold text-[#ffd36b]' : 'text-[#ffe6d6]/85'}`}>
          {active && listing.fit ? listing.fit : (listing.neighborhood ?? listing.title)}
        </span>
        <span className="flex items-center gap-1.5 border-t border-dashed border-[#ffd9c4]/30 bg-[#e8dccb] px-3.5 py-1 text-[11px] font-bold whitespace-nowrap text-[#3a1208]">
          <Icon name="walk" className="size-3.5" strokeWidth={2} />
          {listing.travel ? `${listing.travel.walk_minutes} min walk` : 'Walk time unknown'}
          {listing.is_demo && <span className="ml-auto font-semibold text-[#6b4a3a]">sample</span>}
        </span>
      </Link>
    </motion.li>
  )
}

/** The first screen: a brick facade, the promise carved into its lintel, and an arched
 *  doorway that is the working search. Live listings sit in the wall around it and re-lay
 *  themselves as you type. */
export function Facade() {
  const router = useRouter()
  const [pool, setPool] = useState<Listing[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [total, setTotal] = useState(0)
  const [text, setText] = useState('')
  const [type, setType] = useState<ListingType | null>(null)
  const [settled, setSettled] = useState('')
  const field = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    get<{ total: number; items: Listing[] }>('/listings?limit=80&sort=newest')
      .then((r) => {
        setPool(r.items)
        setTotal(r.total)
      })
      .catch(() => {
        setPool([])
        setFailed(true)
      })
  }, [])
  // Re-lay the wall a beat after typing stops, not on every keystroke.
  useEffect(() => {
    const t = setTimeout(() => setSettled(text), 320)
    return () => clearTimeout(t)
  }, [text])

  const ranked = useMemo(() => (pool ? rankPool(pool, settled, type) : []), [pool, settled, type])
  const left = ranked.slice(0, 4)
  const right = ranked.slice(4, 8)
  const key = `${settled}|${type}`

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = text.trim()
    if (q.length >= 3) router.push(`/match?q=${encodeURIComponent(q)}`)
    else router.push(type ? `/listings?type=${type}` : '/listings')
  }

  const active = Boolean(settled.trim() || type)
  const wall = (items: Ranked[], side: 'left' | 'right') => (
    <ul className="hidden content-center gap-3 lg:grid lg:px-5" aria-label={side === 'left' ? 'Best fits' : 'More fits'}>
      <AnimatePresence mode="popLayout">
        {pool === null
          ? [0, 1, 2, 3].map((i) => <li key={i} className="h-[92px] rounded-[3px] bg-[#000]/15" />)
          : items.map((l, i) => <Brick key={`${key}-${l.id}`} listing={l} i={i} side={side} active={active} />)}
      </AnimatePresence>
    </ul>
  )

  return (
    <section className="brick brick-lg relative -mt-px overflow-hidden" aria-labelledby="facade-title">
      {/* Cornice: the promise, carved into a limestone lintel. */}
      <div className="lintel relative z-10">
        <div className="shell py-4 sm:py-5">
          <motion.h1
            id="facade-title"
            className="inscription carved text-center text-[clamp(1.5rem,3.6vw,3.1rem)] leading-[1.18] tracking-[0.14em]"
            initial={{ y: -8 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="block">Find your place</span>
            <span className="block">Find your people</span>
          </motion.h1>
          <p className="mx-auto mt-1.5 max-w-2xl text-center text-[0.85rem] leading-snug text-[var(--on-stone-soft)] sm:mt-2 sm:text-[0.95rem]">
            Subleases, rooms, lease takeovers and roommates near USC. Every match explained, every building reviewed,
            students only.
          </p>
        </div>
      </div>
      <div className="dentils" aria-hidden />

      <div className="shell grid items-center gap-8 pt-5 pb-10 sm:pt-8 sm:pb-12 lg:grid-cols-[1fr_minmax(0,30rem)_1fr] lg:gap-14 lg:pt-10 lg:pb-14">
        {wall(left, 'left')}

        {/* The doorway. Stone voussoirs around a dark interior; the search lives inside. */}
        <motion.div
          className="lintel arch relative mx-auto w-full max-w-[30rem] border-x p-3 sm:p-3.5"
          initial={{ y: 14 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
        >
          <span
            className="lintel absolute top-0 left-1/2 z-10 h-11 w-12 -translate-x-1/2 -translate-y-1 border-x"
            style={{ clipPath: 'polygon(0 0, 100% 0, 82% 100%, 18% 100%)' }}
            aria-hidden
          />
          <form
            onSubmit={submit}
            className="arch relative flex flex-col justify-end overflow-hidden bg-[radial-gradient(120%_70%_at_50%_0%,rgba(255,176,64,0.2),transparent_60%),linear-gradient(180deg,#2a140e,#130906)] px-5 pt-[16%] pb-5 sm:pt-[30%] sm:pb-6 text-[#f6e3cf] shadow-[inset_0_18px_40px_-10px_rgba(0,0,0,0.85)] sm:px-8 sm:pb-8"
            role="search"
          >
            <label htmlFor="doorway-q" className="inscription gilt block text-center text-[0.95rem] tracking-[0.18em]">
              What do you need?
            </label>
            <textarea
              id="doorway-q"
              ref={field}
              rows={2}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  e.currentTarget.form?.requestSubmit()
                }
              }}
              placeholder="A room near campus under $1,400 from January, quiet roommates"
              className="mt-4 w-full resize-none rounded-[3px] border border-[#f6e3cf]/25 bg-black/30 px-4 py-3 text-[1rem] leading-relaxed text-[#fff4e6] shadow-[inset_0_2px_6px_rgba(0,0,0,0.5)] placeholder:text-[#f6e3cf]/50 focus:border-[#ffcc00]/80 focus:outline-none"
            />
            <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4" role="group" aria-label="Kind of place">
              {TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={type === t.id}
                  onClick={() => setType((cur) => (cur === t.id ? null : t.id))}
                  className={`rounded-[3px] border px-1 py-2 text-[12px] font-semibold transition-colors sm:text-[13px] ${
                    type === t.id
                      ? 'border-[#b98d00] bg-[#ffcc00] text-[#2a1205] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)]'
                      : 'border-[#f6e3cf]/20 bg-white/5 text-[#f6e3cf]/90 hover:border-[#ffcc00]/60'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <button type="submit" className="btn btn-gold mt-3 w-full py-3 text-base sm:mt-4 sm:py-3.5">
              {text.trim().length >= 3 ? 'Find my match' : type ? `Browse ${TYPE_LABEL[type].toLowerCase()}s` : 'Browse every listing'}
              <Icon name="arrow" />
            </button>
            <p className="mt-3 text-center text-xs text-[#f6e3cf]/70" aria-live="polite">
              {pool === null
                ? 'Opening the wall…'
                : failed
                  ? 'Listings could not load right now. You can still search, or browse every listing.'
                  : ranked.length === 0
                  ? 'Nothing fits that yet. Try a higher budget or another kind of place.'
                  : settled || type
                    ? `${ranked.length} of ${pool.length} newest listings fit so far. Find my match scores all ${total.toLocaleString()}.`
                    : `${total.toLocaleString()} open listings near campus, sample ones included. Every match shows its reasons.`}
            </p>
          </form>
        </motion.div>

        {wall(right, 'right')}

        {/* Phones: one course of bricks under the doorway. */}
        <ul className="grid grid-cols-2 gap-2.5 lg:hidden" aria-label="Best fits">
          <AnimatePresence mode="popLayout">
            {pool === null
              ? [0, 1, 2, 3].map((i) => <li key={i} className="h-[92px] rounded-[3px] bg-[#000]/15" />)
              : ranked.slice(0, 4).map((l, i) => <Brick key={`${key}-${l.id}`} listing={l} i={i} side="below" active={active} />)}
          </AnimatePresence>
        </ul>
      </div>

      <div className="shell flex flex-wrap items-center justify-between gap-3 pb-6 text-xs text-[#f6e3cf]/75">
        <LAClock />
        <Link href="/listings/new" className="font-semibold text-[#f6e3cf] underline decoration-[#ffcc00]/60 hover:decoration-[#ffcc00]">
          Leaving a place? Post your sublease
        </Link>
      </div>
    </section>
  )
}
