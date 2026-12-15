import type { HttpResponseInit } from '@azure/functions'
import type { ApiError } from '../models/models.js'

export function json(status: number, body: unknown, corsOrigin?: string): HttpResponseInit {
  const headers: Record<string, string> = {
    'content-type': 'application/json',
  }
  if (corsOrigin) headers['access-control-allow-origin'] = corsOrigin
  headers['cache-control'] = 'public, max-age=300'

  return { status, jsonBody: body, headers }
}

export function apiError(status: number, code: string, message: string, corsOrigin?: string) {
  const body: ApiError = { error: { code, message } }
  return json(status, body, corsOrigin)
}

export function allowedOrigin(origin: string | undefined): string | undefined {
  if (!origin) return undefined
  const allowed = (process.env.ALLOWED_ORIGINS ?? 'http://localhost:5173')
    .split(',')
    .map((value) => value.trim())
  return allowed.includes(origin) ? origin : undefined
}
