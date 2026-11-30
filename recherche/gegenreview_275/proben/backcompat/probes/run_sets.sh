#!/bin/bash
# mid, old and long sets: both builds in parallel, hashes only
cd /tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/agents/backcompat
for set in mid old; do
  nice -n 8 node probes/replay_dump.mjs p270 out/replay_${set}_p270.json $(cat out/set_${set}.txt) > out/replay_${set}_p270.log 2>&1 &
  nice -n 8 node probes/replay_dump.mjs p275 out/replay_${set}_p275.json $(cat out/set_${set}.txt) > out/replay_${set}_p275.log 2>&1 &
  wait
done
nice -n 8 node probes/replay_dump.mjs p270 out/replay_long_p270.json $(cat out/set_long.txt) --limit=40 > out/replay_long_p270.log 2>&1 &
nice -n 8 node probes/replay_dump.mjs p275 out/replay_long_p275.json $(cat out/set_long.txt) --limit=40 > out/replay_long_p275.log 2>&1 &
wait
echo done > out/replay_sets.done
