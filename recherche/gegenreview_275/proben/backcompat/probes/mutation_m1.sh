#!/bin/bash
# F12: mutation probe in the PRIVATE copy A/engine (never in p275). M1: a spring conditional of the old shape (no path) never springs.
set -e
A=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/agents/backcompat
cd $A/engine
cp $A/probes/zz_backcompat_spring.test.js tests/ui/zz_backcompat_spring.test.js
cmp src/v4/world.js ../../../p275/avereth-engine/src/v4/world.js
echo "== product as it is: counter-probe"; node --test tests/ui/zz_backcompat_spring.test.js 2>&1 | grep -E "^# (tests|pass|fail)|^not ok|^ok "
cp src/v4/world.js $A/out/world.orig.js
python3 - <<'PY'
p='src/v4/world.js'
s=open(p).read()
old="for (const k of conditionals.filter((x) => !x.done && x.kind === 'spring' && (x.at === id || passedOn(x)))) {"
new="for (const k of conditionals.filter((x) => !x.done && x.kind === 'spring' && ((Array.isArray(x.path) && x.at === id) || passedOn(x)))) { // MUTATION M1"
assert s.count(old)==1
open(p,'w').write(s.replace(old,new))
PY
echo "== mutation M1: counter-probe"; node --test tests/ui/zz_backcompat_spring.test.js 2>&1 | grep -E "^# (tests|pass|fail)|^not ok|^ok " || true
echo "== mutation M1: every file of tests/ui (but the counter-probe), the v4 files that touch springs, three replay files"
node --test $(ls tests/ui/*.test.js | grep -v zz_) tests/v4/patch6.test.js tests/v4/patch7.test.js tests/v4/patch_run17.test.js tests/v4/fixes_4_2_1.test.js tests/v4/patch72_truth.test.js tests/v4/retrieval_p1.test.js tests/replay/g23_270.test.js tests/replay/user19_269.test.js tests/replay/fold_integrity.test.js 2>&1 | grep -E "^# (tests|pass|fail)|^not ok" || true
cp $A/out/world.orig.js src/v4/world.js
cmp src/v4/world.js ../../../p275/avereth-engine/src/v4/world.js && echo "== private copy restored (identical to p275)"
