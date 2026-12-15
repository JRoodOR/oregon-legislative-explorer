# Risks and mitigations

| Risk | Mitigation |
|---|---|
| OData entity names or relationships differ from expectations | Treat discovery as the first implementation task. Put entity and field mappings only in the OData adapter. |
| OData search does not support title or summary filtering | Verify server-side capabilities early. Use a bounded, documented search strategy only if operationally safe. |
| Search results or detail relationships are incomplete | Display only confirmed fields and mark optional data as unavailable. Preserve source links. |
| OData service is unavailable or slow | Use timeouts, bounded retries, cacheable responses, and clear frontend retry states. |
| Session identifiers change or sessions become stale | Retrieve sessions dynamically. Do not hardcode a default session ID. |
| GitHub Pages subpaths break assets or routes | Set Vite base path correctly and use hash-based routing. |
| Azure CORS configuration blocks the frontend | Allow only deployed Pages and documented local origins. Add deployed smoke checks. |
| Public source data is stale or incomplete | Show source links and freshness metadata when available. Do not present missing data as authoritative. |
| Azure hosting costs or upstream usage grow | Bound queries and page sizes, monitor usage, use appropriate caching, and review plan limits before scale-up. |
| Accessibility regressions appear late | Add responsive and keyboard checks during UI tasks, not only at the end. |
| Scope expands into legislator or future AI features | Maintain MVP labels and milestones. Keep those features out of backlog implementation. |
