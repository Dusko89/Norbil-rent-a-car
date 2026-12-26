import type { Metadata } from 'next'

import { getDictionary } from '@/i18n'
import type { Locale } from '@/i18n/locales'
import { pageAlternates } from '@/lib/seo'
import { Concierge } from './Concierge'
import { Distances } from './Distances'
import { Faq } from './Faq'
import { Fleet } from './Fleet'
import { Hero } from './Hero'
import { Standard } from './Standard'

// absolute: the layout's "%s | NORBIL" does not reach the English home page, which is in the same
// folder as its layout. The description is the site's own, set in the layout.
export function homeMetadata(locale: Locale): Metadata {
  return {
    title: { absolute: `${getDictionary(locale).meta.homeTitle} | NORBIL` },
    alternates: pageAlternates(locale, '/'),
  }
}

// The home page, in the order of the live site. The Electric section is gone: there are no
// electric cars, and the site must not imply otherwise.
export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)

  return (
    <>
      <Hero locale={locale} t={t.home.hero} />
      <Fleet locale={locale} />
      <Distances locale={locale} />
      <Standard t={t.home.standard} />
      <Concierge t={t.home.concierge} />
      <Faq locale={locale} />
    </>
  )
}
