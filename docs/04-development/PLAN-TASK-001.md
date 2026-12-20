# Implementation Plan — TASK-001 (TODO-WEB)

Status: PROPOSED. Role: Staff Developer. 2026-12-20.

## Preconditions
- APR-001 (PRD) and APR-002 (design) approved. APR-003 (dev dependencies) pending.
- No push or public repo yet; those need their own approval later.

## Steps (dev-cycle stages 3 to 7)
1. Bootstrap commit on `main`: docs only, README, `.gitignore`. Then branch `task-001-todo-app`.
2. `package.json` (private, `scripts: {lint, test}`), then `npm install --save-dev eslint@10.17.0 @eslint/js@10.0.1 globals@17.15.0` (only after APR-003 is approved; project-local).
3. Write `src/todo.js` and tests first (validate, add, toggle, remove, nextId, parse), run `npm test`.
4. Write `src/storage.js` with injectable store; tests for success, missing key, corrupt JSON, throwing store.
5. Write `index.html`, `styles.css`, `src/app.js` per DESIGN.md; no `innerHTML` with item text.
6. `eslint.config.js`; run `npm run lint` clean.
7. Manual checklist (AC-1 to AC-6) in `docs/04-development/MANUAL-CHECKLIST.md`; I run what I can in Node, the rest needs a real browser (user, or browser tooling if you approve it later). Unrun items are reported as unrun.
8. Local commits using the commit convention, referencing TASK-001. No push.
9. Review stage: independent review in a fresh session (recommended), then fix loop (max 3 rounds).

## Risks
- DOM behaviour not unit-tested (stated gap).
- ESLint brings its own transitive dependencies; `package-lock.json` is committed so versions are reproducible. `npm audit` is run once after install and the result reported.
- CI Node version must satisfy ESLint's engine range (see TECH-STACK.md).

## Checkpoints
Before step 2, after step 5, after step 8, at review handoff.
