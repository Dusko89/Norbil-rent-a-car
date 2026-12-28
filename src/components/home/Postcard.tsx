'use client'

import { useState } from 'react'

import { PostcardIcon } from '@/components/icons'
import { scenePicture, type SceneId } from '@/data/scenes'
import type { Dictionary } from '@/i18n'
import { Postmark } from './Postmark'
import { PostcardWriter } from './PostcardWriter'
import styles from './Postcard.module.css'

export type PostcardText = Pick<
  Dictionary['home']['postcards'],
  'country' | 'write' | 'message' | 'greeting' | 'save' | 'close' | 'failed'
>
type Props = { id: SceneId; place: string; alt: string; text: PostcardText }

// The postcard and the button under it are one button: both open the same window.
export function Postcard({ id, place, alt, text }: Props) {
  const [writing, setWriting] = useState(false)
  // Kept here, so closing the window does not throw away what the guest wrote. It never leaves the browser.
  const [message, setMessage] = useState(text.greeting)

  return (
    <div className={styles.post}>
      <button type="button" className={styles.open} aria-haspopup="dialog" onClick={() => setWriting(true)}>
        <span className={styles.card}>
          <span className={styles.picture}>
            {/* The same files as in the hero, so the browser does not download them twice. */}
            {/* eslint-disable-next-line @next/next/no-img-element -- sized copies are made in advance */}
            <img {...scenePicture(id)} alt="" loading="lazy" />
          </span>
          <span className={styles.place}>
            {place}, {text.country}
          </span>
          <Postmark className={styles.postmark} id={id} />
        </span>
        <span className={styles.write}>
          <PostcardIcon />
          <span>{text.write}</span>
        </span>
      </button>

      {writing && (
        <PostcardWriter
          id={id}
          place={place}
          alt={alt}
          text={text}
          message={message}
          onMessage={setMessage}
          onClose={() => setWriting(false)}
        />
      )}
    </div>
  )
}
