'use client'

import { useState, type ReactNode } from 'react'

import { ChevronIcon, PersonIcon } from '@/components/icons'
import { TRANSMISSIONS, type CarId, type Transmission } from '@/data/cars'
import { getDictionary } from '@/i18n'
import type { Locale } from '@/i18n/locales'
import styles from './Fleet.module.css'

// The cards arrive already rendered by the server. This component only hides the ones that do not
// match, so the whole fleet stays in the raw HTML and the filter needs no page load.
export type FleetItem = {
  readonly id: CarId
  readonly transmission: Transmission
  readonly seats: number
  readonly card: ReactNode
}

const SEAT_CHOICES = [5, 8] as const

export function FleetFilter({ locale, items, head }: { locale: Locale; items: readonly FleetItem[]; head: ReactNode }) {
  const t = getDictionary(locale)
  const f = t.home.fleet.filters
  const [gearbox, setGearbox] = useState<Transmission | 'all'>('all')
  const [minSeats, setMinSeats] = useState(0)

  const matches = (item: FleetItem) =>
    (gearbox === 'all' || item.transmission === gearbox) && item.seats >= minSeats
  const shown = items.filter(matches).length
  const isFiltered = gearbox !== 'all' || minSeats > 0

  function clear() {
    setGearbox('all')
    setMinSeats(0)
  }

  return (
    <>
      <div className={styles.head}>
        {head}
        <div className={styles.filters}>
          <div className={styles.group} role="group" aria-label={f.gearbox}>
            {(['all', ...TRANSMISSIONS] as const).map((choice) => (
              <button
                key={choice}
                type="button"
                aria-pressed={choice === gearbox}
                onClick={() => setGearbox(choice)}
              >
                {choice === 'all' ? f.all : t.transmissions[choice]}
              </button>
            ))}
          </div>
          <div className={styles.seats}>
            <PersonIcon />
            <select
              aria-label={f.seats}
              value={minSeats}
              onChange={(event) => setMinSeats(Number(event.target.value))}
            >
              <option value={0}>{f.anySeats}</option>
              {SEAT_CHOICES.map((count) => (
                <option key={count} value={count}>
                  {f.seatsFrom(count)}
                </option>
              ))}
            </select>
            <ChevronIcon />
          </div>
        </div>
      </div>

      <p className="visually-hidden" role="status">
        {isFiltered ? f.shown(shown) : ''}
      </p>

      <ul className={styles.grid}>
        {items.map((item) => (
          <li key={item.id} hidden={!matches(item)}>
            {item.card}
          </li>
        ))}
      </ul>

      {shown === 0 && (
        <div className={styles.empty}>
          <p>{f.empty}</p>
          <button type="button" className={styles.clear} onClick={clear}>
            {f.clear}
          </button>
        </div>
      )}
    </>
  )
}
