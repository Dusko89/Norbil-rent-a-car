import { airports } from '@/data/airports'
import { getDictionary } from '@/i18n'
import { airportTexts } from '@/i18n/airportTexts'
import { localizedPath, type Locale } from '@/i18n/locales'
import { DistanceTable } from './DistanceTable'
import styles from './Distances.module.css'

export function Distances({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.distances

  return (
    <section id="distances" className={styles.distances} aria-labelledby="distances-title">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h2 id="distances-title">{t.title}</h2>
          <p className={styles.lede}>{t.lede}</p>
          <ul className={styles.airports}>
            {Object.values(airports).map((airport) => (
              <li key={airport.id}>
                <a href={localizedPath(locale, airport.path)}>{airportTexts[airport.id][locale].linkText}</a>
              </li>
            ))}
          </ul>
        </div>
        <DistanceTable locale={locale} />
      </div>
    </section>
  )
}
