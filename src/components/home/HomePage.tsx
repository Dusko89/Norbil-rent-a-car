import type { Metadata } from 'next'

import { getDictionary } from '@/i18n'
import type { Locale } from '@/i18n/locales'
import { pageMetadata } from '@/lib/seo'
import { Concierge } from './Concierge'
import { Distances } from './Distances'
import { Faq } from './Faq'
import { Fleet } from './Fleet'
import { HomeHero } from './HomeHero'
import { Hosts } from './Hosts'
import { PickUpPoints } from './PickUpPoints'
import { Postcards } from './Postcards'
import { Reviews } from './Reviews'
import { SceneProvider } from './SceneProvider'
import { Standard } from './Standard'

export function homeMetadata(locale: Locale): Metadata {
  const { homeTitle, siteDescription } = getDictionary(locale).meta
  return pageMetadata({ locale, path: '/', title: homeTitle, description: siteDescription })
}

// The home page, in the order agreed for the Scenic design. The Electric section is gone: there are no
// electric cars, and the site must not imply otherwise.
export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)

  return (
    <SceneProvider>
      <HomeHero locale={locale} t={t.home.hero} />
      <Fleet locale={locale} />
      <Reviews locale={locale} />
      <Concierge t={t.home.concierge} />
      <Postcards locale={locale} />
      <PickUpPoints locale={locale} />
      <Distances locale={locale} />
      <Standard t={t.home.standard} />
      <Faq locale={locale} />
      <Hosts t={t.home.hosts} />
    </SceneProvider>
  )
}
