#!/usr/bin/env bash
set -euo pipefail
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
key=$1
arm=${key%%-*}
paths=("$lab/runs/$key"/20*)
dir=${paths[0]}
test -f "$dir/run.json"
node "$lab/harness/digest2.mjs" "$dir" "$lab/$arm/avereth-engine" > "$dir/digest.md"
node "$lab/harness/derive.mjs" "$dir" "$lab/$arm/avereth-engine"
node "$lab/harness/check-campaign.mjs" "$dir" "$lab/$arm/avereth-engine"
python "$lab/harness/step-stats.py" "$dir"
node "$lab/harness/measure.mjs" "$dir" "$lab/$arm/avereth-engine" "$lab/meter" "$key"
python "$lab/harness/archive-study.py" "$key"
