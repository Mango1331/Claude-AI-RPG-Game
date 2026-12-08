#!/usr/bin/env bash
set -u
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
cd "$lab" || exit 1
while [[ ! -f logs/review.closed ]]; do
    python harness/blind-prefix.py story blind-main || exit 1
    if [[ -s meter/ledger.jsonl ]]; then
        NODE_USE_ENV_PROXY=1 node harness/settle.mjs meter >> logs/settle.log 2>&1 || exit 1
    fi
    sleep 45
done
