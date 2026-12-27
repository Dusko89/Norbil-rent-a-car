import { CheckIcon } from '@/components/icons'
import { TripSearch } from '@/components/search/TripSearch'
import type { Dictionary } from '@/i18n'
import { formatEuro } from '@/i18n/format'
import type { Locale } from '@/i18n/locales'
import { todayInMontenegro } from '@/lib/dates'
import { lowestPricePerDay } from '@/lib/quote'
import { HeroScene } from './HeroScene'
import styles from './HomeHero.module.css'

// The first screen of the home page (Scenic). On a phone the heading, the search and the trust
// points all fit without scrolling.
export function HomeHero({ locale, t }: { locale: Locale; t: Dictionary['home']['hero'] }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <HeroScene
        eyebrow={t.eyebrow}
        lede={t.lede(formatEuro(locale, lowestPricePerDay(todayInMontenegro())))}
        chooseScene={t.chooseScene}
        scenes={t.scenes}
      />
      <div className={`wrap ${styles.search}`} data-trip-search>
        <TripSearch locale={locale} />
        <ul className={styles.trust}>
          {t.trust.map((item) => (
            <li key={item}>
              <CheckIcon />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
