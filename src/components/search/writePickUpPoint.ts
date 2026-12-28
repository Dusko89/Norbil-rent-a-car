import type { PickUpPointId } from '@/data/locations'
import { readTrip, tripQuery } from '@/lib/trip'

// Puts the pick-up point into the URL without a reload. The search, the map and the distance table
// all read it from there, so they always show the same place. The dates in the URL stay.
export function writePickUpPoint(loc: PickUpPointId | undefined) {
  const { pathname, search, hash } = window.location
  const trip = readTrip(new URLSearchParams(search))
  window.history.replaceState(null, '', `${pathname}${tripQuery({ ...trip, loc })}${hash}`)
}
