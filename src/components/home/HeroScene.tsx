'use client'

import { ChevronIcon, PinIcon } from '@/components/icons'
import { NIGHT_SCENE, SCENE_IDS, scenePicture } from '@/data/scenes'
import type { Dictionary } from '@/i18n'
import styles from './HeroScene.module.css'
import { useScene } from './SceneProvider'
import { SceneSwitcher } from './SceneSwitcher'
import { Birds, NightSky } from './Sky'

type HeroText = Dictionary['home']['hero']
type Props = {
  eyebrow: string
  lede: string
  chooseScene: string
  seeTheDrive: string
  scenes: HeroText['scenes']
}

// The heading, the illustration and the buttons that change it. The first scene is in the raw
// HTML and visible on first paint. The choice itself lives in SceneProvider.
// The search is outside this component, so changing the scene never touches what they typed.
export function HeroScene({ eyebrow, lede, chooseScene, seeTheDrive, scenes }: Props) {
  const { scene, previous } = useScene()
  const { title, alt } = scenes[scene]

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

      <div className={`wrap ${styles.switcher}`}>
        <SceneSwitcher label={chooseScene} scenes={scenes} />
      </div>

      {/* Opens the postcard of the same drive. Only the postcard offers the map. */}
      <a className={styles.drive} href="#trips">
        <PinIcon />
        {scenes[scene].place} <span>{seeTheDrive}</span>
        <ChevronIcon />
      </a>
    </div>
  )
}
