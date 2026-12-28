// The airports that have their own page. The text is in src/i18n/airportTexts.ts.

import type { DestinationId, DistanceOrigin } from './locations'
import type { AirportPicture } from './scenes'

export type Airport = {
  readonly id: DistanceOrigin
  // The English path; src/i18n/locales.ts translates it.
  readonly path: `/${string}`
  // Where the page suggests driving first.
  readonly destinations: readonly DestinationId[]
  // A place within reach of this airport, with a car from the fleet.
  readonly picture: AirportPicture
}

export const airports = {
  podgorica: {
    id: 'podgorica',
    path: '/car-rental-podgorica-airport',
    destinations: ['virpazar', 'ostrog', 'zabljak', 'budva'],
    picture: 'tara',
  },
  tivat: {
    id: 'tivat',
    path: '/car-rental-tivat-airport',
    destinations: ['kotor', 'perast', 'budva', 'lovcen'],
    picture: 'sveti-stefan',
  },
} as const satisfies Partial<Record<DistanceOrigin, Airport>>

export type AirportId = keyof typeof airports
