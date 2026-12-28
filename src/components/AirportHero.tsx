import { CheckIcon, PinIcon, PlaneIcon } from '@/components/icons'
import { TripSearch } from '@/components/search/TripSearch'
import type { Airport } from '@/data/airports'
import { scenePicture } from '@/data/scenes'
import type { AirportText } from '@/i18n/airportTexts'
import type { Locale } from '@/i18n/locales'
import styles from './AirportHero.module.css'

type Props = { locale: Locale; airport: Airport; t: AirportText; price: string }

// The first screen of an airport page, laid out like the home page but with one still drawing.
export function AirportHero({ locale, airport, t, price }: Props) {
  return (
    <section aria-labelledby="airport-title">
      <div className={styles.scene}>
        <div className={`wrap ${styles.copy}`}>
          <h1 id="airport-title" className={styles.title}>
            {t.title}
          </h1>
          <p className={styles.lede}>{t.lede(price)}</p>
        </div>
        <div className={styles.picture}>
          {/* eslint-disable-next-line @next/next/no-img-element -- sized copies are made in advance */}
          <img {...scenePicture(airport.picture)} alt={t.picture.alt} fetchPriority="high" />
        </div>
        <p className={styles.place}>
          <PinIcon />
          {t.picture.place}
        </p>
      </div>
      <div className={`wrap ${styles.search}`} data-trip-search>
        <TripSearch locale={locale} path={airport.path} defaultLoc={airport.id} />
        <ul className={styles.trust}>
          {t.trust.map((item, index) => (
            <li key={item}>
              {/* The first point is the airport itself. */}
              {index === 0 ? <PlaneIcon /> : <CheckIcon />}
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
