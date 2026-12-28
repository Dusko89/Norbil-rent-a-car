'use client'

import { createContext, use, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'

import { DEFAULT_SCENE, NIGHT_SCENE, scenePicture, type SceneId } from '@/data/scenes'

type Shown = { scene: SceneId; previous?: SceneId }
type SceneChoice = Shown & { show: (id: SceneId) => Promise<void> }

const SceneContext = createContext<SceneChoice | null>(null)

export function useScene(): SceneChoice {
  const choice = use(SceneContext)
  if (!choice) throw new Error('useScene needs a SceneProvider above it')
  return choice
}

// The chosen landscape of the home page. The hero and the postcards share it, so both always show
// the same drive. The sections inside stay Server Components: they are passed in as children.
export function SceneProvider({ children }: { children: ReactNode }) {
  const [shown, setShown] = useState<Shown>({ scene: DEFAULT_SCENE })
  const latestChoice = useRef<SceneId>(DEFAULT_SCENE)
  const { scene } = shown

  // At night the whole page is dark, not only the hero. Leaving the home page brings the day back.
  useLayoutEffect(() => {
    const page = document.documentElement
    // The stylesheets of the fleet and the postcards read this to show what belongs to the landscape.
    page.dataset.scene = scene
    if (scene === NIGHT_SCENE) page.dataset.theme = 'night'
    return () => {
      delete page.dataset.scene
      delete page.dataset.theme
    }
  }, [scene])

  const choice = useMemo<SceneChoice>(() => {
    // Another picture is downloaded only when the guest picks it.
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
        setShown((now) => (now.scene === id ? now : { scene: id, previous: now.scene }))
      }
    }
    return { ...shown, show }
  }, [shown])

  return <SceneContext value={choice}>{children}</SceneContext>
}
