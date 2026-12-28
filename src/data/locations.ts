// Places: where a guest can pick up a car, and how far the main sights are.
// Names and notes are in the dictionaries (src/i18n/dictionaries), keyed by id.

// --- Pick-up points ---------------------------------------------------------
// The ids are used in links (?loc=tivat), so keep them as they are.
// Later: a D1 table `locations` with the id as primary key.

type PickUpPointFields = {
  readonly kind: 'airport' | 'town'
  // IATA code, only for airports (used for display and structured data).
  readonly iataCode?: string
  // Where the point stands on public/images/map/montenegro-coast.svg, in percent of its size.
  readonly onMap: { readonly x: number; readonly y: number }
  // What Google Maps should look for.
  readonly mapName: string
}

const pickUpPointRecords = {
  podgorica: { kind: 'airport', iataCode: 'TGD', onMap: { x: 74.2, y: 46.47 }, mapName: 'Podgorica Airport' },
  tivat: { kind: 'airport', iataCode: 'TIV', onMap: { x: 33.82, y: 39.7 }, mapName: 'Tivat Airport' },
  kotor: { kind: 'town', onMap: { x: 37.5, y: 36.76 }, mapName: 'Kotor' },
  budva: { kind: 'town', onMap: { x: 42.75, y: 58.1 }, mapName: 'Budva' },
  hercegnovi: { kind: 'town', onMap: { x: 19.61, y: 32.65 }, mapName: 'Herceg Novi' },
} satisfies Record<string, PickUpPointFields>

export type PickUpPointId = keyof typeof pickUpPointRecords

export type PickUpPoint = PickUpPointFields & { readonly id: PickUpPointId }

const pickUpPointIds = Object.keys(pickUpPointRecords) as PickUpPointId[]

export const pickUpPoints: readonly PickUpPoint[] = pickUpPointIds.map((id) => ({
  id,
  ...pickUpPointRecords[id],
}))

export function isPickUpPointId(id: string): id is PickUpPointId {
  return Object.hasOwn(pickUpPointRecords, id)
}

export function getPickUpPointById(id: string): PickUpPoint | undefined {
  return pickUpPoints.find((point) => point.id === id)
}

// The point the site suggests until the guest picks another.
export const DEFAULT_PICK_UP_POINT: PickUpPointId = 'podgorica'

export function pickUpPointMapUrl({ mapName }: PickUpPoint): string {
  return `https://www.google.com/maps/search/?${new URLSearchParams({ api: '1', query: `${mapName}, Montenegro` })}`
}

// --- Destinations -----------------------------------------------------------
// Sights shown in the distance table. Kotor and Budva appear both here and as pick-up
// points: here they are places to drive to, so they are a separate list.

export const DESTINATION_IDS = [
  'kotor',
  'budva',
  'sveti-stefan',
  'perast',
  'cetinje',
  'lovcen',
  'virpazar',
  'ostrog',
  'zabljak',
] as const

export type DestinationId = (typeof DESTINATION_IDS)[number]

// Shown before the button "Show all places": two on the coast, two inland.
export const MAIN_DESTINATIONS: readonly DestinationId[] = ['kotor', 'budva', 'ostrog', 'zabljak']

// --- Distances --------------------------------------------------------------
// Approximate, in normal traffic. Stored as numbers; src/i18n/format.ts formats the drive time.
// Later: a D1 table `distances` with (from, to) as the primary key.

// The distance table can start from either airport.
export const DISTANCE_ORIGINS = ['podgorica', 'tivat'] as const satisfies readonly PickUpPointId[]
export type DistanceOrigin = (typeof DISTANCE_ORIGINS)[number]

export type Distance = {
  readonly from: DistanceOrigin
  readonly to: DestinationId
  readonly km: number
  readonly minutes: number
}

export const DEFAULT_DISTANCE_FROM: DistanceOrigin = 'podgorica'

// Calculated with OpenStreetMap routing, compared with the airports' own figures where they
// exist, rounded, and approved by Dusko on 26 December 2026.
// Tivat-Lovcen is the road over Njegusi; the hour is Dusko's own estimate, because the map's
// 40 minutes is too short for the hairpin bends.
export const distances = [
  { from: 'podgorica', to: 'kotor', km: 75, minutes: 95 },
  { from: 'podgorica', to: 'budva', km: 65, minutes: 85 },
  { from: 'podgorica', to: 'sveti-stefan', km: 57, minutes: 75 },
  { from: 'podgorica', to: 'perast', km: 90, minutes: 115 },
  { from: 'podgorica', to: 'cetinje', km: 40, minutes: 45 },
  { from: 'podgorica', to: 'lovcen', km: 60, minutes: 80 },
  { from: 'podgorica', to: 'virpazar', km: 23, minutes: 30 },
  { from: 'podgorica', to: 'ostrog', km: 52, minutes: 75 },
  { from: 'podgorica', to: 'zabljak', km: 130, minutes: 150 },
  { from: 'tivat', to: 'kotor', km: 8, minutes: 15 },
  { from: 'tivat', to: 'budva', km: 20, minutes: 25 },
  { from: 'tivat', to: 'sveti-stefan', km: 28, minutes: 40 },
  { from: 'tivat', to: 'perast', km: 20, minutes: 30 },
  { from: 'tivat', to: 'cetinje', km: 46, minutes: 60 },
  { from: 'tivat', to: 'lovcen', km: 32, minutes: 60 },
  { from: 'tivat', to: 'virpazar', km: 60, minutes: 80 },
  { from: 'tivat', to: 'ostrog', km: 100, minutes: 130 },
  { from: 'tivat', to: 'zabljak', km: 155, minutes: 190 },
] as const satisfies readonly Distance[]

export function getDistancesFrom(from: DistanceOrigin): readonly Distance[] {
  return distances.filter((distance) => distance.from === from)
}

// The table starts from the airport the guest picked. For a town, or before a choice, it
// starts from the default.
export function distanceOriginFor(loc: PickUpPointId | undefined): DistanceOrigin {
  return DISTANCE_ORIGINS.find((origin) => origin === loc) ?? DEFAULT_DISTANCE_FROM
}
