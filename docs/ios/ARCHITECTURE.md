# Architecture — iOS

The app is still the Xcode starter. Its layers are planned in the iOS app task, under the mobile architecture of the HQ project standard (MVVM with clean architecture; `ui` -> `domain` <- `data`).

- Language and UI: Swift and SwiftUI. No dependency-injection library.
- Project: `ios/sandbox.xcodeproj`, in the JSON project format (`project.xcproj`), which needs Xcode 27 or later.
- Minimum iOS version: 27.0. Targets iPhone and iPad.
- Folders under `ios/`: `sandbox/` (app), `sandboxTests/` (unit tests), `sandboxUITests/` (UI tests), `scripts/` (checks).
