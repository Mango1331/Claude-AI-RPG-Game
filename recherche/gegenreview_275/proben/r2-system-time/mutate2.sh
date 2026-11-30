#!/bin/bash
# Mutation probes on the PRIVATE copy agents/r2-system-time/mut: break native_actions.js on purpose, run every UI test
# file plus the native action tests of .212, restore. Usage: bash mutate2.sh
R=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275
E=$R/agents/r2-system-time/mut
F=$E/src/v4/native_actions.js
ORIG=$R/p275/avereth-engine/src/v4/native_actions.js
cd $E || exit 1
TESTS="tests/ui/*.test.js tests/v4/native_actions_212.test.js tests/v4/campaign_212.test.js"
run() {
    cp $ORIG $F
    node -e "
const fs=require('fs');let t=fs.readFileSync('$F','utf8');const before=t;
t=($2)(t);
if(t===before){console.log('MUTATION NOT APPLIED: $1');process.exit(3);}
fs.writeFileSync('$F',t);" || { cp $ORIG $F; return; }
    local out
    out=$(node --test $TESTS 2>&1)
    local pass=$(echo "$out" | grep -E '^# pass' | awk '{print $3}')
    local fail=$(echo "$out" | grep -E '^# fail' | awk '{print $3}')
    local names=$(echo "$out" | grep -E '^not ok' | sed 's/^not ok [0-9]* - //' | cut -c1-90 | tr '\n' ';')
    echo "[$1] pass=$pass fail=$fail ${names:+| red: $names}"
    cp $ORIG $F
}
echo "baseline:"; cp $ORIG $F; node --test $TESTS 2>&1 | grep -E '^# (pass|fail)' | tr '\n' ' '; echo
run "M1 #use and #drop draw PULSE" "t=>t.replace(\"skipPulse:ADMIN.has(name)\",\"skipPulse:['equip','take','unequip'].includes(name)\")"
run "M1b every admin command draws PULSE (only #equip exempt as on .270)" "t=>t.replace(\"skipPulse:ADMIN.has(name)\",\"skipPulse:name === 'equip'\")"
run "M3 #take quantity above the stack accepted" "t=>t.replace(\"if (a.qty !== null && (a.qty < 1 || a.qty > (o.qty ?? 1))) return panel(\`There are \${o.qty ?? 1} of \${o.name} here.\`);\",\"\")"
run "M4 #drop quantity above the pack accepted" "t=>t.replace(\"if (a.qty !== null && (a.qty < 1 || a.qty > heldUnits(state, o.id))) return panel(\`He carries \${heldUnits(state, o.id)} of \${o.name}.\`);\",\"\")"
run "M5 #use takes the number after the id" "t=>t.replace(\"action = {type:'use',object:o.id,qty:1};\",\"action = {type:'use',object:o.id,qty:a.qty||1};\")"
run "M9 an open PULSE window of a native rest is not narrated" "t=>t.replace(\"if (!turn.command && !turn.outcome?.auth?.pulse?.open) {\",\"if (!turn.command) {\")"
run "M10 fight/pending guard removed from nativeAction" "t=>t.replace(\"if (state.encounter || state.pending_combat?.length)\",\"if (false)\")"
run "M11 #use accepts any carried thing (no restorative/food check)" "t=>t.replace(\"if (!restoreOf(content, o) && useOf(content, o) !== 'food') return\",\"if (false) return\")"
run "M12 dead-PC guard removed" "t=>t.replace(\"if (state.entities.pc?.status === 'dead')\",\"if (false)\")"
run "M13 #rest until dawn mapped to 06:00 of the same day only (minutes null, until morning)" "t=>t.replace(\"until:until[1].toLowerCase()\",\"until:'morning'\")"
cp $ORIG $F
cmp -s $ORIG $F && echo "private copy restored (identical to p275)"
