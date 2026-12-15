# Oregon Legislative Explorer

Oregon Legislative Explorer is a public, mobile-responsive web application for searching Oregon legislative measures, browsing sessions and committees, and viewing bill details.

The MVP uses React, TypeScript, Vite, Tailwind CSS, Azure Functions, and the Oregon Legislature OData API. The frontend is planned for GitHub Pages; Azure Functions provides a normalized REST API and keeps upstream data-source details out of the browser.

## Planning documentation

- [Architecture](docs/architecture.md)
- [OData discovery record](docs/odata-discovery.md)
- [Recommended repository structure](docs/repository-structure.md)
- [API design](docs/api-design.md)
- [Data model](docs/data-model.md)
- [User stories](docs/user-stories.md)
- [MVP backlog and milestones](docs/backlog.md)
- [Issue-ready task breakdown](docs/task-breakdown.md)
- [Risks and mitigations](docs/risks.md)
- [GitHub project setup](docs/github-project.md)
- [Solo-development sequence](docs/implementation-sequence.md)

## MVP scope

Included:

- Keyword and bill-number search
- Session filtering
- Committee filtering
- Bill detail pages
- Responsive and accessible UI
- GitHub Pages deployment
- Azure Functions REST API
- OData adapter, caching policy, and resilience

Not included in the MVP:

- Legislator search and detail pages
- AI-generated summaries
- Natural-language search
- Legislative research assistant
- Committee meeting search
- Hearing materials or document indexing
- Alert subscriptions

## Repository status

Implementation is in progress. The repository currently includes planning materials, a React/Tailwind frontend scaffold, and an Azure Functions TypeScript scaffold.

## Local setup

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend development server is available at `http://localhost:5173`.

### API

Azure Functions Core Tools must be installed to run the API locally. Copy `api/local.settings.example.json` to `api/local.settings.json`, then:

```bash
cd api
npm install
npm run build
npm start
```

The API is available below `/api/v1`.
