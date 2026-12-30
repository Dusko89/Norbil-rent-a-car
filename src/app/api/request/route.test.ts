import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { addDays, todayInMontenegro } from '@/lib/dates'
import { POST } from './route'

const cloudflare = vi.hoisted(() => ({ env: {} as Record<string, unknown> }))
vi.mock('@opennextjs/cloudflare', () => ({ getCloudflareContext: async () => cloudflare }))
const limit = vi.fn<(options: { key: string }) => Promise<{ success: boolean }>>()

// Nothing leaves the computer: fetch is replaced, and the key is invented.
const resend = vi.fn<typeof fetch>()
const turnstile = vi.fn<typeof fetch>()
const fakeFetch: typeof fetch = (url, init) =>
  String(url).startsWith('https://challenges.cloudflare.com/') ? turnstile(url, init) : resend(url, init)
const log = vi.spyOn(console, 'error')

const today = todayInMontenegro()
const valid = {
  locale: 'no',
  carId: 'renault-clio',
  loc: 'tivat',
  from: addDays(today, 30),
  to: addDays(today, 37),
  fromTime: '10:00',
  toTime: '12:00',
  extraIds: [],
  fullCoverage: false,
  name: 'Test Guest',
  email: 'guest@example.com',
  phone: '+47 000 00 000',
  flight: '',
  message: '',
  consent: true,
  website: '',
  turnstileToken: 'test-token',
}

function send(body: unknown, headers: Record<string, string> = {}) {
  const json = typeof body === 'string' ? body : JSON.stringify(body)
  return POST(
    new Request('http://localhost/api/request', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'content-length': String(new TextEncoder().encode(json).length),
        ...headers,
      },
      body: json,
    }),
  )
}

const sentEmails = () =>
  resend.mock.calls.map(([url, init]) => ({
    url,
    headers: new Headers(init?.headers),
    body: JSON.parse(String(init?.body)) as Record<string, unknown>,
  }))

beforeEach(() => {
  vi.stubGlobal('fetch', fakeFetch)
  vi.stubEnv('RESEND_API_KEY', 'test-key')
  vi.stubEnv('TURNSTILE_SECRET_KEY', 'test-secret')
  turnstile.mockReset().mockImplementation(async () => Response.json({ success: true }))
  resend.mockReset().mockImplementation(async () => Response.json({ id: 'test' }))
  log.mockReset()
  limit.mockReset().mockImplementation(async () => ({ success: true }))
  cloudflare.env = { REQUEST_LIMITER: { limit } }
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe('POST /api/request', () => {
  it('sends the request to NORBIL and a confirmation to the guest', async () => {
    const response = await send(valid)
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ ok: true })

    const [owner, guest] = sentEmails()
    expect(owner).toMatchObject({
      url: 'https://api.resend.com/emails',
      body: { to: ['booking@norbil.me'], reply_to: 'guest@example.com' },
    })
    expect(guest).toMatchObject({ body: { to: ['guest@example.com'], reply_to: 'booking@norbil.me' } })
    expect(String(guest?.body.subject)).toContain('Vi har mottatt forespørselen din')
    expect(owner?.headers.get('authorization')).toBe('Bearer test-key')
    // Resend refuses requests without one, and Workers do not add it.
    expect(owner?.headers.get('user-agent')).toBeTruthy()
  })

  it('uses the same key when the same request is sent again, so nobody gets it twice', async () => {
    await send(valid)
    await send(valid)
    await send({ ...valid, fullCoverage: true })
    const keys = sentEmails().map(({ headers }) => headers.get('idempotency-key'))
    expect(keys[0]).toBe(keys[2])
    expect(keys[1]).toBe(keys[3])
    expect(new Set(keys).size).toBe(4)
  })

  it('answers with error codes and sends nothing when a field is wrong', async () => {
    const response = await send({ ...valid, email: 'guest', consent: false })
    expect(response.status).toBe(422)
    expect(await response.json()).toEqual({ ok: false, errors: { email: 'invalid', consent: 'required' } })
    expect(resend).not.toHaveBeenCalled()
  })

  it('sends nothing for a pick-up later today', async () => {
    const response = await send({ ...valid, from: today, fromTime: '23:30' })
    expect(response.status).toBe(422)
    expect(await response.json()).toEqual({ ok: false, errors: { fromTime: 'too-soon' } })
    expect(resend).not.toHaveBeenCalled()
  })

  it('asks Cloudflare whether the token is real before it sends anything', async () => {
    await send(valid)
    const [url, init] = turnstile.mock.calls[0] ?? []
    expect(url).toBe('https://challenges.cloudflare.com/turnstile/v0/siteverify')
    expect(JSON.parse(String(init?.body))).toEqual({ secret: 'test-secret', response: 'test-token' })
  })

  it('sends nothing when the token is missing, refused or cannot be checked', async () => {
    expect((await send({ ...valid, turnstileToken: undefined })).status).toBe(403)
    expect((await send({ ...valid, turnstileToken: 'a'.repeat(2049) })).status).toBe(403)
    expect(turnstile).not.toHaveBeenCalled()

    turnstile.mockResolvedValueOnce(Response.json({ success: false, 'error-codes': ['timeout-or-duplicate'] }))
    expect((await send(valid)).status).toBe(403)
    turnstile.mockRejectedValueOnce(new Error('offline'))
    expect((await send(valid)).status).toBe(403)
    vi.stubEnv('TURNSTILE_SECRET_KEY', '')
    expect((await send(valid)).status).toBe(403)
    expect(resend).not.toHaveBeenCalled()
  })

  // A token works once, so it must survive a typing mistake that only the server found.
  it('does not use up the token when a field is wrong', async () => {
    await send({ ...valid, email: 'guest' })
    expect(turnstile).not.toHaveBeenCalled()
  })

  it('makes a visitor over the limit wait, before the token is used or anything is sent', async () => {
    limit.mockResolvedValueOnce({ success: false })
    const response = await send(valid, { 'cf-connecting-ip': '203.0.113.7' })
    expect(response.status).toBe(429)
    expect(await response.json()).toEqual({ ok: false })
    expect(limit).toHaveBeenCalledWith({ key: '203.0.113.7' })
    expect(turnstile).not.toHaveBeenCalled()
    expect(resend).not.toHaveBeenCalled()
  })

  it('does not count a request with a wrong field', async () => {
    await send({ ...valid, email: 'guest' }, { 'cf-connecting-ip': '203.0.113.7' })
    expect(limit).not.toHaveBeenCalled()
  })

  it('still accepts requests when the limit cannot be checked, and never logs the address', async () => {
    const headers = { 'cf-connecting-ip': '203.0.113.7' }
    limit.mockRejectedValueOnce(new Error('failed for 203.0.113.7'))
    expect((await send(valid, headers)).status).toBe(200)
    cloudflare.env = {}
    expect((await send(valid, headers)).status).toBe(200)
    expect(log).toHaveBeenCalledTimes(2)
    expect(JSON.stringify(log.mock.calls)).not.toContain('203.0.113.7')
  })

  it('refuses a filled trap field, broken JSON, other content types and large bodies', async () => {
    expect((await send({ ...valid, website: 'https://example.com' })).status).toBe(400)
    expect((await send('{')).status).toBe(400)
    expect((await send(valid, { 'content-type': 'text/plain' })).status).toBe(415)
    expect((await send({ ...valid, message: 'a'.repeat(30_000) })).status).toBe(413)
    expect(resend).not.toHaveBeenCalled()
  })

  it('fails, and does not write to the guest, when NORBIL did not get the request', async () => {
    resend.mockResolvedValueOnce(Response.json({ name: 'daily_quota_exceeded' }, { status: 429 }))
    expect((await send(valid)).status).toBe(502)
    expect(resend).toHaveBeenCalledTimes(1)
  })

  it('still succeeds when only the guest’s confirmation fails', async () => {
    resend.mockResolvedValueOnce(Response.json({ id: 'test' })).mockRejectedValueOnce(new Error('offline'))
    expect((await send(valid)).status).toBe(200)
    expect(log).toHaveBeenCalledTimes(1)
  })

  it('does not claim success without an API key', async () => {
    vi.stubEnv('RESEND_API_KEY', '')
    expect((await send(valid)).status).toBe(502)
    expect(resend).not.toHaveBeenCalled()
  })

  it('never logs personal data, even when Resend repeats it in an error', async () => {
    resend.mockImplementation(async () =>
      Response.json({ name: 'validation_error', message: 'Invalid: guest@example.com' }, { status: 400 }),
    )
    await send(valid)
    expect(log).toHaveBeenCalled()
    const logged = JSON.stringify(log.mock.calls)
    expect(logged).toContain('validation_error')
    for (const secret of ['guest@example.com', 'Test Guest', '000 00 000', 'test-key', 'test-secret', 'test-token']) {
      expect(logged).not.toContain(secret)
    }
  })
})
