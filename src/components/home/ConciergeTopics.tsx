'use client'

import { useState } from 'react'

import { contact } from '@/data/company'
import type { Dictionary } from '@/i18n'
import { WhatsAppIcon } from '../icons'
import styles from './Concierge.module.css'

type Text = Dictionary['home']['concierge']
type Props = Pick<Text, 'chooseTopic' | 'topics' | 'button'>

// The guest picks what they need help with. That changes the note and the message prepared for
// WhatsApp, which they can still edit there before sending. All notes are in the raw HTML and
// share one place on the page, so choosing another one never moves the button below them.
export function ConciergeTopics({ chooseTopic, topics, button }: Props) {
  const [chosen, setChosen] = useState(0)
  const message = topics[chosen]?.whatsappMessage ?? ''
  const whatsapp = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`

  return (
    <>
      <div className={styles.topics} role="group" aria-label={chooseTopic}>
        {topics.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={index === chosen} onClick={() => setChosen(index)}>
            {label}
          </button>
        ))}
      </div>
      <div className={styles.notes}>
        {topics.map(({ label, note }, index) => (
          <p key={label} data-chosen={index === chosen}>
            {note}
          </p>
        ))}
      </div>
      <a className={styles.button} href={whatsapp} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        {button}
      </a>
    </>
  )
}
