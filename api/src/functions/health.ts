import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions'
import { json, allowedOrigin } from '../shared/http.js'

export async function health(
  request: HttpRequest,
  _context: InvocationContext,
): Promise<HttpResponseInit> {
  return json(200, {
    status: 'ok',
    service: 'oregon-legislative-explorer',
  }, allowedOrigin(request.headers.get('origin') ?? undefined))
}

app.http('health', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'v1/health',
  handler: health,
})
