'use client'

import { CoastIcon, LakeIcon, PeaksIcon } from '@/components/icons'
import { SCENE_IDS, type SceneId } from '@/data/scenes'
import { useScene } from './SceneProvider'
import styles from './SceneSwitcher.module.css'

const ICONS = { coast: CoastIcon, lake: LakeIcon, peaks: PeaksIcon }

type Props = {
  label: string
  scenes: Readonly<Record<SceneId, { readonly label: string }>>
}

// Coast, Lake, Peaks: the same buttons in the hero and above the postcards.
export function SceneSwitcher({ label, scenes }: Props) {
  const { scene, show } = useScene()

  return (
    <div className={styles.switcher} role="group" aria-label={label}>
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
  )
}
