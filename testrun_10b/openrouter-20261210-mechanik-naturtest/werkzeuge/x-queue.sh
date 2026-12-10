#!/usr/bin/env bash
# Naturtest Korrekturrunde 2: natural counter-probes on the fixed candidate N1 (0158f8ef, KR2-01..10), fresh seeds, group exp.
# At most 3 at a time (the transport queue caps concurrent provider requests at 3). Stops starting runs on a halt file.
set -u
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
plan=(
 "nt_h_encounter 31101 Glassmere X-H-31101 0.09"
 "nt_d_hunt 31103 Glassmere X-D-31103 0.11"
 "nt_b_town 31105 Ashbridge X-B-31105 0.09"
 "nt_h_encounter 31102 Alderwatch X-H-31102 0.09"
 "nt_d_hunt 31104 Ashbridge X-D-31104 0.11"
 "nt_c_travel 31106 Alderwatch X-C-31106 0.09"
 "nt_f_trade 31107 Glassmere X-F-31107 0.09"
)
slot=0
for row in "${plan[@]}"; do
  read -r guide seed city id share <<<"$row"
  test -e "$lab/logs/$id.exit" && continue
  while [ "$(jobs -rp | wc -l)" -ge 3 ]; do sleep 5; done
  if [ -e "$lab/meter/halt.json" ]; then echo "$(date -u +%T) HALT present, no further runs"; break; fi
  port=$((8151 + slot % 3)); slot=$((slot + 1))
  while (exec 3<>/dev/tcp/127.0.0.1/$port) 2>/dev/null; do port=$((port + 3)); done
  echo "$(date -u +%T) start $id ($guide seed $seed $city port $port)"
  bash "$lab/harness/run-one.sh" N1 "$guide" "$seed" "$city" "$port" "$id" exp "$share" &
  sleep 20
done
wait
echo "$(date -u +%T) counter-probe queue done"
