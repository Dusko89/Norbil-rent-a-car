import type { Metadata } from 'next'

import { JsonLd } from '@/components/JsonLd'
import { DistanceList } from '@/components/home/DistanceList'
import { QuestionList } from '@/components/home/Faq'
import { CarGrid } from '@/components/home/Fleet'
import { HeroPhoto } from '@/components/home/Hero'
import heroStyles from '@/components/home/Hero.module.css'
import { TripSearch } from '@/components/search/TripSearch'
import { airports, type AirportId } from '@/data/airports'
import { getExtraById } from '@/data/extras'
import { FULL_COVERAGE_EXCESS, MIN_NOTICE_HOURS } from '@/data/pricing'
import { getDictionary } from '@/i18n'
import { airportTexts } from '@/i18n/airportTexts'
import { formatEuro } from '@/i18n/format'
import { LOCALES, localeConfig, localizedPath, type Locale } from '@/i18n/locales'
import { todayInMontenegro } from '@/lib/dates'
import { lowestPricePerDay } from '@/lib/quote'
import { breadcrumbData } from '@/lib/structuredData'
import styles from './AirportPage.module.css'

type Props = { locale: Locale; airportId: AirportId }

export function airportMetadata({ locale, airportId }: Props): Metadata {
  const t = airportTexts[airportId][locale]
  const { path } = airports[airportId]
  return {
    title: t.metaTitle,
    // No price here: Google keeps old descriptions for a while, and prices change by season.
    description: t.metaDescription,
    alternates: {
      canonical: localizedPath(locale, path),
      languages: Object.fromEntries(LOCALES.map((l) => [localeConfig[l].htmlLang, localizedPath(l, path)])),
    },
  }
}

// The page of one airport. The search starts with this airport chosen, and the cars link to
// their pages with it. Everything except the search is server-rendered.
export function AirportPage({ locale, airportId }: Props) {
  const t = airportTexts[airportId][locale]
  const airport = airports[airportId]
  const euro = (amount: number) => formatEuro(locale, amount)
  // Set when the site is built, like every price on these pages.
  const lowestPrice = euro(lowestPricePerDay(todayInMontenegro()))
  const borderFee = euro(getExtraById('border-crossing')?.price ?? 0)

  return (
    <>
      <JsonLd data={breadcrumbData(locale, airport.path, t.linkText)} />
      <section className={heroStyles.hero} aria-labelledby="airport-title">
        <HeroPhoto alt={getDictionary(locale).home.hero.imageAlt} />
        <div className={`wrap ${heroStyles.content}`}>
          <h1 id="airport-title" className={styles.title}>
            {t.title}
          </h1>
          <p className={heroStyles.lede}>{t.lede(lowestPrice)}</p>
          <ul className={heroStyles.trust}>
            {t.trust.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className={`wrap ${heroStyles.search}`}>
          <TripSearch locale={locale} path={airport.path} defaultLoc={airport.id} />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="pick-up-title">
        <div className="wrap">
          <h2 id="pick-up-title">{t.pickUp.title}</h2>
          <ol className={styles.steps}>
            {t.pickUp.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className={styles.pair}>
            <div>
              <h2>{t.deposit.title}</h2>
              <p>{t.deposit.text(euro(FULL_COVERAGE_EXCESS))}</p>
            </div>
            <div>
              <h2>{t.dropOff.title}</h2>
              <p>{t.dropOff.text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* The search scrolls to #fleet, as on the home page. */}
      <section id="fleet" className={styles.section} aria-labelledby="cars-title">
        <div className="wrap">
          <h2 id="cars-title">{t.carsTitle}</h2>
          <CarGrid locale={locale} defaultLoc={airport.id} />
        </div>
      </section>

      <section className={`${styles.section} ${styles.tinted}`} aria-labelledby="roads-title">
        <div className={`wrap ${styles.split}`}>
          <div>
            <h2 id="roads-title">{t.roads.title}</h2>
            <p>{t.roads.text}</p>
          </div>
          <div className={styles.board}>
            <DistanceList locale={locale} from={airport.id} only={airport.destinations} />
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="questions-title">
        <div className={`wrap ${styles.split}`}>
          <h2 id="questions-title">{t.questionsTitle}</h2>
          <QuestionList items={t.questions({ hours: MIN_NOTICE_HOURS, borderFee, price: lowestPrice })} />
        </div>
      </section>
    </>
  )
}
