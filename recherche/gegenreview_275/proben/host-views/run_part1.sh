#!/bin/bash
# Part 1: independent re-run of the stage smokes on the accepted product (R/p275), one at a time.
R=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275
A=$R/agents/host-views
cd $R/p275/avereth-engine || exit 9
for mode in "$@"; do
  t0=$(date +%s)
  echo "=== $mode start $(date -u +%H:%M:%S)" >> $A/part1/chain.log
  AVERETH_ST_SANDBOX=$R/st_sandbox node tools/st_live/isolated.mjs --mode $mode > $A/part1/${mode}_$(date -u +%H%M%S).log 2>&1
  rc=$?
  t1=$(date +%s)
  echo "=== $mode exit=$rc seconds=$((t1-t0))" >> $A/part1/chain.log
done
echo "=== chain done $(date -u +%H:%M:%S)" >> $A/part1/chain.log
