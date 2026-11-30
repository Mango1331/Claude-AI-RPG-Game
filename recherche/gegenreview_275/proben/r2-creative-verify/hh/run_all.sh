#!/bin/bash
# r2-creative-verify: re-run every probe of this verification and keep the outputs in ../out (sequential, small).
V=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/agents/r2-creative-verify
E=$V/engine; E270=$V/engine270; O=$V/out
cd $V/hh || exit 1
run() { # label engine mutation script args...
    local label=$1 eng=$2 mut=$3; shift 3
    echo "######## $label" >> "$O/$OUTFILE"
    AV_MUTATE=$mut AV_ENGINE=$eng timeout 200 node --import ./harness/register.mjs "$@" 2>&1 | grep -v "world completion" >> "$O/$OUTFILE"
}
OUTFILE=f1_e2e.txt; : > $O/$OUTFILE
for o in travel-first draft-first draft-only travel-first-free; do run ".275 $o" $E "" f1_e2e.mjs $o; done
run ".275 MUTATED draft_guard travel-first" $E draft_guard f1_e2e.mjs travel-first
run ".275 MUTATED draft_guard draft-only" $E draft_guard f1_e2e.mjs draft-only
OUTFILE=f2_e2e.txt; : > $O/$OUTFILE
for v in none system narrated; do run ".275 $v" $E "" f2_e2e.mjs $v; done
for v in system narrated; do run ".275 MUTATED turnpairs_inactive $v" $E turnpairs_inactive f2_e2e.mjs $v; done
OUTFILE=f3_e2e.txt; : > $O/$OUTFILE
for b in none '#use obj.t23.trail_ration' '#unequip weapon' '#status' 'free:I eat a trail ration'; do run ".275 between: $b" $E "" f3_e2e.mjs "$b"; done
for b in none '#status' 'free:I eat a trail ration'; do run ".270 between: $b" $E270 "" f3_e2e.mjs "$b"; done
for b in '#use obj.t23.trail_ration' '#unequip weapon' '#status' 'free:I eat a trail ration'; do run ".275 MUTATED grounding_skip_system between: $b" $E grounding_skip_system f3_e2e.mjs "$b"; done
echo done
