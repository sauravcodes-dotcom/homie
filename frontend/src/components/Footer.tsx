'use client'

import Link from 'next/link'
import { useAuth } from '@/lib/auth'
import { useApi } from '@/lib/hooks'
import type { Health } from '@/lib/api'
import { Logo } from './Nav'

const COLUMNS = [
  { title: 'Find', links: [['Discover', '/discover'], ['Find my match', '/match'], ['Listings', '/listings'], ['Map', '/map']] },
  { title: 'Know', links: [['Buildings', '/buildings'], ['Saved', '/saved'], ['Messages', '/messages']] },
  { title: 'Offer', links: [['Post a listing', '/listings/new'], ['My preferences', '/onboarding']] },
] as const

/** The foundation course: a band of brick on a stone plinth, with the honest small print. */
export function Footer() {
  const { user } = useAuth()
  const { data, error } = useApi<Health>('/health')
  const [dot, text] = error
    ? ['bg-bad', 'API offline']
    : !data
      ? ['bg-ink-soft', 'Checking the API']
      : data.status === 'ok'
        ? data.storage === 'temporary'
          ? ['bg-warn', `API v${data.version} · demo storage, resets periodically`]
          : ['bg-ok', `API v${data.version} connected`]
        : ['bg-warn', `API v${data.version} · database not connected`]

  return (
    <footer className="mt-24">
      <div className="tile-band" aria-hidden />
      <div className="brick brick-quiet">
        <div className="shell grid gap-10 py-14 text-[#f6e3cf] md:grid-cols-[1.3fr_2fr]">
          <div className="grid content-start gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-[#f6e3cf]/80">
              Rooms, roommates and the truth about the building, for students at USC.
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-8 sm:grid-cols-3" aria-label="Footer">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <p className="inscription text-xs text-[#ffcc00]">{c.title}</p>
                <ul className="mt-3 grid gap-2 text-sm">
                  {c.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="text-[#f6e3cf]/85 hover:text-white hover:underline">
                        {label}
                      </Link>
                    </li>
                  ))}
                  {c.title === 'Offer' && user?.is_admin && (
                    <li>
                      <Link href="/admin" className="text-[#f6e3cf]/85 hover:text-white hover:underline">Admin</Link>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>
      <div className="lintel">
        <div className="shell flex flex-col gap-2 py-4 text-xs text-[var(--on-stone-soft)] sm:flex-row sm:items-center sm:justify-between">
          <span>HOMIE is a student project and is not affiliated with the University of Southern California.</span>
          <span className="inline-flex items-center gap-2">
            <span className={`size-2 rounded-[1px] ${dot}`} aria-hidden />
            {text}
          </span>
        </div>
      </div>
    </footer>
  )
}
