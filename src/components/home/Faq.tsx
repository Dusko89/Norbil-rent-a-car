import { JsonLd } from '@/components/JsonLd'
import { cars } from '@/data/cars'
import { contact } from '@/data/company'
import { getExtraById } from '@/data/extras'
import { MAX_POLICE_REPORT_FEE, MIN_RENTAL_DAYS } from '@/data/pricing'
import { getDictionary } from '@/i18n'
import { formatEuro } from '@/i18n/format'
import type { Locale } from '@/i18n/locales'
import { faqData } from '@/lib/structuredData'
import styles from './Faq.module.css'
import { Questions, type Question, type Shorten } from './Questions'

// Amounts come from the data, so the answers stay true when a price changes.
export function Faq({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const faq = t.home.faq
  const excesses = cars.map((car) => car.excess)
  const borderFee = getExtraById('border-crossing')?.price

  const items = [
    faq.deposit,
    faq.payment,
    borderFee === undefined ? null : { q: faq.border.q, a: faq.border.a(formatEuro(locale, borderFee)) },
    {
      q: faq.excess.q,
      a: faq.excess.a(formatEuro(locale, Math.min(...excesses)), formatEuro(locale, Math.max(...excesses))),
    },
    faq.licence,
    faq.cancel,
    { q: faq.damage.q, a: faq.damage.a(contact.phone.display, formatEuro(locale, MAX_POLICE_REPORT_FEE)) },
    faq.night,
    faq.returnElsewhere,
    { q: faq.minimum.q, a: faq.minimum.a(MIN_RENTAL_DAYS) },
    faq.fuel,
    faq.route,
  ].filter((item) => item !== null)

  return (
    <section id="faq" className={styles.faq} aria-labelledby="faq-title">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <p className={styles.eyebrow}>{faq.eyebrow}</p>
          <h2 id="faq-title">{faq.title}</h2>
        </div>
        <QuestionList items={items} shorten={{ after: 6, more: faq.more, fewer: faq.fewer }} />
      </div>
    </section>
  )
}

// The structured data are made from the same items, so they always match the text on the page.
// Use this once per page: a page has one FAQPage.
export function QuestionList({ items, shorten }: { items: readonly Question[]; shorten?: Shorten }) {
  return (
    <>
      <JsonLd data={faqData(items)} />
      <Questions items={items} shorten={shorten} />
    </>
  )
}
