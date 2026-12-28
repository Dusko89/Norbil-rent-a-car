'use client'

import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useId, useRef, useState } from 'react'

import { WhatsAppIcon, HeadsetIcon, MailIcon, PhoneIcon } from '@/components/icons'
import { contact } from '@/data/company'
import type { Dictionary } from '@/i18n'
import { useDismiss } from './useDismiss'
import styles from './ContactButton.module.css'

// True once the guest has scrolled past the search form. The round button would cover
// the form or the points under it, so the stylesheet hides it until then. WhatsApp is in the header all the time.
function usePastSearch(): boolean {
  const pathname = usePathname()
  const [past, setPast] = useState(false)

  useEffect(() => {
    // The box around the form, not the form: React replaces the form once it has read the URL.
    const search = document.querySelector('[data-trip-search]')
    if (!search) return
    const observer = new IntersectionObserver(([entry]) => setPast(!entry?.isIntersecting))
    observer.observe(search)
    return () => observer.disconnect()
  }, [pathname])

  return past
}

// The floating contact button of the live site: call, call in Norwegian, WhatsApp and email.
// New here: it closes on Escape and on a click outside, and Escape returns focus to the button.
export function ContactButton({ t }: { t: Dictionary['contactPanel'] }) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const container = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  useDismiss(open, close, container, button)
  const pastSearch = usePastSearch()

  const whatsapp = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(t.whatsappMessage)}`
  const email = `mailto:${contact.email}?subject=${encodeURIComponent(t.emailSubject)}`

  return (
    <div ref={container} className={styles.contact} data-shown={pastSearch || open || undefined}>
      <ul id={panelId} className={styles.panel} hidden={!open}>
        <li>
          <a href={`tel:${contact.phone.e164}`}>
            <PhoneIcon />
            <span>
              {t.call}
              <small>{contact.phone.display}</small>
            </span>
          </a>
        </li>
        <li>
          <a href={`tel:${contact.phoneNorwegian.e164}`}>
            <PhoneIcon />
            <span>
              {t.callNorwegian}
              <small>{contact.phoneNorwegian.display}</small>
            </span>
          </a>
        </li>
        <li>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </a>
        </li>
        <li>
          <a href={email}>
            <MailIcon />
            <span>{t.email}</span>
          </a>
        </li>
      </ul>
      <button
        ref={button}
        type="button"
        className={styles.button}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={t.open}
        onClick={() => setOpen((value) => !value)}
      >
        <HeadsetIcon />
      </button>
    </div>
  )
}
