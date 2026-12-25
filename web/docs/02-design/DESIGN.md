# DESIGN — TODO-WEB

Status: **APPROVED v1 by user on 2026-12-20 (APR-002), including the counter, no-confirm delete, load-failure notice and palette**
Task: TASK-001 · Role: Product Designer · Version 1 · 2026-12-20
Basis: approved PRD v1 (minimalist theme, plain HTML/CSS/JS, no network requests).
Legend: [A] approved requirement · [P] proposed design choice · [V] verified by calculation

## 1. Principles [P]
Minimal: one column, generous whitespace, one accent colour, no icons library, no images, no animations beyond a 120 ms colour/opacity transition (disabled under `prefers-reduced-motion`).

## 2. Layout (one screen) [P]
```
+------------------------------------------+
|  To-do                       (title)     |
|                                          |
|  [ What needs doing?        ] [ Add ]    |
|                                          |
|  ( ) Buy milk                       [x]  |
|  (✓) Pay bill  (struck through, muted)[x]|
|  ( ) Call mum                       [x]  |
|                                          |
|  2 of 3 left     (small, muted)          |
+------------------------------------------+
```
- Centered column, max width 32rem, 1.5rem side padding on mobile.
- Empty state: muted text "Nothing to do. Add your first item above."
- The "n of m left" line is a counter derived from the list; it adds no new feature [P, confirm].
- Delete is a small "×" button at the row end with an accessible name "Delete <item text>".
- No confirmation dialog on delete (PRD has no undo; list is trivial). [P]

## 3. Visual style [P]
- Font: system font stack (`system-ui, -apple-system, "Segoe UI", sans-serif`); no web fonts (PRD: no network).
- Sizes: title 1.5rem, body 1rem, meta 0.875rem. Line height 1.5. Row height at least 44 px for touch.
- Colours (light / dark via `prefers-color-scheme`, no toggle):

| Token | Light | Dark |
|---|---|---|
| background | #fafafa | #141414 |
| text | #1a1a1a | #ececec |
| muted | #666666 | #a0a0a0 |
| accent | #2b6a58 | #6fc4aa |
| border | #8a8a8a (inputs/controls) | #7a7a7a |

- Contrast [V]: text 16.7:1 light / 15.6:1 dark; muted 5.5:1 / 7.0:1; accent 6.1:1 / 8.9:1; control borders 3.3:1 / 4.3:1; white on accent button 6.4:1. All meet WCAG AA (text 4.5:1, UI components 3:1).
- Completed item: text struck through and muted, checkbox checked. State is never conveyed by colour alone.

## 4. Interaction [P]
- Enter in the input adds the item; the input is cleared and keeps focus.
- Empty or whitespace-only input: nothing is added, input stays focused (PRD FR-5). Optional subtle hint under the input; no dialog.
- Text over 200 characters: input has `maxlength=200`, so it can't be exceeded (FR-7).
- Checkbox toggles complete (FR-2); the label text is clickable.
- Delete via the × button (FR-3); after deleting, focus moves to the input.
- Corrupted/unavailable storage (FR-9): app starts empty; shows a small muted notice "Saved items could not be loaded." [P, confirm]

## 5. Accessibility [P]
- Real `<form>`, `<label>` (visually hidden is acceptable for the input), `<ul>` of `<li>`s with `<input type=checkbox>`.
- Visible focus outline on all controls (2 px accent, offset 2 px).
- Counter and notice in an `aria-live="polite"` region.
- Touch targets at least 44x44 px; supports zoom to 200% without horizontal scrolling.
- Respects `prefers-reduced-motion`.

## 6. Responsive [P]
Single fluid column; works from 320 px width up. Add button stays beside the input at 320 px (input flexes).

## 7. Out of scope
Theme toggle, icons, animations, editing, filters, drag-and-drop (PRD out-of-scope list).

## 8. Unknowns [U]
Target browser versions (PRD unknown): design uses only widely supported CSS (flex, custom properties, `prefers-color-scheme`).

## 9. Decisions for the user
1. Approve the "n of m left" counter, or remove it.
2. Approve the unconfirmed delete, or ask for a confirm step.
3. Approve the "Saved items could not be loaded." notice, or keep silent fallback.
4. Approve the palette above, or request another accent colour.

## 10. Clarifications (2026-12-21, from the TASK-001 review; no design change)
- Dark-mode "Add" button: text `#141414` on accent `#6fc4aa` (about 8.9:1, computed from the palette in section 3). The light-mode button is white on `#2b6a58` (6.4:1).
- The optional hint for empty input (section 4) is not implemented; nothing is shown, as the design allows.
- Notices: "Saved items could not be loaded." and "Changes could not be saved." (the latter approved by the user 2026-12-21) are cleared by the next successful save.
- Keyboard: after toggling an item, focus stays on that item's checkbox (fixed in fix round 1).
