#!/bin/bash
# Publishes the committed HEAD to a server: KOMFOVENT_HOST=<ssh host> KOMFOVENT_NET=<docker network> ./scripts/deploy.sh https://address
# Hosting is not chosen yet. NEVER the MOBO server. Server side: /opt/komfovent, container "komfovent" on port 3000.
set -euo pipefail
cd "$(dirname "$0")/.."
HOST=${KOMFOVENT_HOST:?set the ssh host}
NET=${KOMFOVENT_NET:?set the docker network}
URL=${1:?give the public address}
[[ $HOST != mobo* ]] || { echo "Komfovent does not go on the MOBO server."; exit 1; }
[ -z "$(git status --porcelain)" ] || { echo "Commit first: only HEAD is published."; exit 1; }
git archive --format=tar HEAD -- . ':!design' | ssh "$HOST" 'set -e; mkdir -p /opt/komfovent; cd /opt/komfovent; rm -rf src.new; mkdir src.new; tar -x -C src.new; rm -rf src; mv src.new src; [ -f komfovent.env ] || install -m 600 /dev/null komfovent.env'
ssh "$HOST" "set -e; cd /opt/komfovent
docker build -q --build-arg NEXT_PUBLIC_SITE_URL='$URL' -t komfovent:new src
docker image inspect komfovent:latest >/dev/null 2>&1 && docker tag komfovent:latest komfovent:prev || true
docker tag komfovent:new komfovent:latest
docker rm -f komfovent >/dev/null 2>&1 || true
docker run -d --name komfovent --restart unless-stopped --network '$NET' --memory 768m --env-file komfovent.env komfovent:latest"
