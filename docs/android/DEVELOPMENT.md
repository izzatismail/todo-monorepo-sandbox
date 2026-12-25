# Development — Android

All commands run from `android/`.

## Setup
- JDK 21 and an Android SDK with platform 37.0 and build-tools 36.0.0. Automatic SDK download is off, so install these yourself first.
- Set `JAVA_HOME` to the JDK and `ANDROID_HOME` to the SDK in the environment. Do not commit `local.properties`.

## Commands
Check the Gradle wrapper jar first, before any `gradlew` command:

```bash
echo "497c8c2a7e5031f6aa847f88104aa80a93532ec32ee17bdb8d1d2f67a194a9c7  gradle/wrapper/gradle-wrapper.jar" | shasum -a 256 -c -
```

This is the official SHA-256 of the Gradle 9.6.0 wrapper jar. Update it, here and in `.github/workflows/ci.yml`, together with the Gradle version.

| Task | Command |
|---|---|
| Format check | `./gradlew --no-daemon spotlessCheck` |
| Fix formatting | `./gradlew --no-daemon spotlessApply` |
| Lint | `./gradlew --no-daemon :app:lintDebug` |
| Unit tests | `./gradlew --no-daemon :app:testDebugUnitTest` |
| Debug build and UI-test compile | `./gradlew --no-daemon :app:assembleDebug :app:compileDebugAndroidTestKotlin` |
| Everything CI builds, in one run | `./gradlew --no-daemon spotlessCheck :app:lintDebug :app:testDebugUnitTest :app:assembleDebug :app:compileDebugAndroidTestKotlin` |
| No INTERNET permission (after the build) | `scripts/check-no-internet.sh app/build/outputs/apk/debug/app-debug.apk` |
| Emulator tests (running emulator needed) | `./gradlew --no-daemon :app:connectedDebugAndroidTest` |
| Run the app | Open `android/` in Android Studio and run, or `./gradlew --no-daemon :app:installDebug` with a running emulator |

**Warning:** the connected tests uninstall the app when they finish, which **deletes the stored list**. Do not run them on a device that holds a list you want to keep.

CI compiles the emulator tests but does not run them.
