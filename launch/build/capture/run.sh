#!/usr/bin/env bash
# Reset the disposable database, seed it, provision the Telemex A tenant, then
# run the capture specs against the already-running API and Vite servers.
#
#   ./build/capture/run.sh [playwright args]
set -euo pipefail
CLINIC=/home/ubuntu/telemex-dev/clinic
CORE=/home/ubuntu/telemex-dev/core
HERE="$(cd "$(dirname "$0")" && pwd)"

DB=$(cd "$CLINIC" && node -e "import('./e2e/scripts/db-url.mjs').then(m=>process.stdout.write(m.resolveDatabaseUrl()))")

cd "$CLINIC"
node e2e/scripts/reset-db.mjs
cd "$CORE"
DATABASE_URL="$DB" APP_CONFIG_ID=capture APP_ENV=development go run ./cmd/seed >/tmp/opencode/seed-capture.log 2>&1
psql "$DB" -q -v ON_ERROR_STOP=1 -f "$HERE/codes.sql"
# Beat marks append; a re-run must not inherit the previous take's timecodes.
rm -f "$CLINIC/e2e/.capture/beats.json"
sleep 1
cd "$CLINIC"
node "$HERE/provision.mjs"
pnpm exec playwright test --config=playwright.capture.config.ts "$@"
