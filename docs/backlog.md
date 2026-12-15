# MVP backlog

Legislator tasks 10 and 11 are intentionally excluded.

## P0 — Foundation and core search

1. Confirm the Oregon OData schema and capabilities.
2. Establish the repository and local developer workflow.
3. Define the API contract and normalized domain models.
4. Build the OData client and mapping layer.
5. Implement sessions and committee endpoints.
6. Implement bill search and bill-number lookup.
7. Implement bill detail endpoint.
8. Build the responsive search and results UI.
9. Build the bill detail UI.

## P1 — Accessibility and deployment

12. Complete the accessibility and responsive-design pass.
13. Add CI and GitHub Pages deployment.
14. Deploy Azure Functions and configure CORS.

## P2 — Reliability and launch

15. Add resilience, cache policy, and observability.
16. Add end-to-end smoke tests and a release checklist.

## Milestones

### M1 — Discovery and contract

- Schema is documented.
- API contracts and data types are approved.
- Repository and local setup are ready.

### M2 — Backend foundation

- OData adapter and normalized models work.
- Sessions, committees, bill search, and bill detail endpoints are available.
- API tests cover success and failure behavior.

### M3 — Core frontend

- Search page works with sessions and committee filtering.
- Bill detail page renders required fields.
- URL state and loading/empty/error states work.

### M4 — Accessibility and deployment

- Core flows pass responsive and accessibility checks.
- GitHub Pages and Azure Functions deployments are automated.
- CORS and deployed smoke checks work.

### M5 — Launch hardening

- Cache, timeout, retry, and observability behavior is documented.
- Smoke tests cover critical workflows.
- Release checklist is complete.
