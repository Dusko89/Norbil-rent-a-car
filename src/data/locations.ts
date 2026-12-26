// Places: where a guest can pick up a car, and how far the main sights are.
// Names and notes are in the dictionaries (src/i18n/dictionaries), keyed by id.

// --- Pick-up points ---------------------------------------------------------
// The ids are used in links (?loc=tivat), so keep them as they are.
// Later: a D1 table `locations` with the id as primary key.

type PickUpPointFields = {
  readonly kind: 'airport' | 'town'
  // IATA code, only for airports (used for display and structured data).
  readonly iataCode?: string
}

const pickUpPointRecords = {
  podgorica: { kind: 'airport', iataCode: 'TGD' },
  tivat: { kind: 'airport', iataCode: 'TIV' },
  kotor: { kind: 'town' },
  budva: { kind: 'town' },
  hercegnovi: { kind: 'town' },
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

// --- Distances --------------------------------------------------------------
// Approximate, in normal traffic. Stored as numbers; src/i18n/format.ts formats the drive time.
// Later: a D1 table `distances` with (from, to) as the primary key.

export type Distance = {
  readonly from: PickUpPointId
  readonly to: DestinationId
  readonly km: number
  readonly minutes: number
}

// The distance table has a Podgorica / Tivat switch. Podgorica is the default;
// Tivat is highlighted for guests from Scandinavia, who usually fly into Tivat.
export const DEFAULT_DISTANCE_FROM: PickUpPointId = 'podgorica'

// Copied from the live site, which lists distances from Tivat airport only.
// TODO(Dusko): distances from Podgorica airport, taken from public maps and checked
// by Dusko before they go live. Until then the switch shows Tivat only.
export const distances = [
  { from: 'tivat', to: 'kotor', km: 20, minutes: 30 },
  { from: 'tivat', to: 'budva', km: 20, minutes: 25 },
  { from: 'tivat', to: 'sveti-stefan', km: 28, minutes: 35 },
  { from: 'tivat', to: 'perast', km: 35, minutes: 45 },
  { from: 'tivat', to: 'cetinje', km: 50, minutes: 60 },
  { from: 'tivat', to: 'lovcen', km: 62, minutes: 90 },
  { from: 'tivat', to: 'virpazar', km: 65, minutes: 70 },
  { from: 'tivat', to: 'ostrog', km: 110, minutes: 120 },
  { from: 'tivat', to: 'zabljak', km: 170, minutes: 180 },
] as const satisfies readonly Distance[]

export function getDistancesFrom(from: PickUpPointId): readonly Distance[] {
  return distances.filter((distance) => distance.from === from)
}
