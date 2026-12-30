import { describe, expect, it } from 'vitest'

import { cars } from '@/data/cars'
import nextConfig from '../../next.config'

// The car pages of the old site, as Google knows them. The ids must never change.
const OLD_CAR_PAGES = [
  'volkswagen-up',
  'renault-clio',
  'skoda-fabia',
  'skoda-octavia',
  'volkswagen-touran',
  'mercedes-vito',
]

describe('www', () => {
  it('moves permanently to norbil.me in one step', async () => {
    const [car, page] = (await nextConfig.redirects?.()) ?? []
    const has = [{ type: 'host', value: 'www\\.norbil\\.me' }]
    expect(car).toEqual({ source: '/vozila/:id', has, destination: 'https://norbil.me/cars/:id', statusCode: 301 })
    expect(page).toEqual({ source: '/:path*', has, destination: 'https://norbil.me/:path*', statusCode: 301 })
  })
})

describe('the old /vozila addresses', () => {
  it('move permanently to /cars', async () => {
    expect(await nextConfig.redirects?.()).toContainEqual({
      source: '/vozila/:id',
      destination: '/cars/:id',
      statusCode: 301,
    })
  })

  it('all lead to a car that still exists', () => {
    const ids = cars.map((car) => car.id as string)
    expect(OLD_CAR_PAGES.filter((id) => !ids.includes(id))).toEqual([])
  })
})
