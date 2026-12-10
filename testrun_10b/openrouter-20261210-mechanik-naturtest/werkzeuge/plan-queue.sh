#!/usr/bin/env bash
# Mechanik-Naturtest: run a plan file ("guide seed city id share" per line) on one fixed candidate checkout, at most
# $MAXRUNS (default 3) runs of the whole lab at a time (every run-one.sh counts, also of other queues). Stops starting runs
# when the guard's halt file exists. A finished id (exit file) is skipped. Same as the earlier p2-queue.sh, generalised.
# 10.12.2026 14:25 UTC: availability gate before every start (a Wafer overload made two preflights fail in 60 s).
# Usage: plan-queue.sh <candidate> <group> <plan file>
set -u
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
cand=$1 group=$2 plan=$3
# the limit is re-read before every start from meter/maxruns (1..3) so that it can be lowered on 429/503 without a restart
max() { local m; m=$(cat "$lab/meter/maxruns" 2>/dev/null || echo "${MAXRUNS:-3}"); case "$m" in 1|2|3) echo "$m";; *) echo 3;; esac; }
running() { pgrep -f "harness/run-one.sh" | wc -l; }
port=8160
while read -r guide seed city id share; do
  [ -z "${guide:-}" ] && continue; case "$guide" in \#*) continue;; esac
  test -e "$lab/logs/$id.exit" && continue
  while [ "$(running)" -ge "$(max)" ]; do sleep 10; done
  if [ -e "$lab/meter/halt.json" ]; then echo "$(date -u +%T) HALT present, no further runs"; break; fi
  # an id already registered (running or ended) is never started again (14:27 UTC: a restarted queue tried a running id;
  # run-one.sh refused it, "run id reused")
  python3 -c 'import json,sys; sys.exit(0 if sys.argv[2] in json.load(open(sys.argv[1]))["shares"] else 1)' "$lab/meter/budget.json" "$id" && continue
  # availability gate (wafer-gate.mjs): wait while Wafer refuses before generation, probe every 60..300 s
  gw=60; until (cd "$lab" && node harness/wafer-gate.mjs >> "$lab/logs/gate.log"); do sleep $gw; gw=$(( gw < 300 ? gw + 60 : 300 )); done
  port=$((port + 1))
  while (exec 3<>/dev/tcp/127.0.0.1/$port) 2>/dev/null; do port=$((port + 1)); done
  echo "$(date -u +%T) start $id ($cand $guide seed $seed $city port $port)"
  bash "$lab/harness/run-one.sh" "$cand" "$guide" "$seed" "$city" "$port" "$id" "$group" "$share" &
  sleep 30
done < <(cat "$plan")
wait
echo "$(date -u +%T) queue done ($plan)"
