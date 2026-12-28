import { describe, expect, it } from 'vitest'

import { SCENE_IDS, routeMapUrl } from '@/data/scenes'
import { splitMessage } from './postcard'

const upTo = (length: number) => (line: string) => line.length <= length

describe('splitMessage', () => {
  it('keeps a short message on one line', () => {
    expect(splitMessage('Wish you were here!', upTo(40))).toEqual(['Wish you were here!', ''])
  })

  it('moves the words that do not fit to the second line', () => {
    expect(splitMessage('Coffee by the water in Perast', upTo(16))).toEqual(['Coffee by the', 'water in Perast'])
  })

  it('keeps a word that is too long whole', () => {
    expect(splitMessage('Goooooooood', upTo(5))).toEqual(['', 'Goooooooood'])
  })

  it('accepts an empty message', () => {
    expect(splitMessage('   ', upTo(5))).toEqual(['', ''])
  })
})

describe('routeMapUrl', () => {
  it('links every drive to a driving route in Montenegro', () => {
    for (const id of SCENE_IDS) {
      const url = new URL(routeMapUrl(id))
      expect(url.origin + url.pathname).toBe('https://www.google.com/maps/dir/')
      expect(url.searchParams.get('travelmode')).toBe('driving')
      for (const key of ['origin', 'waypoints', 'destination']) {
        expect(url.searchParams.get(key)).toMatch(/\w.*, Montenegro$/)
      }
    }
  })

  it('ends the mountain drive at the car park, not in the lake', () => {
    expect(new URL(routeMapUrl('peaks')).searchParams.get('destination')).toContain('Parking')
  })
})
