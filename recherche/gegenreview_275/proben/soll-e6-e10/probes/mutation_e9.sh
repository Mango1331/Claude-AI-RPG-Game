#!/bin/sh
# Mutation probes on the map model in the PRIVATE copy (restores the file afterwards). Usage: sh mutation_e9.sh
cd "$(dirname "$0")/../engine" || exit 1
F=src/ui/model/dungeon_map.js; ORIG=$(mktemp); cp $F $ORIG
run() { node --test --test-reporter=spec tests/ui/e9_map.test.js 2>&1 | grep -E "^(ℹ (pass|fail)|✖)" | head -4; }
echo "baseline"; run
echo "A known bar never drawn";   sed -i "s/blocked: bar \&\& !bar.hidden ? bar.name : null/blocked: null/" $F; run; cp $ORIG $F
echo "B left creatures not counted"; sed -i "s/danger: leftIn(s, p.id).length,/danger: 0,/" $F; run; cp $ORIG $F
echo "C notes dropped"; sed -i "s/notes: featuresAt(s, p.id).filter((f) => !f.hidden \&\& f.at === p.id).map((f) => ({ name: f.name, kind: f.kind, status: f.status })),/notes: [],/" $F; run; cp $ORIG $F
echo "D hidden bar shown"; sed -i "s/blocked: bar \&\& !bar.hidden ? bar.name : null/blocked: bar ? bar.name : null/" $F; run; cp $ORIG $F
rm -f $ORIG
