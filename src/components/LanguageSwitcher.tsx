'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

import { LOCALES, localeConfig, localizedPath, splitLocale, type Locale } from '@/i18n/locales'
import styles from './LanguageSwitcher.module.css'

// The search parameters a guest has chosen (dates and pick-up point). Only these are carried to
// the other language: a whitelist, so nothing else that happens to be in the URL is passed on.
const KEPT_PARAMS = ['from', 'to', 'loc'] as const

type Props = { current: Locale; label: string }

// The only client part of the header. Each language link points to the same page in that
// language and keeps the dates and location:
//   /cars/renault-clio?from=2027-06-01&loc=tivat  ->  /no/leiebil/renault-clio?from=2027-06-01&loc=tivat
//
// Plain <a> instead of next/link: each language has its own root layout, and Next.js does a full
// page load between root layouts anyway.
export function LanguageSwitcher(props: Props) {
  // useSearchParams cannot be known when the page is prerendered at build time. Suspense lets the
  // links without parameters go into the raw HTML; the browser then swaps in the version with them.
  return (
    <Suspense fallback={<LanguageLinks {...props} query="" />}>
      <LanguageLinksWithQuery {...props} />
    </Suspense>
  )
}

function LanguageLinksWithQuery(props: Props) {
  const searchParams = useSearchParams()
  const kept = new URLSearchParams()
  for (const name of KEPT_PARAMS) {
    const value = searchParams.get(name)
    if (value) kept.set(name, value)
  }
  const query = kept.toString()
  return <LanguageLinks {...props} query={query ? `?${query}` : ''} />
}

function LanguageLinks({ current, label, query }: Props & { query: string }) {
  const { path } = splitLocale(usePathname())

  return (
    <nav className={styles.switcher} aria-label={label}>
      <ul>
        {LOCALES.map((locale) => {
          const config = localeConfig[locale]
          return (
            <li key={locale}>
              <a
                href={`${localizedPath(locale, path)}${query}`}
                hrefLang={config.htmlLang}
                lang={config.htmlLang}
                aria-current={locale === current ? 'page' : undefined}
              >
                {config.shortName}
                {/* Screen readers hear "EN English"; the visible label stays part of the name. */}
                <span className="visually-hidden"> {config.nativeName}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
