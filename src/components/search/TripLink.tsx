'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, type ReactNode } from 'react'

import type { PickUpPointId } from '@/data/locations'
import { readTrip, tripQuery } from '@/lib/trip'

// hash goes after the query (/no?from=…#fleet), so it is a separate prop.
// defaultLoc is the pick-up point of the page (an airport page), used until the guest picks one.
type Props = {
  href: string
  hash?: string
  defaultLoc?: PickUpPointId
  className?: string
  onClick?: () => void
  children: ReactNode
}

// A link that carries the guest's trip (dates and pick-up point) from the URL to the next page:
//   /no?from=2027-06-01&to=2027-06-08&loc=tivat  ->  /no/leiebil/renault-clio?from=…&to=…&loc=tivat
// The raw HTML has the plain link (the Suspense fallback), so crawlers see clean car URLs and the
// card's content stays server-rendered; the browser then adds the trip to the address.
export function TripLink(props: Props) {
  return (
    <Suspense
      fallback={
        <Link href={`${props.href}${props.hash ?? ''}`} className={props.className} onClick={props.onClick}>
          {props.children}
        </Link>
      }
    >
      <LinkWithTrip {...props} />
    </Suspense>
  )
}

function LinkWithTrip({ href, hash, defaultLoc, className, onClick, children }: Props) {
  const trip = readTrip(useSearchParams())
  const query = tripQuery({ ...trip, loc: trip.loc ?? defaultLoc })
  return (
    <Link href={`${href}${query}${hash ?? ''}`} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}
