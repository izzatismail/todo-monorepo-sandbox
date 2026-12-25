# Development — web

All commands run from `web/`.

## Setup
- Node ^22.13 or >=24 (CI uses Node 24). npm.
- `npm ci` installs the dev tooling (ESLint). There are no runtime dependencies and no build step.
- The browser check needs Chrome.

## Commands
| Task | Command |
|---|---|
| Format | No formatter is set up |
| Lint | `npm run lint` |
| Unit tests (logic, storage, lint-rule guards) | `npm test` |
| Browser check | `npm run check:browser` |
| Build | None |
| Run | Open `web/index.html` in a browser |

## Project-specific checks
- **Browser check:** runs the real app in headless Chrome from a temporary copy. It exits with 2 if Chrome is not found.
- **Manual checklist:** `docs/04-development/MANUAL-CHECKLIST-web.md`. The app has been verified in headless Chrome only.
