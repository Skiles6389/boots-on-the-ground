#!/bin/bash
# Updates the single open issue labeled nightly, or opens one.
# Uses the Actions GITHUB_TOKEN. No other secret.
set -euo pipefail

REPORT="tools/sim/nightly-report.md"
if [ ! -f "$REPORT" ]; then
  printf '%s\n' "The nightly self-test failed before it wrote a report." > "$REPORT"
fi

if ! gh label list --limit 100 | awk '{print $1}' | grep -qx nightly; then
  gh label create nightly --color B4232C --description "Nightly balance self-test"
fi

BODY="$(head -c 60000 "$REPORT")"
NUM="$(gh issue list --label nightly --state open --limit 1 --json number --jq '.[0].number')"
if [ -n "$NUM" ] && [ "$NUM" != "null" ]; then
  gh issue comment "$NUM" --body "$BODY"
  echo "Updated issue #$NUM"
else
  gh issue create --title "Nightly self-test failed" --label nightly --body "$BODY"
fi
