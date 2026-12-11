#!/usr/bin/env bash
# Naturtest 10.12.2026: run a plan file ("guide seed city id share" per line) on one candidate checkout, at most
# $MAXRUNS (default 3) runs of the whole lab at a time (counted over every run-one.sh, also older queues). Stops starting
# runs when the guard's halt file exists. Usage: queue.sh <candidate> <group> <plan file>
set -u
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
cand=$1 group=$2 plan=$3 max=${MAXRUNS:-3}
running() { pgrep -f "harness/run-one.sh" | wc -l; }
port=${PORT_BASE:-8160}  # Nutzertest 11.12.2026: a second queue running alongside needs its own range (PORT_BASE), else two ST instances meet on one port
while read -r guide seed city id share; do
  [ -z "${guide:-}" ] && continue
  case "$guide" in \#*) continue;; esac
  test -e "$lab/logs/$id.exit" && continue
  while [ "$(running)" -ge "$max" ]; do sleep 5; done
  if [ -e "$lab/meter/halt.json" ]; then echo "$(date -u +%T) halt file present, no further runs"; break; fi
  port=$((port + 1))
  echo "$(date -u +%T) start $id ($cand $guide seed $seed $city)"
  bash "$lab/harness/run-one.sh" "$cand" "$guide" "$seed" "$city" "$port" "$id" "$group" "$share" &
  sleep 20
done < "$plan"
wait
echo "$(date -u +%T) queue done ($plan)"
