import Image from 'next/image'
import type { Metadata } from 'next'

import { CarSpecs } from '@/components/CarSpecs'
import { JsonLd } from '@/components/JsonLd'
import { RequestPanel } from '@/components/car/RequestPanel'
import { TripLink } from '@/components/search/TripLink'
import { cars, getCarById, type Car } from '@/data/cars'
import { FULL_COVERAGE_EXCESS } from '@/data/pricing'
import { localizedPath, type Locale } from '@/i18n/locales'
import { formatCarName, formatEuro } from '@/i18n/format'
import { getDictionary } from '@/i18n'
import { pageMetadata } from '@/lib/seo'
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
  return pageMetadata({
    locale,
    path: `/cars/${car.id}`,
    title: t.carPage.metaTitle(formatCarName(locale, car)),
    description: t.carPage.metaDescription(t.carNotes[car.id]),
  })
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
        <div className={styles.picture}>
          <Image
            className={styles.photo}
            src={car.images.hero}
            alt={formatCarName(locale, car)}
            width={1600}
            height={900}
            sizes="(max-width: 1000px) 100vw, 55vw"
            priority
          />
          <span className={styles.pictureNote}>{t.car.exampleVehicle}</span>
        </div>

        <div className={styles.intro}>
          <p className={styles.eyebrow}>{t.carClasses[car.carClass]}</p>
          <h1 className={styles.title}>
            {car.model} <span className={styles.similar}>{t.car.orSimilar}</span>
          </h1>
          <CarSpecs locale={locale} car={car} showFuel />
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
        </div>
      </div>
    </article>
  )
}
