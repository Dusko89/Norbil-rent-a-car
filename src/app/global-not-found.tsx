import type { Metadata } from 'next'

import '@/styles/tokens.css'
import '@/styles/global.css'
import { dmSans, manrope } from '@/app/fonts'
import { LOCALES, localeConfig, localizedPath } from '@/i18n/locales'
import { getDictionary } from '@/i18n'
import { icons } from '@/lib/seo'

// The 404 page for URLs that match no route at all. The site has three root layouts
// (EN, NO, PL), so there is no single layout to build a 404 from; this file brings its own.
//
// It is rendered on every unknown URL (bots try many), so it is kept small on purpose:
// no header, footer or client JavaScript, which keeps CPU time per request low on the
// Cloudflare free plan. It returns a real 404 status, and Next.js adds noindex.
export const metadata: Metadata = {
  title: 'Page not found | NORBIL',
  icons,
}

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${manrope.variable} ${dmSans.variable}`}>
      <body>
        <main className="wrap" style={{ paddingBlock: 'var(--sp-8)', display: 'grid', gap: 'var(--sp-5)' }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a static SVG, no optimisation needed */}
          <img src="/brand/norbil-dark.svg" alt="NORBIL" width={150} height={36} />
          {LOCALES.map((locale, index) => {
            // One h1 for the page (English); the other languages are h2 under it.
            const Heading = index === 0 ? 'h1' : 'h2'
            return (
              <section key={locale} lang={localeConfig[locale].htmlLang}>
                <Heading style={{ fontSize: 'var(--t-h3)' }}>{getDictionary(locale).notFound.title}</Heading>
                <p>
                  <a href={localizedPath(locale, '/')}>{getDictionary(locale).notFound.backHome}</a>
                </p>
              </section>
            )
          })}
        </main>
      </body>
    </html>
  )
}
