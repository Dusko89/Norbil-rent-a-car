import type { Dictionary } from '@/i18n'
import styles from './Standard.module.css'

export function Standard({ t }: { t: Dictionary['home']['standard'] }) {
  return (
    <section className={styles.standard} aria-labelledby="standard-title">
      <div className="wrap">
        <p className={styles.eyebrow} lang="nb">
          {t.eyebrow}
        </p>
        <h2 id="standard-title" className={styles.title}>
          {t.title}
        </h2>
        <p className={styles.lede}>{t.lede}</p>
        <ul className={styles.grid}>
          {t.items.map((item) => (
            <li key={item.title} className={styles.item}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
