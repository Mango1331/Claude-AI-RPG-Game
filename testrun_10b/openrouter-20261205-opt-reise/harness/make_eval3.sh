#!/usr/bin/env bash
# make_eval3.sh <label> <run folder>: blind copy of one final run and its evaluation prompts (4 segments, 1 checker)
# under opt/eval/final/<label>/ – the same neutral hints for every variant (from auto_scan.mjs).
set -eu
S=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad
L=$1; D=$2; E=$S/opt/eval/final
mkdir -p $E/blind/$L $E/$L
node $S/opt/harness/blind.mjs $D $E/blind/$L > /dev/null
H=$(node -e '
const a=JSON.parse(process.argv[1]);const t=new Set([...Object.values(a.arrive_rejected).flat(),...a.person_refused.map(x=>+x.split(":")[0]),...a.deferred.map(x=>+x.split(":")[0]),...a.question_drops.map(x=>+x.split(":")[0])]);
console.log("turns with a refused arrival, a refused person reintroduction, a deferred step or a dropped command: "+[...t].sort((x,y)=>x-y).join(", ")+"; also every turn that created places (digest created lists) and every return to a known place")' "$(node $S/opt/harness/auto_scan.mjs $D)")
for seg in "1 40" "41 80" "81 120" "121 160"; do set -- $seg; A=$1; B=$2
python3 - "$S" "$L" "$A" "$B" <<'PY'
import sys
S,L,A,B=sys.argv[1:]
E=f'{S}/opt/eval/final'
t=open(f'{S}/opt/harness/eval_prompt3.md').read()
for k,v in {'{RUBRIC}':f'{S}/opt/harness/rubric3.md','{DIR}':f'{E}/blind/{L}','{A}':A,'{B}':B,'{RUN}':L,'{OUT}':f'{E}/{L}/seg_{A}.json'}.items(): t=t.replace(k,v)
open(f'{E}/{L}/prompt_seg_{A}.md','w').write(t)
PY
done
python3 - "$S" "$L" "$H" <<'PY'
import sys
S,L,H=sys.argv[1:]
E=f'{S}/opt/eval/final'
segs=', '.join(f'{E}/{L}/seg_{a}.json' for a in (1,41,81,121))
t=open(f'{S}/opt/harness/check3_prompt.md').read()
for k,v in {'{RUBRIC}':f'{S}/opt/harness/rubric3.md','{DIR}':f'{E}/blind/{L}','{SEGS}':segs,'{HINTS}':H,'{RUN}':L,'{OUT}':f'{E}/{L}/check.json'}.items(): t=t.replace(k,v)
open(f'{E}/{L}/prompt_check.md','w').write(t)
PY
ls $E/$L
