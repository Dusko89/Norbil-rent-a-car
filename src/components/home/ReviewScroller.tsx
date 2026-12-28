'use client'

import { Children, useRef, useState, type ReactNode } from 'react'

import { ChevronIcon } from '../icons'
import styles from './Reviews.module.css'

type Props = { previous: string; next: string; children: ReactNode }

// On a wide screen all reviews stand next to each other. On a phone the list scrolls sideways,
// one review at a time: the guest swipes, or uses the buttons, which only move the same list.
export function ReviewScroller({ previous, next, children }: Props) {
  const list = useRef<HTMLUListElement>(null)
  const [current, setCurrent] = useState(0)
  const count = Children.count(children)

  function show(index: number) {
    const element = list.current
    // CSS decides whether this glides or jumps (reduced motion).
    element?.scrollTo({ left: index * element.clientWidth })
  }

  return (
    <>
      <ul
        ref={list}
        className={styles.list}
        onScroll={({ currentTarget: { scrollLeft, clientWidth } }) => setCurrent(Math.round(scrollLeft / clientWidth))}
      >
        {children}
      </ul>
      <div className={styles.nav}>
        <button type="button" aria-label={previous} disabled={current === 0} onClick={() => show(current - 1)}>
          <ChevronIcon />
        </button>
        <span>
          {current + 1} / {count}
        </span>
        <button type="button" aria-label={next} disabled={current === count - 1} onClick={() => show(current + 1)}>
          <ChevronIcon />
        </button>
      </div>
    </>
  )
}
