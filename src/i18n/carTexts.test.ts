import { describe, expect, it } from 'vitest'

import { carMetadata } from '@/components/CarDetail'
import { cars } from '@/data/cars'
import { LOCALES } from './locales'

describe('car pages in Google', () => {
  const pages = LOCALES.flatMap((locale) => cars.map((car) => carMetadata(locale, car.id)))

  it('have a title and description that fit the search results', () => {
    for (const page of pages) {
      const title = (page.title as { absolute: string }).absolute
      expect(title.length, title).toBeLessThanOrEqual(62)
      expect(page.description?.length, page.description ?? '').toBeGreaterThanOrEqual(70)
      expect(page.description?.length, page.description ?? '').toBeLessThanOrEqual(175)
    }
  })

  it('show no price: Google keeps old texts, and prices change by season', () => {
    for (const page of pages) expect(page.description).not.toContain('€')
  })
})
