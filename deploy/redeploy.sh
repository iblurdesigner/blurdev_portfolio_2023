#!/usr/bin/env bash
# Pull the latest main branch and redeploy the container.
# Usage on the VPS:  bash deploy/redeploy.sh
set -euo pipefail

APP_DIR="${APP_DIR:-$HOME/blurdev_portfolio_2023}"
BRANCH="${BRANCH:-main}"

cd "$APP_DIR"

echo "→ Fetching origin/$BRANCH"
git fetch --prune origin
git checkout "$BRANCH"
git reset --hard "origin/$BRANCH"

echo "→ Building image"
docker compose build

echo "→ Restarting container"
docker compose up -d --remove-orphans

echo "→ Pruning old images"
docker image prune -f

echo "✓ Deployed $(git rev-parse --short HEAD)"
