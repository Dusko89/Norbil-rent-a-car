import { describe, expect, it } from 'vitest'

import { LOCALES, localizedPath, splitLocale } from './locales'

describe('airport page addresses', () => {
  const path = '/car-rental-podgorica-airport'

  it('uses the address approved for each language', () => {
    expect(localizedPath('en', path)).toBe('/car-rental-podgorica-airport')
    expect(localizedPath('no', path)).toBe('/no/leiebil-podgorica-flyplass')
    expect(localizedPath('pl', path)).toBe('/pl/wynajem-auta-podgorica-lotnisko')
  })

  it('finds the way back, so the language switcher stays on the page', () => {
    for (const locale of LOCALES) {
      expect(splitLocale(localizedPath(locale, path))).toEqual({ locale, path })
    }
  })
})
