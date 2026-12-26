// One entry point for page text: getDictionary(locale) returns the dictionary of a language.
// All three are small (about 8 kB together, compressed), so they are imported directly. Client
// components that need text with numbers (the search, the price panel) import it too.

import type { Locale } from './locales'
import type { Dictionary } from './types'
import { en } from './dictionaries/en'
import { no } from './dictionaries/no'
import { pl } from './dictionaries/pl'

const dictionaries: Record<Locale, Dictionary> = { en, no, pl }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}

export type { Dictionary }
