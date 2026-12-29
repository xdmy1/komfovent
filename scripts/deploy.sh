#!/bin/bash
# Publishes the committed HEAD to the VPS: ./scripts/deploy.sh [https://address]
# Server side: /opt/komfovent (src/, komfovent.env), container "komfovent" behind the Caddy in /srv/mobo.
set -euo pipefail
cd "$(dirname "$0")/.."
HOST=${KOMFOVENT_HOST:-mobo-vps}
URL=${1:-https://komfovent.2-24-171-182.sslip.io}
[ -z "$(git status --porcelain)" ] || { echo "Commit first: only HEAD is published."; exit 1; }
git archive --format=tar HEAD -- . ':!design' | ssh "$HOST" 'set -e; mkdir -p /opt/komfovent; cd /opt/komfovent; rm -rf src.new; mkdir src.new; tar -x -C src.new; rm -rf src; mv src.new src; [ -f komfovent.env ] || install -m 600 /dev/null komfovent.env'
ssh "$HOST" "set -e; cd /opt/komfovent
docker build -q --build-arg NEXT_PUBLIC_SITE_URL='$URL' -t komfovent:new src
docker image inspect komfovent:latest >/dev/null 2>&1 && docker tag komfovent:latest komfovent:prev || true
docker tag komfovent:new komfovent:latest
docker rm -f komfovent >/dev/null 2>&1 || true
docker run -d --name komfovent --restart unless-stopped --network mobo_default --memory 768m --env-file komfovent.env komfovent:latest"
