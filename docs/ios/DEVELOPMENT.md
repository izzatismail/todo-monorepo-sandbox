# Development — iOS

All commands run from `ios/`.

## Setup
- Xcode 27 or later, with an iOS simulator that is not older than the app's minimum iOS version (27.0).
- If the active developer directory is the command-line tools, point this shell at Xcode. It changes nothing system-wide:

```bash
export DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer
```

No third-party packages and no signing setup are needed for the simulator.

## Commands
| Task | Command |
|---|---|
| Format and lint check | `scripts/check-format.sh` |
| Fix formatting | `xcrun swift-format format --in-place --recursive sandbox sandboxTests sandboxUITests` |
| Debug build, compile unit and UI tests | `xcodebuild -project sandbox.xcodeproj -scheme sandbox -derivedDataPath build -destination 'generic/platform=iOS Simulator' build-for-testing` |
| No-network check (after the build) | `scripts/check-no-network.sh build/Build/Products/Debug-iphonesimulator/sandbox.app` |
| Unit tests | `xcodebuild -project sandbox.xcodeproj -scheme sandbox -derivedDataPath build -destination 'platform=iOS Simulator,name=iPhone 17' -only-testing:sandboxTests test` |
| Run the app | Open `ios/sandbox.xcodeproj` in Xcode and run on a simulator |

The UI test is compiled but not run.

## Project-specific checks
- **No-network check:** iOS has no INTERNET permission, so the script inspects the built app and fails if its binaries link to Apple's networking, web-view or cloud APIs. It catches accidental use; it cannot prove that no network code exists. Known gaps: a remote URL in `AVPlayer(url:)` or `Data(contentsOf:)`.
- Swift compiler warnings do not fail the build.

## CI
- Runner label `xcode-27` (standard runner, free for public repos; never `xcode-27-xlarge`), Xcode 27.2, iPhone 17 simulator with iOS 27.2.
- The iOS jobs do not run on a private repo, and `CI gate` then fails.
- The runner has a known simulator fault. If the unit-test job fails with a lost runner, a timeout or a missing simulator, the repo owner may re-run failed jobs at most twice. A failed test or build is a real failure. Removing or weakening the check needs the owner's approval.
