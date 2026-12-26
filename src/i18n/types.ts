// The shape of a dictionary. Every language file must match it exactly, so a missing or
// misspelled key fails the type check, and `next build` stops (it runs the type check).
//
// The maps keyed by data ids (Record<CarId, string> and so on) also fail when a car,
// an extra or a place is added to the data without text in every language.

import type { CarClass, CarId, Fuel, Transmission } from '@/data/cars'
import type { ExtraId } from '@/data/extras'
import type { DestinationId, PickUpPointId } from '@/data/locations'

export type Dictionary = {
  readonly meta: {
    readonly siteDescription: string
  }
  readonly a11y: {
    readonly skipToContent: string
    readonly mainNav: string
    readonly language: string
    readonly homeLabel: string
  }
  readonly nav: {
    readonly cars: string
    readonly contact: string
    readonly whatsapp: string
  }
  readonly footer: {
    readonly contact: string
    readonly company: string
    readonly phoneNorwegian: string
    readonly taxId: string
    readonly registrationNumber: string
    readonly country: string
    readonly terms: string
    readonly privacy: string
  }
  readonly legal: {
    // Shown above Terms and Privacy on the language versions while those texts are only in
    // English. null on the English site.
    readonly englishOnlyNote: string | null
  }
  readonly car: {
    readonly orSimilar: string
    readonly fromPerDay: (price: string) => string
    readonly priceIsEstimate: string
    readonly seats: string
    readonly bags: string
    readonly transmission: string
    readonly fuel: string
  }
  readonly home: {
    readonly carsHeading: string
  }
  readonly notFound: {
    readonly title: string
    readonly text: string
    readonly backHome: string
  }
  // Display text for the values stored in the data files.
  readonly carClasses: Record<CarClass, string>
  readonly transmissions: Record<Transmission, string>
  readonly fuels: Record<Fuel, string>
  readonly carNotes: Record<CarId, string>
  readonly extras: Record<ExtraId, string>
  readonly pickUpPoints: Record<PickUpPointId, string>
  readonly destinations: Record<DestinationId, { readonly name: string; readonly note: string }>
}
