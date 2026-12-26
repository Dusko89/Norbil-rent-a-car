import { getDistancesFrom, type DestinationId, type DistanceOrigin } from '@/data/locations'
import { getDictionary } from '@/i18n'
import { formatDriveTime } from '@/i18n/format'
import type { Locale } from '@/i18n/locales'
import styles from './Distances.module.css'

type Props = {
  locale: Locale
  from: DistanceOrigin
  // Only these places, in this order. Without it, all of them.
  only?: readonly DestinationId[]
}

// The table of distances from one airport, with the warning about summer traffic.
export function DistanceList({ locale, from, only }: Props) {
  const t = getDictionary(locale)
  const d = t.home.distances
  const all = getDistancesFrom(from)
  const rows = only ? only.flatMap((id) => all.filter((row) => row.to === id)) : all

  return (
    <>
      <table className={styles.table}>
        <caption className="visually-hidden">{d.from[from]}</caption>
        <thead>
          <tr>
            <th scope="col">{d.from[from]}</th>
            <th scope="col">{d.distance}</th>
            <th scope="col">{d.drive}</th>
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
      <p className={styles.season}>{d.season}</p>
      <p className={styles.footnote}>{d.footnote}</p>
    </>
  )
}
