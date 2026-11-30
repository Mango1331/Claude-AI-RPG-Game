#!/bin/bash
# Forschung F · runs the measurement scripts over every campaign snapshot of the long runs (on an idle machine).
#   langlauf_auswertung.sh <engine> <runs-dir> <out-dir>
set -u
E=$1; R=$2; O=$3; W=$(cd "$(dirname "$0")" && pwd)
mkdir -p "$O"
for d in "$R"/*/; do
  p=$(basename "$d")
  for f in $(ls "$d" | grep '^chat_[0-9]*\.jsonl$' | sort -t_ -k2 -n); do
    n=${f#chat_}; n=${n%.jsonl}
    reps=5; [ "$n" -ge 2500 ] && reps=3
    node --expose-gc "$W/messung.mjs" --engine "$E" --chat "$d/$f" --calls "$d/calls.jsonl" --reps $reps --json "$O/${p}_${n}_messung.json" > /dev/null 2>&1 || echo "messung $p $n failed"
    node --expose-gc "$W/speicherkosten.mjs" --engine "$E" --chat "$d/$f" --reps 3 --json "$O/${p}_${n}_speicher.json" > /dev/null 2>&1 || echo "speicher $p $n failed"
    if [ "$n" -ge 1000 ]; then
      node "$W/fold_varianten.mjs" --engine "$E" --chat "$d/$f" --reps 3 --json "$O/${p}_${n}_fold.json" > /dev/null 2>&1 || echo "fold $p $n failed"
      node "$W/hypothese_bg.mjs" --engine "$E" --chat "$d/$f" --json "$O/${p}_${n}_hypothese.json" > /dev/null 2>&1 || echo "hypothese $p $n failed"
    fi
    echo "$p $n done"
  done
done
