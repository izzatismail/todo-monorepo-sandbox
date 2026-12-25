# Monorepo migration (TASK-008)

`todo-web` and `todo-android` were imported into this repo with their histories unchanged (same commit IDs).

| Old repo | Last commit on `main` | Now in |
|---|---|---|
| `todo-web` | `6eeae1fb863d0724f48898293b5daff9cbb892f3` | `web/`, `docs/` |
| `todo-android` | `43f76cb7b8bbe8029a0f705b7666ed1fb04be3e0` | `android/`, `docs/` |

Use `git log --follow` to see a file's history from before the move.

## File map
Code stays where it was, under `web/` or `android/`. `<p>` is `web` or `android`.

| Old (in its repo) | New |
|---|---|
| `docs/01-product/PRD.md` | `docs/01-product/PRD-<p>.md` (until one PRD replaces both) |
| `docs/02-design/DESIGN.md`, `USER-FLOWS.md` | `docs/02-design/DESIGN-<p>.md`, `USER-FLOWS-<p>.md` (until merged) |
| `docs/00-overview/PROJECT-BRIEF.md` | `docs/00-overview/PROJECT-BRIEF.md` (one brief) |
| `docs/03-architecture/ARCHITECTURE.md` | `docs/<p>/ARCHITECTURE.md` |
| web `docs/03-architecture/TECH-STACK.md` | Last section of `docs/web/ARCHITECTURE.md` |
| web `docs/03-architecture/decisions/ADR-001-static-app-classic-scripts.md` | `docs/03-architecture/decisions/`, same name |
| Android `docs/03-architecture/decisions/ADR-001-datastore-json.md` | `docs/03-architecture/decisions/ADR-002-datastore-json.md` |
| `docs/03-architecture/RESEARCH-LOG.md` (both) | `docs/03-architecture/RESEARCH-LOG.md`, Android's under its own heading |
| web `docs/04-development/PLAN-TASK-001.md` | `docs/04-development/PLAN-TASK-001.md` |
| Android `docs/03-architecture/IMPLEMENTATION-PLAN.md` | `docs/04-development/PLAN-TASK-003.md` |
| web `docs/04-development/CI-PROPOSAL.md`, Android `docs/03-architecture/CI-PROPOSAL.md` | `docs/04-development/CI-PROPOSAL-<p>.md` |
| web `docs/04-development/MANUAL-CHECKLIST.md` | `docs/04-development/MANUAL-CHECKLIST-web.md` |
| Android `docs/04-testing/TEST-RESULTS.md` | `docs/04-development/TEST-RESULTS-android.md` |
| `README.md` | Root `README.md` and `docs/<p>/DEVELOPMENT.md` |
| `.github/` | Root `.github/` |
| `.gitignore` files | Root `.gitignore` |

## ADR numbers
**"ADR-001" in Android documents written before TASK-008 means ADR-002.**

Old plans and test results are not edited, so they keep the old file names.

## Links broken by the moves
Both documents were approved, so their text is unchanged.

| Document | Link | Now |
|---|---|---|
| `docs/04-development/PLAN-TASK-003.md`, line 106 | `ARCHITECTURE.md` | `docs/android/ARCHITECTURE.md` |
| `docs/04-development/CI-PROPOSAL-android.md`, line 4 | `RESEARCH-LOG.md` | `docs/03-architecture/RESEARCH-LOG.md` |
