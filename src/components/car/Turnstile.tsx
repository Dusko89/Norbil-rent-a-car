'use client'

import { useEffect, useEffectEvent, useRef } from 'react'

import { localeConfig, type Locale } from '@/i18n/locales'

// Cloudflare Turnstile: checks that a person, not a bot, sends the form. It usually works without
// any click and stays invisible; only a doubtful visitor sees a checkbox. The token it gives is
// worth nothing until the server has checked it (src/lib/turnstile.ts).

// Public by design: every visitor's browser gets it. The secret key exists only on the server.
const SITE_KEY = '0x4AAAAAAHDAvwHm0jqacRla'
// Cloudflare's test key. The real key is not allowed on localhost, and the server's real secret
// refuses the test token, so this cannot be used to get around the check.
const TEST_SITE_KEY = '1x00000000000000000000AA'
const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
// The normal widget needs this much width; on narrower phones the compact one is used.
const FLEXIBLE_MIN_WIDTH = 300

type TurnstileApi = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string | undefined
  remove: (widgetId: string) => void
}

let script: Promise<TurnstileApi> | undefined

function loadTurnstile(): Promise<TurnstileApi> {
  script ??= new Promise<TurnstileApi>((resolve, reject) => {
    const element = document.createElement('script')
    element.src = SCRIPT_URL
    element.async = true
    element.onload = () => {
      const { turnstile } = window as { turnstile?: TurnstileApi }
      if (turnstile) resolve(turnstile)
      else reject(new Error('Turnstile did not start'))
    }
    element.onerror = () => {
      element.remove()
      reject(new Error('Turnstile did not load'))
    }
    document.head.append(element)
  }).catch((error: unknown) => {
    // Forget the failure, so the guest can try again after a lost connection.
    script = undefined
    throw error
  })
  return script
}

type Props = {
  locale: Locale
  // undefined: the last token is no longer valid.
  onToken: (token: string | undefined) => void
  onError: () => void
  // The guest has to click something in the widget.
  onInteractive: (needed: boolean) => void
}

// A token works once. To get a new one, give the component a new key.
export function Turnstile({ locale, onToken, onError, onInteractive }: Props) {
  const container = useRef<HTMLDivElement>(null)
  // The widget lives longer than one render, so its callbacks must always see the latest props.
  const tokenChanged = useEffectEvent(onToken)
  const failed = useEffectEvent(onError)
  const interactive = useEffectEvent(onInteractive)

  useEffect(() => {
    let widgetId: string | undefined
    let turnstile: TurnstileApi | undefined
    let removed = false

    loadTurnstile().then(
      (api) => {
        const element = container.current
        if (removed || !element) return
        turnstile = api
        widgetId = api.render(element, {
          sitekey: ['localhost', '127.0.0.1'].includes(location.hostname) ? TEST_SITE_KEY : SITE_KEY,
          language: localeConfig[locale].htmlLang,
          theme: 'light',
          size: element.clientWidth < FLEXIBLE_MIN_WIDTH ? 'compact' : 'flexible',
          appearance: 'interaction-only',
          'response-field': false,
          callback: (token: string) => tokenChanged(token),
          'expired-callback': () => tokenChanged(undefined),
          'error-callback': () => failed(),
          'before-interactive-callback': () => interactive(true),
          'after-interactive-callback': () => interactive(false),
        })
      },
      () => {
        if (!removed) failed()
      },
    )

    return () => {
      removed = true
      if (widgetId) turnstile?.remove(widgetId)
    }
  }, [locale])

  return <div ref={container} />
}
