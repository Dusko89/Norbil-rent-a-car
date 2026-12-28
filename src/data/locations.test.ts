import { describe, expect, it } from 'vitest'

import {
  DESTINATION_IDS,
  DISTANCE_ORIGINS,
  distanceOriginFor,
  getDistancesFrom,
  pickUpPointMapUrl,
  pickUpPoints,
} from './locations'

describe('pick-up points', () => {
  it('opens each one in Google Maps', () => {
    const queries = pickUpPoints.map((point) => new URL(pickUpPointMapUrl(point)).searchParams.get('query'))
    expect(queries).toEqual([
      'Podgorica Airport, Montenegro',
      'Tivat Airport, Montenegro',
      'Kotor, Montenegro',
      'Budva, Montenegro',
      'Herceg Novi, Montenegro',
    ])
  })
})

describe('distances', () => {
  it.each(DISTANCE_ORIGINS)('lists every destination once from %s, in the same order', (origin) => {
    expect(getDistancesFrom(origin).map((distance) => distance.to)).toEqual([...DESTINATION_IDS])
  })
})

describe('distanceOriginFor', () => {
  it('follows the airport the guest picked', () => {
    expect(distanceOriginFor('tivat')).toBe('tivat')
    expect(distanceOriginFor('podgorica')).toBe('podgorica')
  })

  it('falls back to Podgorica for a town or no choice', () => {
    expect(distanceOriginFor('kotor')).toBe('podgorica')
    expect(distanceOriginFor(undefined)).toBe('podgorica')
  })
})
