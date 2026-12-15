# Architecture

## System context

```mermaid
flowchart LR
    User[Resident or public user] --> Pages[GitHub Pages\nReact + TypeScript + Vite]
    Pages -->|HTTPS JSON| Api[Azure Functions REST API]
    Api --> Adapter[OData adapter\nvalidation + normalization]
    Adapter --> OData[Oregon Legislature OData API]
    Actions[GitHub Actions] -->|Build and deploy| Pages
    Actions -->|Build and deploy| Api
```

## Frontend

- React with TypeScript
- Vite for development and static builds
- Tailwind CSS for styling
- Hash-based routing for GitHub Pages compatibility
- React Query or an equivalent lightweight data-fetching layer
- URL search parameters for session, committee, keyword, page, and bill route state
- API base URL supplied through build-time configuration

The frontend is a static artifact with no server-side secrets. It calls only the project-owned Azure Functions API.

## Backend

- Azure Functions HTTP triggers
- REST-style JSON responses
- One HTTP route per resource or one route module per resource family
- Shared request validation and pagination controls
- A separate OData client and normalization/mapping layer
- CORS allowlisting for deployed Pages and local development origins
- Upstream request timeouts and safe error mapping
- HTTP cache headers and optional short-lived, best-effort cache entries

## Data source

The Oregon Legislature OData API remains the source of truth. The backend should isolate all upstream entity names, field names, query syntax, and relationship assumptions in an adapter.

The exact schema is not assumed in this planning set. The first implementation task is schema discovery. When OData lacks a field or relationship, the API contract must represent the data honestly rather than inventing it.

## Deployment

- Pull requests run frontend/API build and test checks.
- GitHub Actions builds and deploys the frontend to GitHub Pages.
- GitHub Actions or Azure deployment tooling deploys the Functions API.
- Frontend and backend deployment remain independently runnable.
- No upstream credentials or Azure secrets are stored in GitHub Pages configuration or source control.

## Data flow

1. The user selects a session or enters a query.
2. React state and URL parameters form a validated API request.
3. Azure Functions validates pagination and filters.
4. The adapter constructs an OData query.
5. The adapter maps and normalizes an upstream response.
6. Azure Functions returns a stable project-owned JSON shape.
7. React renders loading, empty, result, and error states.

## Error boundaries

Recommended status handling:

| Situation | HTTP status |
|---|---|
| Invalid query or parameters | `400` |
| Bill or requested resource missing | `404` |
| OData unavailable or malformed upstream response | `502` |
| OData request times out or API is temporarily unavailable | `503` |

Client errors and service errors use the same top-level shape so UI handling is predictable.
