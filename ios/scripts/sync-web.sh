#!/usr/bin/env bash
# Copy the static web game into the iOS app's WebApp/ bundle folder.
# Keeps gameplay assets out of git duplication — CI (and local archives) run this first.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
WEBAPP="${ROOT}/ios/BootsOnTheGround/WebApp"

if [[ ! -f "${ROOT}/index.html" ]]; then
  echo "error: ${ROOT}/index.html missing" >&2
  exit 1
fi

rm -rf "${WEBAPP}"
mkdir -p "${WEBAPP}"

# Only the playable static site — not docs/, tools/, or workflows.
cp "${ROOT}/index.html" "${WEBAPP}/"
cp "${ROOT}/manifest.webmanifest" "${WEBAPP}/"
cp -R "${ROOT}/js" "${WEBAPP}/js"
cp -R "${ROOT}/css" "${WEBAPP}/css"
cp -R "${ROOT}/assets" "${WEBAPP}/assets"
cp -R "${ROOT}/fonts" "${WEBAPP}/fonts"

# Keep .nojekyll out of the iOS bundle; it is Pages-only.
# Recreate the tracked placeholder so the folder stays in git when empty of assets.
touch "${WEBAPP}/.gitkeep"

test -f "${WEBAPP}/index.html"
test -f "${WEBAPP}/js/game.js"
test -f "${WEBAPP}/css/game.css"
test -f "${WEBAPP}/manifest.webmanifest"

echo "Synced static web game -> ${WEBAPP}"
