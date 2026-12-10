#!/usr/bin/env bash
# Naturtest Phase 1 on candidate N0: the remaining runs of the plan, at most 3 at a time (one ST instance and one
# provider stream each; the transport queue caps concurrent provider requests at 3). Stops starting runs on a halt file.
set -u
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
plan=(
 "nt_a_tavern 31002 Alderwatch P1-A-31002 0.09"
 "nt_b_town 31003 Ashbridge P1-B-31003 0.09"
 "nt_b_town 31004 Glassmere P1-B-31004 0.09"
 "nt_c_travel 31005 Alderwatch P1-C-31005 0.09"
 "nt_c_travel 31006 Ashbridge P1-C-31006 0.09"
 "nt_d_hunt 31007 Glassmere P1-D-31007 0.11"
 "nt_d_hunt 31009 Alderwatch P1-D-31009 0.11"
 "nt_e_dungeon 31008 Ashbridge P1-E-31008 0.11"
 "nt_e_dungeon 31011 Glassmere P1-E-31011 0.11"
 "nt_f_trade 31010 Alderwatch P1-F-31010 0.09"
 "nt_f_trade 31013 Ashbridge P1-F-31013 0.09"
 "nt_g_object 31012 Glassmere P1-G-31012 0.11"
 "nt_g_object 31015 Ashbridge P1-G-31015 0.11"
 "nt_h_encounter 31014 Alderwatch P1-H-31014 0.09"
 "nt_h_encounter 31017 Glassmere P1-H-31017 0.09"
)
slot=0
for row in "${plan[@]}"; do
  read -r guide seed city id share <<<"$row"
  test -e "$lab/logs/$id.exit" && continue
  while [ "$(jobs -rp | wc -l)" -ge 3 ]; do sleep 5; done
  if [ -e "$lab/meter/halt.json" ]; then echo "$(date -u +%T) HALT present, no further runs"; break; fi
  port=$((8141 + slot % 3)); slot=$((slot + 1))
  # each slot keeps its own port: wait until no running run uses it
  while ss -ltn 2>/dev/null | grep -q ":$port "; do port=$((port + 3)); done
  echo "$(date -u +%T) start $id ($guide seed $seed $city port $port)"
  bash "$lab/harness/run-one.sh" N0 "$guide" "$seed" "$city" "$port" "$id" p1 "$share" &
  sleep 20
done
wait
echo "$(date -u +%T) phase 1 queue done"
