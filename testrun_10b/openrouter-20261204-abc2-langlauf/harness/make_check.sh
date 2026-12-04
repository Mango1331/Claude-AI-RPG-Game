#!/usr/bin/env bash
# make_check.sh <label> <run folder> <counterfactual json> : the checker prompt of one blind run, with neutral hints (the same
# wording for every variant: arrival refusals, and turns where the three policies book differently on identical inputs)
S=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad
L=$1; D=$2; CF=$3
H=$(node -e '
const m=require(process.argv[1]);const cf=require(process.argv[2]).find(r=>process.argv[3].endsWith(r.run.split("/")[1]));
const diff=cf?cf.turns.filter(t=>t.differs).map(t=>t.turn):[];
const look=[...new Set([...m.arrive_refusal_turns,...diff])].sort((a,b)=>a-b);
console.log("turns that deserve a close look at whether the booked place is where the story has him (arrival refusals and end checks): "+look.join(", ")+"; every turn that created places (digest created lists); clarify turns "+(m.loops.clarify_turns.join(", ")||"none"))' $D/metrics.json $CF $D)
SEGS=$(ls $S/abc2/eval/$L/seg_*.json | tr '\n' ',' | sed 's/,$//; s/,/, /g')
python3 - "$S" "$H" "$SEGS" "$L" <<'PY'
import sys
S,H,SEGS,L=sys.argv[1:]
t=open(f'{S}/abc2/harness/check_prompt.md').read()
for k,v in {'{RUBRIC}':f'{S}/abc2/harness/rubric2.md','{DIR}':f'{S}/abc2/eval/blind/{L}','{SEGS}':SEGS,'{HINTS}':H,'{RUN}':L,'{OUT}':f'{S}/abc2/eval/{L}/check.json'}.items(): t=t.replace(k,v)
open(f'{S}/abc2/eval/{L}/prompt_check.md','w').write(t)
PY
grep -n "Turns the automatic" $S/abc2/eval/$L/prompt_check.md | cut -c1-500
