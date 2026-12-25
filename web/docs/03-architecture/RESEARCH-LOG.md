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
| 13 | actions/checkout v7.0.0 blocks checking out fork PRs under `pull_request_target`/`workflow_run`; v7.0.1 is a fix release. Our workflow uses `pull_request`, unaffected | official release notes via GitHub API (actions/checkout releases v7.0.0, v7.0.1), read 2026-12-21 | Yes |
| 14 | checkout input `persist-credentials` exists, default `true`; `fetch-depth` default 1 | `action.yml` at commit 3d3c42e5aac5 (v7.0.1), read via GitHub API 2026-12-21 | Yes |
| 15 | setup-node v7: inputs `node-version`, `cache`, `package-manager-cache` (default true; auto-caches only when package.json declares npm via `packageManager`/`devEngines`), runs on node24; v7.0.0 removed the dummy NODE_AUTH_TOKEN and migrated to ESM; v7.0.0 docs updated caching recommendations to mitigate cache-poisoning risk (details not read) | `action.yml` at 8fccf151e3ba (v7.2.0) and official release notes, read 2026-12-21 | Yes (poisoning guidance itself NOT read) |
| 16 | Tag-to-commit pins: checkout v7.0.1 = 3d3c42e5aac5ba805825da76410c181273ba90b1; setup-node v7.2.0 = 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce. Both commits exist in the upstream repos | `git ls-remote` plus GitHub API commit lookup in upstream repos, 2026-12-21 | Yes |
| 17 | GitHub recommends pinning actions to a full-length commit SHA (short SHAs not accepted), least-privilege `GITHUB_TOKEN` permissions; workflow dependency lockfiles are a newer alternative to SHA pinning | docs.github.com secure use reference; workflow dependency lockfiles page (search summaries) | Yes (summaries, pages not read in full) |
| 18 | `ubuntu-latest` currently maps to Ubuntu 26.04 (not 24.04); `ubuntu-24.04` is also available; `macos-latest` = macOS 26 arm64; `macos-latest-large` and `*-xlarge` are LARGER runners (billed) | actions/runner-images README, read via GitHub API 2026-12-21 | Yes |
| 19 | Ubuntu 24.04 image has Google Chrome 158, Chromium, Node 24 not checked there; Ubuntu 26.04 image has Google Chrome 159, Chromium and Node 24.24.0. Binary name `google-chrome` NOT confirmed | runner-images Ubuntu2404/Ubuntu2604 readmes, 2026-12-21 | Partly; binary name and headless run on Linux unverified until CI runs |
| 20 | Considered, not adopted: npm caching in CI (cache-poisoning risk on a public repo, little saving for ~80 packages); workflow dependency lockfiles (SHA pinning chosen) | decision, based on #15 and #17 | n/a |
| 21 | `node --test test/` failed in CI on Node 24.22.3 ("Cannot find module .../test": the directory is treated as a module path), though it worked locally on Node 26.15.1. Node docs: with no arguments `node --test` runs files matching default patterns (includes `**/*.test.{cjs,mjs,js}` and `**/test/**/*.{cjs,mjs,js}`); explicit globs need Node 21+ and quotes. Fix: script is `node --test` (no argument), which discovers the same 34 tests locally. | https://nodejs.org/docs/latest-v24.x/api/test.html (read via search summary, 2026-12-21); CI run log | Yes: CI log is primary evidence of the failure; the fix was then confirmed on the runner (Node 24): PR run 50729923465 at 09c1174 and push run on main at 2bd6592 both green, 34/34 tests. Lesson: local-only verification missed a cross-version difference. |
| 22 | Node.js 20 reached end-of-life on 2026-04-30 (Node release schedule, nodejs/Release), so `engines` no longer lists it: `^22.13.0 \|\| >=24` (ESLint 10 requires ^20.19, ^22.13 or >=24, so this is a subset). | https://github.com/nodejs/Release (found via web search 2026-12-21; one nodejs.org page showed a different "last updated" date, not used) | Partly: the EOL date is from a search-result summary of the Node release schedule, not read in full; the subset reasoning is Inferred from ESLint's range |

## Effects on the plan
- ADR-001 (classic scripts) is confirmed by #1.
- CSP: keep, but item #3 must be tested in a real browser at the manual check; otherwise it can break the app on `file://`.
- Item #4 is added to the manual checklist.
- CI: use only standard runner labels (never "larger runners"); update action versions and pin when CI is added (approval-class). Node version in CI must satisfy ESLint's range (use 24, or 22 at 22.13 or later).
