# GitHub project and issue setup

## Repository labels

Create labels before opening issues:

| Label | Purpose |
|---|---|
| `priority:p0` | Required for MVP foundation |
| `priority:p1` | Required before MVP launch |
| `priority:p2` | Reliability and release polish |
| `area:research` | Discovery and schema work |
| `area:data` | Mapping and upstream source work |
| `area:api` | Azure Functions |
| `area:frontend` | React application |
| `area:devops` | Deployment and CI |
| `area:quality` | Accessibility and testing |
| `type:setup` | Environment and repository setup |
| `type:feature` | Implemented user-facing or API capability |
| `type:research` | Data or service investigation |
| `type:test` | Verification and release checks |
| `size:small` | Less than roughly half a working day |
| `size:medium` | Roughly half to one working day |
| `size:large` | One or more working days |

## Project fields

- Status: `Backlog`, `Ready`, `In progress`, `In review`, `Done`, `Blocked`
- Priority: `P0`, `P1`, `P2`
- Area
- Milestone
- Size

## Project views

- **Kanban:** grouped by Status
- **Priority:** grouped by Priority
- **Milestones:** roadmap grouped by milestone
- **Area:** table grouped by Area

## Issue dependencies

- Task 1 blocks Tasks 2, 3, and 4.
- Task 3 blocks Tasks 5, 6, and 7.
- Task 4 blocks Tasks 5, 6, and 7.
- Task 5 blocks Task 8's session and committee filters.
- Tasks 6 and 7 block the corresponding bill UI.
- Tasks 8 and 9 block Task 12.
- Tasks 12 through 15 block Task 16.
