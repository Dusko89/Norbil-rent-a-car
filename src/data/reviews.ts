// Short excerpts from real reviews on our Google profile, translated when the guest wrote in another language.
// Only copy what a guest wrote; "…" marks words left out. Every review here has 5 stars.
// The link to all the originals and the score are in googleRating (company.ts).

import type { Locale } from '@/i18n/locales'

export type GuestReview = {
  // First name and initial, as little as needed to find the review on Google.
  readonly author: string
  readonly quote: Record<Locale, string>
}

export const guestReviews: readonly GuestReview[] = [
  {
    // Original in Swedish.
    author: 'Barez S.',
    quote: {
      en: 'A fantastic experience from start to finish! … You can really tell that they care about their customers and want to give that little bit extra.',
      no: 'En fantastisk opplevelse fra start til slutt! … Det merkes virkelig at de bryr seg om kundene sine og vil gi det lille ekstra.',
      pl: 'Fantastyczne doświadczenie od początku do końca! … Naprawdę widać, że dbają o swoich klientów i chcą dać coś więcej.',
    },
  },
  {
    author: 'Ana P.',
    quote: {
      en: 'Everything was perfect! We rented our car for our last family trip to Montenegro.',
      no: 'Alt var perfekt! Vi leide bil til vår siste familietur til Montenegro.',
      pl: 'Wszystko było idealne! Wynajęliśmy samochód na nasz ostatni rodzinny wyjazd do Czarnogóry.',
    },
  },
  {
    // Original in French.
    author: 'Mychèle',
    quote: {
      en: 'Excellent rental agency, no deposit or card hold. Extremely kind and helpful.',
      no: 'Topp utleiefirma, uten depositum eller reservasjon på kortet. Utrolig hyggelige og hjelpsomme.',
      pl: 'Świetna wypożyczalnia, bez kaucji i bez blokady na karcie. Niezwykle mili i pomocni.',
    },
  },
  {
    // Original in English.
    author: 'Bozidar V.',
    quote: {
      en: 'Trustworthy cars and excellent service with no bad surprises.',
      no: 'Pålitelige biler og utmerket service uten ubehagelige overraskelser.',
      pl: 'Godne zaufania samochody i doskonała obsługa, bez przykrych niespodzianek.',
    },
  },
]
