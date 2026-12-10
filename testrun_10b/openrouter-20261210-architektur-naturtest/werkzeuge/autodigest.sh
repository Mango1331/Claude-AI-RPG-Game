#!/usr/bin/env bash
# Digest every finished run (exit file present, no digest.json yet) with the engine of its candidate; ends with the queue.
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
queue_log=${1:-$lab/logs/p1-queue.log}
while true; do
  for f in "$lab"/logs/*.exit; do
    id=$(basename "$f" .exit)
    for d in "$lab"/runs/"$id"/*/; do
      [ -f "$d/run.json" ] || continue
      [ -f "$d/digest.json" ] && continue
      cand=$(awk -v id="id=$id" '$0 ~ id {print $2}' "$lab/logs/runs.txt" | tail -1)
      node "$lab/harness/digest3.mjs" "$d" "$lab/../$cand/avereth-engine" > "$d/digest.md" 2> "$d/digest.err" && echo "$(date -u +%T) digest $id"
    done
  done
  grep -q "queue done" "$queue_log" 2>/dev/null && { sleep 5; [ "$2" = once ] || true; }
  grep -q "queue done" "$queue_log" 2>/dev/null && break
  sleep 20
done
