#!/bin/bash
# Forschung F · engine work of one narrated turn (zugprofil.mjs, 4 turns, median of the last 3) over campaign lengths.
#   zugkosten_reihe.sh <engine> <out.jsonl> <chat.jsonl> [<chat.jsonl> ...]
E=$1; O=$2; shift 2; W=$(cd "$(dirname "$0")" && pwd)
: > "$O"
for f in "$@"; do node "$W/zugprofil.mjs" --engine "$E" --chat "$f" --turns 4 >> "$O" 2>/dev/null || echo "{\"chat\":\"$f\",\"error\":true}" >> "$O"; done
