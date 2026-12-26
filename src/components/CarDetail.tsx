import Image from 'next/image'
import type { Metadata } from 'next'

import { JsonLd } from '@/components/JsonLd'
import { RequestPanel } from '@/components/car/RequestPanel'
import { TripLink } from '@/components/search/TripLink'
import { cars, getCarById, type Car } from '@/data/cars'
import { extras } from '@/data/extras'
import { FULL_COVERAGE_EXCESS } from '@/data/pricing'
import { LOCALES, localeConfig, localizedPath, type Locale } from '@/i18n/locales'
import { formatCarName, formatEuro } from '@/i18n/format'
import { getDictionary } from '@/i18n'
import { breadcrumbData } from '@/lib/structuredData'
import styles from './CarDetail.module.css'

// The car page, shared by /cars/<id>, /no/leiebil/<id> and /pl/samochody/<id>.
// Everything here is server-rendered: the car, its terms and every price are in the raw HTML.
// The request panel (dates, extras, estimated total, the guest's details) is a client part next to
// this content, so it never pushes it out of the HTML.

// Every car id becomes a page at build time.
export function carStaticParams(): { id: string }[] {
  return cars.map((car) => ({ id: car.id }))
}

export function carMetadata(locale: Locale, id: string): Metadata {
  const car = getCarById(id)
  if (!car) return {}
  const t = getDictionary(locale)
  const path = `/cars/${car.id}`
  return {
    title: formatCarName(locale, car),
    description: `${t.car.fromPerDay(formatEuro(locale, car.pricePerDay))}. ${t.carNotes[car.id]}`,
    // Full canonical and hreflang rules come in Phase 5; this is the shape they will take.
    alternates: {
      canonical: localizedPath(locale, path),
      languages: Object.fromEntries(LOCALES.map((l) => [localeConfig[l].htmlLang, localizedPath(l, path)])),
    },
  }
}

export function CarDetail({ locale, car }: { locale: Locale; car: Car }) {
  const t = getDictionary(locale)
  const page = t.carPage
  const euro = (amount: number) => formatEuro(locale, amount)

  return (
    <article className={styles.page}>
      <JsonLd data={breadcrumbData(locale, `/cars/${car.id}`, formatCarName(locale, car))} />
      <div className={`wrap ${styles.top}`}>
        <TripLink className={styles.back} href={localizedPath(locale, '/')} hash="#fleet">
          ← {page.backToCars}
        </TripLink>
      </div>

      <div className={`wrap ${styles.grid}`}>
        <Image
          className={styles.photo}
          src={car.images.hero}
          alt=""
          width={1600}
          height={900}
          sizes="(max-width: 1000px) 100vw, 55vw"
          priority
        />

        <div className={styles.intro}>
          <p className={styles.eyebrow}>{t.carClasses[car.carClass]}</p>
          <h1 className={styles.title}>{formatCarName(locale, car)}</h1>
          <p className={styles.gearbox}>{t.transmissions[car.transmission]}</p>
          <p className={styles.spec}>
            {t.fuels[car.fuel]} · {t.car.seatsCount(car.seats)} · {t.car.bagsCount(car.bags)}
          </p>
          <p>{t.carNotes[car.id]}</p>
          <p className={styles.price}>{t.car.fromPerDay(euro(car.pricePerDay))}</p>
          <p className={styles.muted}>{t.car.priceIsEstimate}</p>
          <RequestPanel locale={locale} carId={car.id} />
        </div>

        <div className={styles.blocks}>
          <section className={styles.block} aria-labelledby="included-title">
            <h2 id="included-title" className={styles.blockTitle}>
              {page.includedTitle}
            </h2>
            <ul className={styles.included}>
              {page.included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={styles.block} aria-labelledby="terms-title">
            <h2 id="terms-title" className={styles.blockTitle}>
              {page.goodToKnowTitle}
            </h2>
            <dl className={styles.terms}>
              <div>
                <dt>{page.deposit}</dt>
                <dd>{page.depositNone}</dd>
              </div>
              <div>
                <dt>{page.excess}</dt>
                <dd>{page.excessText(euro(car.excess), euro(FULL_COVERAGE_EXCESS))}</dd>
              </div>
              <div>
                <dt>{page.fuel}</dt>
                <dd>{page.fuelPolicy}</dd>
              </div>
              <div>
                <dt>{page.driver}</dt>
                <dd>{page.driverRule}</dd>
              </div>
              <div>
                <dt>{page.payment}</dt>
                <dd>{page.paymentRule}</dd>
              </div>
            </dl>
          </section>

          <section className={styles.block} aria-labelledby="prices-title">
            <h2 id="prices-title" className={styles.blockTitle}>
              {page.pricesTitle}
            </h2>
            <dl className={styles.terms}>
              <div>
                <dt>{page.fullCoverage}</dt>
                <dd>{page.perDay(euro(car.fullCoveragePerDay))}</dd>
              </div>
              {extras.map((extra) => (
                <div key={extra.id}>
                  <dt>{t.extras[extra.id]}</dt>
                  <dd>{extra.perDay ? page.perDay(euro(extra.price)) : page.perRental(euro(extra.price))}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.muted}>{page.pricesNote}</p>
          </section>
        </div>
      </div>
    </article>
  )
}
