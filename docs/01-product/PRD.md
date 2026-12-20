# PRD — TODO-WEB (Simple To-Do List, web)

Status: **APPROVED v1 by user on 2026-12-20 (APR-001), including the items marked [P] below**
Task: TASK-001 · Version: 1 · Date: 2026-12-20
Legend: [A] Approved by user · [P] Proposed (approved with the PRD in APR-001) · [I] Inferred · [U] Unknown

## 1. Purpose
[A] A simple to-do list web app. It is the pilot project for testing Development HQ workflows, so keep it small. It is the first of three (web, then Android, then iOS).

## 2. Users and data
- [A] Single user on one device, no accounts, no server.
- [A] Data is stored on-device only (browser localStorage).
- [I] No personal data is collected beyond what the user types; compliance review not expected (record "not applicable" at review time).

## 3. Functional requirements (scope of first release)
- FR-1 [A] Add a to-do item with text.
- FR-2 [A] Mark an item complete and un-complete.
- FR-3 [A] Delete an item.
- FR-4 [A] Items persist across page reloads and browser restarts.
- FR-5 [P] Empty or whitespace-only text is rejected (nothing added, no error dialog needed).
- FR-6 [P] Items display in the order added, newest at the bottom.
- FR-7 [P] Text is trimmed and limited to 200 characters.
- FR-8 [P] Item text is displayed as plain text (never interpreted as HTML).
- FR-9 [P] If localStorage is unavailable or corrupted, the app starts with an empty list and does not crash.

## 4. Non-functional requirements
- NFR-1 [A] Minimalist visual theme.
- NFR-2 [P] Works in current desktop and mobile browsers; keyboard operable (Enter to add); basic accessibility (labels, focus, contrast).
- NFR-3 [P] No network requests, no third-party runtime dependencies.
- NFR-4 [A] Stack: plain HTML, CSS, JavaScript. Dev tooling (lint, tests) via npm; each dev dependency needs approval (Tier 2).

## 5. Out of scope (first release)
Editing item text, due dates, priorities, categories, search, filtering, sync, accounts, sharing, notifications, drag-and-drop ordering, undo. [A by omission: user agreed to "add, complete, delete with persistence, and nothing more"]

## 6. Acceptance criteria
- AC-1 Adding "Buy milk" shows it in the list and it is still there after reload.
- AC-2 Toggling complete marks it visibly done; toggling again reverts; state persists after reload.
- AC-3 Deleting removes it permanently, including after reload.
- AC-4 Empty or whitespace-only input adds nothing.
- AC-5 Input `<b>x</b>` renders as literal text.
- AC-6 With corrupted storage data, the app loads an empty list without errors.
- AC-7 Unit tests cover add/toggle/delete/validation/storage-failure logic; lint and tests pass in CI.

## 7. Unknowns
- [U] Visual details beyond "minimalist" (palette, fonts) — to be proposed by the Product Designer step, or decided at implementation under NFR-1 unless the user wants a design step.
- [U] Target browser versions.

## 8. Next
After approval: Staff Developer plan (structure, dev dependencies as Tier 2 approval), then Developer build via `dev-cycle`.
