#!/bin/bash
# Mutation probes in the private copy "mut": break the product deliberately, run the existing tests of the area.
set -u
cd "$(dirname "$0")/../mut"
TESTS="tests/ui/ui1_travel.test.js tests/ui/ui1_scenarios.test.js tests/ui/e7_inventory.test.js tests/ui/e6_quests.test.js tests/ui/e4_turncard.test.js tests/v4/native_actions_212.test.js tests/v4/pulse_a.test.js tests/v4/pulse_a163.test.js tests/v4/pulse_b.test.js tests/v4/pulse_b168.test.js tests/v4/pulse_c.test.js tests/v4/pulse_c165.test.js tests/v4/pulse_c166.test.js tests/v4/pulse_269.test.js tests/v4/patch7.test.js tests/v4/fix181_pulse_road_stop.test.js"
run() { # name, file, perl expression
    cp "$2" "$2.orig"
    perl -0pi -e "$3" "$2"
    if cmp -s "$2" "$2.orig"; then echo "MUTATION $1: NOT APPLIED"; mv "$2.orig" "$2"; return; fi
    echo "=== MUTATION $1"; diff "$2.orig" "$2" | head -6
    node --test $TESTS 2>&1 | grep -E "^# (tests|pass|fail)|^not ok" | head -12
    mv "$2.orig" "$2"
}
run "M1 pulse.js: no 'halt' reason" src/v4/pulse.js "s/    if \(exposure\.type === 'travel' && exposure\.leg\.go\?\.stop\) return 'halt';\n//"
run "M2 pulse.js: THE ROAD line also for a stopped walk" src/v4/pulse.js "s/        if \(exposure\.leg\.go\?\.stop\) return null;\n//"
run "M3 native_actions.js: #use and #drop draw PULSE (ADMIN without use, drop)" src/v4/native_actions.js "s/const ADMIN = new Set\(\['equip', 'unequip', 'take', 'drop', 'use'\]\);/const ADMIN = new Set(['equip', 'unequip', 'take']);/"
run "M4 native_actions.js: #unequip draws PULSE" src/v4/native_actions.js "s/const ADMIN = new Set\(\['equip', 'unequip', 'take', 'drop', 'use'\]\);/const ADMIN = new Set(['equip', 'take', 'drop', 'use']);/"
run "M5 native_actions.js: #rest skips PULSE too" src/v4/native_actions.js "s/skipPulse:ADMIN\.has\(name\)/skipPulse:true/"
