# API design

## Conventions

- API prefix: `/api/v1`
- JSON request and response bodies
- Stable, application-owned IDs for normalized resources
- Page numbering starting at `1`
- Maximum page size: `50`
- Default page size: `20`
- Deterministic sorting; document the bill default order after discovery
- Bill numbers accepted with or without whitespace, for example `HB 1234` and `hb1234`

## Endpoints

| Method | Route | Purpose |
|---|---|---|
| `GET` | `/api/v1/sessions` | List available legislative sessions |
| `GET` | `/api/v1/committees?sessionId=&q=` | List committees, optionally filtered by session or name |
| `GET` | `/api/v1/bills?sessionId=&committeeId=&q=&page=&pageSize=` | Search measures and filter them |
| `GET` | `/api/v1/bills/{billId}` | Retrieve bill detail |

Legislator endpoints are explicitly out of MVP scope.

## Query behavior

`q` is the only general keyword search parameter. The backend must decide whether to use OData server filtering or a bounded in-process strategy after schema discovery.

`q` should:

- Match bill titles and summaries when those fields are available
- Recognize bill-number patterns and apply normalized bill-number lookup
- Not depend on client-generated OData expressions

At MVP launch, the UI should present keyword and bill-number search in one input with no promise of Boolean operators or fuzzy search.

## Success envelope

```json
{
  "items": [],
  "page": 1,
  "pageSize": 20,
  "total": 0
}
```

For endpoints that are not lists, return the normalized resource directly.

Do not expose an upstream record wrapper in public responses. The `total` field may be omitted or marked approximate if exact counts cannot be obtained within acceptable upstream limits, but the contract must choose and document one behavior.

## Error envelope

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The requested pageSize exceeds the allowed maximum."
  }
}
```

Correlations and logs may include internal request IDs, but that identifier should not reveal upstream credentials or sensitive information.

## Endpoint contracts

### `GET /api/v1/sessions`

Returns an array or paged envelope of sessions. Each session identifies the session name, dates when available, and whether it is the latest session.

### `GET /api/v1/committees`

Supports:

- `sessionId`
- `q`
- `page`
- `pageSize`

### `GET /api/v1/bills`

Supports:

- `q`
- `sessionId`
- `committeeId`
- `page`
- `pageSize`

The bill number `q` variant should produce a direct or strongest match without weakening it into a broad text search.

### `GET /api/v1/bills/{billId}`

Returns bill detail, including sponsors, committee assignments, and recent actions where available. Stable bill IDs are preferred for routes; display bill numbers are accepted for lookup only if explicitly mapped.

## Cache and resilience

- `sessions` and `committees`: cacheable for a short period
- `bill` search: cacheable for a short period with the complete query as part of the key
- `bill detail`: cacheable for a short period
- All upstream requests: explicit timeout
- Retries: only for transient failures and with a small bounded count
- CORS: explicit allowed origins
