# To-do list

A minimalist to-do list for the web, Android and iOS. You can add, complete and delete items. The list stays on the device: no accounts, no server, no network requests.

This is a pilot project. **No licence is granted.**

| Folder | State | How to work on it |
|---|---|---|
| `web/` | Plain HTML, CSS and JavaScript. Verified in headless Chrome only. Open `web/index.html` to use it | [docs/web/DEVELOPMENT.md](docs/web/DEVELOPMENT.md) |
| `android/` | Kotlin, Jetpack Compose, MVVM. Android 10 (API 29) or newer; tested only on an API 37 emulator | [docs/android/DEVELOPMENT.md](docs/android/DEVELOPMENT.md) |
| `ios/` | Xcode starter only; the app is not built yet | [docs/ios/DEVELOPMENT.md](docs/ios/DEVELOPMENT.md) |

On Android the app does not request the INTERNET permission, and backup is turned off, so the list does not move to a new phone.

## Documents
Project documents are in [docs/](docs/). One set covers all platforms: the [PRD](docs/01-product/PRD.md), [design](docs/02-design/DESIGN.md), [user flows](docs/02-design/USER-FLOWS.md) and [design system](docs/02-design/DESIGN-SYSTEM.md). Platform differences are marked in them.
