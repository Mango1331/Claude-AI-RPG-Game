#!/bin/bash
# mutate.sh <label> <file> <python-replace-old> <python-replace-new> <tests...> : apply one mutation in engine_mut, run the tests, restore
set -u
BASE=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275
M=$BASE/agents/typed-actions/engine_mut
label="$1"; file="$2"; old="$3"; new="$4"; shift 4
cp "$BASE/p275/avereth-engine/$file" "$M/$file"
python3 - "$M/$file" "$old" "$new" <<'PY'
import sys
p, old, new = sys.argv[1:4]
s = open(p).read()
n = s.count(old)
if n != 1:
    print(f"MUTATION NOT APPLIED: pattern found {n} times"); sys.exit(3)
open(p, 'w').write(s.replace(old, new))
PY
rc=$?
if [ $rc -ne 0 ]; then cp "$BASE/p275/avereth-engine/$file" "$M/$file"; exit $rc; fi
out=$(cd $M && node --test "$@" 2>&1)
pass=$(echo "$out" | grep -E "^# pass" | awk '{print $3}'); fail=$(echo "$out" | grep -E "^# fail" | awk '{print $3}')
echo "MUTATION [$label] -> pass=$pass fail=$fail"
echo "$out" | grep -E "^not ok" | head -6
cp "$BASE/p275/avereth-engine/$file" "$M/$file"
