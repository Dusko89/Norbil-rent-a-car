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

const WIDTHS = [800, 1280, 1920] as const

export function scenePicture(id: SceneId) {
  return {
    src: `/images/scenes/${id}-1280.webp`,
    srcSet: WIDTHS.map((width) => `/images/scenes/${id}-${width}.webp ${width}w`).join(', '),
    sizes: '100vw',
    width: 1920,
    height: 819,
  }
}
