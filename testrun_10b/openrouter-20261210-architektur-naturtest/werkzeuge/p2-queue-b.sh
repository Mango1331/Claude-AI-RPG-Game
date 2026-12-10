#!/usr/bin/env bash
# Naturtest Phase 2, second wave: same candidate P2 (d75211ce), fresh seeds. Runs alongside p2-queue.sh, so it counts
# active P2 runs globally (a log without an .exit file) and starts a run only while fewer than 3 are active.
set -u
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
plan_file=${1:-$lab/harness/p2-plan-b.txt}
active() { local n=0 f; for f in "$lab"/logs/P2-*.log; do [ -e "$f" ] || continue; [ -e "${f%.log}.exit" ] || n=$((n+1)); done; echo $n; }
while read -r guide seed city id share; do
  [ -z "${guide:-}" ] && continue; case "$guide" in \#*) continue;; esac
  test -e "$lab/logs/$id.exit" && continue
  # the main queue must have started all its rows first (its last row is the marker)
  while [ ! -e "$lab/logs/P2-R-24053.log" ] || [ "$(active)" -ge "${MAXRUNS:-3}" ]; do sleep 20; done
  if [ -e "$lab/meter/halt.json" ]; then echo "$(date -u +%T) HALT present, no further runs"; break; fi
  port=8171; while (exec 3<>/dev/tcp/127.0.0.1/$port) 2>/dev/null; do port=$((port + 1)); done
  echo "$(date -u +%T) start $id ($guide seed $seed $city port $port)"
  bash "$lab/harness/run-one.sh" P2 "$guide" "$seed" "$city" "$port" "$id" p2 "$share" &
  sleep 60
done < <(cat "$plan_file")
wait
echo "$(date -u +%T) phase 2 queue b done"
