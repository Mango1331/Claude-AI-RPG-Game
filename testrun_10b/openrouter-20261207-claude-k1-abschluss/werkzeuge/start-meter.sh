#!/usr/bin/env bash
# K1 comparison (Claude): the Codex study's guard (8791, budget/ledger in meter/) and the single transport queue (8792).
# The guard reads the key usage before its first call as the new billing start. Node's fetch goes through the session's
# HTTPS proxy only with NODE_USE_ENV_PROXY=1; the proxy supplies the key (the variable below is a placeholder).
set -euo pipefail
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
cd "$lab"
test ! -e meter/experiment_start.json || { echo 'meter already started'; exit 1; }
export NODE_USE_ENV_PROXY=1 OPENROUTER_API_KEY=sk-or-placeholder-proxy-injected
nohup node harness/budget_guard.mjs --port 8791 --dir meter > logs/guard.log 2>&1 &
echo $! > logs/guard.pid
for i in $(seq 1 30); do grep -q 'listening' logs/guard.log 2>/dev/null && break; sleep 1; done
grep -q 'listening' logs/guard.log
nohup node harness/wafer-queue.mjs > logs/queue.log 2>&1 &
echo $! > logs/queue.pid
sleep 2
cat meter/experiment_start.json
