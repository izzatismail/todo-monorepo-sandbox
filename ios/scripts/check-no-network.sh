#!/bin/sh
# Fails if the built app uses Apple's networking, web-view or cloud APIs, or if it cannot be checked.
# iOS has no INTERNET permission to test for, so this looks at what the app's own binaries link to.
# It catches accidental use; it cannot prove that no network code exists.
# Usage: scripts/check-no-network.sh <path to .app>
set -eu

app=${1:?usage: check-no-network.sh <path to .app>}
name=$(basename "$app" .app)
[ -f "$app/$name" ] || { echo "FAIL: no app binary in $app" >&2; exit 1; }

libs='/(Network|CFNetwork|WebKit|_WebKit_SwiftUI|SafariServices|CloudKit|MultipeerConnectivity|GameKit)\.framework/'
symbols='NSURLSession|NSURLConnection|NSURLDownload|NSNetService|NSUbiquitous|AsyncImage|CFSocket|CFHTTP|CFStreamCreatePairWithSocket|_nw_|^_(socket|connect|getaddrinfo|gethostbyname)$'

# Own binaries only: the app, its debug library and any bundled framework. Test bundles are skipped.
find "$app" -path "$app/PlugIns" -prune -o -type f \( -name "$name" -o -name '*.dylib' -o -path '*/Frameworks/*' \) -print |
while IFS= read -r file; do
    case $(file -b "$file") in *Mach-O*) ;; *) continue ;; esac
    linked=$(xcrun otool -L "$file")
    printf '%s\n' "$linked" | grep -q ':$' || { echo "FAIL: unexpected otool output for $file" >&2; exit 1; }
    undefined=$(xcrun nm -u "$file") || { echo "FAIL: cannot read symbols of $file" >&2; exit 1; }
    used=$(printf '%s\n' "$undefined" | sed 's/^ *U *//')
    if printf '%s\n' "$linked" | grep -E "$libs" || printf '%s\n' "$used" | grep -E "$symbols"; then
        echo "FAIL: $(basename "$file") uses the APIs above" >&2
        exit 1
    fi
done
echo "OK: no networking API found"
