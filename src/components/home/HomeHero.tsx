import { CardIcon, CheckIcon, GoogleIcon, PlaneIcon, UnlimitedIcon } from '@/components/icons'
import { TripSearch } from '@/components/search/TripSearch'
import { googleRating } from '@/data/company'
import type { Dictionary } from '@/i18n'
import { formatEuro } from '@/i18n/format'
import { localeConfig, type Locale } from '@/i18n/locales'
import { todayInMontenegro } from '@/lib/dates'
import { lowestPricePerDay } from '@/lib/quote'
import { HeroScene } from './HeroScene'
import styles from './HomeHero.module.css'

// The first screen of the home page (Scenic). On a phone the heading, the search and the trust
// points all fit without scrolling.
export function HomeHero({ locale, t }: { locale: Locale; t: Dictionary['home']['hero'] }) {
  const score = googleRating.score.toLocaleString(localeConfig[locale].htmlLang, { minimumFractionDigits: 1 })

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <HeroScene
        eyebrow={t.eyebrow}
        lede={t.lede(formatEuro(locale, lowestPricePerDay(todayInMontenegro())))}
        chooseScene={t.chooseScene}
        seeTheDrive={t.seeTheDrive}
        scenes={t.scenes}
      />
      <div className={`wrap ${styles.search}`} data-trip-search>
        <TripSearch locale={locale} defaultLoc="podgorica" />
        <ul className={styles.trust}>
          <li>
            <a
              className={styles.rating}
              href={googleRating.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.google}>
                <GoogleIcon />
              </span>
              {/* A screen reader hears "Google rating 5.0 out of 5, 16 reviews". */}
              <span className="visually-hidden">{t.ratingBefore} </span>
              <b>{score}</b>
              <span className="visually-hidden"> {t.ratingAfter} </span>
              <span className={styles.star} aria-hidden="true">
                ★
              </span>
              <span className={styles.count}>{t.reviews(googleRating.count)}</span>
            </a>
          </li>
          <li>
            <CheckIcon />
            {t.trust.noDeposit}
          </li>
          <li>
            <PlaneIcon />
            {t.trust.freePickUp}
          </li>
          <li>
            <UnlimitedIcon />
            {t.trust.unlimited}
          </li>
          <li>
            <CardIcon />
            {t.trust.payAtPickUp}
          </li>
        </ul>
      </div>
    </section>
  )
}
