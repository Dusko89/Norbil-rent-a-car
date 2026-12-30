import { describe, expect, it } from 'vitest'

import { visitorKey } from './rateLimit'

describe('visitorKey', () => {
  it('uses an IPv4 address as it is', () => {
    expect(visitorKey('203.0.113.7')).toBe('203.0.113.7')
  })

  it('counts one IPv6 block as one visitor', () => {
    expect(visitorKey('2001:db8:1:2:aaaa:bbbb:cccc:dddd')).toBe('2001:db8:1:2')
    expect(visitorKey('2001:db8:1:2::1')).toBe('2001:db8:1:2')
    expect(visitorKey('2001:db8::1')).toBe('2001:db8:0:0')
    expect(visitorKey('2001:db8:1:3::1')).not.toBe(visitorKey('2001:db8:1:2::1'))
  })
})
