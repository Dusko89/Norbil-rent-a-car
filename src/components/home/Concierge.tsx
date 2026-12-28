import { contact } from '@/data/company'
import type { Dictionary } from '@/i18n'
import { WhatsAppIcon } from '../icons'
import styles from './Concierge.module.css'

// NORBIL Concierge: free and included with every rental. The family suggests and can book;
// the guest pays the restaurant, skipper or agency directly, so nothing here promises a
// partner's service as our own. The guest edits the pre-filled message and sends it in WhatsApp.
export function Concierge({ t }: { t: Dictionary['home']['concierge'] }) {
  const whatsapp = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(t.whatsappMessage)}`

  return (
    <section id="concierge" className={styles.concierge} aria-labelledby="concierge-title">
      <div className={`wrap ${styles.card}`}>
        <p className={styles.eyebrow}>{t.eyebrow}</p>
        <h2 id="concierge-title" className={styles.title}>
          {t.title}
        </h2>
        <p className={styles.text}>{t.text}</p>
        <p className={styles.signature}>{t.signature}</p>
        <p className={styles.note}>{t.contactNote}</p>
        <a className={styles.button} href={whatsapp} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          {t.button}
        </a>
      </div>
    </section>
  )
}
