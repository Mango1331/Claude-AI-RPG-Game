#!/bin/bash
set -euo pipefail
out=$(dirname "$0")
node "$out/norris.mjs" > "$out/norris-nachher.log" 2>&1
node --test --test-concurrency=2 tests/v4/{arch4_snapping,arch4_people,arch4_unlisted,arch4_lines,arch5_gegenproben,party_return,local_travel,ap01_place_integrity,ap07_lodging_identity,k4_rescue,r281_dungeon_lifecycle,coverage}.test.js > "$out/norris-tests.log" 2>&1
tail -n 8 "$out/norris-tests.log"
