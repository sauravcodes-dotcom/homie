'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { get } from '@/lib/api'
import { useAuth } from '@/lib/auth'
import { useInterval } from '@/lib/hooks'
import { openPalette } from './CommandPalette'
import { Icon } from './Icon'
import { ThemeToggle } from './ThemeToggle'

const LINKS = [
  { href: '/discover', label: 'Discover' },
  { href: '/match', label: 'Match' },
  { href: '/listings', label: 'Listings' },
  { href: '/buildings', label: 'Buildings' },
  { href: '/map', label: 'Map' },
]

/** The wordmark: HOMIE cut into a small limestone keystone. */
export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="HOMIE home">
      <span
        className="lintel grid h-9 w-8 place-items-center border-x"
        style={{ clipPath: 'polygon(0 0, 100% 0, 86% 100%, 14% 100%)' }}
        aria-hidden
      >
        <span className="inscription carved text-lg leading-none tracking-normal">H</span>
      </span>
      <span className="inscription gilt text-[1.35rem] leading-none tracking-[0.2em]">Homie</span>
    </Link>
  )
}

export function Nav() {
  const { user, loading, logout } = useAuth()
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [unread, setUnread] = useState(0)
  // Hide while scrolling down, come back on any scroll up (and always near the top).
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    if (Math.abs(y - prev) < 4) return
    setHidden(y > prev && y > 180)
  })

  const poll = () => {
    if (!user) return
    get<{ unread: number }>('/conversations/unread-count')
      .then((r) => setUnread(r.unread))
      .catch(() => undefined)
  }
  useInterval(poll, user ? 15000 : null)

  const links = user
    ? [...LINKS, { href: '/saved', label: 'Saved' }, { href: '/messages', label: 'Messages' }]
    : LINKS
  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <motion.header
      className="brick brick-quiet sticky top-0 z-40 shadow-[0_10px_24px_-16px_rgba(0,0,0,0.8)]"
      animate={{ y: hidden && !open ? '-100%' : '0%' }}
      transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {links.map((l) => {
            const on = active(l.href)
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={on ? 'page' : undefined}
                className={`relative px-3 py-2 text-[0.9rem] font-semibold transition-colors ${on ? 'text-[#ffcc00]' : 'text-[#f6e3cf]/85 hover:text-white'}`}
              >
                {on && (
                  <motion.span
                    layoutId="nav-sill"
                    className="absolute inset-x-2 -bottom-[3px] h-[3px] bg-[#ffcc00] shadow-[0_1px_0_#4a0a05]"
                    transition={{ type: 'spring', stiffness: 520, damping: 40 }}
                    aria-hidden
                  />
                )}
                {l.label}
                {l.href === '/messages' && unread > 0 && (
                  <span className="ml-1.5 rounded-[3px] bg-[#ffcc00] px-1.5 py-0.5 text-[10px] font-bold text-[#2a1205]">
                    {unread}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            className="flex h-9 items-center gap-2 rounded-[3px] border border-[#f6e3cf]/25 bg-black/15 px-2.5 text-sm text-[#f6e3cf]/85 transition-colors hover:border-[#ffcc00]/70 hover:text-white"
            aria-label="Search HOMIE"
            aria-keyshortcuts="Meta+K Control+K"
          >
            <Icon name="search" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="hidden rounded-[3px] border border-[#f6e3cf]/25 px-1.5 text-[11px] xl:inline">⌘K</kbd>
          </button>
          <ThemeToggle />
          {!loading &&
            (user ? (
              <>
                <Link href="/listings/new" className="btn btn-gold btn-sm hidden sm:inline-flex">
                  Post a listing
                </Link>
                <button
                  type="button"
                  className="hidden px-2 text-sm font-semibold text-[#f6e3cf]/80 hover:text-white sm:inline"
                  onClick={async () => {
                    await logout()
                    router.push('/')
                  }}
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link href="/login" className="btn btn-gold btn-sm">
                Sign in
              </Link>
            ))}
          <button
            type="button"
            className="grid size-9 place-items-center rounded-[3px] border border-[#f6e3cf]/25 text-[#f6e3cf] lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'x' : 'menu'} />
          </button>
        </div>
      </div>
      {/* The stone sill the wall sits on. */}
      <div className="lintel h-[5px] border-t-0" aria-hidden />

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            className="lintel overflow-hidden border-t-0 lg:hidden"
            aria-label="Mobile"
            initial={{ height: 0 }}
            animate={{ height: 'auto', transition: { type: 'spring', stiffness: 380, damping: 36 } }}
            exit={{ height: 0, transition: { duration: 0.2 } }}
          >
            <div className="shell grid gap-0.5 py-3">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active(l.href) ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-[3px] px-3 py-2.5 font-semibold ${active(l.href) ? 'bg-surface text-accent' : ''}`}
                >
                  {l.label}
                  {l.href === '/messages' && unread > 0 && <span className="chip chip-gold">{unread} new</span>}
                </Link>
              ))}
              {user && (
                <>
                  <Link href="/listings/new" onClick={() => setOpen(false)} className="rounded-[3px] px-3 py-2.5 font-semibold">
                    Post a listing
                  </Link>
                  <Link href="/onboarding" onClick={() => setOpen(false)} className="rounded-[3px] px-3 py-2.5 font-semibold">
                    My preferences
                  </Link>
                  {user.is_admin && (
                    <Link href="/admin" onClick={() => setOpen(false)} className="rounded-[3px] px-3 py-2.5 font-semibold">
                      Admin
                    </Link>
                  )}
                  <button
                    type="button"
                    className="rounded-[3px] px-3 py-2.5 text-left font-semibold"
                    onClick={async () => {
                      setOpen(false)
                      await logout()
                      router.push('/')
                    }}
                  >
                    Sign out
                  </button>
                </>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
