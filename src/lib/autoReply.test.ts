import { describe, expect, it } from 'vitest'

import { passesDmarc, skipReason } from './autoReply'

const incoming = (headers: Record<string, string> = {}, from = 'guest@example.com') => ({
  from,
  headers: new Headers({ From: 'Test Guest <guest@example.com>', ...headers }),
})

describe('skipReason', () => {
  it('answers a person who writes for the first time', () => {
    expect(skipReason(incoming())).toBeUndefined()
    expect(skipReason(incoming({ From: 'guest@example.com' }))).toBeUndefined()
    expect(skipReason(incoming({ From: 'Guest <Guest@Example.com>' }))).toBeUndefined()
    expect(skipReason(incoming({ 'Auto-Submitted': 'no' }))).toBeUndefined()
  })

  it.each([
    ['another automatic reply', { 'Auto-Submitted': 'auto-replied' }],
    ['a newsletter', { 'List-Unsubscribe': '<https://example.com/stop>' }],
    ['a mailing list', { 'List-Id': '<list.example.com>' }],
    ['bulk mail', { Precedence: 'bulk' }],
  ])('does not answer %s', (_, headers) => {
    expect(skipReason(incoming(headers))).toBe('machine')
  })

  it.each(['noreply@example.com', 'no-reply@example.com', 'mailer-daemon@example.com', 'bounce+1@example.com'])(
    'does not answer %s',
    (from) => {
      expect(skipReason(incoming({ From: from }, from))).toBe('machine')
    },
  )

  it('does not take a real name for a machine', () => {
    const from = 'norah.postma@example.com'
    expect(skipReason(incoming({ From: from }, from))).toBeUndefined()
  })

  it('does not answer a bounce, which has no sender', () => {
    expect(skipReason(incoming({}, ''))).toBe('no-sender')
  })

  it('does not answer the requests that the website itself sends', () => {
    expect(skipReason(incoming({ From: 'NORBIL <booking@norbil.me>' }, 'booking@norbil.me'))).toBe('our-own')
  })

  it('does not answer inside a conversation', () => {
    expect(skipReason(incoming({ 'In-Reply-To': '<1@norbil.me>' }))).toBe('conversation')
    expect(skipReason(incoming({ References: '<1@norbil.me>' }))).toBe('conversation')
  })

  it('does not answer when the visible sender is someone else', () => {
    expect(skipReason(incoming({ From: 'Other <other@example.org>' }))).toBe('other-sender')
    expect(skipReason(incoming({ From: '"guest@example.com" <other@example.org>' }))).toBe('other-sender')
  })
})

describe('passesDmarc', () => {
  const pass = 'Authentication-Results: mx.cloudflare.net; spf=pass; dkim=pass; dmarc=pass'

  it("accepts Cloudflare's result on top of the email", () => {
    expect(passesDmarc(`${pass}\r\nFrom: guest@example.com\r\n\r\nHello`)).toBe(true)
    expect(
      passesDmarc('Received: x\r\nAuthentication-Results: mx.cloudflare.net;\r\n\tdkim=pass;\r\n\tdmarc=pass header.from=example.com\r\n\r\n'),
    ).toBe(true)
  })

  it.each([
    ['a failed check', 'Authentication-Results: mx.cloudflare.net; spf=pass; dmarc=fail'],
    ['no DMARC record', 'Authentication-Results: mx.cloudflare.net; spf=pass; dmarc=none'],
    ['another server', 'Authentication-Results: mail.example.com; dmarc=pass'],
    ['no result', 'From: guest@example.com'],
    ['a result further down', `Authentication-Results: mx.cloudflare.net; dmarc=fail\r\n${pass}`],
    ['a result in the text of the email', `From: guest@example.com\r\n\r\n${pass}`],
    ['words in a comment', 'Authentication-Results: mx.cloudflare.net; spf=fail (x; dmarc=pass); dmarc=fail'],
    ['words in quotes', 'Authentication-Results: mx.cloudflare.net; spf=fail smtp.mailfrom="x; dmarc=pass"'],
    ['two results', `${pass}; dmarc=fail`],
  ])('refuses %s', (_, head) => {
    expect(passesDmarc(`${head}\r\n\r\n`)).toBe(false)
  })
})
