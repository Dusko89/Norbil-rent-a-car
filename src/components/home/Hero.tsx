import { TripSearch } from '@/components/search/TripSearch'
import type { Dictionary } from '@/i18n'
import { formatEuro } from '@/i18n/format'
import type { Locale } from '@/i18n/locales'
import { todayInMontenegro } from '@/lib/dates'
import { lowestPricePerDay } from '@/lib/quote'
import styles from './Hero.module.css'

// The heading, trust points and search are in the raw HTML and visible on first paint.
// On a phone all three fit on the first screen without scrolling.
export function Hero({ locale, t }: { locale: Locale; t: Dictionary['home']['hero'] }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <HeroPhoto alt={t.imageAlt} />
      <div className={`wrap ${styles.content}`}>
        <h1 id="hero-title" className={styles.title}>
          {t.title}
        </h1>
        <p className={styles.lede}>{t.lede(formatEuro(locale, lowestPricePerDay(todayInMontenegro())))}</p>
        <ul className={styles.trust}>
          <li>{t.airports}</li>
          <li className={styles.badge}>{t.badge}</li>
        </ul>
      </div>
      <div className={`wrap ${styles.search}`}>
        <TripSearch locale={locale} />
      </div>
    </section>
  )
}

export function HeroPhoto({ alt }: { alt: string }) {
  return (
    <picture className={styles.photo}>
      <source media="(max-width: 640px)" srcSet="/images/hero-mobile.webp" type="image/webp" />
      <source srcSet="/images/hero-img.webp" type="image/webp" />
      <img src="/images/hero-img.jpg" alt={alt} width={2400} height={1351} fetchPriority="high" />
    </picture>
  )
}
