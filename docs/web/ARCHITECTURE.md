# ARCHITECTURE — TODO-WEB

> **Note (added 2026-12-25, TASK-008, monorepo move):**
> - Paths in this document are relative to `web/` (for example `index.html` means `web/index.html`).
> - The `web/.gitignore` listed under Files was replaced by the repo-root `.gitignore`.
> - The "PROPOSED" status below is historical. The app has shipped.
> - The research-basis paragraph calls the CSP and `localStorage` behaviour on `file://` unverified. The research log (`docs/03-architecture/RESEARCH-LOG.md`, items 3 and 4) records both as verified in Chrome on 2026-12-21; Safari and Firefox were not tested.
> - The original text below is unchanged.

Status: **PROPOSED — plan v1, pending user review (dev-dependency approval APR-003)**
Task: TASK-001 · Role: Staff Developer · 2026-12-20
Basis: approved PRD v1, approved design v1. Legend: [A] approved · [P] proposed · [V] verified · [U] unknown

## 1. Shape [P]
Static single-page app. No build step, no runtime dependencies, no network (PRD NFR-3). Open `index.html` directly in a browser; it must work from `file://` and from any static host.

## 2. Files [P]
```
index.html         markup (form, list, counter, notice region)
styles.css         minimalist theme, light/dark tokens (DESIGN.md)
src/todo.js        pure logic: validate, add, toggle, remove, nextId, serialize/parse
src/storage.js     load/save with try/catch; storage object is injected
src/app.js         DOM wiring and rendering only
test/todo.test.js  unit tests for logic
test/storage.test.js  unit tests for storage with a fake store
eslint.config.js   lint rules
package.json       scripts: lint, test (dev dependencies only)
.gitignore         node_modules, .env*
```

## 3. Module style [P]
Classic `<script>` files (not ES modules), because browsers block ES module loading from `file://`. Each `src` file attaches its API to `globalThis.TodoApp` and, when `module` exists, also exports via CommonJS so Node tests can `require` it. Alternative considered: ES modules plus a local static server (cleaner code, but you could no longer just open the file). See ADR-001.

## 4. Data model [P]
```
Item   { id: number, text: string, done: boolean }
Storage key: "todo-web:v1"   value: JSON array of Item
```
- `id`: max existing id + 1 (no crypto/UUID dependency).
- `parse` rejects anything that isn't an array of valid Items, which triggers the FR-9 fallback (empty list plus notice).

## 5. Requirement coverage [P]
| Requirement | Where |
|---|---|
| FR-1 add | `todo.add`, `app.js` form handler |
| FR-2 toggle | `todo.toggle` |
| FR-3 delete | `todo.remove` |
| FR-4 persist | `storage.save` after every change, `storage.load` on start |
| FR-5 reject empty | `todo.validate` (trim, non-empty) |
| FR-6 order | array order, append |
| FR-7 length | `validate` caps at 200; input `maxlength=200` |
| FR-8 plain text | render with `textContent` only; never `innerHTML` with item text |
| FR-9 bad storage | `storage.load` returns `{items: [], error: true}` on failure |
| NFR-2/design | `index.html`, `styles.css`, `app.js` focus handling |

Research basis: see `RESEARCH-LOG.md` (verified 2026-12-20). Items still unverified: CSP `'self'` behaviour on `file://`, `localStorage` on `file://` in all browsers. Both go on the manual browser checklist.

## 6. Security [P]
- No `innerHTML` with user data. Lint rule `no-unsanitized`-style check is not available without extra dependency; instead a unit-tested render helper and a review check (Senior Developer) cover it.
- No secrets, no network, no cookies. A Content-Security-Policy meta tag (`default-src 'none'; style-src 'self'; script-src 'self'`) blocks inline scripts and external loads.

## 7. Testing [P]
- Unit tests (Node built-in runner, no dependency) cover logic and storage including the failure paths (AC-7).
- DOM rendering and focus behaviour are NOT covered by unit tests; they get a manual checklist at review, executed in a real browser by the user or via later browser tooling. This is a stated gap, not a pass.

## 8. Unknowns [U]
Target browsers. The design uses widely supported features only; `localStorage`, flex, custom properties, `prefers-color-scheme`.

# TECH-STACK — TODO-WEB

Status: PROPOSED (APR-003 covers dev dependencies). Verified 2026-12-20 on this Mac via `node -v` and `npm view`.

| Item | Choice | Status |
|---|---|---|
| Language | HTML, CSS, JavaScript (no framework, no TypeScript) | [A] by user |
| Runtime deps | none | [A] NFR-3 |
| Test runner | Node built-in `node --test` (Node 26.15.1 here, verified available) | [P] no dependency |
| Linter | ESLint 10.17.0 (MIT) | [P] Tier 2, needs APR-003 |
| Lint config packages | `@eslint/js` 10.0.1 (MIT), `globals` 17.15.0 (MIT) | [P] Tier 2, APR-003 |
| Node requirement | `engines` is ^22.13 or >=24 (Node 20 is end-of-life; RESEARCH-LOG #22); local Node 26 and CI Node 24 satisfy it | [V] |
| CI Node version | use 24 (or 22 at 22.13 or later) when CI is added; the HQ template says 22 and v4 actions, to be updated then | [P] |
| CI runners | standard GitHub-hosted labels only; larger runners are billed even on public repos (verified, RESEARCH-LOG #9) | [A policy] |
| Package manager | npm 11.21.3 (installed) | [V] |

Not chosen: Prettier, Jest/Vitest, bundlers, frameworks (not needed; each would be another Tier 2 approval).
