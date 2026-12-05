#!/usr/bin/env bash
# archive_run.sh <run folder> <archive folder>: the runner's originals of one live run, xz-compressed (as the abc2 archive):
# chat, events, completions, calls, player, import, evaluation, digest, metrics; report.md and run.json plain.
set -eu
SRC=$1; DST=$2
mkdir -p "$DST"
for f in chat.jsonl avereth-events.json chat-completions.jsonl calls.json player.jsonl import.json evaluation.json digest.json digest.md metrics.json; do
  [ -f "$SRC/$f" ] && xz -9 -T2 -c "$SRC/$f" > "$DST/$f.xz"
done
for f in report.md run.json; do [ -f "$SRC/$f" ] && cp "$SRC/$f" "$DST/$f"; done
du -sh "$DST" | cut -f1
