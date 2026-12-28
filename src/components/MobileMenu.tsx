'use client'

import { useCallback, useId, useRef, useState } from 'react'

import { NavLink, type NavItem } from './NavLink'
import { useDismiss } from './useDismiss'
import styles from './MobileMenu.module.css'

// The phone and tablet menu. The panel is in the raw HTML but `hidden` until the button opens it;
// the desktop <nav> carries the same links for wider screens.
export function MobileMenu({ items, label, navLabel }: { items: readonly NavItem[]; label: string; navLabel: string }) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const container = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  useDismiss(open, close, container, button)

  return (
    <div ref={container} className={styles.menu}>
      <button
        ref={button}
        type="button"
        className={styles.button}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.icon} aria-hidden="true" />
        <span className={styles.label}>{label}</span>
      </button>
      <nav id={panelId} className={styles.panel} aria-label={navLabel} hidden={!open}>
        <ul>
          {items.map((item) => (
            <li key={item.hash}>
              {/* Same-page anchors do not reload the page, so the menu closes on click. */}
              <NavLink item={item} onClick={close} />
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
