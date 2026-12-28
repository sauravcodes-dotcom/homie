'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Icon, type IconName } from '@/components/Icon'
import { get, type ListingType } from '@/lib/api'

const DOORS: { type: ListingType; name: string; who: string; icon: IconName }[] = [
  { type: 'sublease', name: 'Sublease', who: 'Someone is going abroad or graduating early and needs their room covered.', icon: 'calendar' },
  { type: 'room', name: 'Room', who: 'A private room in a shared place, with roommates already there.', icon: 'bed' },
  { type: 'lease_takeover', name: 'Takeover', who: 'Step into a whole lease, usually the entire place, for the rest of its term.', icon: 'key' },
  { type: 'roommate_replacement', name: 'Roommate', who: 'A household is losing someone and wants a person who fits.', icon: 'people' },
]

/** Four doorways in the wall, one for each way students find a place. Hovering one swings
 *  the door open on a lit room. */
export function Doorways() {
  const [counts, setCounts] = useState<Partial<Record<ListingType, number>>>({})
  useEffect(() => {
    for (const d of DOORS) {
      get<{ total: number }>(`/listings?listing_type=${d.type}&limit=1`)
        .then((r) => setCounts((c) => ({ ...c, [d.type]: r.total })))
        .catch(() => undefined)
    }
  }, [])

  return (
    <section aria-labelledby="doors-title">
      <div className="shell">
        <h2 id="doors-title" className="wall-heading text-[clamp(1.9rem,4vw,3.2rem)]">Four ways in.</h2>
      </div>
      <div className="brick brick-quiet brick-lg mt-10 py-12">
        <ul className="shell grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
          {DOORS.map((d) => (
            <li key={d.type}>
              <Link href={`/listings?type=${d.type}`} className="group block [perspective:900px]" aria-label={`${d.name}: ${d.who}`}>
                <span className="lintel block border-x px-3 py-2 text-center">
                  <span className="inscription carved text-[0.95rem]">{d.name}</span>
                </span>
                <span className="lintel relative block border-x border-t-0 px-2.5 pb-0">
                  {/* The lit room behind the door. */}
                  <span className="relative block aspect-[3/4.2] overflow-hidden bg-[radial-gradient(90%_70%_at_30%_35%,#ffe3a0,#eaa847_45%,#6b2a10)] text-[#2a1205]">
                    <Icon name={d.icon} className="absolute top-5 left-4 size-8" strokeWidth={1.5} />
                    {/* The door leaf, hinged on the right and left ajar; it swings wide on hover. */}
                    <span className="absolute inset-0 origin-right bg-[linear-gradient(180deg,#a31b12,#86130c)] shadow-[inset_0_0_0_6px_#6e0f09,inset_0_0_0_7px_rgba(255,190,150,0.2),-10px_0_24px_-6px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [transform:rotateY(22deg)] group-hover:[transform:rotateY(64deg)] group-focus-visible:[transform:rotateY(64deg)] motion-reduce:transition-none">
                      <span className="absolute inset-x-[14%] top-[9%] h-[36%] border border-[#5c0c07] shadow-[inset_0_1px_0_rgba(255,190,150,0.2)]" />
                      <span className="absolute inset-x-[14%] bottom-[9%] h-[40%] border border-[#5c0c07] shadow-[inset_0_1px_0_rgba(255,190,150,0.2)]" />
                      <span className="absolute top-1/2 left-[10%] h-6 w-2 rounded-[2px] bg-[linear-gradient(180deg,#ffe066,#c99400)] shadow-[0_2px_3px_rgba(0,0,0,0.5)]" />
                      {/* Brass plaque with the live count. */}
                      <span className="absolute inset-x-[22%] top-[22%] rounded-[2px] border border-[#8a6400] bg-[linear-gradient(180deg,#ffe066,#e0ae10)] px-1 py-1.5 text-center text-[12px] leading-tight font-bold text-[#3a1a05] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_2px_4px_rgba(0,0,0,0.4)]">
                        {counts[d.type] !== undefined ? counts[d.type]!.toLocaleString() : '…'}
                        <span className="block text-[10px] font-semibold">listed</span>
                      </span>
                    </span>
                  </span>
                </span>
                <span className="lintel block h-3 border-x border-t-0" aria-hidden />
                <span className="mt-3 block text-sm leading-snug text-[#f6e3cf]/90">{d.who}</span>
                <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#ffcc00]">
                  See them <Icon name="arrow" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="shell mt-8 text-xs text-[#f6e3cf]/70">Counts include sample listings while HOMIE fills up.</p>
      </div>
    </section>
  )
}
