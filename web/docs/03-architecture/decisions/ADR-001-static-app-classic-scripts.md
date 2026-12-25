# ADR-001 — Static app with classic scripts, logic separated from DOM

Status: PROPOSED (not yet approved; this is within the approved stack, so it is not approval-class unless you want to challenge it)
Date: 2026-12-20 · Task: TASK-001

## Context
Plain HTML/CSS/JS, no runtime dependencies, unit tests required (PRD AC-7). Browsers block ES modules from `file://`.

## Decision
Classic scripts with a small export guard so the same files run in the browser and in Node tests. Pure logic and storage are separate from DOM code so most behaviour is testable without a browser.

## Alternatives
1. ES modules plus `python3 -m http.server` or similar. Cleaner code, but needs a server to run.
2. Single inline script. Simplest, but untestable and blocked by the planned CSP.
3. A framework or bundler. Violates "plain" and adds dependencies.

## Consequences
Slightly unusual export guard in three files. DOM code remains untested by unit tests (manual checklist covers it).
