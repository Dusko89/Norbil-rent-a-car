'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'

import { DISTANCE_ORIGINS, distanceOriginFor, getDistancesFrom, type DistanceOrigin } from '@/data/locations'
import { getDictionary } from '@/i18n'
import { formatDriveTime } from '@/i18n/format'
import type { Locale } from '@/i18n/locales'
import { readTrip } from '@/lib/trip'
import styles from './Distances.module.css'

// Place names, the same in every language. The table heading says "From … airport" in full.
const ORIGIN_NAMES: Record<DistanceOrigin, string> = { podgorica: 'Podgorica', tivat: 'Tivat' }

// Distances from the airport the guest picked in the search (?loc=), with buttons to look at the
// other airport. The Suspense fallback is the table from the default airport, so a full table is
// in the raw HTML.
export function DistanceTable({ locale }: { locale: Locale }) {
  return (
    <Suspense fallback={<Board locale={locale} from={distanceOriginFor(undefined)} />}>
      <BoardFromUrl locale={locale} />
    </Suspense>
  )
}

function BoardFromUrl({ locale }: { locale: Locale }) {
  const { loc } = readTrip(useSearchParams())
  // The buttons only change the table, never the pick-up point of the trip. When the guest picks
  // another place in the search, the table starts from that place again.
  const [from, setFrom] = useState(distanceOriginFor(loc))
  const [lastLoc, setLastLoc] = useState(loc)
  if (loc !== lastLoc) {
    setLastLoc(loc)
    setFrom(distanceOriginFor(loc))
  }

  return <Board locale={locale} from={from} onChoose={setFrom} />
}

type BoardProps = { locale: Locale; from: DistanceOrigin; onChoose?: (from: DistanceOrigin) => void }

function Board({ locale, from, onChoose }: BoardProps) {
  const t = getDictionary(locale)
  const d = t.home.distances

  return (
    <div className={styles.board}>
      <div className={styles.origins} role="group" aria-label={d.chooseAirport}>
        {DISTANCE_ORIGINS.map((origin) => (
          <button
            key={origin}
            type="button"
            className={styles.origin}
            aria-pressed={origin === from}
            onClick={() => onChoose?.(origin)}
          >
            {ORIGIN_NAMES[origin]}
          </button>
        ))}
      </div>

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
          {getDistancesFrom(from).map((row) => {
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
    </div>
  )
}
