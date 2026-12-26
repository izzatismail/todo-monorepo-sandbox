# PRD — TODO (Simple To-Do List: web, Android, iOS)

Status: **Version 2, one PRD for all platforms.** Merged from web PRD v1 (APR-001, 2026-12-20) and Android PRD v1 (APR-009, 2026-12-21). The user waived reading the merged text before it was written (APR-030). Written under APR-030: the user authorised the merge without reading the text. No new product decisions.
Task: TASK-008 · Date: 2026-12-26
Legend: [A] Approved by user · [P] Proposed in v1 and approved with that PRD (APR-001 web, APR-009 Android) · [I] Inferred · [U] Unknown
"Platform difference:" marks where the platforms differ. A line without it applies to web and Android; iOS is covered by section 3.

## 1. Purpose
- [A] A simple to-do list app for web, Android and iOS. It is a pilot project for testing Development HQ workflows, so keep it small.
- [A] Three pilots, in this order: web, then Android, then iOS.
- [A] Android reuses the web scope and criteria, adapted, as the user asked ("reuse the web acceptance criteria", 2026-12-21).
- [A] Platform difference: Android uses the same stack as the user's real Android apps: Kotlin, MVVM, Jetpack Compose.

## 2. Users and data
- [A] Single user on one device, no accounts, no server.
- [A] Data is stored on-device only. Platform difference: web uses browser localStorage; Android uses app-private storage (the mechanism was left to the plan: see ADR-002); iOS not decided.
- [I] No personal data is collected beyond what the user types; compliance review not expected (record "not applicable" at review time).
- [I] Platform difference: for Android, store release is out of scope.

## 3. Platforms
| Platform | State | Platform facts |
|---|---|---|
| Web | Built | [A] Plain HTML, CSS, JavaScript |
| Android | Built | [A] Native Android, Kotlin, MVVM, Jetpack Compose (UI in Compose, ViewModel holding UI state) |
| iOS | Xcode starter only | [A] Swift and SwiftUI; MVVM with clean architecture and use cases (D-035); dependency injection without a library (D-036) |

- [P] Platform difference: Android is phones only (portrait and landscape). Tablets, foldables, Wear OS and widgets are out of scope for Android. Web says nothing about tablets. iOS: see open question 1.
- [A] Platform difference: Android minimum SDK is API 29 (Android 10), approved on 2026-12-24 (APR-015); it replaces the API 26 proposed in v1. Reasons and cost are in [the implementation plan](../04-development/PLAN-TASK-003.md), section 2.3. It must never be set below the libraries' floor.
- [A] iOS (D-035): same scope as web and Android, with a UI matching Android. Anything more specific for iOS than D-035 and D-036 is **not decided** in this PRD. For the current Xcode project settings see [the iOS architecture document](../ios/ARCHITECTURE.md).

## 4. Functional requirements (scope of first release)
iOS has the same scope (D-035).
- FR-1 [A] Add a to-do item with text.
- FR-2 [A] Mark an item complete and un-complete.
- FR-3 [A] Delete an item.
- FR-4 [A] Items persist. Platform difference: web, across page reloads and browser restarts; Android, across app restarts (including the app being killed by the system) and device reboots.
- FR-5 [P] Empty or whitespace-only text is rejected (nothing added, no error dialog needed).
- FR-6 [P] Items display in the order added, newest at the bottom.
- FR-7 [P] Text is trimmed and limited to 200 characters.
- FR-8 [P] Item text is displayed as plain text. Platform difference: web, never interpreted as HTML; Android, never interpreted as markup or HTML.
- FR-9 [P] If stored data is unavailable or corrupted, the app starts with an empty list and does not crash. Platform difference: on web the stored data is localStorage.
- FR-10 [P] A short notice is shown when stored data could not be loaded and when changes could not be saved; the notice clears on the next successful save; the first add after a corrupted load overwrites the corrupted data. (In the Android PRD v1; added for web in version 2, which already does this: web design, APR-002, and its clarifications of 2026-12-21.)
  - Platform difference: Android never writes over a data file in a newer format version, and if the file could not be read at load time, items found later are kept and merged when saving (current behaviour) (newer format: APR-016, D-032; merge after an unreadable load: TASK-003 plan section 4, APR-015). Web has no such handling.

## 5. Non-functional requirements
Numbers are new in version 2, because web and Android used the same NFR numbers for different things. The last column gives the old numbers. iOS: not decided beyond the same scope and a UI matching Android (D-035).

| ID | Requirement | Old IDs |
|---|---|---|
| NFR-11 | [A] Minimalist visual theme. Platform difference: Android adds "design details at the design step, reusing the web pilot's design language where sensible". | Web NFR-1, Android NFR-1 |
| NFR-12 | [P] Light and dark theme following the system setting. (In the Android PRD v1; added for web in version 2, which already does this.) | Android NFR-2 |
| NFR-13 | [P] Accessibility. Platform difference: web, keyboard operable (Enter to add) and basic accessibility (labels, focus, contrast); Android, TalkBack-readable labels for every control and item, touch targets of at least 48dp, sufficient contrast, the on-screen keyboard's action key adds the item. | Web NFR-2 (part), Android NFR-3 |
| NFR-14 | [P] Platform difference: web only. Works in current desktop and mobile browsers. | Web NFR-2 (part) |
| NFR-15 | [P] Platform difference: Android only. The list and typed text survive screen rotation. | Android NFR-4 |
| NFR-16 | [P] No network access and no third-party runtime dependencies. Platform difference: web, no network requests, no third-party runtime dependencies; Android, the app does not declare the INTERNET permission, no third-party runtime libraries beyond Kotlin, AndroidX/Jetpack and Compose (approved exceptions and readings: okio and kotlinx.serialization, D-031; kotlinx-coroutines counted as Kotlin, D-032; full list in the [Android architecture document](../android/ARCHITECTURE.md)), and each library and plugin version needs approval (Tier 2) in the plan. | Web NFR-3, Android NFR-5 |
| NFR-17 | [A] Stack and architecture. Platform difference: web, plain HTML, CSS, JavaScript, with dev tooling (lint, tests) via npm and each dev dependency needing approval (Tier 2); Android, MVVM architecture, details in the architecture document and ADRs. Clean architecture with use cases was decided later for Android and iOS (D-035) and is not built yet. | Web NFR-4, Android NFR-6 |

## 6. Out of scope (first release)
- Editing item text, due dates, priorities, categories, search, filtering, sync, accounts, sharing, notifications, drag-and-drop ordering, undo. [A by omission for web: user agreed to "add, complete, delete with persistence, and nothing more"]
- Platform difference: Android also excludes widgets, tablets/foldables, Play Store release and app signing for release.
- Platform difference: Android also excludes "dependency-injection frameworks and multi-module structure (unless the plan justifies and the user approves them)". See open question 3.

## 7. Acceptance criteria
AC-1 to AC-7 apply to web and Android. iOS has the same scope (D-035); iOS-specific wording of the criteria is not decided.
- AC-1 Adding "Buy milk" shows it in the list, and it is still there later. Platform difference: web, after reload; Android, after the app is force-stopped and relaunched.
- AC-2 Toggling complete marks it visibly done; toggling again reverts; state persists. Platform difference: web, after reload; Android, after relaunch.
- AC-3 Deleting removes it permanently. Platform difference: web, including after reload; Android, including after relaunch.
- AC-4 Empty or whitespace-only input adds nothing.
- AC-5 Input `<b>x</b>` is displayed as literal text.
- AC-6 With corrupted stored data, the app starts with an empty list. Platform difference: web, loads without errors; Android, without crashing, and shows the load notice.
- AC-7 Unit tests cover add/toggle/delete/validation/storage-failure logic; lint and tests pass in CI.
- AC-8 [P] Platform difference: Android only. The debug build installs and runs on the project's emulator image; the manual checklist (AC-1 to AC-6, rotation, dark theme, TalkBack labels) is executed and recorded. Automated emulator tests in CI are out of scope for the first release.
- AC-9 [P] Platform difference: Android only. The built app's manifest declares no INTERNET permission (checked by a test or script).
- AC-10 [P] Platform difference: Android only. After rotating the screen, the list is unchanged.

## 8. Earlier unknowns (from version 1)
| Unknown in v1 | Now |
|---|---|
| Visual details beyond "minimalist" (palette, fonts) | In [DESIGN](../02-design/DESIGN.md) and [DESIGN-SYSTEM](../02-design/DESIGN-SYSTEM.md). Font: open question 2 |
| Target browser versions (web) | Still unknown: open question 6 |
| Android compileSdk, targetSdk, tool versions, and whether that set builds | Set by the implementation plan (APR-015); see [Android development](../android/DEVELOPMENT.md) |
| Android storage mechanism and lint/format tooling | Storage: ADR-002. Tooling: see Android development |
| Whether the emulator boots reliably on this Mac | See [Android test results](../04-development/TEST-RESULTS-android.md) |
| CI for Android | In place: `.github/workflows/ci.yml` |

The v1 "Next" sections are done and were removed.

## 9. Open questions
None of these is decided by this document.
1. **Tablets and iPad.** Android excludes tablets. The iOS starter targets iPhone and iPad, and D-035 gives iOS the same scope. Is iPad in scope?
2. **Font.** Both designs say system font only, and web bundles none. The HQ project standard requires one bundled font family on all platforms. Which font, and when?
3. **Android out-of-scope line.** It excludes dependency-injection frameworks and multi-module structure unless justified and approved. D-035 and the standard set clean architecture with use cases for Android, and leave Android's injection method to the plan. Does the line stay?
4. **Design tokens.** The designs name colours and type sizes only. Spacing and shape have no token names, and corner radius differs (web 6px in code, Android 8dp; Android design says 4 to 8dp). Names and values are needed before the standard's shared tokens can be built.
5. **iOS details** beyond D-035 and D-036: storage, FR-4, FR-8, FR-10 and NFR specifics, acceptance-criteria wording, and whether Android-only items (rotation, APR-017 to APR-019 keyboard rules, the newer-format handling) apply.
6. **Target browser versions** for web.
