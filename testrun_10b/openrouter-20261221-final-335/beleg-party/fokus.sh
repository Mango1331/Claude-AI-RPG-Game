#!/bin/bash
set -euo pipefail
out=$(dirname "$0")
node --test --test-concurrency=2 tests/v4/{party_return,arch4_people,k4_rescue,r280_party,memory_way_commands,arch4_unlisted,arch4_lines,arch4_snapping,arch4_names,coverage,r281_dungeon_lifecycle,history_storage,ap11_narrator_context,k279_gpt278,arch4_failsoft,arch4_scene_setup}.test.js tests/ui/{stage_books,e10_party_pane,e10_people,stage_combat}.test.js tests/unit/v4_firewall.test.js > "$out/tests.log" 2>&1
tail -n 8 "$out/tests.log"
node "$out/check.mjs" > "$out/nachher.jsonl"
node "$out/zugriffe.mjs" > "$out/zugriffe.log"
cat "$out/zugriffe.log"
