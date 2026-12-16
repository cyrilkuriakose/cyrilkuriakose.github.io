#!/usr/bin/env bash
# Definition of done for this repo: runs every gate and exits non-zero on any
# failure. Run it before claiming a change is finished.
#
# Usage: bash scripts/verify.sh [--fast]
#   --fast  skip the browser tests
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1

FAST=0
[ "${1:-}" = "--fast" ] && FAST=1

log=$(mktemp)
trap 'rm -f "$log"' EXIT
fails=0
step() {
  local name="$1"; shift
  printf '  %-22s ' "$name"
  if "$@" >"$log" 2>&1; then
    echo "PASS"
  else
    echo "FAIL"
    sed 's/^/      /' "$log" | tail -20
    fails=$((fails + 1))
  fi
}

echo "verify: $(git log --oneline -1 2>/dev/null || echo 'no commits yet')"
echo

[ -d node_modules ] || { echo "  node_modules absent - run: npm ci"; exit 1; }

step "build"        npm run build
step "tsc --noEmit" npx tsc --noEmit
step "lint"         npm run lint

# The published PDF must be the current build from the CV repo (a sibling
# checkout at ../cv), or the site serves a stale CV with nothing complaining.
if [ -d ../cv ]; then
  step "cv is current"  node ../cv/scripts/check-deploy.mjs
  step "cv data in sync" node ../cv/scripts/check-sync.mjs
else
  echo "  cv checks              SKIPPED (../cv absent)"
fi

if [ "$FAST" -eq 1 ]; then
  echo "  browser tests          SKIPPED (--fast)"
else
  step "browser tests" npx playwright test
fi

echo
if [ "$fails" -eq 0 ]; then
  echo "verify: all gates pass"
else
  echo "verify: $fails gate(s) failed"
  exit 1
fi
