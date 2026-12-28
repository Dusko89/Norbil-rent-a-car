import Link from 'next/link'

import { Logo } from '@/components/Logo'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { MobileMenu, type NavItem } from '@/components/MobileMenu'
import { WhatsAppIcon } from '@/components/icons'
import { contact } from '@/data/company'
import { localizedPath, type Locale } from '@/i18n/locales'
import { getDictionary } from '@/i18n'
import styles from './Header.module.css'

// A Server Component: it renders to plain HTML. Only the language switcher and the phone menu
// run in the browser.
export function Header({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const home = localizedPath(locale, '/')
  // Links start with the home page of the language (/#fleet, /no#fleet), so they also work from a
  // car page. The old site used bare #fleet, which went nowhere there (review finding 4).
  // The contact details are in the footer of every page, so #contact stays on the page.
  const navItems: readonly NavItem[] = [
    { href: `${home}#fleet`, label: t.nav.cars },
    { href: `${home}#concierge`, label: t.nav.concierge },
    { href: `${home}#distances`, label: t.nav.distances },
    { href: `${home}#faq`, label: t.nav.faq },
  ]

  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <Link className={styles.logo} href={home} aria-label={t.a11y.homeLabel}>
          <Logo />
        </Link>

        <nav className={styles.nav} aria-label={t.a11y.mainNav}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <LanguageSwitcher current={locale} label={t.a11y.language} />

          <a
            className={styles.whatsapp}
            href={`https://wa.me/${contact.whatsapp}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            <WhatsAppIcon />
            <span className={styles.whatsappText}>{t.nav.whatsapp}</span>
          </a>

          <MobileMenu
            items={[...navItems, { href: '#contact', label: t.nav.contact }]}
            label={t.nav.menu}
            navLabel={t.a11y.mainNav}
          />
        </div>
      </div>
    </header>
  )
}
