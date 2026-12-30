// Stops one visitor from sending many requests in a row. Turnstile keeps bots out, but a person can
// pass it again and again, and every request costs two of the day's emails. Server only.
//
// Cloudflare counts (REQUEST_LIMITER in wrangler.jsonc, where the numbers are). The count is
// approximate and separate in each Cloudflare location, so this slows abuse down; it is not a daily cap.

import { getCloudflareContext } from '@opennextjs/cloudflare'

type RateLimiter = { limit(options: { key: string }): Promise<{ success: boolean }> }

// True when this visitor has to wait. If nothing can be counted the answer is no: a real guest's
// request matters more than the limit, and Turnstile still checks it.
export async function isOverLimit(headers: Headers): Promise<boolean> {
  // Set by Cloudflare itself, so a visitor cannot choose it. Never logged.
  const address = headers.get('cf-connecting-ip')
  if (!address) return false

  try {
    const { env } = await getCloudflareContext({ async: true })
    const limiter = (env as { REQUEST_LIMITER?: RateLimiter }).REQUEST_LIMITER
    if (!limiter) {
      console.error('Rate limit: REQUEST_LIMITER is not set')
      return false
    }
    const { success } = await limiter.limit({ key: visitorKey(address) })
    return !success
  } catch (error) {
    console.error('Rate limit could not be checked:', error instanceof Error ? error.name : 'unknown error')
    return false
  }
}

// One IPv6 connection owns a whole block of addresses and can change them freely, so the block
// (the first four groups) counts as one visitor. An IPv4 address is used as it is.
export function visitorKey(address: string): string {
  if (!address.includes(':')) return address
  const groups = (address.split('::')[0] ?? '').split(':').filter(Boolean)
  return [...groups, '0', '0', '0', '0'].slice(0, 4).join(':')
}
