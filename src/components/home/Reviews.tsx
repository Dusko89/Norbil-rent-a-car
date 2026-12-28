import { GoogleIcon } from '@/components/icons'
import { googleRating } from '@/data/company'
import { guestReviews } from '@/data/reviews'
import { getDictionary } from '@/i18n'
import type { Locale } from '@/i18n/locales'
import { ReviewScroller } from './ReviewScroller'
import styles from './Reviews.module.css'

// A few words from guests, with a link to every review on Google.
export function Reviews({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.reviews

  return (
    <section id="reviews" className={styles.reviews} aria-labelledby="reviews-title">
      <div className={`wrap ${styles.inner}`}>
        <h2 id="reviews-title" className={styles.title}>
          {t.title}
        </h2>
        <a className={styles.all} href={googleRating.url} target="_blank" rel="noopener noreferrer">
          <span className={styles.google}>
            <GoogleIcon />
          </span>
          {t.all(googleRating.count)}
        </a>
        <ReviewScroller previous={t.previous} next={t.next}>
          {guestReviews.map(({ author, quote }) => (
            <li key={author}>
              <figure>
                <blockquote>“{quote[locale]}”</blockquote>
                <figcaption>
                  {author}{' '}
                  <span className={styles.stars} role="img" aria-label={t.stars}>
                    ★★★★★
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ReviewScroller>
        <p className={styles.note}>{t.note}</p>
      </div>
    </section>
  )
}
