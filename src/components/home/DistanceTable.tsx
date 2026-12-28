'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense, useId, useState } from 'react'

import { ShowMore } from '@/components/ShowMore'
import { DISTANCE_ORIGINS, MAIN_DESTINATIONS, distanceOriginFor, type DistanceOrigin } from '@/data/locations'
import { getDictionary } from '@/i18n'
import type { Locale } from '@/i18n/locales'
import { readTrip } from '@/lib/trip'
import { DistanceList } from './DistanceList'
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
  const d = getDictionary(locale).home.distances
  const [all, setAll] = useState(false)
  const tableId = useId()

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

      <DistanceList locale={locale} from={from} tableId={tableId} shorten={all ? undefined : MAIN_DESTINATIONS}>
        <ShowMore open={all} controls={tableId} more={d.more} fewer={d.fewer} onToggle={() => setAll(!all)} />
      </DistanceList>
    </div>
  )
}
