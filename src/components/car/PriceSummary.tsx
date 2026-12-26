import type { Dictionary } from '@/i18n'
import type { Quote } from '@/lib/quote'
import styles from './RequestPanel.module.css'

type Props = { t: Dictionary; estimate: Quote | undefined; euro: (amount: number) => string }

// The lines of the estimate and its total, or a hint until the dates are chosen.
export function PriceSummary({ t, estimate, euro }: Props) {
  const p = t.pricePanel
  if (!estimate) return <p className={styles.hint}>{p.chooseDates}</p>

  return (
    <>
      <dl className={styles.lines}>
        <div>
          <dt>{p.rental(estimate.days)}</dt>
          <dd>
            {estimate.regularRentalTotal !== undefined && (
              <s className={styles.regular}>
                <span className="visually-hidden">{p.regularPrice} </span>
                {euro(estimate.regularRentalTotal)}
              </s>
            )}{' '}
            {euro(estimate.rentalTotal)}
          </dd>
        </div>
        {estimate.coverageTotal > 0 && (
          <div>
            <dt>{t.carPage.fullCoverage}</dt>
            <dd>{euro(estimate.coverageTotal)}</dd>
          </div>
        )}
        {estimate.extras.map((extra) => (
          <div key={extra.id}>
            <dt>{t.extras[extra.id]}</dt>
            <dd>{euro(extra.total)}</dd>
          </div>
        ))}
        <div className={styles.excess}>
          <dt>{p.excess}</dt>
          <dd>{euro(estimate.excess)}</dd>
        </div>
      </dl>
      <p className={styles.total}>
        <span>{p.total}</span>
        <strong>{euro(estimate.total)}</strong>
      </p>
    </>
  )
}
