// The languages of the site. English lives at the root (/), the others under their own prefix.
// Montenegrin and Russian come later: add them here and TypeScript shows every place that needs text.

export const LOCALES = ['en', 'no', 'pl'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

type LocaleConfig = {
  // The value of <html lang>. Norwegian is written in Bokmål, so the language tag is "nb".
  readonly htmlLang: string
  // The URL prefix. English has none.
  readonly prefix: '' | `/${string}`
  // The name of the language in that language, for the language switcher.
  readonly nativeName: string
  // Short label shown in the header.
  readonly shortName: string
}

export const localeConfig: Record<Locale, LocaleConfig> = {
  en: { htmlLang: 'en', prefix: '', nativeName: 'English', shortName: 'EN' },
  no: { htmlLang: 'nb', prefix: '/no', nativeName: 'Norsk', shortName: 'NO' },
  pl: { htmlLang: 'pl', prefix: '/pl', nativeName: 'Polski', shortName: 'PL' },
}

// Builds the URL of a page in a given language: localizedPath('no', '/cars/renault-clio')
// returns '/no/cars/renault-clio', and localizedPath('en', '/') returns '/'.
export function localizedPath(locale: Locale, path: string): string {
  const prefix = localeConfig[locale].prefix
  if (path === '/') return prefix || '/'
  return `${prefix}${path}`
}

// The opposite: which language a URL belongs to, and the path without the prefix.
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  for (const locale of LOCALES) {
    const prefix = localeConfig[locale].prefix
    if (prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`))) {
      return { locale, path: pathname.slice(prefix.length) || '/' }
    }
  }
  return { locale: DEFAULT_LOCALE, path: pathname }
}
