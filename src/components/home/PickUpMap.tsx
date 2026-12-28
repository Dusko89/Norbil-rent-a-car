'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

import { PinIcon, PlaneIcon, TickIcon } from '@/components/icons'
import { writePickUpPoint } from '@/components/search/writePickUpPoint'
import { DEFAULT_PICK_UP_POINT, pickUpPointMapUrl, pickUpPoints, type PickUpPoint, type PickUpPointId } from '@/data/locations'
import { getDictionary } from '@/i18n'
import type { Locale } from '@/i18n/locales'
import { readTrip } from '@/lib/trip'
import styles from './PickUpPoints.module.css'

// The chosen place is read from the URL (?loc=), like in the search. The Suspense fallback is the
// same list and map with the default place, so they are in the raw HTML.
export function PickUpMap({ locale }: { locale: Locale }) {
  return (
    <Suspense fallback={<Places locale={locale} chosen={DEFAULT_PICK_UP_POINT} />}>
      <PlacesFromUrl locale={locale} />
    </Suspense>
  )
}

function PlacesFromUrl({ locale }: { locale: Locale }) {
  const { loc } = readTrip(useSearchParams())
  return <Places locale={locale} chosen={loc ?? DEFAULT_PICK_UP_POINT} />
}

// Back to the search, where only the dates are missing.
function goToSearch(id: PickUpPointId) {
  writePickUpPoint(id)
  const search = document.querySelector<HTMLElement>('[data-trip-search]')
  // CSS decides whether this glides or jumps (reduced motion).
  search?.scrollIntoView({ block: 'center' })
  search?.querySelector<HTMLElement>('[name="from"]')?.focus({ preventScroll: true })
}

function Places({ locale, chosen }: { locale: Locale; chosen: PickUpPointId }) {
  const { pickUpPoints: names, home } = getDictionary(locale)
  const t = home.pickUp
  const chosenPoint = pickUpPoints.find(({ id }) => id === chosen)
  // "Podgorica Airport (TGD)": the code stands on its own here.
  const nameOf = ({ id, iataCode }: PickUpPoint) => names[id].replace(` (${iataCode})`, '')

  return (
    <>
      <ul className={styles.places}>
        {pickUpPoints.map((point) => (
          <li key={point.id}>
            <button type="button" aria-pressed={point.id === chosen} onClick={() => writePickUpPoint(point.id)}>
              {point.kind === 'airport' ? <PlaneIcon /> : <PinIcon />}
              <span className={styles.name}>{nameOf(point)}</span>
              {point.iataCode}
              {point.id === chosen && <TickIcon className={styles.tick} />}
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.board}>
        <div className={styles.map}>
          {/* The same choice as the list, for the mouse and the finger. Keyboards and screen readers
              use the list, so they do not meet every place twice. */}
          <div aria-hidden="true">
            <span className={`${styles.water} ${styles.sea}`}>{t.sea}</span>
            <span className={`${styles.water} ${styles.lake}`}>{t.lake}</span>
            {pickUpPoints.map((point) => (
              <button
                key={point.id}
                type="button"
                tabIndex={-1}
                className={styles.spot}
                data-point={point.id}
                data-chosen={point.id === chosen || undefined}
                style={{ left: `${point.onMap.x}%`, top: `${point.onMap.y}%` }}
                onClick={() => writePickUpPoint(point.id)}
              >
                <i />
                <span>{point.iataCode ?? nameOf(point)}</span>
              </button>
            ))}
          </div>
          {/* The licence of the map data (ODbL) asks for this line. */}
          <a
            className={styles.source}
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noopener noreferrer"
          >
            © OpenStreetMap · geoBoundaries
          </a>
        </div>

        <div className={styles.actions}>
          {chosenPoint && (
            <a href={pickUpPointMapUrl(chosenPoint)} target="_blank" rel="noopener noreferrer">
              <PinIcon />
              Google Maps
              <span className="visually-hidden">: {nameOf(chosenPoint)}</span>
            </a>
          )}
          <button type="button" className={styles.choose} onClick={() => goToSearch(chosen)}>
            {t.button}
          </button>
        </div>
      </div>
    </>
  )
}
