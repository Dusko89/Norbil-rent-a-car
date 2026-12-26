// The addresses search engines get: canonical, language versions (hreflang) and the sitemap.
// They are always full norbil.me addresses, also on a test copy of the site.

import { airports } from '@/data/airports'
import { cars } from '@/data/cars'
import { company } from '@/data/company'
import { DEFAULT_LOCALE, LOCALES, localeConfig, localizedPath, type Locale } from '@/i18n/locales'

export function absoluteUrl(path: string): string {
  return path === '/' ? `${company.url}/` : `${company.url}${path}`
}

// For a page that is translated into every language. path is its English path.
// x-default is the version for guests whose language the site does not have.
export function pageAlternates(locale: Locale, path: string) {
  const url = (l: Locale) => absoluteUrl(localizedPath(l, path))
  return {
    canonical: url(locale),
    languages: {
      ...Object.fromEntries(LOCALES.map((l) => [localeConfig[l].htmlLang, url(l)])),
      'x-default': url(DEFAULT_LOCALE),
    },
  }
}

// English paths of all pages in the sitemap. A new car or airport is added by its data.
export const translatedPaths: readonly string[] = [
  '/',
  ...Object.values(airports).map((airport) => airport.path),
  ...cars.map((car) => `/cars/${car.id}`),
]

// The same English text at every language address, so only the English address is listed.
export const englishOnlyPaths: readonly string[] = ['/terms', '/privacy']
