import { contact } from '@/data/company'
import type { Dictionary } from '@/i18n'
import { WhatsAppIcon } from '../icons'
import styles from './Hosts.module.css'

// Who runs NORBIL. It never says who hands over the car: that can be a partner, and the guest
// is told in advance.
export function Hosts({ t }: { t: Dictionary['home']['hosts'] }) {
  const whatsapp = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(t.whatsappMessage)}`

  return (
    <section className={styles.hosts} aria-labelledby="hosts-title">
      <picture>
        <source media="(max-width: 640px)" srcSet="/images/hero-mobile.webp" type="image/webp" />
        <img src="/images/hero-img.webp" alt={t.pictureAlt} width={2000} height={1125} loading="lazy" />
      </picture>
      <div className="wrap">
        <p className={styles.eyebrow}>{t.eyebrow}</p>
        <h2 id="hosts-title">{t.title}</h2>
        {t.paragraphs.map((text) => (
          <p key={text} className={styles.text}>
            {text}
          </p>
        ))}
        <a className={styles.link} href={whatsapp} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          {t.button}
        </a>
      </div>
    </section>
  )
}
