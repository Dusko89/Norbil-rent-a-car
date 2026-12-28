'use client'

import { useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { PlusIcon } from '@/components/icons'
import { ShowMore } from '@/components/ShowMore'
import styles from './Faq.module.css'

export type Question = { readonly q: string; readonly a: string }
// How many questions to show before the button, and its two labels.
export type Shorten = { readonly after: number; readonly more: string; readonly fewer: string }

// Native <details>: every answer is in the raw HTML, and the browser handles opening and the keyboard.
export function Questions({ items, shorten }: { items: readonly Question[]; shorten?: Shorten }) {
  const [all, setAll] = useState(false)
  const list = useRef<HTMLDivElement>(null)
  const listId = useId()

  function toggle() {
    // flushSync: the questions must be visible before one of them can take the focus.
    flushSync(() => setAll(!all))
    if (all || !shorten) return
    // Keyboard and screen reader users go on from the first new question, not from below the last one.
    list.current?.querySelectorAll('summary')[shorten.after]?.focus({ preventScroll: true })
  }

  return (
    <div>
      <div ref={list} id={listId} className={styles.list}>
        {items.map((item, index) => (
          <details key={item.q} open={index === 0} hidden={shorten && !all && index >= shorten.after}>
            <summary>
              {item.q}
              <PlusIcon />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
      {shorten && items.length > shorten.after && (
        <ShowMore open={all} controls={listId} more={shorten.more} fewer={shorten.fewer} onToggle={toggle} />
      )}
    </div>
  )
}
