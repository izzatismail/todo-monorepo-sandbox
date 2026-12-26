# DESIGN — TODO (web, Android, iOS)

Status: **Version 2, one design for all platforms.** Merged from web DESIGN v1 (APR-002, 2026-12-20, with clarifications of 2026-12-21) and Android DESIGN v1 (APR-010, 2026-12-24, amended by APR-017, APR-018 and APR-019). The user waived reading the merged text before it was written (APR-030). Written under APR-030: the user authorised the merge without reading the text. No new product decisions.
Task: TASK-008 · Date: 2026-12-26
Basis: [PRD](../01-product/PRD.md). Related: [USER-FLOWS](USER-FLOWS.md), [DESIGN-SYSTEM](DESIGN-SYSTEM.md).
Legend: [A] approved requirement · [P] proposed in v1 and approved with that design · [V] verified by calculation · [U] unknown
"Platform difference:" marks where web and Android differ. "(code)" marks current behaviour read from the code that neither v1 design stated.

**iOS:** the UI matches Android (D-035). Where this document shows a platform difference, iOS is not listed; anything iOS-specific beyond D-035 and D-036 is not decided (PRD open question 5).

## 1. Principles [P]
- Minimal: one column, generous whitespace, one accent colour, no image assets, no decorative animation. The pilots share one fixed palette so they look related.
- Platform difference: web uses no icons library and no animation beyond a 120 ms colour/opacity transition (disabled under `prefers-reduced-motion`); Android has no custom animation.
- Platform difference: Android has a native feel through Compose Material components, with the fixed palette (no dynamic/wallpaper colour).

## 2. Layout (one screen) [P]
```
+------------------------------------------+
|  To-do                      (title)      |
|                                          |
|  [ What needs doing?        ] [ Add ]    |
|                                          |
|  [ ] Buy milk                        ×   |
|  [x] Pay bill  (struck through, muted)  ×|
|  [ ] Call mum                        ×   |
|                                          |
|  2 of 3 left     (small, muted)          |
+------------------------------------------+
```
- Single centred column; the input row sits above the list.
- Maximum content width. Platform difference: web 32rem (512 px at default text size); Android 480dp.
- Side padding. Platform difference: web 1.5rem (stated for mobile; code applies it at all widths); Android 16dp, or 24dp on width of 600dp or more.
- Platform difference: web is a single fluid column that works from 320 px width up, and the Add button stays beside the input at 320 px (input flexes).
- Platform difference: Android uses a single scrolling list, respects system bars (edge-to-edge insets) and the on-screen keyboard (the input stays visible), and uses the same single column in portrait and landscape.
- Empty state: muted text "Nothing to do. Add your first item above."
- The "n of m left" counter is derived from the list; it adds no new feature. With no items it is not shown (web: code).
- Delete is a "×" control at the row end with the accessible name "Delete <item text>".
- No confirmation on delete (no undo in the PRD; list is trivial).
- Platform difference: Android draws "×" as the text character or a core icon already in the Compose Material core set; the "extended icons" library is not used (code uses the text character, as web does).
- Notice position. Platform difference: web, between the input row and the list (code); Android, muted small text under the list heading, above the input row.

## 3. Visual style [P]
- Font: the system default font; no bundled or web fonts. Platform difference: web uses the stack `system-ui, -apple-system, "Segoe UI", sans-serif` (PRD: no network). The HQ standard asks for a bundled font: PRD open question 2.
- Sizes: title 24, body 16, meta 14. Platform difference: web in rem (1.5rem, 1rem, 0.875rem) with line height 1.5; Android in sp, scaling with the system font size up to 200% without clipping, rows growing in height.
- Colours: the same tokens on all platforms, light and dark following the system setting, no in-app toggle. The token table and contrast figures are in [DESIGN-SYSTEM](DESIGN-SYSTEM.md), section 1.
- Completed item: text struck through and muted, checkbox checked. State is never conveyed by colour alone.
- Shape and touch sizes: see DESIGN-SYSTEM. Platform difference: Android has small corner radius (4-8dp) and no shadows beyond the system defaults of the chosen components; web design states no radius (code uses 6px).

## 4. Interaction [P]
- Add (FR-1): the Add button, or the keyboard. Platform difference: web, Enter in the input; Android, the keyboard action key ("Done").
- After a successful add the input is cleared and keeps focus. Platform difference: Android exception (APR-017): when there is so little height that the list is left out while the keyboard is open (a landscape phone), a successful add closes the keyboard and scrolls the list to the new item. A rejected add keeps focus and the keyboard. Other layouts keep the keyboard open.
- Scrolling on add. Platform difference: Android, in every layout a successful add scrolls the list to the new item (APR-018); a rejected add, loading, toggling and deleting do not scroll. Web: not stated (the code does no scrolling).
- Platform difference: Android (APR-019): if the keyboard opens after an add and would hide the list (adding on a landscape phone with the keyboard closed), it is closed, once, so the new item stays visible. Dragging the list stops it from following the new item.
- Empty or whitespace-only input (FR-5): nothing is added, the input keeps focus, no dialog. Platform difference: web may show an optional subtle hint under the input (not implemented; nothing is shown).
- Text over 200 characters (FR-7). Platform difference: web, the input has `maxlength=200`, so it cannot be exceeded; Android, typing beyond 200 is not accepted; the text is not silently cut after entry.
- Complete / un-complete (FR-2): the checkbox or the item text toggles. Platform difference: web, focus stays on that item's checkbox; Android, not stated.
- Delete via "×" (FR-3); afterwards focus returns to the input. Platform difference: Android (APR-019), except where the keyboard would hide the list (less than 480dp of height without the keyboard, such as a landscape phone): focus is not moved and the keyboard does not open.
- Notices (FR-9, FR-10), muted small text: "Saved items could not be loaded." and "Changes could not be saved."; both clear on the next successful save. Platform difference: web shows one notice at a time (code); Android can show both.
- Platform difference: web, the delete "×" is muted and takes the text colour on hover (code).
- Platform difference: Android (NFR-15/AC-10): after rotation the list and typed text are unchanged.

## 5. Accessibility [P]
- Platform difference: web uses a real `<form>`, `<label>` (visually hidden is acceptable for the input) and `<ul>` of `<li>`s with `<input type=checkbox>`.
- Platform difference: on Android every control has a TalkBack label; each row reads as "<text>, checkbox, checked/not checked" and exposes a "Delete" action with the item name.
- Visible focus on all controls. Platform difference: web, 2 px accent outline, offset 2 px; Android, system default, plus a 2dp accent outline where Compose does not draw one, for keyboard and switch access.
- The counter and notices are announced politely (web: `aria-live="polite"` region; Android: live region semantics).
- Touch targets. Platform difference: web at least 44x44 px; Android at least 48dp x 48dp for the checkbox row, the delete control and the Add button.
- Large text. Platform difference: web supports zoom to 200% without horizontal scrolling; Android supports 200% font size without clipping.
- Reduced motion. Platform difference: web respects `prefers-reduced-motion`; Android respects the system "remove animations" setting (the design uses no custom animation).
- Platform difference: Android focus order is input, Add, list rows (checkbox, delete). Web: not stated.

## 6. Out of scope
Theme toggle, icons beyond "×", animations (beyond the web transition in section 1), editing, filters, drag-and-drop (PRD out-of-scope list). Platform difference: Android also lists dynamic colour and tablet layouts.

## 7. Unknowns [U]
- Target browser versions (web): the design uses only widely supported CSS (flex, custom properties, `prefers-color-scheme`).
- Android design v1 left two points to the plan and testing: component choice (the code uses Material 3) and focus-ring behaviour for keyboard/switch access in Compose (see the Android test results).
- Open questions are listed in the PRD, section 9.

## 8. Earlier decisions
Approved with v1 (APR-002 web, APR-010 Android): the "n of m left" counter, delete without confirmation, the load notice, the palette, and, in APR-010, the notices' wording and clearing rules and reuse of the web design language on Android with no dynamic colour. For web, the notice "Changes could not be saved." was approved separately on 2026-12-21, and the clearing rule was recorded in the clarifications of that date.

## 9. Wording
| String | Where |
|---|---|
| "To-do" | Title. Web page title and Android app name too (code) |
| "What needs doing?" | Input placeholder |
| "Add" | Button |
| "Nothing to do. Add your first item above." | Empty state |
| "n of m left" | Counter |
| "Delete <item text>" | Accessible name of the delete control (Android: also the row's delete action) |
| "Saved items could not be loaded." | Notice |
| "Changes could not be saved." | Notice |
| "New item" | Platform difference: web only, the hidden input label (code) |
