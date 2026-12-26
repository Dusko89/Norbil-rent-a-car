import { describe, expect, it } from 'vitest'

import { en } from './en'
import { no } from './no'
import { pl } from './pl'

describe('seat and bag counts', () => {
  it('uses singular and plural in English and Norwegian', () => {
    expect(en.car.bagsCount(1)).toBe('1 bag')
    expect(en.car.bagsCount(3)).toBe('3 bags')
    expect(no.car.seatsCount(1)).toBe('1 sete')
    expect(no.car.seatsCount(8)).toBe('8 seter')
  })

  it('uses the three Polish plural forms', () => {
    expect(pl.car.seatsCount(1)).toBe('1 miejsce')
    expect(pl.car.seatsCount(4)).toBe('4 miejsca')
    expect(pl.car.seatsCount(5)).toBe('5 miejsc')
    expect(pl.car.seatsCount(8)).toBe('8 miejsc')
    expect(pl.car.bagsCount(2)).toBe('2 bagaże')
    expect(pl.car.bagsCount(12)).toBe('12 bagaży')
    expect(pl.car.bagsCount(22)).toBe('22 bagaże')
  })
})
