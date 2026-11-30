#!/bin/bash
# round 2 host verification: one run of my own probes (tools/st_live/r2_verify_smoke.mjs) through isolated.mjs of my PRIVATE copy
# usage: run_r2.sh <label> <parts,comma,separated>
R=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275
A=$R/agents/r2-host-verify
label=$1; parts=$2
cd $A/engine || exit 9
t0=$(date +%s)
echo "=== $label [$parts] start $(date -u +%H:%M:%S)" >> $A/runs/chain.log
AVERETH_R2_PARTS="$parts" AVERETH_ST_SANDBOX=$R/st_sandbox node tools/st_live/isolated.mjs --mode views > $A/runs/${label}.log 2>&1
rc=$?
t1=$(date +%s)
out=$(grep -o "→ .*" $A/runs/${label}.log | head -1 | sed 's/→ //')
echo "=== $label exit=$rc seconds=$((t1-t0)) out=$out" >> $A/runs/chain.log
echo "$out" > $A/runs/${label}.out
tail -4 $A/runs/${label}.log
