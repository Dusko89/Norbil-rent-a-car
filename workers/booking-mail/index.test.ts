import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import worker from './index'

// No email leaves the computer: Resend is replaced by this function.
const resend = vi.fn<typeof fetch>()
const forward = vi.fn<(to: string) => Promise<void>>()
const env = { FORWARD_TO: 'owner@example.com' }

function message({ from = 'guest@example.com', dmarc = 'pass', text = 'SECRET-TEXT' } = {}) {
  const raw = `Authentication-Results: mx.cloudflare.net; dmarc=${dmarc}\r\nFrom: ${from}\r\n\r\n${text}`
  return { from, headers: new Headers({ From: from }), raw: new Blob([raw]).stream(), forward }
}

const log = vi.spyOn(console, 'log').mockImplementation(() => {})
const errorLog = vi.spyOn(console, 'error').mockImplementation(() => {})

beforeEach(() => {
  vi.stubGlobal('fetch', resend)
  vi.stubEnv('RESEND_API_KEY', 'test-key')
  resend.mockReset().mockImplementation(async () => Response.json({ id: 'test' }))
  forward.mockReset().mockResolvedValue()
  log.mockClear()
  errorLog.mockClear()
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

const sentHeaders = (call: number) => new Headers(resend.mock.calls[call]?.[1]?.headers)
const sentBody = (call: number) => JSON.parse(String(resend.mock.calls[call]?.[1]?.body))

describe('booking mail', () => {
  it('forwards the email first and then answers the guest', async () => {
    await worker.email(message(), env)
    expect(forward).toHaveBeenCalledExactlyOnceWith('owner@example.com')
    expect(forward.mock.invocationCallOrder[0]).toBeLessThan(resend.mock.invocationCallOrder[0] ?? 0)
    expect(sentBody(0)).toMatchObject({
      from: 'NORBIL <booking@norbil.me>',
      to: ['guest@example.com'],
      headers: { 'Auto-Submitted': 'auto-replied' },
    })
    expect(sentBody(0).text).toContain('Nothing is booked or confirmed yet.')
    expect(JSON.stringify(sentBody(0))).not.toContain('SECRET-TEXT')
  })

  it('uses the same key for the same guest, so Resend sends one answer in 24 hours', async () => {
    await worker.email(message(), env)
    await worker.email(message({ text: 'Another question' }), env)
    await worker.email(message({ from: 'other@example.com' }), env)
    const keys = [0, 1, 2].map((call) => sentHeaders(call).get('Idempotency-Key'))
    expect(keys[0]).toBe(keys[1])
    expect(keys[2]).not.toBe(keys[0])
    expect(sentBody(1)).toEqual(sentBody(0))
    expect(keys[0]).not.toContain('guest')
  })

  it('forwards but does not answer a sender that is not proven', async () => {
    await worker.email(message({ dmarc: 'fail' }), env)
    expect(forward).toHaveBeenCalledOnce()
    expect(resend).not.toHaveBeenCalled()
  })

  it('lets a failed forward out, so the sending server tries again', async () => {
    forward.mockRejectedValue(new Error('not verified'))
    await expect(worker.email(message(), env)).rejects.toThrow()
    expect(resend).not.toHaveBeenCalled()
  })

  it('never fails because of the answer', async () => {
    resend.mockRejectedValue(new Error('offline'))
    await expect(worker.email(message(), env)).resolves.toBeUndefined()

    const broken = { ...message(), raw: new ReadableStream({ start: (c) => c.error(new Error('broken')) }) }
    await expect(worker.email(broken, env)).resolves.toBeUndefined()
  })

  it('never logs an address or the text', async () => {
    resend.mockImplementation(async () => Response.json({ message: 'guest@example.com' }, { status: 429 }))
    await worker.email(message(), env)
    const logged = JSON.stringify([...log.mock.calls, ...errorLog.mock.calls])
    expect(logged).not.toMatch(/guest@example|SECRET-TEXT|owner@example/)
  })
})
