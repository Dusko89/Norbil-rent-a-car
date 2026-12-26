import Image from 'next/image'
import type { Metadata } from 'next'

import { cars, getCarById, type Car } from '@/data/cars'
import { LOCALES, localeConfig, localizedPath, type Locale } from '@/i18n/locales'
import { formatCarName, formatEuro } from '@/i18n/format'
import { getDictionary } from '@/i18n'
import styles from './CarDetail.module.css'

// Skeleton car page, shared by /cars/<id>, /no/leiebil/<id> and /pl/samochody/<id>.
// It proves that a car page is rendered as HTML on the server and that an unknown id is a 404.
// Phase 3 builds the full page.

// Every car id becomes a page at build time.
export function carStaticParams(): { id: string }[] {
  return cars.map((car) => ({ id: car.id }))
}

export function carMetadata(locale: Locale, id: string): Metadata {
  const car = getCarById(id)
  if (!car) return {}
  const path = `/cars/${car.id}`
  return {
    title: formatCarName(locale, car),
    description: getDictionary(locale).meta.siteDescription,
    // Full canonical and hreflang rules come in Phase 5; this is the shape they will take.
    alternates: {
      canonical: localizedPath(locale, path),
      languages: Object.fromEntries(LOCALES.map((l) => [localeConfig[l].htmlLang, localizedPath(l, path)])),
    },
  }
}

export function CarDetail({ locale, car }: { locale: Locale; car: Car }) {
  const t = getDictionary(locale)

  return (
    <article className={`wrap ${styles.page}`}>
      <Image
        className={styles.photo}
        src={car.images.card}
        alt=""
        width={760}
        height={340}
        priority
      />
      <div className={styles.text}>
        <p className={styles.eyebrow}>{t.carClasses[car.carClass]}</p>
        <h1>{formatCarName(locale, car)}</h1>
        <p>{t.carNotes[car.id]}</p>
        <p className={styles.price}>{t.car.fromPerDay(formatEuro(locale, car.pricePerDay))}</p>
        <p className={styles.note}>{t.car.priceIsEstimate}</p>
        <dl className={styles.facts}>
          <div>
            <dt>{t.car.seats}</dt>
            <dd>{car.seats}</dd>
          </div>
          <div>
            <dt>{t.car.bags}</dt>
            <dd>{car.bags}</dd>
          </div>
          <div>
            <dt>{t.car.transmission}</dt>
            <dd>{t.transmissions[car.transmission]}</dd>
          </div>
          <div>
            <dt>{t.car.fuel}</dt>
            <dd>{t.fuels[car.fuel]}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
