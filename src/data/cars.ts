// The fleet. Each car is stored by its id, and the id is also its public URL (/cars/<id>).
// Never rename an id: a new car gets a new id once, a removed car returns 404 or redirects.
//
// Later the admin moves this into a Cloudflare D1 table `cars`: one row per car,
// the id as primary key and one column per field below (images become two columns).
//
// Display text (category names, the short note) is not stored here. It lives in
// the dictionaries (src/i18n/dictionaries), keyed by these ids, so each language has its own text.

// `as const` keeps each value as its own literal type, so the unions below are exact
// and can be reused later for validation (for example z.enum(CAR_CLASSES)).
// Replacement rule: a guest always gets the same or a higher class, never a lower one.
// Confirmed order so far: city < compact < estate. Where family and van sit is not decided yet,
// so this list is the display order, not a ranking.
export const CAR_CLASSES = ['city', 'compact', 'estate', 'family', 'van'] as const
export const BODY_TYPES = ['hatchback', 'wagon', 'mpv', 'van'] as const
// There are no electric cars yet, so 'electric' is not a possible value.
export const FUELS = ['petrol', 'diesel'] as const
export const TRANSMISSIONS = ['manual', 'automatic'] as const

export type CarClass = (typeof CAR_CLASSES)[number]
export type BodyType = (typeof BODY_TYPES)[number]
export type Fuel = (typeof FUELS)[number]
export type Transmission = (typeof TRANSMISSIONS)[number]

// What every car must have. There is deliberately no deposit field: no car has a deposit.
// Full coverage always reduces the excess to €0 (FULL_COVERAGE_EXCESS in pricing.ts).
type CarFields = {
  // Brand and model, shown as "<model> or similar". A proper name, so it is not translated.
  readonly model: string
  // Internal only. The model year is never shown publicly.
  readonly year: number
  readonly carClass: CarClass
  readonly bodyType: BodyType
  readonly fuel: Fuel
  readonly transmission: Transmission
  readonly seats: number
  readonly bags: number
  readonly airConditioning: boolean
  // Base price in EUR per day, used when no season or promotion applies. An estimate.
  readonly pricePerDay: number
  // Excess in EUR with the basic cover (CDW). Set per car.
  readonly excess: number
  // Optional full coverage in EUR per day. It reduces the excess to €0.
  readonly fullCoveragePerDay: number
  readonly images: {
    readonly card: string
    // A drawing of the model for the card. Without one the card shows the photo.
    readonly cardIllustration?: string
    readonly hero: string
  }
}

// `satisfies` checks every car against CarFields (a missing field, a typo in a field name
// or a value like 'electric' fails the type check) while keeping the exact keys, so the
// CarId type below knows every id. Object keys are unique, so an id cannot appear twice.
// Key order is the display order.
const carRecords = {
  'volkswagen-up': {
    model: 'Volkswagen up!',
    year: 2013,
    carClass: 'city',
    bodyType: 'hatchback',
    fuel: 'petrol',
    transmission: 'manual',
    seats: 4,
    bags: 1,
    airConditioning: true,
    pricePerDay: 30,
    excess: 600,
    fullCoveragePerDay: 10,
    images: {
      // This temporary photo shows a 3-door up!; ours has 5 doors, as in the drawing.
      card: '/images/webp/card/volkswagen-up.webp',
      cardIllustration: '/images/webp/card/volkswagen-up-illustration.webp',
      hero: '/images/webp/hero/volkswagen-up.webp',
    },
  },
  'renault-clio': {
    model: 'Renault Clio',
    year: 2018,
    carClass: 'compact',
    bodyType: 'hatchback',
    fuel: 'diesel',
    transmission: 'manual',
    seats: 5,
    bags: 2,
    airConditioning: true,
    pricePerDay: 35,
    excess: 600,
    fullCoveragePerDay: 10,
    images: {
      card: '/images/webp/card/renault-clio.webp',
      cardIllustration: '/images/webp/card/renault-clio-illustration.webp',
      hero: '/images/webp/hero/renault-clio.webp',
    },
  },
  'skoda-fabia': {
    model: 'Škoda Fabia Combi',
    year: 2016,
    carClass: 'estate',
    bodyType: 'wagon',
    fuel: 'diesel',
    transmission: 'automatic',
    seats: 5,
    bags: 3,
    airConditioning: true,
    pricePerDay: 40,
    excess: 600,
    fullCoveragePerDay: 10,
    images: {
      card: '/images/webp/card/skoda-fabia.webp',
      cardIllustration: '/images/webp/card/skoda-fabia-illustration.webp',
      hero: '/images/webp/hero/skoda-fabia.webp',
    },
  },
  'skoda-octavia': {
    model: 'Škoda Octavia Combi',
    year: 2018,
    carClass: 'estate',
    bodyType: 'wagon',
    fuel: 'diesel',
    transmission: 'automatic',
    seats: 5,
    bags: 4,
    airConditioning: true,
    pricePerDay: 55,
    excess: 1000,
    fullCoveragePerDay: 15,
    images: {
      card: '/images/webp/card/skoda-octavia.webp',
      cardIllustration: '/images/webp/card/skoda-octavia-illustration.webp',
      hero: '/images/webp/hero/skoda-octavia.webp',
    },
  },
  'volkswagen-touran': {
    model: 'Volkswagen Touran',
    year: 2017,
    carClass: 'family',
    bodyType: 'mpv',
    fuel: 'diesel',
    transmission: 'manual',
    seats: 5,
    bags: 3,
    airConditioning: true,
    pricePerDay: 60,
    excess: 1000,
    fullCoveragePerDay: 15,
    images: {
      card: '/images/webp/card/volkswagen-touran.webp',
      cardIllustration: '/images/webp/card/volkswagen-touran-illustration.webp',
      hero: '/images/webp/hero/volkswagen-touran.webp',
    },
  },
  'mercedes-vito': {
    model: 'Mercedes Vito',
    year: 2017,
    carClass: 'van',
    bodyType: 'van',
    fuel: 'diesel',
    transmission: 'automatic',
    seats: 8,
    bags: 5,
    airConditioning: true,
    pricePerDay: 130,
    excess: 1500,
    fullCoveragePerDay: 20,
    images: {
      card: '/images/webp/card/mercedes-vito.webp',
      cardIllustration: '/images/webp/card/mercedes-vito-illustration.webp',
      hero: '/images/webp/hero/mercedes-vito.webp',
    },
  },
} satisfies Record<string, CarFields>

// The union of all ids: 'volkswagen-up' | 'renault-clio' | ...
export type CarId = keyof typeof carRecords

export type Car = CarFields & { readonly id: CarId }

// Object.keys returns string[], so the cast tells TypeScript these are exactly the CarIds.
const carIds = Object.keys(carRecords) as CarId[]

// All cars as a list of rows, in display order. This is the shape a database table returns.
export const cars: readonly Car[] = carIds.map((id) => ({ id, ...carRecords[id] }))

// True only for a real car id. Object.hasOwn ignores inherited keys,
// so ids like "constructor" or "toString" from a URL are not mistaken for cars.
export function isCarId(id: string): id is CarId {
  return Object.hasOwn(carRecords, id)
}

// Returns undefined for an unknown id, so a page can call notFound() and return a real 404.
export function getCarById(id: string): Car | undefined {
  return cars.find((car) => car.id === id)
}

// The pictures on all car cards. Change to 'photo' to bring the photos back; nothing else changes.
const CARD_PICTURES = 'illustration' as 'illustration' | 'photo'

export type CardPicture = { readonly src: string; readonly kind: 'illustration' | 'photo' }

export function cardPicture({ images }: Pick<Car, 'images'>): CardPicture {
  return CARD_PICTURES === 'illustration' && images.cardIllustration
    ? { src: images.cardIllustration, kind: 'illustration' }
    : { src: images.card, kind: 'photo' }
}
