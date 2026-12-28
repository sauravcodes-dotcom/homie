'use client'

import { motion } from 'motion/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Stars } from '@/components/Bits'
import { Icon } from '@/components/Icon'
import { get, type Building, type BuildingDetail } from '@/lib/api'

// Illustrative only: the shape of a real match explanation, with made-up numbers.
const SAMPLE = [
  { k: 'Rent', v: 1, why: '$1,150 a month, inside a $1,300 budget' },
  { k: 'Dates', v: 0.96, why: 'Covers January to May' },
  { k: 'Walk', v: 1, why: '8 minutes to Leavey Library' },
  { k: 'Habits', v: 0.8, why: 'Both up early, both tidy, no smoking' },
  { k: 'People', v: 0.75, why: 'Both want a quiet home; talk about guests' },
]

const titleCase = (s: string) => s.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase())

function Window({ caption, children, delay }: { caption: string; children: React.ReactNode; delay: number }) {
  return (
    <motion.figure
      className="grid content-start"
      initial={{ y: 18 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="lintel arch relative border-x p-2.5">
        <span
          className="lintel absolute top-0 left-1/2 z-10 h-9 w-10 -translate-x-1/2 -translate-y-0.5 border-x"
          style={{ clipPath: 'polygon(0 0, 100% 0, 82% 100%, 18% 100%)' }}
          aria-hidden
        />
        <div className="arch flex min-h-[22rem] flex-col justify-end bg-surface px-5 pt-20 pb-5 shadow-[inset_0_14px_30px_-16px_rgba(0,0,0,0.55)] sm:min-h-[24rem]">
          {children}
        </div>
      </div>
      <figcaption className="lintel border-x px-4 py-3 text-center">
        <span className="display carved text-[1.35rem] leading-tight">{caption}</span>
      </figcaption>
    </motion.figure>
  )
}

/** Three arched windows in a colonnade, one for each thing that is true inside HOMIE. Each
 *  window shows the thing working rather than describing it. */
export function Arcade() {
  const router = useRouter()
  const [building, setBuilding] = useState<BuildingDetail | null>(null)
  const [email, setEmail] = useState('')

  useEffect(() => {
    get<Building[]>('/apartments?limit=60')
      .then((list) => {
        const best = [...list].sort((a, b) => b.review_count - a.review_count)[0]
        return best ? get<BuildingDetail>(`/apartments/${best.id}`) : null
      })
      .then((b) => b && setBuilding(b))
      .catch(() => undefined)
  }, [])

  const score = building?.rating?.score ?? building?.average_rating ?? null

  return (
    <section className="py-24" aria-labelledby="arcade-title">
      <div className="shell">
        <h2 id="arcade-title" className="wall-heading max-w-3xl text-[clamp(1.9rem,4vw,3.2rem)]">
          Three things are true in here.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Group chats and listing sites tell you a room exists. HOMIE tells you whether it fits, what the building is
          really like, and who you would be dealing with.
        </p>
      </div>

      <div className="brick mt-12 py-10">
        <div className="shell grid gap-8 md:grid-cols-3 md:gap-6">
          <Window caption="Every match shows its working" delay={0}>
            <div className="flex items-end justify-between gap-3">
              <span className="chip">Sample match</span>
              <span className="btn-gold grid size-12 place-items-center rounded-[3px] border text-lg font-bold tabular-nums">92</span>
            </div>
            <ul className="mt-4 grid gap-2.5">
              {SAMPLE.map((f) => (
                <li key={f.k} className="grid grid-cols-[3.6rem_1fr] items-center gap-x-3 text-sm">
                  <span className="font-semibold">{f.k}</span>
                  <span className="h-1.5 bg-[var(--line)]">
                    <span className="block h-full bg-cardinal" style={{ width: `${f.v * 100}%` }} />
                  </span>
                  <span className="col-start-2 text-xs text-ink-soft">{f.why}</span>
                </li>
              ))}
            </ul>
          </Window>

          <Window caption="Every building has a record" delay={0.1}>
            {building ? (
              <Link href={`/buildings/${building.id}`} className="group grid gap-3">
                <span className="display text-3xl leading-tight group-hover:text-accent">{building.name}</span>
                <span className="-mt-2 text-sm text-ink-soft">{building.neighborhood ?? 'Near campus'}</span>
                {score !== null && (
                  <span className="flex items-center gap-2">
                    <span className="display text-4xl">{score.toFixed(1)}</span>
                    <Stars value={score} />
                  </span>
                )}
                <span className="text-sm text-ink-soft">
                  {building.review_count} reviews · {building.verified_count} from verified residents
                </span>
                {(building.insights?.recurring_issues ?? []).length > 0 && (
                  <span className="flex flex-wrap gap-1.5">
                    {building.insights!.recurring_issues.slice(0, 3).map((t) => (
                      <span key={t} className="chip chip-bad">
                        <Icon name="alert" className="size-3.5" />
                        {titleCase(t)}
                      </span>
                    ))}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-accent">
                  Read the record <Icon name="arrow" />
                </span>
              </Link>
            ) : (
              <div className="grid gap-3">
                <div className="skeleton h-5 w-24" />
                <div className="skeleton h-9 w-3/4" />
                <div className="skeleton h-8 w-32" />
                <div className="skeleton h-4 w-2/3" />
              </div>
            )}
          </Window>

          <Window caption="Only Trojans get in" delay={0.2}>
            <form
              className="grid gap-3"
              onSubmit={(e) => {
                e.preventDefault()
                // Handed over in session storage, never the URL, so the address stays out of history and logs.
                try {
                  if (email.trim()) sessionStorage.setItem('homie-login-email', email.trim())
                } catch {
                  /* private mode: they type it again */
                }
                router.push('/login')
              }}
            >
              <Icon name="shield" className="size-9 text-accent" strokeWidth={1.5} />
              <p className="text-sm leading-relaxed text-ink-soft">
                You sign in with your USC email and a six-digit code. No passwords, and nobody outside campus.
              </p>
              <label htmlFor="arcade-email" className="label mb-0">USC email</label>
              <input
                id="arcade-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="ttrojan@usc.edu"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-cardinal">
                Send me a code <Icon name="arrow" />
              </button>
            </form>
          </Window>
        </div>
      </div>
    </section>
  )
}
