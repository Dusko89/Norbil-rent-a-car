'use client'

import { usePathname } from 'next/navigation'

import { LOCALES, localeConfig, localizedPath, splitLocale, type Locale } from '@/i18n/locales'
import styles from './LanguageSwitcher.module.css'

// The only client part of the header: it reads the current URL so each language link
// keeps the same page (/cars/renault-clio <-> /no/cars/renault-clio).
// Keeping the query parameters (dates, location) comes in Phase 2.
//
// Plain <a> instead of next/link: each language has its own root layout, and Next.js
// does a full page load between root layouts anyway.
export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const { path } = splitLocale(usePathname())

  return (
    <nav className={styles.switcher} aria-label={label}>
      <ul>
        {LOCALES.map((locale) => {
          const config = localeConfig[locale]
          const isCurrent = locale === current
          return (
            <li key={locale}>
              <a
                href={localizedPath(locale, path)}
                hrefLang={config.htmlLang}
                lang={config.htmlLang}
                aria-current={isCurrent ? 'page' : undefined}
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
