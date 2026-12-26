import type { Dictionary } from '@/i18n'
import styles from './Hero.module.css'

// The heading and trust points are plain text in the raw HTML, visible on first paint.
// The search form joins this section in step 3.4.
export function Hero({ t }: { t: Dictionary['home']['hero'] }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <picture className={styles.photo}>
        <source media="(max-width: 640px)" srcSet="/images/hero-mobile.webp" type="image/webp" />
        <source srcSet="/images/hero-img.webp" type="image/webp" />
        <img src="/images/hero-img.jpg" alt={t.imageAlt} width={2400} height={1351} fetchPriority="high" />
      </picture>
      <div className={`wrap ${styles.content}`}>
        <h1 id="hero-title" className={styles.title}>
          {t.title}
        </h1>
        <p className={styles.lede}>{t.lede}</p>
        <ul className={styles.trust}>
          <li>{t.airports}</li>
          <li className={styles.badge}>{t.badge}</li>
        </ul>
      </div>
    </section>
  )
}
