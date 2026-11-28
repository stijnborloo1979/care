import { describe, expect, it, vi } from 'vitest'

vi.mock('../../lib/supabase', () => ({ supabase: {} }))

import { zonderPoort53 } from './useWebRTC'

describe('zonderPoort53', () => {
  it('haalt poort 53 weg en laat de rest staan', () => {
    const uit = zonderPoort53([
      {
        urls: [
          'stun:stun.cloudflare.com:3478',
          'stun:stun.cloudflare.com:53',
          'turn:turn.cloudflare.com:3478?transport=udp',
          'turn:turn.cloudflare.com:53?transport=udp',
          'turns:turn.cloudflare.com:5349?transport=tcp',
          'turns:turn.cloudflare.com:443?transport=tcp',
        ],
        username: 'u',
        credential: 'c',
      },
    ])
    expect(uit).toHaveLength(1)
    expect(uit[0].urls).toEqual([
      'stun:stun.cloudflare.com:3478',
      'turn:turn.cloudflare.com:3478?transport=udp',
      'turns:turn.cloudflare.com:5349?transport=tcp',
      'turns:turn.cloudflare.com:443?transport=tcp',
    ])
    expect(uit[0].username).toBe('u')
  })

  it('laat een server zonder bruikbare adressen weg', () => {
    expect(zonderPoort53([{ urls: 'stun:x:53' }])).toEqual([])
  })
})
