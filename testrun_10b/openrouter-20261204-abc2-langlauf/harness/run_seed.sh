#!/usr/bin/env bash
# A / C-offen / C-modified long runs: the three variants of one seed in parallel, each from its own checkout of
# experiment/abc2-reise, each through the one budget guard (budget_guard2.mjs) under its own run key, each in its own
# isolated SillyTavern instance (the runner's importProfile + --port). Usage: run_seed.sh <seed>
set -u
S=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad
SEED=$1
# The runner needs a key-shaped value in AVERETH_LIVE_API_KEY (export a placeholder in the OpenRouter key format before running);
# the session's egress proxy injects the real credential for openrouter.ai, so no key is stored here.
KEY=${AVERETH_LIVE_API_KEY:?export a placeholder key, see above}
port=8123
for V in A2 C2 CM; do
  case $V in A2) WT=$S/abc2/a2;; C2) WT=$S/abc2/c2;; CM) WT=$S/abc2/cm;; esac
  mkdir -p $S/abc2/runs/$V
  ( cd $WT/avereth-engine && AVERETH_OPENROUTER_URL=http://127.0.0.1:8790/r/$V-s$SEED/api/v1 AVERETH_LIVE_API_KEY=$KEY \
      nohup node tools/st_live/live/run_live.mjs --openrouter --st /tmp/avereth-st-sandbox/SillyTavern --card "Avereth V4" \
      --guide $S/abc2/harness/travel_abc2.json --seed $SEED --runs $S/abc2/runs/$V --port $port --read-pause-ms 2000 \
      > $S/abc2/runs/$V/console-$SEED.log 2>&1 & )
  echo "$V seed $SEED port $port head $(git -C $WT rev-parse --short HEAD)"
  port=$((port+1))
  sleep 20
done
