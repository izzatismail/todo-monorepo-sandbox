# Manual Checklist — TODO-WEB (TASK-001)

Date run: 2026-12-20/21 · Browser: headless Google Chrome on macOS (via a scratch copy of the app plus a test script, `file://`). Nothing else was run.
Legend: PASS (observed) · NOT RUN

| Item | Result | Evidence |
|---|---|---|
| AC-1 add "Buy milk", still there after reload | PASS | rows after add; separate page load showed the same rows |
| AC-2 toggle complete, reverts, persists | PASS | `done` class, counter 3 of 3 to 2 of 3; after reload first row still `done`, 1 of 2 left |
| AC-3 delete removes, persists | PASS | row removed; reload shows 2 rows; focus returned to input |
| AC-4 empty/whitespace adds nothing | PASS | `"   "` added no row |
| AC-5 `<b>x</b>` shown literally | PASS | row text is `<b>x</b>`, zero `<b>` elements in list |
| AC-6 corrupted storage loads empty list, no errors | PASS | notice "Saved items could not be loaded.", empty message visible, no script errors |
| AC-7 unit tests and lint pass | PASS | 34 tests, lint exit 0 locally; in CI: PR run 50729923465 at 09c1174 and push run on main at 2bd6592 both green (an earlier run, 50714620817, failed on `node --test test/` under Node 24 and was fixed) |
| CSP works on `file://` (RESEARCH-LOG #3) | PASS in Chrome | app scripts ran; negative test: inline script blocked with CSP, ran without |
| `localStorage` on `file://` (RESEARCH-LOG #4) | PASS in Chrome | persisted across separate page loads |
| `maxlength` 200 on input | PASS | attribute read as 200 |
| Visual match to DESIGN.md | PASS (visual) | screenshots of light and dark themes reviewed |
| Safari, Firefox, mobile browsers | **NOT RUN** | CSP and storage behaviour on `file://` unverified outside Chrome |
| Keyboard-only operation (Tab, Space, Enter) | **M1 FIXED, partly verified** | After fix round 1, `npm run check:browser` shows focus stays on the toggled checkbox (same event path via `click()`; real key presses, Tab order and screen readers NOT run). Original defect: toggling a checkbox rebuilds the list and focus drops to `<body>`. Repro: load the app with two items, focus the first checkbox, activate it (Space or click), then read `document.activeElement`: it is `BODY`. Re-check after the fix: focus must stay on that item's checkbox. |
| Screen reader behaviour (labels, live regions) | **NOT RUN** | |
| Touch target size and 320 px width / 200% zoom | **NOT RUN** | |
| Save failure ("Changes could not be saved.") and clearing of both notices | PASS in Chrome | `npm run check:browser`: simulated `setItem` failure shows the notice; next successful save clears it; load-failure notice also cleared by the next successful save (Q1) |

Note: "Changes could not be saved." is a notice the design did not specify. It was added so a failed save is not silent; the user approved keeping it (2026-12-21).

## Review repro notes (2026-12-21, lightweight review, TASK-001)
- Stale notice: put `{bad` under localStorage key `todo-web:v1`, load the app (notice "Saved items could not be loaded."), add an item. The data is saved but the notice remains (Q1). The saved value replaces the corrupted one with no backup (Q2).
- Whitespace-only stored text: `require('./src/todo.js').parse('[{"id":1,"text":"   ","done":false}]')` returns the item instead of null (m5).
- AC-5 render-layer check was mutation-tested 2026-12-21: replacing `textContent` with `innerHTML` in a scratch copy makes `npm run check:browser` fail (2 elements injected). Note: the page CSP also blocks inline handlers, so the `injectedElements` assertion is the one that proves text is never parsed as HTML.
