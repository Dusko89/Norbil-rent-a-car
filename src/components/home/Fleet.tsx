import Image from 'next/image'
import Link from 'next/link'

import { cars, type Car } from '@/data/cars'
import { getDictionary } from '@/i18n'
import { formatCarName, formatEuro } from '@/i18n/format'
import { localizedPath, type Locale } from '@/i18n/locales'
import styles from './Fleet.module.css'

// The whole fleet is server-rendered, so every car, its price and its note are in the raw HTML.
// Carrying the chosen dates to the car page comes with the search form in step 3.4.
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

        <ul className={styles.grid}>
          {cars.map((car) => (
            <li key={car.id}>
              <CarCard locale={locale} car={car} />
            </li>
          ))}
        </ul>

        <aside className={styles.partner}>
          <p className={styles.partnerLabel}>{t.home.fleet.partnerLabel}</p>
          <p>{t.home.fleet.partnerText}</p>
        </aside>
      </div>
    </section>
  )
}

function CarCard({ locale, car }: { locale: Locale; car: Car }) {
  const t = getDictionary(locale)

  return (
    <Link className={styles.card} href={localizedPath(locale, `/cars/${car.id}`)}>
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
    </Link>
  )
}
