#!/bin/bash
# Mutation probes on the PRIVATE copy (agents/system-actions/engine): break native_actions.js on purpose, run the two
# test files of the dimension, restore. Usage: bash mutate.sh
R=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275
E=$R/agents/system-actions/engine
F=$E/src/v4/native_actions.js
ORIG=$R/p275/avereth-engine/src/v4/native_actions.js
cd $E || exit 1
run() { # name, node expression that rewrites the file text
    cp $ORIG $F
    node -e "
const fs=require('fs');let t=fs.readFileSync('$F','utf8');const before=t;
t=($2)(t);
if(t===before){console.log('MUTATION NOT APPLIED: $1');process.exit(3);}
fs.writeFileSync('$F',t);" || { cp $ORIG $F; return; }
    local out
    out=$(node --test tests/ui/e7_inventory.test.js tests/ui/e6_quests.test.js 2>&1)
    local pass=$(echo "$out" | grep -E '^# pass' | awk '{print $3}')
    local fail=$(echo "$out" | grep -E '^# fail' | awk '{print $3}')
    local names=$(echo "$out" | grep -E '^not ok' | sed 's/^not ok [0-9]* - //' | cut -c1-90 | tr '\n' ';')
    echo "[$1] pass=$pass fail=$fail ${names:+| red: $names}"
    cp $ORIG $F
}
echo "baseline:"; cp $ORIG $F; node --test tests/ui/e7_inventory.test.js tests/ui/e6_quests.test.js 2>&1 | grep -E '^# (pass|fail)' | tr '\n' ' '; echo
run "M1 #use and #drop draw PULSE (skipPulse only equip/take/unequip)" "t=>t.replace(\"skipPulse:ADMIN.has(name)\",\"skipPulse:['equip','take','unequip'].includes(name)\")"
run "M2 #take ignores a keeper (holder check removed from takeBlocked)" "t=>t.replace(\"if (!o || o.holder?.entity || !groundAccess(state, o).ok) return 'kept';\",\"if (!o) return 'kept';\")"
run "M3 #take quantity above the stack accepted by the parser" "t=>t.replace(\"if (a.qty !== null && (a.qty < 1 || a.qty > (o.qty ?? 1))) return panel(\`There are \${o.qty ?? 1} of \${o.name} here.\`);\",\"\")"
run "M4 #drop quantity above the pack accepted by the parser" "t=>t.replace(\"if (a.qty !== null && (a.qty < 1 || a.qty > heldUnits(state, o.id))) return panel(\`He carries \${heldUnits(state, o.id)} of \${o.name}.\`);\",\"\")"
run "M5 #use takes more than one unit (the number after the id)" "t=>t.replace(\"action = {type:'use',object:o.id,qty:1};\",\"action = {type:'use',object:o.id,qty:a.qty||1};\")"
run "M6 foes guard removed" "t=>t.replace(\"if (tacticalHere(state, { friendly: false }).length) return 'foes';\",\"\")"
run "M7 laid_by_pc exception removed" "t=>t.replace(\"!o.laid_by_pc && \",\"\")"
run "M8 rest keeps no PULSE (skipPulse for every native command)" "t=>t.replace(\"skipPulse:ADMIN.has(name)\",\"skipPulse:true\")"
run "M9 an open PULSE window of a native rest is not narrated (always a panel)" "t=>t.replace(\"if (!turn.command && !turn.outcome?.auth?.pulse?.open) {\",\"if (!turn.command) {\")"
run "M10 fight guard removed from nativeAction" "t=>t.replace(\"if (state.encounter || state.pending_combat?.length)\",\"if (false)\")"
cp $ORIG $F
cmp -s $ORIG $F && echo "private copy restored (identical to p275)"
