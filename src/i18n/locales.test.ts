import { describe, expect, it } from 'vitest'

import { airports } from '@/data/airports'
import { LOCALES, localizedPath, splitLocale } from './locales'

// The addresses approved for each language. They are public, so a change here needs a redirect.
const approved = {
  podgorica: {
    en: '/car-rental-podgorica-airport',
    no: '/no/leiebil-podgorica-flyplass',
    pl: '/pl/wynajem-auta-podgorica-lotnisko',
  },
  tivat: {
    en: '/car-rental-tivat-airport',
    no: '/no/leiebil-tivat-flyplass',
    pl: '/pl/wynajem-auta-tivat-lotnisko',
  },
}

describe.each(['podgorica', 'tivat'] as const)('the %s airport page', (id) => {
  it('has the approved address in each language', () => {
    for (const locale of LOCALES) {
      expect(localizedPath(locale, airports[id].path)).toBe(approved[id][locale])
    }
  })

  it('finds the way back, so the language switcher stays on the page', () => {
    for (const locale of LOCALES) {
      expect(splitLocale(approved[id][locale])).toEqual({ locale, path: airports[id].path })
    }
  })
})
