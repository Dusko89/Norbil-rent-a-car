// The three illustrated drives in the home page hero. Texts live in the dictionaries.
// Each picture shows a model from the fleet; the colour may differ from the real car.

import type { CarId } from './cars'

export const SCENE_IDS = ['coast', 'lake', 'peaks'] as const
export type SceneId = (typeof SCENE_IDS)[number]

export const DEFAULT_SCENE: SceneId = 'coast'

// Choosing this scene turns the whole home page to the night palette.
export const NIGHT_SCENE: SceneId = 'peaks'

// The car in each picture; its card in the fleet is marked as our pick for that landscape.
export const SCENE_CAR: Readonly<Record<SceneId, CarId>> = {
  coast: 'renault-clio',
  lake: 'volkswagen-up',
  peaks: 'skoda-octavia',
}

// The drive on the back of each postcard. Place names are the same in every language.
export const SCENE_STOPS: Readonly<Record<SceneId, readonly [string, string, string]>> = {
  coast: ['Tivat', 'Kotor', 'Perast'],
  lake: ['Podgorica', 'Pavlova Strana', 'Rijeka Crnojevića'],
  peaks: ['Nikšić', 'Žabljak', 'Crno jezero'],
}

// Google Maps finds the lake itself, where nobody can drive, so the route ends at its car park.
const MAP_NAMES: Readonly<Record<string, string>> = { 'Crno jezero': 'Parking Crno jezero Žabljak' }

export function routeMapUrl(id: SceneId): string {
  const [origin, waypoints, destination] = SCENE_STOPS[id].map((stop) => `${MAP_NAMES[stop] ?? stop}, Montenegro`)
  const query = new URLSearchParams({
    api: '1',
    origin: origin ?? '',
    waypoints: waypoints ?? '',
    destination: destination ?? '',
    travelmode: 'driving',
  })
  return `https://www.google.com/maps/dir/?${query}`
}

const WIDTHS = [800, 1280, 1920] as const

// The drawings on top of the airport pages, stored next to the three scenes.
export type AirportPicture = 'tara' | 'sveti-stefan'

export function scenePicture(id: SceneId | AirportPicture) {
  return {
    src: `/images/scenes/${id}-1280.webp`,
    srcSet: WIDTHS.map((width) => `/images/scenes/${id}-${width}.webp ${width}w`).join(', '),
    sizes: '100vw',
    width: 1920,
    height: 819,
  }
}
