'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { Icon } from '@/components/Icon'
import { PIN_COLOR, type CityPin } from '@/components/city/shared'
import type { MapPoint } from '@/lib/api'
import { usd } from '@/lib/format'
import { useApi } from '@/lib/hooks'

const CityScene = dynamic(() => import('@/components/city/CityScene'), {
  ssr: false,
  loading: () => <div className="skeleton size-full" />,
})

const CAMPUS = { lat: 34.0205, lng: -118.2856 }
const M_LAT = 111_320
const M_LNG = M_LAT * Math.cos((CAMPUS.lat * Math.PI) / 180)
// Same estimate as the API and the 3D view: 3 mph, plus 30% for real streets.
const ringMeters = (min: number) => ((min / 60) * 3 * 1609.34) / 1.3

/** Phones and reduced motion get the same facts as a drawn plan: walking rings around campus
 *  and every listing plotted where it is. Light, instant, and legible at a glance. */
function PlanView({ points }: { points: MapPoint[] }) {
  const R = ringMeters(20) * 1.08
  const at = (lat: number, lng: number) => ({
    x: 50 + (((lng - CAMPUS.lng) * M_LNG) / R) * 50,
    y: 50 - (((lat - CAMPUS.lat) * M_LAT) / R) * 50,
  })
  return (
    <svg viewBox="0 0 100 100" className="size-full bg-[#1a0f0c]" role="img" aria-label="Plan of listings around USC with 5, 10, 15 and 20 minute walking rings">
      <defs>
        <pattern id="plan-grid" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M4 0H0V4" fill="none" stroke="#990000" strokeOpacity="0.28" strokeWidth="0.15" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill="url(#plan-grid)" />
      {[5, 10, 15, 20].map((m) => {
        const r = (ringMeters(m) / R) * 50
        return (
          <g key={m}>
            <circle cx="50" cy="50" r={r} fill="none" stroke="#ffcc00" strokeOpacity="0.5" strokeWidth="0.3" strokeDasharray="1 1" />
            <text x={50 + r * 0.72} y={50 + r * 0.72} fontSize="2.6" fill="#ffcc00" fontWeight="700">{m} min</text>
          </g>
        )
      })}
      {points.map((p) => {
        const { x, y } = at(p.latitude, p.longitude)
        if (x < 1 || x > 99 || y < 1 || y > 99) return null
        return <rect key={p.id} x={x - 0.6} y={y - 0.6} width="1.2" height="1.2" fill={PIN_COLOR[p.listing_type]} />
      })}
      <rect x="46" y="47.6" width="8" height="4.8" fill="#990000" stroke="#ffcc00" strokeWidth="0.3" />
      <text x="50" y="51" fontSize="2.6" fill="#ffcc00" textAnchor="middle" fontWeight="700" letterSpacing="0.3">USC</text>
    </svg>
  )
}

/** The neighborhood in 3D, drawn to scale and lit for the hour in Los Angeles, framed like a
 *  window looking out of the building. */
export function Neighborhood() {
  const { data } = useApi<MapPoint[]>('/map/listings')
  const pins = useMemo<CityPin[]>(
    () =>
      (data ?? []).map((p) => ({
        id: p.id,
        lat: p.latitude,
        lng: p.longitude,
        rent: p.monthly_rent,
        kind: p.listing_type,
        title: p.title,
        sub: `${usd(p.monthly_rent)} a month · ${p.travel.walk_minutes} min walk`,
      })),
    [data],
  )
  const near = (data ?? []).filter((p) => p.travel.walk_minutes <= 10).length
  // 3D only where it is cheap and wanted: a mouse or trackpad, a wide window, motion allowed.
  const [rich, setRich] = useState(false)
  useEffect(() => {
    setRich(
      window.matchMedia('(pointer: fine) and (min-width: 768px)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    )
  }, [])

  return (
    <section className="py-24" aria-labelledby="hood-title">
      <div className="shell grid items-end gap-6 md:grid-cols-[1fr_auto]">
        <div>
          <h2 id="hood-title" className="wall-heading text-[clamp(1.9rem,4vw,3.2rem)]">Walk it before you sign.</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
            {rich
              ? 'Every listing stands where it really is. The taller the pin, the higher the rent; the gold rings are five, ten, fifteen and twenty minutes on foot from campus.'
              : 'Every square is a listing, plotted where it really is; the gold rings are five, ten, fifteen and twenty minutes on foot from campus.'}
            {data && near > 0 && ` ${near} listings, sample ones included, are within ten minutes.`}
          </p>
        </div>
        <Link href="/map" className="btn btn-ghost self-end">
          <Icon name="map" /> Open the full map
        </Link>
      </div>
      <div className="shell mt-10">
        <div className="lintel border-x p-2.5">
          <div className="relative aspect-square overflow-hidden bg-[#140b09] sm:aspect-auto sm:h-[34rem]">
            {!rich ? (
              <PlanView points={data ?? []} />
            ) : (
            <CityScene
              pins={pins}
              onSelect={(id) => id && (window.location.href = `/listings/${id}`)}
              className="!rounded-none !border-0 h-full"
              label="3D model of the blocks around USC with listing pins and walking-time rings"
            />
            )}
          </div>
        </div>
        <div className="lintel h-3 border-x border-t-0" aria-hidden />
      </div>
    </section>
  )
}
