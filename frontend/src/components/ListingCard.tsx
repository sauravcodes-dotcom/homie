'use client'

import Link from 'next/link'
import { ViewTransition } from 'react'
import { RoomArt } from './RoomArt'
import { Icon } from './Icon'
import { FairPriceBadge } from './Bits'
import type { Listing, MatchResult } from '@/lib/api'
import { dateRange, TYPE_LABEL, usd } from '@/lib/format'
import { photoName, rememberListing } from '@/lib/peek'

/** Photo, or a generated illustration of the room when the lister added none. */
export function ListingPhoto({ listing, className = '' }: { listing: Pick<Listing, 'id' | 'photos' | 'title'>; className?: string }) {
  if (listing.photos[0]) {
    // Photos are user uploads served by the API, so next/image optimisation is not set up for them.
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={listing.photos[0]} alt="" className={`object-cover ${className}`} loading="lazy" />
  }
  return <RoomArt id={listing.id} title={listing.title} className={`block bg-[#efe6d8] ${className}`} />
}

/** A listing as a stone slab with an arched window for the photo and a tear-off tab along
 *  the bottom, the way housing flyers on campus boards carry the phone number. */
export function ListingCard({ listing, match }: { listing: Listing; match?: MatchResult }) {
  const risky = listing.risk && listing.risk.level !== 'low'
  return (
    <Link
      href={`/listings/${listing.id}`}
      onClick={() => rememberListing(listing)}
      className="card card-hover group flex h-full flex-col p-2.5"
    >
      <div className="arch relative aspect-[5/4] overflow-hidden border border-line bg-surface-2">
        <ViewTransition name={photoName(listing.id)} share="morph" default="none">
          <div className="size-full overflow-hidden">
            <ListingPhoto listing={listing} className="size-full transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
          </div>
        </ViewTransition>
        <span className="absolute bottom-2.5 left-2.5 flex gap-1.5">
          <span className="chip border-transparent bg-[#1a0f0c]/75 text-[#f6e3cf] backdrop-blur-sm">{TYPE_LABEL[listing.listing_type]}</span>
          {listing.is_demo && <span className="chip border-transparent bg-[#e8dccb] text-[#3a1208]">Sample</span>}
        </span>
        {risky && (
          <span className={`chip absolute right-2.5 bottom-2.5 bg-[#1a0f0c]/80 ${listing.risk!.level === 'high' ? 'chip-bad' : 'chip-warn'}`}>
            <Icon name="flag" className="size-3.5" />
            {listing.risk!.level === 'high' ? 'Red flags' : 'Check details'}
          </span>
        )}
      </div>
      {match && (
        <span
          className="btn-gold -mt-5 mr-2 grid size-11 place-items-center self-end rounded-[3px] border text-[1.05rem] font-bold tabular-nums"
          title="Match score out of 100"
        >
          {match.score}
        </span>
      )}
      <div className={`flex flex-1 flex-col px-1.5 pb-1 ${match ? '-mt-4' : 'mt-3'}`}>
        <p className="display text-[1.9rem] leading-none">
          {usd(listing.monthly_rent)}
          <span className="font-sans text-sm text-ink-soft"> a month</span>
        </p>
        <h3 className="mt-2 line-clamp-1 font-semibold">{listing.title}</h3>
        <p className="mt-0.5 line-clamp-1 text-sm text-ink-soft">
          {[listing.neighborhood, dateRange(listing.available_from, listing.available_to)].filter(Boolean).join(' · ')}
        </p>
        <FairPriceBadge fairPrice={listing.fair_price} className="mt-3 self-start" />
      </div>
      {listing.travel && (
        <div className="mt-3 -mx-2.5 -mb-2.5 border-t border-dashed border-line px-4 py-2.5">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <Icon name="walk" className="size-4 text-accent" />
            {listing.travel.walk_minutes} min walk to campus
            <span className="ml-auto text-xs font-medium text-ink-soft">{listing.travel.bike_minutes} min by bike</span>
          </span>
        </div>
      )}
    </Link>
  )
}
