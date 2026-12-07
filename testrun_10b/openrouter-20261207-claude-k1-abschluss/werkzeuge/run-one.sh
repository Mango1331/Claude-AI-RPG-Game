#!/usr/bin/env bash
# K1 comparison (Claude): the Codex study's run-one.sh with this lab's paths; the same runner flags, model route and pause.
set -euo pipefail
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
arm=$1
seed=$2
port=$3
id=${4:-$arm-$seed}
st_root=${AVERETH_ST_SANDBOX:-/tmp/avereth-st-sandbox}/SillyTavern
test -f "$(dirname "$st_root")/.avereth-st-sandbox.json"
test ! -e "$lab/logs/$id.exit"
cd "$lab/$arm/avereth-engine"
export AVERETH_OPENROUTER_URL="http://127.0.0.1:8792/r/$id/api/v1"
export NO_PROXY="localhost,127.0.0.1,::1" no_proxy="localhost,127.0.0.1,::1"
export AVERETH_LIVE_API_KEY=local-study-placeholder AVERETH_CHROMIUM_EXECUTABLE=/opt/pw-browsers/chromium
unset OPENROUTER_API_KEY OPENROUTER_API_BASE_URL OPENROUTER_MODEL
set +e
node tools/st_live/live/run_live.mjs --openrouter --model z-ai/glm-5.3-flash --st "$st_root" --card 'Avereth V4' --preset repo --player llm --guide roadside_livelihood --seed "$seed" --campaign-seed "$seed" --read-pause-ms 2000 --port "$port" --runs "$lab/runs/$id" > "$lab/logs/$id.log" 2>&1
rc=$?
printf '%s\n' "$rc" > "$lab/logs/$id.exit"
exit "$rc"
