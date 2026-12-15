# Recommended repository structure

```text
/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/                 # Shell, providers, route configuration
│   │   ├── components/          # Shared accessible UI components
│   │   ├── features/
│   │   │   ├── bills/
│   │   │   ├── committees/
│   │   │   └── sessions/
│   │   ├── lib/                 # API client, query, and formatting helpers
│   │   └── types/               # Frontend and API types
│   ├── package.json
│   └── vite.config.ts
├── api/
│   ├── src/
│   │   ├── functions/           # HTTP function handlers
│   │   ├── services/            # Search and lookup orchestration
│   │   ├── data/                # OData client and source adapters
│   │   ├── models/              # Normalized API models
│   │   └── shared/              # Validation, errors, configuration
│   ├── host.json
│   └── package.json
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── workflows/
│   └── PULL_REQUEST_TEMPLATE.md
├── docs/
├── README.md
└── .gitignore
```

## Design rules

- HTTP handlers should not contain OData-specific mapping logic.
- OData entity and field names should remain behind the data adapter.
- Domain types should describe project-owned JSON contracts, not upstream entities.
- Frontend components should depend on API types rather than OData response shapes.
- Shared UI primitives should include accessible labels and status handling.
- Configuration should be environment-based on the backend and build-time based on the frontend.
