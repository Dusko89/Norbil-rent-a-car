'use client'

import { useEffect, type RefObject } from 'react'

// Closes a menu or panel on Escape or on a click outside it. Escape also moves focus back to
// the button that opened it, so keyboard users do not lose their place.
// (The old contact panel stayed open on both: review finding 9.)
export function useDismiss(
  open: boolean,
  close: () => void,
  container: RefObject<HTMLElement | null>,
  trigger: RefObject<HTMLElement | null>,
): void {
  useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      close()
      trigger.current?.focus()
    }

    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !container.current?.contains(event.target)) close()
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open, close, container, trigger])
}
