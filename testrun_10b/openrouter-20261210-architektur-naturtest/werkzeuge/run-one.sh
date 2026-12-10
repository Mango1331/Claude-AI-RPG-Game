#!/usr/bin/env bash
# Naturtest 10.12.2026: one natural run (K1 lab's run-one.sh). Usage: run-one.sh <candidate> <guide> <seed> <city> <port> <id> <group> <share> [max-turns]
# The run is registered in meter/budget.json (share, group) before it starts; the product checkout .wt/<candidate> is fixed.
set -euo pipefail
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
cand=$1 guide=$2 seed=$3 city=$4 port=$5 id=$6 group=$7 share=$8 maxt=${9:-}
st_root=${AVERETH_ST_SANDBOX:-/tmp/avereth-st-sandbox}/SillyTavern
test -f "$(dirname "$st_root")/.avereth-st-sandbox.json"
test ! -e "$lab/logs/$id.exit" || { echo "run $id already exists"; exit 3; }
engine="$lab/../$cand/avereth-engine"
test -d "$engine"
python3 - "$lab/meter/budget.json" "$id" "$group" "$share" <<'PY'
import json,os,sys
f,run,group,share=sys.argv[1],sys.argv[2],sys.argv[3],float(sys.argv[4])
c=json.load(open(f))
assert run not in c["shares"], "run id reused"
c["shares"][run]=share; c["runGroup"][run]=group
t=f+".tmp"; json.dump(c,open(t,"w"),indent=1); os.replace(t,f)
PY
printf '%s\n' "$(git -C "$engine" rev-parse HEAD) $cand $guide seed=$seed city=$city id=$id group=$group share=$share started=$(date -u +%FT%TZ)" >> "$lab/logs/runs.txt"
cd "$engine"
export AVERETH_OPENROUTER_URL="http://127.0.0.1:8792/r/$id/api/v1"
export NO_PROXY="localhost,127.0.0.1,::1" no_proxy="localhost,127.0.0.1,::1"
export AVERETH_LIVE_API_KEY=local-study-placeholder AVERETH_CHROMIUM_EXECUTABLE=/opt/pw-browsers/chromium
unset OPENROUTER_API_KEY OPENROUTER_API_BASE_URL OPENROUTER_MODEL
extra=()
test -n "$maxt" && extra=(--max-turns "$maxt")
set +e
node tools/st_live/live/run_live.mjs --openrouter --model z-ai/glm-5.3-flash --st "$st_root" --card 'Avereth V4' --preset repo --player llm --guide "tools/st_live/live/guides_naturtest/$guide.json" --seed "$seed" --campaign-seed "$seed" --start-city "$city" --read-pause-ms 2000 --port "$port" --runs "$lab/runs/$id" "${extra[@]}" > "$lab/logs/$id.log" 2>&1
rc=$?
printf '%s\n' "$rc" > "$lab/logs/$id.exit"
exit "$rc"
