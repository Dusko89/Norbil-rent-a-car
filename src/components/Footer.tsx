import { Logo } from '@/components/Logo'
import { airports } from '@/data/airports'
import { company, contact, reviewProfiles } from '@/data/company'
import { localizedPath, type Locale } from '@/i18n/locales'
import { getDictionary } from '@/i18n'
import { airportTexts } from '@/i18n/airportTexts'
import styles from './Footer.module.css'

// Company and contact details come from src/data/company.ts, so they are written in one place.
export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)

  return (
    <footer id="contact" className={styles.footer}>
      <div className="wrap">
        <div className={styles.main}>
          <div className={styles.brand}>
            <Logo label="NORBIL" />
            <p className={styles.signature} lang="en">
              {company.signature}
            </p>
          </div>

          <ul className={styles.list}>
            {Object.values(airports).map((airport) => (
              <li key={airport.id}>
                <a href={localizedPath(locale, airport.path)}>{airportTexts[airport.id][locale].linkText}</a>
              </li>
            ))}
            <li>
              <a href={reviewProfiles.google} rel="noopener noreferrer" target="_blank">
                {t.footer.reviewOnGoogle}
              </a>
            </li>
          </ul>

          <section aria-label={t.footer.contact}>
            <ul className={styles.list}>
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <a href={`tel:${contact.phone.e164}`}>{contact.phone.display}</a>
              </li>
              <li>
                <a href={`tel:${contact.phoneNorwegian.e164}`}>{contact.phoneNorwegian.display}</a>{' '}
                <span className={styles.note}>{t.footer.phoneNorwegian}</span>
              </li>
              <li>
                <a href={`https://wa.me/${contact.whatsapp}`} rel="noopener noreferrer" target="_blank">
                  {t.nav.whatsapp}
                </a>
              </li>
            </ul>
          </section>
        </div>

        <div className={styles.legal}>
          <address>
            {company.legalName} · {company.address.street}, {company.address.locality}, {t.footer.country}
          </address>
          <p>
            <span className={styles.number}>
              {t.footer.taxId}: {company.taxId}
            </span>{' '}
            ·{' '}
            <span className={styles.number}>
              {t.footer.registrationNumber}: {company.registrationNumber}
            </span>
          </p>
          <ul>
            <li>
              <a href={localizedPath(locale, '/terms')}>{t.footer.terms}</a>
            </li>
            <li>
              <a href={localizedPath(locale, '/privacy')}>{t.footer.privacy}</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
