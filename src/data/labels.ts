// English display text for the data, keyed by the ids and values in the data files.
// Phase 2 replaces this with one dictionary per language (EN, NO, PL).
//
// Each map is a Record over a union type, so a missing or misspelled key fails the type
// check: adding a car without a note, or a new extra without a name, does not compile.

import type { Car, CarClass, CarId, Fuel, Transmission } from './cars'
import type { ExtraId } from './extras'
import type { DestinationId, PickUpPointId } from './locations'

export const carClassLabels: Record<CarClass, string> = {
  city: 'City',
  compact: 'Compact',
  estate: 'Estate',
  family: 'Family',
  van: 'Van',
}

export const transmissionLabels: Record<Transmission, string> = {
  automatic: 'Automatic',
  manual: 'Manual',
}

export const fuelLabels: Record<Fuel, string> = {
  petrol: 'Petrol',
  diesel: 'Diesel',
}

export const carNotes: Record<CarId, string> = {
  'volkswagen-up': 'The narrow one. Old-town lanes, and parking in Budva in August.',
  'renault-clio': 'Cheapest to run. A fortnight on the coast without watching the fuel gauge.',
  'skoda-fabia': 'Small enough for the coast, and it swallows luggage.',
  'skoda-octavia': 'The comfortable one. Long days on the highway and the climb to Durmitor.',
  'volkswagen-touran': 'Room for the whole family and the luggage that comes with them.',
  'mercedes-vito': 'For larger families with more luggage.',
}

export const extraLabels: Record<ExtraId, string> = {
  'additional-driver': 'Additional driver',
  'child-seat': 'Child seat',
  'border-crossing': 'Border crossing',
}

export const pickUpPointLabels: Record<PickUpPointId, string> = {
  podgorica: 'Podgorica Airport (TGD)',
  tivat: 'Tivat Airport (TIV)',
  kotor: 'Kotor',
  budva: 'Budva',
  hercegnovi: 'Herceg Novi',
}

export const destinationLabels: Record<DestinationId, { name: string; note: string }> = {
  kotor: { name: 'Kotor', note: 'Old town, UNESCO bay' },
  budva: { name: 'Budva', note: 'Beaches, old town' },
  'sveti-stefan': { name: 'Sveti Stefan', note: 'The island village' },
  perast: { name: 'Perast', note: 'Stone town, two islets' },
  cetinje: { name: 'Cetinje', note: 'The old royal capital' },
  lovcen: { name: 'Lovćen', note: 'Njegoš mausoleum, 461 steps' },
  virpazar: { name: 'Virpazar', note: 'Skadar lake boats' },
  ostrog: { name: 'Ostrog', note: 'Monastery in the cliff' },
  zabljak: { name: 'Žabljak', note: 'Durmitor, Tara canyon' },
}

// Every car is shown as a model "or similar", never with its year.
export function formatCarName(car: Pick<Car, 'model'>): string {
  return `${car.model} or similar`
}

// 25 -> "25 min", 60 -> "1 h", 90 -> "1 h 30" (the format of the live site).
export function formatDriveTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest === 0 ? `${hours} h` : `${hours} h ${rest}`
}
