'use client'

import { useLayoutEffect, useRef, useState } from 'react'

import { CoastIcon, LakeIcon, PeaksIcon } from '@/components/icons'
import { DEFAULT_SCENE, NIGHT_SCENE, SCENE_IDS, scenePicture, type SceneId } from '@/data/scenes'
import type { Dictionary } from '@/i18n'
import styles from './HeroScene.module.css'
import { Birds, NightSky } from './Sky'

const ICONS = { coast: CoastIcon, lake: LakeIcon, peaks: PeaksIcon }

type HeroText = Dictionary['home']['hero']
type Props = {
  eyebrow: string
  lede: string
  chooseScene: string
  scenes: HeroText['scenes']
}

// The heading, the illustration and the buttons that change it. The first scene is in the raw
// HTML and visible on first paint. Another picture is downloaded only when the guest picks it.
// The search is outside this component, so changing the scene never touches what they typed.
export function HeroScene({ eyebrow, lede, chooseScene, scenes }: Props) {
  const [{ scene, previous }, setShown] = useState<{ scene: SceneId; previous?: SceneId }>({ scene: DEFAULT_SCENE })
  const latestChoice = useRef<SceneId>(DEFAULT_SCENE)
  const { title, alt } = scenes[scene]

  // At night the whole page is dark, not only the hero. Leaving the home page brings the day back.
  useLayoutEffect(() => {
    const page = document.documentElement
    // The fleet's stylesheet reads this to mark the car of the chosen landscape.
    page.dataset.scene = scene
    if (scene === NIGHT_SCENE) page.dataset.theme = 'night'
    return () => {
      delete page.dataset.scene
      delete page.dataset.theme
    }
  }, [scene])

  async function show(id: SceneId) {
    latestChoice.current = id
    const { src, srcSet, sizes } = scenePicture(id)
    const image = new Image()
    image.sizes = sizes
    image.srcset = srcSet
    image.src = src
    try {
      await image.decode()
    } catch {
      // The picture did not arrive: keep the current scene. Pressing the button tries again.
      return
    }
    // A slow picture must not replace one the guest picked after it.
    if (latestChoice.current === id) {
      setShown((shown) => (shown.scene === id ? shown : { scene: id, previous: shown.scene }))
    }
  }

  return (
    <div className={styles.scene} data-scene={scene}>
      <div className={`wrap ${styles.copy}`}>
        <h1 id="hero-title" className={styles.title}>
          <span className={styles.eyebrow}>{eyebrow}</span>{' '}
          <span className={styles.slogan}>
            {title.start}{' '}
            <span className={styles.marked}>
              {title.marked}
              <svg key={scene} className={styles.stroke} viewBox="0 0 242 24" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 17C74 2 178 0 232 10Q133 7 56 21" pathLength={1} />
              </svg>
            </span>
            <span className={styles.stop}>.</span>
          </span>
        </h1>
        <p className={styles.lede}>{lede}</p>
      </div>

      <figure className={styles.picture}>
        {/* The previous picture stays underneath while the new one is drawn over it. */}
        {SCENE_IDS.filter((id) => id === scene || id === previous).map((id) => (
          <div key={id} className={styles.layer} data-state={id !== scene ? 'leaving' : previous && 'entering'}>
            <div className={styles.canvas}>
              {/* eslint-disable-next-line @next/next/no-img-element -- sized copies are made in advance */}
              <img {...scenePicture(id)} alt={id === scene ? alt : ''} fetchPriority="high" />
            </div>
          </div>
        ))}
        <div className={`${styles.canvas} ${styles.sky}`}>{scene === NIGHT_SCENE ? <NightSky /> : <Birds />}</div>
      </figure>

      <div className={`wrap ${styles.switcher}`} role="group" aria-label={chooseScene}>
        {SCENE_IDS.map((id) => {
          const SceneIcon = ICONS[id]
          return (
            <button
              key={id}
              type="button"
              className={styles.choice}
              aria-pressed={id === scene}
              onClick={() => void show(id)}
            >
              <SceneIcon className={styles.icon} />
              {scenes[id].label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
