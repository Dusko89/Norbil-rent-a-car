'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { Suspense, useCallback, useId, useRef, useState } from 'react'

import { ChevronIcon, GlobeIcon } from '@/components/icons'
import { LOCALES, localeConfig, localizedPath, splitLocale, type Locale } from '@/i18n/locales'
import { readTrip, tripQuery } from '@/lib/trip'
import styles from './LanguageSwitcher.module.css'
import { useDismiss } from './useDismiss'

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

// Only the trip (valid dates and a known pick-up point) is carried to the other language,
// so nothing else that happens to be in the URL is passed on.
function LanguageLinksWithQuery(props: Props) {
  return <LanguageLinks {...props} query={tripQuery(readTrip(useSearchParams()))} />
}

function LanguageLinks({ current, label, query }: Props & { query: string }) {
  const { path } = splitLocale(usePathname())
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const container = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  useDismiss(open, close, container, button)

  return (
    <div ref={container} className={styles.switcher}>
      <button
        ref={button}
        type="button"
        className={styles.button}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <GlobeIcon className={styles.globe} />
        <span className="visually-hidden">{label}: </span>
        {localeConfig[current].shortName}
        <ChevronIcon />
      </button>
      {/* The links are in the raw HTML also while the panel is closed, so search engines find them. */}
      <nav id={panelId} className={styles.panel} aria-label={label} hidden={!open}>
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
                  {config.nativeName}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
