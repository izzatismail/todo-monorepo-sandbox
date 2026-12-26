# DESIGN SYSTEM — TODO (web, Android, iOS)

Status: **Version 1.** Collects the tokens, components and states of the approved web design (APR-002) and Android design (APR-010, APR-017 to APR-019); values marked (code) were read from the current code. No new values or token names are introduced. The user waived reading this text before it was written (APR-030).
Behaviour is in [DESIGN](DESIGN.md). iOS matches Android's UI (D-035); iOS values beyond that are not decided.

## 1. Colour tokens
Light and dark follow the system setting; no in-app toggle, no dynamic colour.

| Token | Light | Dark |
|---|---|---|
| background | #fafafa | #141414 |
| text | #1a1a1a | #ececec |
| muted | #666666 | #a0a0a0 |
| accent | #2b6a58 | #6fc4aa |
| on-accent (name from the code; text on the accent button) | #ffffff | #141414 |
| border (input and controls) | #8a8a8a | #7a7a7a |

Contrast, computed for the web design and carried over to Android: text 16.7:1 light / 15.6:1 dark; muted 5.5:1 / 7.0:1; accent 6.1:1 / 8.9:1; control borders 3.3:1 / 4.3:1; on-accent on accent 6.4:1 light, about 8.9:1 dark. All meet WCAG AA (text 4.5:1, UI components 3:1).

## 2. Type tokens
System font on web and Android (bundled font: PRD open question 2).

| Token | Size | Web | Android |
|---|---|---|---|
| title | 24 | 1.5rem, weight 600 (code) | 24sp, `headlineSmall` (code) |
| body | 16 | 1rem | 16sp, `bodyLarge` (code) |
| meta | 14 | 0.875rem | 14sp, `bodyMedium` (code) |

Platform difference: line height is 1.5 on web; not stated for Android.

## 3. Spacing and shape
No named tokens exist yet (PRD open question 4). Current values, all platform differences:

| Use | Web | Android |
|---|---|---|
| Content maximum width | 32rem | 480dp |
| Side padding | 1.5rem | 16dp; 24dp from 600dp width |
| Top and bottom padding (code) | 2rem | 16dp; 0 when height is under 200dp |
| Gap, input to Add (code) | 0.5rem | 8dp |
| Gap, checkbox to text (code) | 0.75rem | 12dp |
| Touch target and row height | at least 44 px | at least 48dp |
| Corner radius | 6px (code; not in the design) | design 4-8dp; 8dp (code) |
| Focus outline | 2 px accent, offset 2 px | 2dp accent |
| Row divider (code) | 1px border colour | none |
| Shadows | none (code) | only the components' system defaults |
| Motion | 120 ms colour/opacity, off under `prefers-reduced-motion` | none |

## 4. Components and states
| Component | States and appearance | Platform difference |
|---|---|---|
| Title | "To-do", title size | none |
| Text input | placeholder "What needs doing?"; default (border); focused; at most 200 characters | Web: `maxlength=200`, hidden label "New item". Android: outlined text field, single line, action "Done" |
| Add button | "Add", accent fill with on-accent text; focused | Web: native button. Android: Material 3 button |
| List row | not done: text colour; done: struck through, muted, checkbox checked; focused | Web: the checkbox and label toggle. Android: the whole row except "×" is one checkbox control |
| Checkbox | unchecked, checked (accent); focused | Android: unchecked box uses the border colour (code) |
| Delete control | "×"; default; focused | Web: muted, text colour on hover (code). Android: 48dp icon button |
| Empty state | muted text, shown when there are no items | Android: shown only after loading (code) |
| Counter | "n of m left", muted meta; hidden when there are no items | none |
| Notice | muted meta; load failed, save failed; hidden otherwise | Position and how many show at once: see DESIGN sections 2 and 4 |
| Input hint | optional, not implemented | Web design only |
