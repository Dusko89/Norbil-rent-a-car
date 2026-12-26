import { describe, expect, it } from 'vitest'

import sitemap from '@/app/sitemap'
import { cars } from '@/data/cars'
import { pageAlternates, pageMetadata } from './seo'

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

describe('pageMetadata', () => {
  it('shows the same title and description in Google and in a shared link', () => {
    const meta = pageMetadata({ locale: 'pl', path: '/', title: 'Tytuł', description: 'Opis' })
    expect(meta.title).toEqual({ absolute: 'Tytuł | NORBIL' })
    expect(meta.openGraph).toMatchObject({
      title: 'Tytuł | NORBIL',
      description: 'Opis',
      url: 'https://norbil.me/pl',
      locale: 'pl_PL',
      images: [{ url: 'https://norbil.me/og-image.jpg', width: 1200, height: 630 }],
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
