import { JsonLd } from '@/components/JsonLd'
import { cars } from '@/data/cars'
import { getExtraById } from '@/data/extras'
import { MIN_RENTAL_DAYS } from '@/data/pricing'
import { getDictionary } from '@/i18n'
import { formatEuro } from '@/i18n/format'
import type { Locale } from '@/i18n/locales'
import { faqData } from '@/lib/structuredData'
import styles from './Faq.module.css'

// Amounts come from the data, so the answers stay true when a price changes.
export function Faq({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const faq = t.home.faq
  const excesses = cars.map((car) => car.excess)
  const borderFee = getExtraById('border-crossing')?.price

  const items = [
    borderFee === undefined ? null : { q: faq.border.q, a: faq.border.a(formatEuro(locale, borderFee)) },
    faq.deposit,
    {
      q: faq.excess.q,
      a: faq.excess.a(formatEuro(locale, Math.min(...excesses)), formatEuro(locale, Math.max(...excesses))),
    },
    faq.licence,
    faq.payment,
    faq.cancel,
    faq.night,
    faq.returnElsewhere,
    { q: faq.minimum.q, a: faq.minimum.a(MIN_RENTAL_DAYS) },
    faq.fuel,
  ].filter((item) => item !== null)

  return (
    <section id="faq" className={styles.faq} aria-labelledby="faq-title">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <p className={styles.eyebrow}>{faq.eyebrow}</p>
          <h2 id="faq-title">{faq.title}</h2>
          <p className={styles.lede}>{faq.lede}</p>
        </div>
        <QuestionList items={items} />
      </div>
    </section>
  )
}

// The structured data are made from the same items, so they always match the visible text.
// Use this once per page: a page has one FAQPage.
export function QuestionList({ items }: { items: readonly { readonly q: string; readonly a: string }[] }) {
  return (
    <>
      <JsonLd data={faqData(items)} />
      <dl className={styles.list}>
        {items.map((item) => (
          <div key={item.q} className={styles.row}>
            <dt>{item.q}</dt>
            <dd>{item.a}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}
