#!/bin/sh
# One process per chat (no cross-chat heap/JIT effects). Usage: sh run_all.sh <engine root> <testrun_10b> <out dir>
ENGINE="$1"; RUNS="$2"; OUT="$3"; HERE="$(dirname "$0")"; n=0
while IFS= read -r src; do
  [ -z "$src" ] && continue
  n=$((n+1))
  MEASURE_OUT="$OUT/measure_$n.json" node "$HERE/measure.mjs" "$ENGINE" "$RUNS" "$src" > "$OUT/measure_$n.stdout.txt" 2>&1 || echo "FAILED $src"
done <<'LIST'
archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz
archiv/batch-20261103-103117Z/originals/001-guild-warrior.chat.jsonl.gz
archiv/batch-20261103-103117Z/originals/002-guild-mage.chat.jsonl.gz
openrouter-20261128-narrator-ab-265/BCase03.tar.gz::chat.jsonl
user-20261128-163231-265/originals_266/chat.jsonl.gz
openrouter-20261128-e-rank-263/Mastery/chat.jsonl.gz
user-20261129-173129-270/originals/chat.jsonl
LIST
