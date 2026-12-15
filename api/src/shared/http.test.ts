import { describe, expect, it } from 'vitest'
import { allowedOrigin, apiError } from './http.js'

describe('allowedOrigin', () => {
  it('allows a configured origin', () => {
    process.env.ALLOWED_ORIGINS = 'https://example.github.io,http://localhost:5173'

    expect(allowedOrigin('https://example.github.io')).toBe('https://example.github.io')
  })

  it('rejects an origin that was not configured', () => {
    process.env.ALLOWED_ORIGINS = 'https://example.github.io'

    expect(allowedOrigin('https://attacker.example')).toBeUndefined()
  })
})

describe('apiError', () => {
  it('returns the project API error envelope', () => {
    const response = apiError(404, 'NOT_FOUND', 'Bill not found')

    expect(response.status).toBe(404)
    expect(response.jsonBody).toEqual({
      error: {
        code: 'NOT_FOUND',
        message: 'Bill not found',
      },
    })
  })
})
