#!/bin/sh
# Format and lint check with the swift-format that ships with Xcode. Changes nothing.
# To fix formatting: xcrun swift-format format --in-place --recursive sandbox sandboxTests sandboxUITests
# Usage, from ios/: scripts/check-format.sh
set -eu

set -- sandbox sandboxTests sandboxUITests
files=$(find "$@" -name '*.swift')
[ -n "$files" ] || { echo "FAIL: no Swift files found" >&2; exit 1; }

xcrun swift-format lint --strict --recursive "$@"

# lint does not report every formatting difference, so also compare with formatted output.
printf '%s\n' "$files" | {
    bad=0
    while IFS= read -r file; do
        xcrun swift-format format "$file" | diff -u "$file" - || bad=1
    done
    exit "$bad"
} || { echo "FAIL: files above are not formatted" >&2; exit 1; }
echo "OK: format and lint"
