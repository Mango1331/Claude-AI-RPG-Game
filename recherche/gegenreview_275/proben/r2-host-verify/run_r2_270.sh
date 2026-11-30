#!/bin/bash
# round 2: the same probe module run against the PRIVATE copy of build .270 (product files = R/p270, tools added)
R=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275
A=$R/agents/r2-host-verify
label=$1; parts=$2
cd $A/engine270 || exit 9
t0=$(date +%s)
echo "=== $label [$parts] (.270) start $(date -u +%H:%M:%S)" >> $A/runs/chain.log
AVERETH_R2_FIXTURES=$R/p275/avereth-engine/tests/ui/fixtures/scenarios.json.gz AVERETH_R2_U20=$R/p275/avereth-engine/tests/v4/fixtures/user20_270.json.gz \
AVERETH_R2_PARTS="$parts" AVERETH_ST_SANDBOX=$R/st_sandbox node tools/st_live/isolated.mjs --mode views > $A/runs/${label}.log 2>&1
rc=$?
t1=$(date +%s)
out=$(grep -o "→ .*" $A/runs/${label}.log | head -1 | sed 's/→ //')
echo "=== $label exit=$rc seconds=$((t1-t0)) out=$out" >> $A/runs/chain.log
echo "$out" > $A/runs/${label}.out
tail -4 $A/runs/${label}.log
