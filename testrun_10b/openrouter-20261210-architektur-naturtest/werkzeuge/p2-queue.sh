#!/usr/bin/env bash
# Naturtest Phase 2: long free campaigns (~80 inputs) on the fixed candidate P2 (d75211ce = product 7682d321, KR2-01..11,
# plus the Phase-2 guides). Classes Warrior/Mage/Rogue, seeds 24041/24042/24046/24049 and fresh ones. At most 3 at a time
# (the transport queue caps concurrent provider requests at 3). Stops starting runs on a halt file. Rows can be added later
# (a finished id is skipped).
set -u
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
plan_file=${1:-$lab/harness/p2-plan.txt}
slot=0
while read -r guide seed city id share; do
  [ -z "${guide:-}" ] && continue; case "$guide" in \#*) continue;; esac
  test -e "$lab/logs/$id.exit" && continue
  while [ "$(jobs -rp | wc -l)" -ge 3 ]; do sleep 10; done
  if [ -e "$lab/meter/halt.json" ]; then echo "$(date -u +%T) HALT present, no further runs"; break; fi
  port=$((8161 + slot % 3)); slot=$((slot + 1))
  while (exec 3<>/dev/tcp/127.0.0.1/$port) 2>/dev/null; do port=$((port + 3)); done
  echo "$(date -u +%T) start $id ($guide seed $seed $city port $port)"
  bash "$lab/harness/run-one.sh" P2 "$guide" "$seed" "$city" "$port" "$id" p2 "$share" &
  sleep 30
done < <(cat "$plan_file")
wait
echo "$(date -u +%T) phase 2 queue done"
