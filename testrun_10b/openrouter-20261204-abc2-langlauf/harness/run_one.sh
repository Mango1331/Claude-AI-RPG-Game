#!/usr/bin/env bash
# One long run of one variant (a rerun after a technical abort): run_one.sh <A2|C2|CM> <seed> <run key> <ST port>
set -u
S=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad
V=$1; SEED=$2; RK=$3; PORT=$4
case $V in A2) WT=$S/abc2/a2;; C2) WT=$S/abc2/c2;; CM) WT=$S/abc2/cm;; esac
mkdir -p $S/abc2/runs/$V
( cd $WT/avereth-engine && AVERETH_OPENROUTER_URL=http://127.0.0.1:8790/r/$RK/api/v1 AVERETH_LIVE_API_KEY=${AVERETH_LIVE_API_KEY:?export a placeholder key: the egress proxy injects the real one} \
    nohup node tools/st_live/live/run_live.mjs --openrouter --st /tmp/avereth-st-sandbox/SillyTavern --card "Avereth V4" \
    --guide $S/abc2/harness/travel_abc2.json --seed $SEED --runs $S/abc2/runs/$V --port $PORT --read-pause-ms 2000 \
    > $S/abc2/runs/$V/console-$RK.log 2>&1 & )
echo "$V seed $SEED key $RK port $PORT head $(git -C $WT rev-parse --short HEAD)"
