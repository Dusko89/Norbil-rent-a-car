import { getDictionary } from '@/i18n'
import type { Locale } from '@/i18n/locales'
import { PickUpMap } from './PickUpMap'
import styles from './PickUpPoints.module.css'

// Where we hand over the car: a list and a small map. Choosing a place here also chooses it in the
// search and in the distance table below.
export function PickUpPoints({ locale }: { locale: Locale }) {
  const { nav, home } = getDictionary(locale)

  return (
    <section id="pickup" className={styles.pickUp} aria-labelledby="pickup-title">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.text}>
          <p className={styles.eyebrow}>{nav.pickUp}</p>
          <h2 id="pickup-title">{home.pickUp.title}</h2>
          <p className={styles.lede}>{home.pickUp.lede}</p>
        </div>
        <PickUpMap locale={locale} />
      </div>
    </section>
  )
}
