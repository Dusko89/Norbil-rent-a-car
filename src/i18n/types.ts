// The shape of a dictionary. Every language file must match it exactly, so a missing or
// misspelled key fails the type check, and `next build` stops (it runs the type check).
//
// The maps keyed by data ids (Record<CarId, string> and so on) also fail when a car,
// an extra or a place is added to the data without text in every language.

import type { SceneId } from '@/data/scenes'
import type { CarClass, CarId, Fuel, Transmission } from '@/data/cars'
import type { ExtraId } from '@/data/extras'
import type { DestinationId, DistanceOrigin, PickUpPointId } from '@/data/locations'

type TextItem = { readonly title: string; readonly text: string }
type QuestionAnswer = { readonly q: string; readonly a: string }

export type Dictionary = {
  readonly meta: {
    // The home page in Google. The other pages have their own title.
    readonly homeTitle: string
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
    readonly concierge: string
    readonly trips: string
    readonly pickUp: string
    readonly faq: string
    readonly contact: string
    readonly whatsapp: string
    readonly menu: string
  }
  // The floating contact button and its panel.
  readonly contactPanel: {
    readonly open: string
    readonly call: string
    readonly callNorwegian: string
    readonly email: string
    // Pre-filled text for WhatsApp and the email subject; no personal data.
    readonly whatsappMessage: string
    readonly emailSubject: string
  }
  readonly footer: {
    readonly contact: string
    readonly phoneNorwegian: string
    readonly taxId: string
    readonly registrationNumber: string
    readonly country: string
    readonly terms: string
    readonly privacy: string
    readonly reviewOnGoogle: string
  }
  readonly legal: {
    // Shown above Terms and Privacy on the language versions while those texts are only in
    // English. null on the English site.
    readonly englishOnlyNote: string | null
  }
  readonly car: {
    readonly orSimilar: string
    readonly from: string
    readonly perDay: string
    readonly noDeposit: string
    readonly view: string
    // Follows a total: "€245 for 7 days".
    readonly totalForDays: (days: number) => string
    readonly fromPerDay: (price: string) => string
    readonly priceIsEstimate: string
    readonly seats: string
    readonly bags: string
    readonly transmission: string
    readonly fuel: string
    // "4 seats", "1 bag": counts need each language's plural rules.
    readonly seatsCount: (count: number) => string
    readonly bagsCount: (count: number) => string
  }
  readonly search: {
    readonly title: string
    readonly location: string
    readonly locationPlaceholder: string
    readonly from: string
    readonly to: string
    readonly datePlaceholder: string
    readonly submit: string
    readonly errors: {
      readonly location: string
      readonly from: string
      readonly to: string
      readonly fromInPast: string
      readonly returnBeforePickup: string
      readonly tooShort: (days: number) => string
      readonly tooLong: (days: number) => string
    }
    readonly result: (days: number, place: string) => string
  }
  readonly pricePanel: {
    readonly title: string
    readonly cover: string
    readonly options: string
    readonly chooseDates: string
    readonly rental: (days: number) => string
    readonly regularPrice: string
    readonly total: string
    readonly excess: string
    readonly nothingNow: string
  }
  readonly request: {
    readonly title: string
    readonly intro: string
    readonly optional: string
    readonly fromTime: string
    readonly toTime: string
    readonly chooseTime: string
    // Heading for 00:00-07:30, at the end of the time list.
    readonly earlyMorning: string
    readonly graceNote: string
    // Shown with the WhatsApp link when the pick-up is less than MIN_NOTICE_HOURS away.
    readonly tooSoonHelp: (hours: number) => string
    readonly name: string
    readonly email: string
    readonly phone: string
    readonly flight: string
    readonly message: string
    // One sentence with two links in it.
    // What a guest gets if the car has to change; the same rule as in section 5 of the Terms.
    readonly beforeTitle: string
    readonly beforeText: string
    readonly consent: {
      readonly before: string
      readonly privacy: string
      readonly between: string
      readonly terms: string
      readonly after: string
    }
    // Shown only when Turnstile asks the guest to tick its box.
    readonly securityCheck: string
    readonly submit: string
    readonly sending: string
    readonly note: string
    readonly failed: string
    readonly sentTitle: string
    readonly sentNotConfirmed: string
    readonly sentText: string
    readonly whatsapp: string
    // trip is "1–8 Jun 2027, Kotor", or undefined before the guest chooses dates.
    readonly whatsappMessage: (car: string, trip: string | undefined) => string
    readonly errors: {
      readonly name: string
      readonly email: string
      readonly emailInvalid: string
      readonly phone: string
      readonly phoneInvalid: string
      readonly consent: string
      readonly fromTime: string
      readonly toTime: string
      readonly tooSoon: (hours: number) => string
      readonly tooLong: string
      readonly invalid: string
    }
  }
  readonly carPage: {
    readonly metaTitle: (car: string) => string
    readonly metaDescription: (note: string) => string
    readonly backToCars: string
    readonly includedTitle: string
    readonly included: readonly string[]
    readonly goodToKnowTitle: string
    readonly deposit: string
    readonly depositMeaning: string
    readonly excess: string
    readonly excessMeaning: string
    readonly fuel: string
    readonly fuelPolicy: string
    readonly driver: string
    readonly driverRule: string
    readonly payment: string
    readonly paymentRule: string
    readonly basicCover: string
    readonly fullCoverage: string
    readonly coverageIncludes: string
    readonly coverageExcludes: (lostKeyFee: string) => string
    readonly perDay: (price: string) => string
    readonly perRental: (price: string) => string
  }
  readonly home: {
    readonly hero: {
      readonly eyebrow: string
      readonly lede: (price: string) => string
      readonly trust: Readonly<Record<'noDeposit' | 'freePickUp' | 'unlimited' | 'payAtPickUp', string>>
      readonly reviews: (count: number) => string
      // Read around the score, for screen readers only.
      readonly ratingBefore: string
      readonly ratingAfter: string
      readonly chooseScene: string
      readonly seeTheDrive: string
      // `marked` is the last word of the heading, the one with the brush stroke under it.
      readonly scenes: Readonly<
        Record<
          SceneId,
          {
            readonly label: string
            readonly place: string
            readonly title: { readonly start: string; readonly marked: string }
            readonly alt: string
          }
        >
      >
      // The photo on the airport pages.
    }
    readonly fleet: {
      readonly eyebrow: string
      readonly title: string
      readonly lede: string
      readonly partnerText: string
      readonly filters: {
        readonly gearbox: string
        readonly all: string
        readonly seats: string
        readonly anySeats: string
        readonly seatsFrom: (count: number) => string
        readonly shown: (count: number) => string
        readonly empty: string
        readonly clear: string
      }
      readonly pick: Readonly<Record<SceneId, string>>
      readonly askWhatsApp: string
      readonly whatsappMessage: string
    }
    readonly pickUp: {
      readonly title: string
      readonly lede: string
      readonly button: string
      readonly sea: string
      readonly lake: string
    }
    readonly distances: {
      readonly more: string
      readonly fewer: string
      readonly eyebrow: string
      readonly title: string
      readonly lede: string
      // Names the two buttons that choose the airport, for screen readers.
      readonly chooseAirport: string
      readonly from: Readonly<Record<DistanceOrigin, string>>
      readonly distance: string
      readonly drive: string
      // The warning about summer traffic, shown more strongly than the footnote.
      readonly season: string
      readonly footnote: string
    }
    readonly standard: {
      readonly eyebrow: string
      readonly title: string
      readonly lede: string
      readonly items: readonly [TextItem, TextItem, TextItem, TextItem]
    }
    readonly reviews: {
      readonly title: string
      readonly all: (count: number) => string
      readonly stars: string
      readonly note: string
      readonly previous: string
      readonly next: string
    }
    readonly concierge: {
      readonly eyebrow: string
      readonly title: string
      readonly pictureAlt: string
      readonly chooseTopic: string
      // What the guest can ask for. The first one is shown when the page opens.
      readonly topics: readonly {
        readonly label: string
        readonly note: string
        readonly whatsappMessage: string
      }[]
      readonly button: string
      readonly terms: string
      readonly contactNote: string
      readonly signature: string
    }
    readonly postcards: {
      readonly eyebrow: string
      readonly title: string
      readonly country: string
      readonly drives: Readonly<
        Record<SceneId, { readonly title: string; readonly text: string; readonly carReason: string }>
      >
      readonly openMap: string
      readonly write: string
      readonly message: string
      readonly greeting: string
      readonly save: string
      readonly close: string
      readonly failed: string
    }
    readonly hosts: {
      readonly eyebrow: string
      readonly title: string
      readonly pictureAlt: string
      readonly paragraphs: readonly string[]
      readonly button: string
      readonly whatsappMessage: string
    }
    readonly faq: {
      readonly more: string
      readonly fewer: string
      readonly eyebrow: string
      readonly title: string
      readonly border: { readonly q: string; readonly a: (fee: string) => string }
      readonly deposit: QuestionAnswer
      // The excess range comes from the car data, so the answer stays true when prices change.
      readonly excess: { readonly q: string; readonly a: (min: string, max: string) => string }
      readonly licence: QuestionAnswer
      readonly payment: QuestionAnswer
      readonly cancel: QuestionAnswer
      readonly damage: { readonly q: string; readonly a: (phone: string, maxReportFee: string) => string }
      readonly night: QuestionAnswer
      readonly returnElsewhere: QuestionAnswer
      readonly minimum: { readonly q: string; readonly a: (days: number) => string }
      readonly fuel: QuestionAnswer
      readonly route: QuestionAnswer
    }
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
