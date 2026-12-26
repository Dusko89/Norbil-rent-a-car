import Image from 'next/image'

import { TripLink } from '@/components/search/TripLink'
import { cars, type Car } from '@/data/cars'
import type { PickUpPointId } from '@/data/locations'
import { getDictionary } from '@/i18n'
import { formatCarName, formatEuro } from '@/i18n/format'
import { localizedPath, type Locale } from '@/i18n/locales'
import styles from './Fleet.module.css'

// The whole fleet is server-rendered, so every car, its price and its note are in the raw HTML.
// Each card carries the guest's search (dates and pick-up point) to the car page.
export function Fleet({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)

  return (
    <section id="fleet" className={styles.fleet} aria-labelledby="fleet-title">
      <div className="wrap">
        <div className={styles.head}>
          <div>
            <p className={styles.eyebrow}>{t.home.fleet.eyebrow}</p>
            <h2 id="fleet-title">{t.home.fleet.title}</h2>
          </div>
          <p className={styles.lede}>{t.home.fleet.lede}</p>
        </div>

        <CarGrid locale={locale} />

        <aside className={styles.partner}>
          <p className={styles.partnerLabel}>{t.home.fleet.partnerLabel}</p>
          <p>{t.home.fleet.partnerText}</p>
        </aside>
      </div>
    </section>
  )
}

// All cars as cards; also used by the airport pages, where defaultLoc is the airport.
export function CarGrid({ locale, defaultLoc }: { locale: Locale; defaultLoc?: PickUpPointId }) {
  return (
    <ul className={styles.grid}>
      {cars.map((car) => (
        <li key={car.id}>
          <CarCard locale={locale} car={car} defaultLoc={defaultLoc} />
        </li>
      ))}
    </ul>
  )
}

type CardProps = { locale: Locale; car: Car; defaultLoc?: PickUpPointId }

function CarCard({ locale, car, defaultLoc }: CardProps) {
  const t = getDictionary(locale)

  return (
    <TripLink className={styles.card} href={localizedPath(locale, `/cars/${car.id}`)} defaultLoc={defaultLoc}>
      <Image className={styles.photo} src={car.images.card} alt="" width={760} height={340} />
      <div className={styles.body}>
        <p className={styles.tag}>{t.carClasses[car.carClass]}</p>
        <h3 className={styles.name}>{formatCarName(locale, car)}</h3>
        {/* The gearbox stands out: guests have mistaken a manual for an automatic before. */}
        <p className={styles.gearbox}>{t.transmissions[car.transmission]}</p>
        <p className={styles.spec}>
          {t.fuels[car.fuel]} · {t.car.seatsCount(car.seats)} · {t.car.bagsCount(car.bags)}
        </p>
        <p className={styles.note}>{t.carNotes[car.id]}</p>
        <p className={styles.price}>{t.car.fromPerDay(formatEuro(locale, car.pricePerDay))}</p>
      </div>
    </TripLink>
  )
}
