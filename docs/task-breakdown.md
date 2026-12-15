# Issue-ready task breakdown

Create one GitHub issue per task. Keep Phase 2 and Phase 3 features out of the issue set.

Suggested labels:

- `priority:p0`, `priority:p1`, `priority:p2`
- `area:research`, `area:frontend`, `area:api`, `area:data`, `area:devops`, `area:quality`
- `type:feature`, `type:setup`, `type:research`, `type:test`
- `size:small`, `size:medium`, `size:large`

## Task 1 — Confirm Oregon OData schema and capabilities

**Priority:** P0
**Area:** research/data
**Depends on:** none

### Description

Inspect and document the Oregon Legislature OData service. Verify the entities and relationships needed for sessions, measures, committees, sponsors, assignments, status, summaries, and recent actions.

### Acceptance criteria

- The service base URL and confirmed entity names are recorded.
- Confirmed fields and relationships are documented for all required MVP resources.
- Representative requests verify title/summary search, bill-number lookup, session filtering, committee filtering, pagination, sorting, and detail relationships.
- Service limits, timeout behavior, authentication requirements, source links, and data freshness are documented.
- Unsupported or missing fields are identified with a recommended fallback or scope adjustment.
- A sample mapping table is included for each normalized model.

## Task 2 — Establish repository and local developer workflow

**Priority:** P0
**Area:** devops/setup
**Depends on:** Task 1

### Description

Create the frontend and Azure Functions projects in the repository structure. Add local setup documentation.

### Acceptance criteria

- Frontend project uses React, TypeScript, Vite, and Tailwind CSS.
- API project uses the documented Azure Functions runtime.
- A developer can start frontend and API locally using documented commands.
- Frontend API base URL is configurable.
- Required environment variables are documented in an example file.
- No credentials or secrets are committed.
- README includes prerequisites, installation, development, test, and build commands.

## Task 3 — Define API contract and normalized domain models

**Priority:** P0
**Area:** api/data
**Depends on:** Task 1

### Description

Implement project-owned API types and document endpoint contracts.

### Acceptance criteria

- Sessions, committees, bill summaries, bill detail, actions, pagination, and API error types are defined.
- Routes, parameters, response examples, and status codes are documented.
- Page-size and page-number validation are defined.
- Success, empty, invalid-input, not-found, upstream-failure, and timeout examples exist.
- Bill-number normalization behavior is documented.
- Contract has no Oregon OData entity names or upstream wrapper types.

## Task 4 — Build OData client and mapping layer

**Priority:** P0
**Area:** data/api
**Depends on:** Tasks 1 and 3

### Description

Create an adapter that encapsulates all upstream HTTP and mapping behavior.

### Acceptance criteria

- OData base URL is environment-configurable.
- OData queries are constructed from validated application parameters.
- No OData field or entity name is exposed outside the adapter.
- Requests have an explicit timeout and bounded pagination.
- Optional upstream fields map safely to normalized optional fields.
- Missing relationships do not create an invented success value.
- Upstream failures are converted to safe application errors.
- Focused tests cover one success response and one malformed or partial response for each supported mapping.

## Task 5 — Implement sessions and committee endpoints

**Priority:** P0
**Area:** api
**Depends on:** Tasks 3 and 4

### Description

Add sessions and committee HTTP functions.

### Acceptance criteria

- `GET /api/v1/sessions` returns normalized sessions.
- The latest/current session can be identified by the response contract.
- `GET /api/v1/committees` supports session, name, page, and page-size parameters where upstream data supports them.
- Unknown session or committee filters produce a documented client error or empty result according to the contract.
- Invalid pagination and invalid session IDs return `400`.
- Empty valid searches return an empty items page.
- Upstream failures return a documented `502` or `503`.

## Task 6 — Implement bill search and bill-number lookup

**Priority:** P0
**Area:** api
**Depends on:** Tasks 3 and 4

### Description

Add the bill search endpoint with session and committee filters.

### Acceptance criteria

- `GET /api/v1/bills` accepts `q`, `sessionId`, `committeeId`, `page`, and `pageSize`.
- Keyword search covers confirmed title and summary fields.
- Bill-number inputs are normalized for `HB` and `SB` formats.
- Page size is bounded and invalid values return `400`.
- Search result items use `BillSummary`.
- Results have deterministic ordering and documented pagination metadata.
- Representative tests cover keyword, session, committee, bill number, empty, and invalid input cases.

## Task 7 — Implement bill detail endpoint

**Priority:** P0
**Area:** api
**Depends on:** Tasks 3 and 4

### Description

Add bill detail retrieval and normalize its relationships.

### Acceptance criteria

- `GET /api/v1/bills/{billId}` returns `BillDetail`.
- Detail includes number, title, status, sponsors, committee assignments, and recent actions when source data provides them.
- Missing optional relationship fields are represented consistently.
- Unknown bill IDs return `404`.
- Recent actions include date, description, and chamber when source data provides them.
- Source URL and updated-at metadata are included when available.
- Tests cover a complete detail response, partial detail response, missing bill, and upstream failure.

## Task 8 — Build responsive bill search and results UI

**Priority:** P0
**Area:** frontend
**Depends on:** Tasks 2, 5, and 6

### Description

Build the primary search workflow.

### Acceptance criteria

- Users can enter a keyword or bill number.
- Users can select a session and committee.
- The latest session is selected by default when data is available.
- Search and filter state are reflected in the URL.
- Results show bill number, title, summary when available, and status.
- Bill cards link to detail routes.
- Loading, empty, invalid, API-error, and retry states are visible.
- Pagination is usable on mobile.
- Layout has no horizontal overflow at narrow viewport widths.

## Task 9 — Build bill detail page

**Priority:** P0
**Area:** frontend
**Depends on:** Tasks 7 and 8

### Description

Build the bill detail route and relationship presentation.

### Acceptance criteria

- Route resolves stable bill IDs from search result cards.
- Page displays bill number, title, status, sponsors, committee assignments, recent actions, source link, and updated-at metadata.
- Missing optional sections have clear empty states rather than broken headings or fabricated values.
- Recent actions render newest first when dates are available.
- Loading, not-found, and API-error states are visible.
- Back navigation returns the user to a useful search state.

## Task 12 — Accessibility and responsive-design pass

**Priority:** P1
**Area:** quality/frontend
**Depends on:** Tasks 8 and 9

### Description

Complete a WCAG 2.2 AA-oriented accessibility and mobile review.

### Acceptance criteria

- Core flows work with keyboard-only navigation.
- Every form control has a visible label and accessible name.
- Focus order is logical and focus indicators are visible.
- Loading and error status changes are conveyed without relying only on color.
- Headings and landmarks have a useful structure.
- Color contrast is reviewed for normal text and interactive states.
- Layout is usable at common mobile widths and supports 200% zoom.
- Automated checks are recorded for the search and detail pages.

## Task 13 — Add CI and GitHub Pages deployment

**Priority:** P1
**Area:** devops
**Depends on:** Tasks 2 and 8

### Description

Create automated frontend and API validation and deploy the static frontend to GitHub Pages.

### Acceptance criteria

- Pull request checks run frontend build and tests.
- Pull request checks run API build and tests.
- Merge to `main` builds and deploys the frontend to GitHub Pages.
- Vite base path resolves assets and routes under the repository Pages URL.
- Hash-based routes work after direct navigation and refresh.
- API base URL is configurable by environment or build variable.
- No secret is embedded in frontend build output.

## Task 14 — Deploy Azure Functions and configure CORS

**Priority:** P1
**Area:** devops/api
**Depends on:** Tasks 5, 6, 7, and 13

### Description

Deploy the API and establish frontend/API integration.

### Acceptance criteria

- API is deployed over HTTPS to Azure Functions.
- Required app settings are documented and not committed.
- CORS allowlists the deployed GitHub Pages origin and documented local origin.
- A deployed smoke request returns sessions successfully.
- A deployed smoke search returns normalized bill summaries or a valid empty page.
- Azure deployment can run independently of frontend deployment.
- Logs are available for failed requests and deployment health checks.

## Task 15 — Add resilience, cache policy, and observability

**Priority:** P2
**Area:** api/quality
**Depends on:** Tasks 4 through 7

### Description

Harden upstream access and document runtime behavior.

### Acceptance criteria

- Every upstream request has a bounded timeout.
- Safe retry behavior is limited to appropriate transient failures.
- Appropriate cache headers are set for sessions, committees, search, and detail.
- In-memory caching, if used, is correctly documented as an optimization only.
- Logs include route, outcome, duration, and correlation ID without secrets or personal data.
- Upstream and local error responses cannot expose stack traces or credentials.
- Focused tests cover timeout, transient upstream failure, and malformed upstream response behavior.

## Task 16 — Add smoke tests and release checklist

**Priority:** P2
**Area:** quality/devops
**Depends on:** Tasks 12 through 15

### Description

Define a release verification workflow for the complete MVP.

### Acceptance criteria

- Automated or documented smoke checks cover session loading, committee loading, keyword search, bill-number lookup, bill detail, and error states.
- Checks run against local or controlled deployed environments.
- Release checklist includes Pages availability, API availability, CORS, routing, and source-data freshness.
- A failed critical smoke check is treated as a release blocker.
- Known MVP limitations are documented for release.
