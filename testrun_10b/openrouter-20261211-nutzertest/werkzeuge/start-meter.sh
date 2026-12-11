#!/usr/bin/env bash
# Nutzertest 10.12.2026 (copy of the Mechanik-Naturtest start, queue on 8794 as run-one.sh expects): the K1 lab's start (guard 8791, queue 8792). The guard reads the key usage before its first call as
# the billing start of this order. Node's fetch goes through the session's HTTPS proxy only with NODE_USE_ENV_PROXY=1; the
# proxy supplies the key (the variable below is a placeholder, never a real key).
set -euo pipefail
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
cd "$lab"
test ! -e meter/experiment_start.json || { echo 'meter already started (billing start is never reset)'; }
export NODE_USE_ENV_PROXY=1 OPENROUTER_API_KEY=sk-or-placeholder-proxy-injected
nohup node harness/budget_guard.mjs --port 8791 --dir meter >> logs/guard.log 2>&1 &
echo $! > logs/guard.pid
for i in $(seq 1 30); do grep -q 'listening' logs/guard.log 2>/dev/null && break; sleep 1; done
grep -q 'listening' logs/guard.log
QUEUE_PORT=8794 nohup node harness/wafer-queue.mjs >> logs/queue.log 2>&1 &
echo $! > logs/queue.pid
sleep 2
cat meter/experiment_start.json
