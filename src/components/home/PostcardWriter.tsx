'use client'

import { useEffect, useId, useRef, useState } from 'react'

import { SCENE_STOPS, type SceneId } from '@/data/scenes'
import { CARD_HEIGHT, CARD_WIDTH, loadCardPicture, paintPostcard } from '@/lib/postcard'
import type { PostcardText } from './Postcard'
import styles from './Postcard.module.css'

const MESSAGE_LENGTH = 90

type Props = {
  id: SceneId
  place: string
  alt: string
  text: PostcardText
  message: string
  onMessage: (message: string) => void
  onClose: () => void
}

// The window where the guest writes the message and saves the card as a picture. The card is drawn
// in the browser: the message is never sent anywhere, not even to us.
export function PostcardWriter({ id, place, alt, text, message, onMessage, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  // The large picture is downloaded only now, when the window opens.
  const [picture] = useState(() => loadCardPicture(id))
  const [card, setCard] = useState<{ url: string; message: string }>()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [])

  useEffect(() => {
    let stale = false
    paintPostcard({ picture, scene: id, place, stops: SCENE_STOPS[id], message }).then(
      (blob) => {
        if (!stale) setCard({ url: URL.createObjectURL(blob), message })
      },
      () => {
        if (!stale) setFailed(true)
      },
    )
    // Typing goes on while a card is drawn: only the newest one may be shown.
    return () => {
      stale = true
    }
  }, [picture, id, place, message])

  // Frees the memory of the old card when a new one replaces it.
  const url = card?.url
  useEffect(() => {
    if (url) return () => URL.revokeObjectURL(url)
  }, [url])

  return (
    <dialog
      ref={dialog}
      className={styles.window}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        // A click on the dialog itself, not on its content, is a click on the dark area around it.
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      <div className={styles.stationery}>
        <div className={styles.windowHead}>
          <h2 id={titleId}>{text.write}</h2>
          <button type="button" className={styles.close} aria-label={text.close} onClick={() => dialog.current?.close()}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className={styles.preview}>
          {/* eslint-disable-next-line @next/next/no-img-element -- drawn in the browser */}
          {url && <img src={url} alt={alt} width={CARD_WIDTH} height={CARD_HEIGHT} />}
        </div>

        <label className={styles.message}>
          {text.message}
          <input
            type="text"
            maxLength={MESSAGE_LENGTH}
            autoComplete="off"
            value={message}
            onChange={(event) => onMessage(event.target.value)}
          />
        </label>

        {/* No address until the card with the current message is ready. */}
        <a
          className={styles.save}
          href={card?.message === message ? url : undefined}
          aria-disabled={card?.message !== message}
          download={`NORBIL-${id}.jpg`}
        >
          {text.save}
        </a>
        <p className={styles.status} role="status">
          {failed ? text.failed : ''}
        </p>
      </div>
    </dialog>
  )
}
