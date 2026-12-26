import Link from 'next/link'

import { cars } from '@/data/cars'
import { localizedPath, type Locale } from '@/i18n/locales'
import { formatCarName, formatEuro } from '@/i18n/format'
import { getDictionary } from '@/i18n'
import styles from './HomeSkeleton.module.css'

// Skeleton home page for Phase 1: a heading and links to every car page.
// Phase 3 replaces it with the real page.
export function HomeSkeleton({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)

  return (
    <div className={`wrap ${styles.page}`}>
      <h1>NORBIL</h1>
      <p className={styles.lede}>{t.meta.siteDescription}</p>

      <section id="cars" aria-labelledby="cars-heading">
        <h2 id="cars-heading" className={styles.heading}>
          {t.home.carsHeading}
        </h2>
        <ul className={styles.list}>
          {cars.map((car) => (
            <li key={car.id}>
              <Link href={localizedPath(locale, `/cars/${car.id}`)}>
                {formatCarName(locale, car)}
              </Link>
              <span className={styles.price}>
                {t.car.fromPerDay(formatEuro(locale, car.pricePerDay))}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
