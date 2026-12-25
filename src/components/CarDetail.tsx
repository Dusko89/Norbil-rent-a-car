import Image from 'next/image'
import type { Metadata } from 'next'

import { cars, getCarById, type Car } from '@/data/cars'
import { LOCALES, localeConfig, localizedPath, type Locale } from '@/i18n/locales'
import { formatEuro, fuelNames, transmissionNames, ui } from '@/i18n/ui'
import styles from './CarDetail.module.css'

// Skeleton car page, shared by /cars/<id>, /no/cars/<id> and /pl/cars/<id>.
// It proves that a car page is rendered as HTML on the server and that an unknown id is a 404.
// Phase 3 builds the full page.

// Every car id becomes a page at build time.
export function carStaticParams(): { id: string }[] {
  return cars.map((car) => ({ id: car.id }))
}

export function carName(locale: Locale, car: Pick<Car, 'model'>): string {
  return `${car.model} ${ui[locale].orSimilar}`
}

export function carMetadata(locale: Locale, id: string): Metadata {
  const car = getCarById(id)
  if (!car) return {}
  const path = `/cars/${car.id}`
  return {
    title: carName(locale, car),
    description: ui[locale].siteDescription,
    // Full canonical and hreflang rules come in Phase 5; this is the shape they will take.
    alternates: {
      canonical: localizedPath(locale, path),
      languages: Object.fromEntries(LOCALES.map((l) => [localeConfig[l].htmlLang, localizedPath(l, path)])),
    },
  }
}

export function CarDetail({ locale, car }: { locale: Locale; car: Car }) {
  const t = ui[locale]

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
        <h1>{carName(locale, car)}</h1>
        <p className={styles.price}>{t.fromPerDay(formatEuro(locale, car.pricePerDay))}</p>
        <p className={styles.note}>{t.priceIsEstimate}</p>
        <dl className={styles.facts}>
          <div>
            <dt>{t.seats}</dt>
            <dd>{car.seats}</dd>
          </div>
          <div>
            <dt>{t.bags}</dt>
            <dd>{car.bags}</dd>
          </div>
          <div>
            <dt>{t.transmission}</dt>
            <dd>{transmissionNames[locale][car.transmission]}</dd>
          </div>
          <div>
            <dt>{t.fuel}</dt>
            <dd>{fuelNames[locale][car.fuel]}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
