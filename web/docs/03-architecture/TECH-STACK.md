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
