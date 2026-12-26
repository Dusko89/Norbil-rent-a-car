import Image from 'next/image'

import { ChatIcon, MailIcon, PhoneIcon } from '@/components/icons'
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
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.brand}>
          <Image src="/brand/norbil-dark.svg" alt="NORBIL" width={150} height={36} />
          <p className={styles.signature} lang="en">
            {company.signature}
          </p>
          <ul className={styles.airports}>
            {Object.values(airports).map((airport) => (
              <li key={airport.id}>
                <a href={localizedPath(locale, airport.path)}>{airportTexts[airport.id][locale].linkText}</a>
              </li>
            ))}
          </ul>
          <a className={styles.review} href={reviewProfiles.google} rel="noopener noreferrer" target="_blank">
            {t.footer.reviewOnGoogle}
          </a>
        </div>

        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact" className={styles.heading}>
            {t.footer.contact}
          </h2>
          <ul className={styles.list}>
            <li>
              <PhoneIcon />
              <a href={`tel:${contact.phone.e164}`}>{contact.phone.display}</a>
            </li>
            <li>
              <PhoneIcon />
              <a href={`tel:${contact.phoneNorwegian.e164}`}>{contact.phoneNorwegian.display}</a>
              <span className={styles.note}>{t.footer.phoneNorwegian}</span>
            </li>
            <li>
              <ChatIcon />
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                rel="noopener noreferrer"
                target="_blank"
              >
                {t.nav.whatsapp}
              </a>
            </li>
            <li>
              <MailIcon />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="footer-company">
          <h2 id="footer-company" className={styles.heading}>
            {t.footer.company}
          </h2>
          <address className={styles.address}>
            {company.legalName}
            <br />
            {company.address.street}
            <br />
            {company.address.locality}, {t.footer.country}
          </address>
          <p className={styles.legal}>
            {t.footer.taxId}: {company.taxId}
            <br />
            {t.footer.registrationNumber}: {company.registrationNumber}
          </p>
          <ul className={styles.legalLinks}>
            <li>
              <a href={localizedPath(locale, '/terms')}>{t.footer.terms}</a>
            </li>
            <li>
              <a href={localizedPath(locale, '/privacy')}>{t.footer.privacy}</a>
            </li>
          </ul>
        </section>
      </div>
    </footer>
  )
}
