# RESEARCH LOG — TODO-WEB

Task: TASK-001 · Role: Staff Developer · Accessed: 2026-12-20
Method: web search restricted to official domains (summaries of results, not full page reads), and local commands. "Verified" = supported by an official source or a command run this session.

| # | Claim | Source | Verified |
|---|---|---|---|
| 1 | `type="module"` scripts fail on `file://` (CORS, opaque origin); local server needed | developer.mozilla.org: JavaScript modules guide; "Reason: CORS request not HTTP" | Yes |
| 2 | CSP can be set via `<meta http-equiv>`; `default-src 'none'` with `script-src 'self'` is valid; inline scripts blocked; meta does not support all CSP features | developer.mozilla.org: CSP guide, `default-src` reference | Yes |
| 3 | `'self'` CSP matching behaves correctly when the page is opened from `file://` | none found | **Yes in Chrome, 2026-12-21** (headless run: scripts ran under the CSP on `file://`; inline script blocked with it, ran without). Safari/Firefox NOT tested. |
| 4 | `localStorage` works from `file://` pages in target browsers (notably Safari) | none checked | **Yes in Chrome, 2026-12-21** (items persisted across separate page loads on `file://`). Safari/Firefox NOT tested. |
| 5 | Use `textContent`, not `innerHTML`, for user text; `innerHTML` is a common XSS vector | developer.mozilla.org: `Node.textContent`, `Element.innerHTML` | Yes |
| 6 | ESLint flat config: `eslint.config.js`; `languageOptions.sourceType` accepts `commonjs`; globals come from the `globals` package; config file format must match package.json module type | eslint.org docs (language options, configuration files, migration guide, `docs/latest`) | Yes (docs/latest; exact v10 pages not individually confirmed) |
| 7 | eslint 10.17.0, @eslint/js 10.0.1, globals 17.15.0: MIT; engines ok for Node 26 | `npm view` run locally | Yes |
| 8 | Node 26.15.1, npm 11.21.3, `node --test` available | commands run locally | Yes |
| 9 | Standard GitHub-hosted runners are free and unlimited for public repos, including macOS; **larger runners are billed even on public repos**; macOS rate page may be outdated | docs.github.com: Actions billing, runners reference | Yes (rates not relied upon) |
| 10 | actions/checkout latest major is v7 (7.0.1); actions/setup-node latest major is v7 (7.2.0). CI templates use v4, which are older | github.com releases pages (search summary) | Yes for "newer majors exist"; **v7 input compatibility not checked** |
| 11 | WCAG AA: 4.5:1 for normal text (1.4.3), 3:1 for UI components (1.4.11) | w3.org Understanding 1.4.3 and 1.4.11 (1.4.11 page seen was the 2.1 version) | Yes |
| 12 | setup-java, gradle/actions, Android and iOS runner image details | not checked | **No — from memory, unverified. Check when onboarding Android/iOS CI.** |

## Effects on the plan
- ADR-001 (classic scripts) is confirmed by #1.
- CSP: keep, but item #3 must be tested in a real browser at the manual check; otherwise it can break the app on `file://`.
- Item #4 is added to the manual checklist.
- CI: use only standard runner labels (never "larger runners"); update action versions and pin when CI is added (approval-class). Node version in CI must satisfy ESLint's range (use 24, or 22 at 22.13 or later).
