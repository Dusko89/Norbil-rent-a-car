import type { Dictionary } from '@/i18n'
import styles from './Concierge.module.css'
import { ConciergeTopics } from './ConciergeTopics'

const WIDTHS = [640, 960, 1536]

// NORBIL Concierge: free and included with every rental. The family suggests and can book;
// the guest pays the restaurant, skipper or agency directly, so nothing here promises a
// partner's service as our own.
export function Concierge({ t }: { t: Dictionary['home']['concierge'] }) {
  return (
    <section id="concierge" className={styles.concierge} aria-labelledby="concierge-title">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.picture}>
          {/* eslint-disable-next-line @next/next/no-img-element -- sized copies are made in advance */}
          <img
            src="/images/concierge-960.webp"
            srcSet={WIDTHS.map((width) => `/images/concierge-${width}.webp ${width}w`).join(', ')}
            sizes="(max-width: 760px) 89vw, 45vw"
            width={1536}
            height={1024}
            alt={t.pictureAlt}
            loading="lazy"
          />
        </div>
        <div>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h2 id="concierge-title">{t.title}</h2>
          <ConciergeTopics chooseTopic={t.chooseTopic} topics={t.topics} button={t.button} />
          <p className={styles.terms}>{t.terms}</p>
          <p className={styles.terms}>{t.contactNote}</p>
          <p className={styles.signature}>{t.signature}</p>
        </div>
      </div>
    </section>
  )
}
