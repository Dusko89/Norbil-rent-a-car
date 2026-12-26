// What search engines and shared links get. Addresses: canonical, language versions (hreflang) and the sitemap.
// They are always full norbil.me addresses, also on a test copy of the site.

import type { Metadata } from 'next'

import { airports } from '@/data/airports'
import { cars } from '@/data/cars'
import { company } from '@/data/company'
import { getDictionary } from '@/i18n'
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

// For the three root layouts. The pages set their own title; the description is the site's own.
export function siteMetadata(locale: Locale): Metadata {
  return {
    title: { default: 'NORBIL', template: '%s | NORBIL' },
    description: getDictionary(locale).meta.siteDescription,
    icons,
  }
}

// The .ico is for old browsers and for tools that ask for /favicon.ico without reading the page.
export const icons = {
  icon: [
    { url: '/favicon.ico', sizes: '48x48' },
    { url: '/favicon.svg', type: 'image/svg+xml' },
  ],
  apple: '/apple-touch-icon.png',
} satisfies Metadata['icons']

type PageText = { locale: Locale; path: string; title: string; description: string }

// For a page that is translated into every language.
export function pageMetadata({ locale, path, title, description }: PageText): Metadata {
  const alternates = pageAlternates(locale, path)
  return {
    ...textMetadata({ locale, title, description, url: alternates.canonical }),
    alternates,
  }
}

// The title and description, for Google and for a link shared on WhatsApp or Facebook.
// The title is absolute because a layout's "%s | NORBIL" does not reach a page in its own folder.
export function textMetadata(page: { locale: Locale; title: string; description: string; url: string }) {
  const title = `${page.title} | NORBIL`
  return {
    title: { absolute: title },
    description: page.description,
    openGraph: {
      type: 'website',
      siteName: 'NORBIL',
      locale: OPEN_GRAPH_LOCALE[page.locale],
      title,
      description: page.description,
      url: page.url,
      images: [{ url: absoluteUrl('/og-image.jpg'), width: 1200, height: 630, alt: `NORBIL. ${company.signature}` }],
    },
    twitter: { card: 'summary_large_image' },
  } satisfies Metadata
}

const OPEN_GRAPH_LOCALE: Record<Locale, string> = { en: 'en_GB', no: 'nb_NO', pl: 'pl_PL' }

// English paths of all pages in the sitemap. A new car or airport is added by its data.
export const translatedPaths: readonly string[] = [
  '/',
  ...Object.values(airports).map((airport) => airport.path),
  ...cars.map((car) => `/cars/${car.id}`),
]

// The same English text at every language address, so only the English address is listed.
export const englishOnlyPaths: readonly string[] = ['/terms', '/privacy']
