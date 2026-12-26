// The airports that have their own page. The text is in src/i18n/airportTexts.ts.

import type { DestinationId, DistanceOrigin } from './locations'

export type Airport = {
  readonly id: DistanceOrigin
  // The English path; src/i18n/locales.ts translates it.
  readonly path: `/${string}`
  // Where the page suggests driving first.
  readonly destinations: readonly DestinationId[]
}

export const airports = {
  podgorica: {
    id: 'podgorica',
    path: '/car-rental-podgorica-airport',
    destinations: ['virpazar', 'ostrog', 'zabljak', 'budva'],
  },
} as const satisfies Partial<Record<DistanceOrigin, Airport>>

export type AirportId = keyof typeof airports
