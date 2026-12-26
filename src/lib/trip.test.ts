import { describe, expect, it } from 'vitest'

import { readTrip, tripQuery } from './trip'

const params = (query: string) => new URLSearchParams(query)

describe('readTrip', () => {
  it('reads valid dates and a known pick-up point', () => {
    expect(readTrip(params('from=2027-06-01&to=2027-06-08&loc=tivat'))).toEqual({
      from: '2027-06-01',
      to: '2027-06-08',
      loc: 'tivat',
    })
  })

  it('drops malformed dates and unknown places', () => {
    expect(readTrip(params('from=2027-02-30&to=tomorrow&loc=paris'))).toEqual({
      from: undefined,
      to: undefined,
      loc: undefined,
    })
  })

  it('ignores inherited object keys as places', () => {
    expect(readTrip(params('loc=toString')).loc).toBeUndefined()
  })
})

describe('tripQuery', () => {
  it('keeps only the values that are set, in a fixed order', () => {
    expect(tripQuery({ loc: 'podgorica', from: '2027-06-01' })).toBe('?from=2027-06-01&loc=podgorica')
  })

  it('is empty when nothing is set', () => {
    expect(tripQuery({})).toBe('')
  })

  it('round-trips through readTrip', () => {
    const trip = { from: '2027-06-01', to: '2027-06-08', loc: 'budva' } as const
    expect(readTrip(params(tripQuery(trip).slice(1)))).toEqual(trip)
  })
})
