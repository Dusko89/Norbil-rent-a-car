import { getDictionary } from '@/i18n'
import type { Locale } from '@/i18n/locales'
import { DistanceTable } from './DistanceTable'
import styles from './Distances.module.css'

export function Distances({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.distances

  return (
    <section id="distances" className={styles.distances} aria-labelledby="distances-title">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h2 id="distances-title">{t.title}</h2>
          <p className={styles.lede}>{t.lede}</p>
        </div>
        <DistanceTable locale={locale} />
      </div>
    </section>
  )
}
