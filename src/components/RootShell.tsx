import type { ReactNode } from 'react'

import '@/styles/tokens.css'
import '@/styles/global.css'
import { caveat, dmSans, manrope } from '@/app/fonts'
import { ContactButton } from '@/components/ContactButton'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { JsonLd } from '@/components/JsonLd'
import { localeConfig, type Locale } from '@/i18n/locales'
import { getDictionary } from '@/i18n'
import { companyData } from '@/lib/structuredData'

// The <html> and <body> shared by the three root layouts (EN, NO, PL).
// Each language has its own root layout so <html lang> is correct in the raw HTML,
// without reading the URL on the server.
export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      lang={localeConfig[locale].htmlLang}
      className={`${manrope.variable} ${dmSans.variable} ${caveat.variable}`}
    >
      <body>
        <JsonLd data={companyData(locale)} />
        <a className="skip-link" href="#main">
          {getDictionary(locale).a11y.skipToContent}
        </a>
        <Header locale={locale} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale} />
        <ContactButton t={getDictionary(locale).contactPanel} />
      </body>
    </html>
  )
}
