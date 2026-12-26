// A trip is what the guest searched for: pick-up point and dates. It travels in the URL
// (?from=2027-06-01&to=2027-06-08&loc=tivat), so a search survives a language switch and a
// link to a car page. The URL is untrusted input: unknown or malformed values are dropped.
// It holds no personal data, only dates and a pick-up point id.

import { isPickUpPointId, type PickUpPointId } from '@/data/locations'
import type { IsoDate } from '@/data/pricing'
import { parseIsoDate } from './dates'

export const TRIP_PARAMS = ['from', 'to', 'loc'] as const

export type Trip = {
  readonly from?: IsoDate
  readonly to?: IsoDate
  readonly loc?: PickUpPointId
}

type ParamReader = { get(name: string): string | null }

export function readTrip(params: ParamReader): Trip {
  const loc = params.get('loc')
  return {
    from: parseIsoDate(params.get('from')),
    to: parseIsoDate(params.get('to')),
    loc: loc !== null && isPickUpPointId(loc) ? loc : undefined,
  }
}

// "?from=…&to=…&loc=…" with only the values that are set, or "" when there are none.
export function tripQuery(trip: Trip): string {
  const params = new URLSearchParams()
  for (const name of TRIP_PARAMS) {
    const value = trip[name]
    if (value) params.set(name, value)
  }
  const query = params.toString()
  return query ? `?${query}` : ''
}
