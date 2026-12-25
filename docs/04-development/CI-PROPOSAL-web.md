# CI Proposal — TODO-WEB (for approval, APR-004)

Status: PROPOSED. Nothing under `.github/` exists yet. Research basis: `docs/03-architecture/RESEARCH-LOG.md` rows 13-20.

## Proposed workflow (`.github/workflows/ci.yml`)
```yaml
name: CI
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  test:
    name: Lint and unit tests
    runs-on: ubuntu-24.04
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0
        with:
          node-version: 24
      - run: npm ci
      - run: npm run lint
      - run: npm test
  browser:
    name: Browser check (Chrome)
    runs-on: ubuntu-24.04
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0
        with:
          node-version: 24
      - run: npm run check:browser
```

## Why these choices
- Full-SHA pins with the version in a comment (GitHub secure-use guidance). Both SHAs verified to exist in the upstream repos.
- `persist-credentials: false`: nothing in CI needs authenticated git, and `npm ci`/ESLint run third-party code.
- No npm cache: avoids cache-poisoning risk on a public repo; install is about 80 packages.
- Node 24 satisfies ESLint's engines range.
- Explicit `ubuntu-24.04` label (standard, free for public repos) so the verified image facts stay tied to the runner. `ubuntu-latest` is now 26.04. Update deliberately when 24.04 is retired.
- Two jobs: lint + unit tests is what PRD AC-7 requires; the browser check is separate so a Linux/Chrome problem cannot mask the AC-7 result.
- `check:browser` needs only Node built-ins plus Chrome, so it skips `npm ci`.
- Triggers: `pull_request` only (no `pull_request_target`), read-only token, no secrets, `timeout-minutes` bounds runaway jobs.

## Known unknowns
- `google-chrome` on the runner and headless Chrome on Linux are unverified until the first run. If the browser job fails, that is a finding to report, not something to paper over (no `--no-sandbox` added in advance).
- The workflow YAML will only be syntax-checked locally (no `actionlint`); the first real validation is the CI run itself.
- Android and iOS CI templates remain unverified (RESEARCH-LOG #12).

## Same commit
- `.github/workflows/ci.yml` and `.github/pull_request_template.md` (copy of HQ template).
- R1 fix: `scripts/browser-check.js` uses `url.pathToFileURL` for the page URL; re-run `check:browser` locally.
- Note: GitHub reads the PR template from the default branch; the remote `main` will hold only docs, so the first PR will not auto-fill. The PR body will be generated from the task file with `--body-file`.
