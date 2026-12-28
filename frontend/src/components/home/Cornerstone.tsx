import Link from 'next/link'
import { Icon } from '@/components/Icon'

/** The close: a cornerstone set into the wall, with the two things to do next. */
export function Cornerstone() {
  return (
    <section className="shell pt-24 pb-4" aria-labelledby="corner-title">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,26rem)_1fr]">
        <div className="brick brick-lg p-5 sm:p-7">
        <div className="lintel border-x px-8 py-10 text-center shadow-[0_10px_20px_-10px_rgba(0,0,0,0.7)]">
          <p className="inscription carved text-[0.95rem] leading-loose">Homie</p>
          <p className="inscription carved mt-2 text-[1.35rem] leading-snug">Built by Trojans<br />for Trojans</p>
          <p className="inscription carved mt-4 text-[0.85rem]">Laid 2026</p>
        </div>
        </div>
        <div>
          <h2 id="corner-title" className="wall-heading text-[clamp(1.9rem,4vw,3.2rem)]">Your place is somewhere in this wall.</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
            Tell HOMIE what you need in your own words, or post the room you are leaving so the right person finds it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/match" className="btn btn-gold px-6 py-3.5 text-base">
              Find my match <Icon name="arrow" />
            </Link>
            <Link href="/listings/new" className="btn btn-ghost px-6 py-3.5 text-base">
              Post a listing
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
