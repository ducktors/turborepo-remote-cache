#!/usr/bin/env bash
set -euo pipefail

sudo corepack enable
pnpm install --frozen-lockfile

if [ ! -f .env ]; then
  cat > .env <<'EOF'
NODE_ENV=development
PORT=3000
STORAGE_PROVIDER=local
STORAGE_PATH=/tmp/turborepo-remote-cache
TURBO_TOKEN=changeme
EOF
fi
