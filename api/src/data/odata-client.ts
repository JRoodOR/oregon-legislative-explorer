export type ODataEnvelope<T> = {
  value: T[]
}

export class ODataError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message)
  }
}

export class ODataClient {
  constructor(
    private readonly baseUrl = process.env.OREGON_OLIS_ODATA_BASE_URL ??
      'https://api.oregonlegislature.gov/odata/odataservice.svc',
    private readonly timeoutMs = 10_000,
  ) {}

  async getEntity<T>(entity: string, query: URLSearchParams): Promise<ODataEnvelope<T>> {
    const url = new URL(`${this.baseUrl}/${entity}`)
    query.forEach((value, key) => url.searchParams.set(key, value))
    url.searchParams.set('$format', 'json')

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), this.timeoutMs)

    try {
      const response = await fetch(url, { signal: controller.signal })
      if (!response.ok) {
        throw new ODataError(`Oregon OData returned HTTP ${response.status}`, response.status)
      }

      const body = await response.json()
      if (!body || !Array.isArray(body.value)) {
        throw new ODataError('Oregon OData returned an invalid response')
      }
      return body as ODataEnvelope<T>
    } catch (error) {
      if (error instanceof ODataError) throw error
      throw new ODataError(error instanceof Error ? error.message : 'Oregon OData request failed')
    } finally {
      clearTimeout(timeout)
    }
  }
}
