import Image from 'next/image'
import Link from 'next/link'

import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { ChatIcon } from '@/components/icons'
import { contact } from '@/data/company'
import { localizedPath, type Locale } from '@/i18n/locales'
import { ui } from '@/i18n/ui'
import styles from './Header.module.css'

// A Server Component: it renders to plain HTML. Only the language switcher runs in the browser.
export function Header({ locale }: { locale: Locale }) {
  const t = ui[locale]
  const home = localizedPath(locale, '/')

  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <Link className={styles.logo} href={home} aria-label={t.homeLabel}>
          <Image src="/brand/norbil-dark.svg" alt="" width={150} height={36} priority />
        </Link>

        <nav className={styles.nav} aria-label={t.mainNav}>
          <a href={`${home}#cars`}>{t.navCars}</a>
          <a href="#contact">{t.navContact}</a>
        </nav>

        <div className={styles.languages}>
          <LanguageSwitcher current={locale} label={t.language} />
        </div>

        <a
          className={styles.whatsapp}
          href={`https://wa.me/${contact.whatsapp}`}
          rel="noopener noreferrer"
          target="_blank"
        >
          <ChatIcon />
          <span className={styles.whatsappText}>{t.whatsapp}</span>
        </a>
      </div>
    </header>
  )
}
