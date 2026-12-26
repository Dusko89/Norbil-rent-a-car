import { getDistancesFrom } from '@/data/locations'
import { getDictionary } from '@/i18n'
import { formatDriveTime } from '@/i18n/format'
import type { Locale } from '@/i18n/locales'
import styles from './Distances.module.css'

// Distances from Tivat airport, as on the live site. The Podgorica / Tivat switch comes once
// Dusko has checked the distances from Podgorica (see src/data/locations.ts).
export function Distances({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const rows = getDistancesFrom('tivat')

  return (
    <section id="distances" className={styles.distances} aria-labelledby="distances-title">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <p className={styles.eyebrow}>{t.home.distances.eyebrow}</p>
          <h2 id="distances-title">{t.home.distances.title}</h2>
          <p className={styles.lede}>{t.home.distances.lede}</p>
        </div>

        <div className={styles.board}>
          <table className={styles.table}>
            <caption className="visually-hidden">{t.home.distances.fromTivat}</caption>
            <thead>
              <tr>
                <th scope="col">{t.home.distances.fromTivat}</th>
                <th scope="col">{t.home.distances.distance}</th>
                <th scope="col">{t.home.distances.drive}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const place = t.destinations[row.to]
                return (
                  <tr key={row.to}>
                    <th scope="row">
                      <span className={styles.place}>{place.name}</span>
                      <span className={styles.note}>{place.note}</span>
                    </th>
                    <td>{row.km} km</td>
                    <td>{formatDriveTime(row.minutes)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <p className={styles.footnote}>{t.home.distances.footnote}</p>
        </div>
      </div>
    </section>
  )
}
