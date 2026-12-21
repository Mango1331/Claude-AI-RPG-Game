#!/bin/bash
# Aus dem Experiment-Worktree im Verzeichnis avereth-engine aufrufen.
set -euo pipefail
node --version
git rev-parse HEAD
git status --short
git diff --check
node --test --test-concurrency=2 tests/unit/contracts.test.js \
  tests/v4/{ap01_place_integrity,ap11_narrator_context,narrator_stream,narrator_stream_presets}.test.js \
  tests/v4/{ranges,wild_brief,wild_dungeons,wild_search,wild_encounters}.test.js \
  tests/v4/{quest_families,mech_hunt,n10_hunt_search,p3h_hunt_area,r281_dungeon_lifecycle}.test.js \
  tests/v4/{gd5_pulse,pulse_ii,b278_camp,u38_awareness,history_storage}.test.js
