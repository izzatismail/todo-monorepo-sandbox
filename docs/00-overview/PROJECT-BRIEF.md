# Project Brief — TODO

- Project ID: TODO
- Name: To-Do List (web, Android, iOS)
- Purpose [A]: Pilot project for validating Development HQ workflows. Native Android work mirrors the user's real Android apps.
- Platforms [A]: web and Android (first releases built), iOS (Xcode starter only). iOS has the same scope as web and Android, with a UI matching Android.
- Stack [A]:
  - Web: plain HTML/CSS/JavaScript; npm for dev tooling.
  - Android: Kotlin, MVVM, Jetpack Compose (user decision 2026-12-21).
  - iOS: Swift and SwiftUI.
  - Android and iOS will both use MVVM with clean architecture and use cases (decided 2026-12-25, not built yet).
- Data [A]: on-device only (web uses localStorage). No accounts, no server.
- Requirements [A]: Android reuses the web pilot's functional scope and acceptance criteria (user decision 2026-12-21).
- Repo: one repo, `todo-monorepo-sandbox`, with `web/`, `android/`, `ios/` and `docs/`. See `docs/04-development/MONOREPO-MIGRATION.md`.
- Docs: `docs/01-product/PRD-web.md` and `PRD-android.md` until they are merged into one PRD.
