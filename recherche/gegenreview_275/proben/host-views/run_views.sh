#!/bin/bash
# Part 2/3: my own views and probes through isolated.mjs of the PRIVATE copy (product code identical to R/p275).
# usage: run_views.sh <label> <parts,comma,separated>
R=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275
A=$R/agents/host-views
label=$1; parts=$2
cd $A/engine || exit 9
t0=$(date +%s)
echo "=== $label [$parts] start $(date -u +%H:%M:%S)" >> $A/part2/chain.log
AVERETH_VIEWS_PARTS="$parts" AVERETH_ST_SANDBOX=$R/st_sandbox node tools/st_live/isolated.mjs --mode views > $A/part2/${label}.log 2>&1
rc=$?
t1=$(date +%s)
out=$(grep -o "→ .*" $A/part2/${label}.log | head -1 | sed 's/→ //')
echo "=== $label exit=$rc seconds=$((t1-t0)) out=$out" >> $A/part2/chain.log
echo "$out" > $A/part2/${label}.out
tail -3 $A/part2/${label}.log
