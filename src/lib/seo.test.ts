import { describe, expect, it } from 'vitest'

import sitemap from '@/app/sitemap'
import { cars } from '@/data/cars'
import { pageAlternates } from './seo'

describe('pageAlternates', () => {
  it('gives every language its full address, and English to everyone else', () => {
    expect(pageAlternates('no', '/cars/renault-clio')).toEqual({
      canonical: 'https://norbil.me/no/leiebil/renault-clio',
      languages: {
        en: 'https://norbil.me/cars/renault-clio',
        nb: 'https://norbil.me/no/leiebil/renault-clio',
        pl: 'https://norbil.me/pl/samochody/renault-clio',
        'x-default': 'https://norbil.me/cars/renault-clio',
      },
    })
  })
})

describe('the sitemap', () => {
  const urls = sitemap().map((entry) => entry.url)

  it('lists every car in every language', () => {
    for (const car of cars) {
      expect(urls).toContain(`https://norbil.me/cars/${car.id}`)
      expect(urls).toContain(`https://norbil.me/no/leiebil/${car.id}`)
      expect(urls).toContain(`https://norbil.me/pl/samochody/${car.id}`)
    }
  })

  it('lists each address once and none of the old ones', () => {
    expect(new Set(urls).size).toBe(urls.length)
    expect(urls.filter((url) => url.includes('/vozila/'))).toEqual([])
  })

  it('lists the legal pages only in English, the version search engines index', () => {
    expect(urls).toContain('https://norbil.me/terms')
    expect(urls).not.toContain('https://norbil.me/no/vilkar')
  })
})
