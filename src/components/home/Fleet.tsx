import Image from 'next/image'

import {
  BagIcon,
  CheckIcon,
  CoastIcon,
  GearIcon,
  LakeIcon,
  PeaksIcon,
  PersonIcon,
} from '@/components/icons'
import { TripLink } from '@/components/search/TripLink'
import { cardPicture, cars, type Car } from '@/data/cars'
import { contact } from '@/data/company'
import type { PickUpPointId } from '@/data/locations'
import { SCENE_CAR, SCENE_IDS } from '@/data/scenes'
import { getDictionary } from '@/i18n'
import { formatEuro } from '@/i18n/format'
import { localizedPath, type Locale } from '@/i18n/locales'
import { CardTotal } from './CardTotal'
import { FleetFilter } from './FleetFilter'
import styles from './Fleet.module.css'

const SCENE_ICONS = { coast: CoastIcon, lake: LakeIcon, peaks: PeaksIcon }

// The whole fleet is server-rendered, so every car, its price and its note are in the raw HTML.
// Each card carries the guest's search (dates and pick-up point) to the car page.
export function Fleet({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.fleet
  const whatsapp = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(t.whatsappMessage)}`

  return (
    <section id="fleet" className={styles.fleet} aria-labelledby="fleet-title">
      <div className="wrap">
        <FleetFilter
          locale={locale}
          head={
            <div>
              <p className={styles.eyebrow}>{t.eyebrow}</p>
              <h2 id="fleet-title">{t.title}</h2>
              <p className={styles.lede}>{t.lede}</p>
            </div>
          }
          items={cars.map((car) => ({
            id: car.id,
            transmission: car.transmission,
            seats: car.seats,
            card: <CarCard locale={locale} car={car} showPick />,
          }))}
        />

        <p className={styles.partner}>
          {t.partnerText}{' '}
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            {t.askWhatsApp}
          </a>
        </p>
      </div>
    </section>
  )
}

// All cars as cards, without the filter, for the airport pages; defaultLoc is the airport.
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

type CardProps = { locale: Locale; car: Car; defaultLoc?: PickUpPointId; showPick?: boolean }

// The link is the car's name, stretched over the card with CSS: one tab stop with a clear name,
// and the whole card can be clicked. "View car" is only its visible sign.
function CarCard({ locale, car, defaultLoc, showPick }: CardProps) {
  const t = getDictionary(locale)
  const picture = cardPicture(car)

  return (
    <article className={styles.card}>
      <div className={styles.picture}>
        <Image src={picture.src} alt="" width={760} height={340} />
        {showPick && <Pick locale={locale} car={car} />}
        <span className={styles.pictureNote}>
          {picture.kind === 'photo' ? t.car.exampleVehicle : t.car.illustration}
        </span>
      </div>

      <div className={styles.info}>
        <h3 className={styles.name}>
          <TripLink
            className={styles.link}
            href={localizedPath(locale, `/cars/${car.id}`)}
            defaultLoc={defaultLoc}
          >
            {car.model} <span className={styles.similar}>{t.car.orSimilar}</span>
          </TripLink>
        </h3>
        <ul className={styles.specs}>
          {/* The gearbox stands out: guests have mistaken a manual for an automatic before. */}
          <li className={styles.gearbox}>
            <GearIcon />
            {t.transmissions[car.transmission]}
          </li>
          <li>
            <PersonIcon />
            {t.car.seatsCount(car.seats)}
          </li>
          <li>
            <BagIcon />
            {t.car.bagsCount(car.bags)}
          </li>
          <li>
            <CheckIcon />
            {t.car.noDeposit}
          </li>
        </ul>
        <p className={styles.note}>{t.carNotes[car.id]}</p>
      </div>

      <div className={styles.cost}>
        <div>
          <p className={styles.price}>
            {t.car.from} <strong>{formatEuro(locale, car.pricePerDay)}</strong> {t.car.perDay}
          </p>
          <CardTotal locale={locale} carId={car.id} />
        </div>
        <span className={styles.view} aria-hidden="true">
          {t.car.view}
        </span>
      </div>
    </article>
  )
}

// "Our pick for the coast" on the car of the landscape chosen in the hero. Every label is in the
// HTML; the stylesheet shows the one that matches <html data-scene>.
function Pick({ locale, car }: { locale: Locale; car: Car }) {
  const scene = SCENE_IDS.find((id) => SCENE_CAR[id] === car.id)
  if (!scene) return null
  const SceneIcon = SCENE_ICONS[scene]
  return (
    <span className={styles.pick} data-pick={scene}>
      <SceneIcon />
      {getDictionary(locale).home.fleet.pick[scene]}
    </span>
  )
}
