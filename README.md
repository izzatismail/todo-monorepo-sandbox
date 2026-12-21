# TODO-WEB

A minimalist to-do list web app: plain HTML, CSS and JavaScript, data stored locally in the browser (no accounts, no server, no network requests). Pilot project for Development HQ. See `docs/`.

## Use
Open `index.html` in a browser.

## Develop
```
npm install      # dev tooling only (eslint)
npm run lint
npm test         # Node built-in test runner (logic, storage, lint-rule guards)
npm run check:browser   # runs the real app in headless Chrome from a temp copy (needs Chrome; exit 2 if not found)
```
Node: ^22.13 or >=24 (Node 20 is end-of-life; ESLint 10 itself accepts ^20.19, ^22.13 or >=24).
Status: tests, lint and the browser check pass locally; verified in headless Chrome only (see `docs/04-development/MANUAL-CHECKLIST.md`).
