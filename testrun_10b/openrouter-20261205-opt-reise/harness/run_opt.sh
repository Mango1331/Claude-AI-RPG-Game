#!/usr/bin/env bash
# OPT (abschließende Optimierung der offenen Reisearchitektur): one long run of one variant through the OPT budget guard
# (budget_guard2.mjs on port 8791, state in opt/guard) in its own isolated SillyTavern instance.
#   run_opt.sh <K|C2> <seed> <ST port>      K = continuity candidate (checkout opt/kand), C2 = C-offen2 caff68c4 (opt/ref)
# The runner needs a key-shaped value in AVERETH_LIVE_API_KEY (a placeholder in the OpenRouter key format); the session's
# egress proxy injects the real credential for openrouter.ai, so no key is stored here.
set -u
S=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad
V=$1; SEED=$2; PORT=$3
case $V in K) WT=$S/opt/kand;; C2) WT=$S/opt/ref;; *) echo "variant K or C2"; exit 1;; esac
RK=$V-s$SEED
mkdir -p $S/opt/runs/$V
( cd $WT/avereth-engine && AVERETH_OPENROUTER_URL=http://127.0.0.1:8791/r/$RK/api/v1 AVERETH_LIVE_API_KEY=${AVERETH_LIVE_API_KEY:?export a placeholder key: the egress proxy injects the real one} \
    nohup node tools/st_live/live/run_live.mjs --openrouter --st /tmp/avereth-st-sandbox/SillyTavern --card "Avereth V4" \
    --guide $S/opt/harness/travel_abc2.json --seed $SEED --runs $S/opt/runs/$V --port $PORT --read-pause-ms 2000 \
    > $S/opt/runs/$V/console-$SEED.log 2>&1 & )
echo "$V seed $SEED key $RK port $PORT head $(git -C $WT rev-parse --short HEAD)"
