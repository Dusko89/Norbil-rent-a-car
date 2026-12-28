import Link from 'next/link'

import { Logo } from '@/components/Logo'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { MobileMenu } from '@/components/MobileMenu'
import { NavLink, type NavItem } from '@/components/NavLink'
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
  // They carry the dates and the pick-up point along, so a look at a postcard does not lose them.
  // The contact details are in the footer of every page, so #contact stays on the page.
  const navItems: readonly NavItem[] = [
    { path: home, hash: '#fleet', label: t.nav.cars },
    { path: home, hash: '#concierge', label: t.nav.concierge },
    { path: home, hash: '#trips', label: t.nav.trips },
    { path: home, hash: '#distances', label: t.nav.distances },
    { path: home, hash: '#faq', label: t.nav.faq },
  ]

  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <Link className={styles.logo} href={home} aria-label={t.a11y.homeLabel}>
          <Logo />
        </Link>

        <nav className={styles.nav} aria-label={t.a11y.mainNav}>
          {navItems.map((item) => (
            <NavLink key={item.hash} item={item} />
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
            items={[...navItems, { hash: '#contact', label: t.nav.contact }]}
            label={t.nav.menu}
            navLabel={t.a11y.mainNav}
          />
        </div>
      </div>
    </header>
  )
}
