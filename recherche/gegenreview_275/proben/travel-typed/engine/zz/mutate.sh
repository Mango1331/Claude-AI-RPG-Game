#!/bin/bash
# usage: mutate.sh <name> <file> <python-replace-old> <python-replace-new> <test files...>
# Applies one mutation to the PRIVATE copy, runs the given test files, restores the file.
name="$1"; file="$2"; old="$3"; new="$4"; shift 4
cp "$file" "$file.orig"
python3 - "$file" "$old" "$new" <<'PY'
import sys
p, old, new = sys.argv[1:4]
s = open(p).read()
n = s.count(old)
if n != 1:
    print(f"MUTATION NOT APPLIED: pattern occurs {n} times"); sys.exit(3)
open(p, 'w').write(s.replace(old, new))
PY
rc=$?
if [ $rc -eq 0 ]; then
  out=$(node --test "$@" 2>&1)
  pass=$(echo "$out" | grep -E "^# pass" | awk '{print $3}'); fail=$(echo "$out" | grep -E "^# fail" | awk '{print $3}')
  echo "MUTATION [$name]: pass=$pass fail=$fail"
  echo "$out" | grep -E "^not ok" | head -6
fi
cp "$file.orig" "$file"; rm "$file.orig"
