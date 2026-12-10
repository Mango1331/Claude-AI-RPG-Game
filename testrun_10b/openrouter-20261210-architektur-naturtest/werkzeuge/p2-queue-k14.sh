#!/usr/bin/env bash
# Naturtest Phase 2: labelled counter-probes of candidate K14 (.wt/K14). Counts active P2 runs globally (a log without an
# .exit file) and starts a run only while fewer than MAXRUNS (3) are active; queue b is stopped, queue k13 has no rows left.
set -u
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
plan_file=${1:-$lab/harness/p2-plan-k14.txt}
active() { local n=0 f; for f in "$lab"/logs/P2-*.log; do [ -e "$f" ] || continue; [ -e "${f%.log}.exit" ] || n=$((n+1)); done; echo $n; }
while read -r guide seed city id share; do
  [ -z "${guide:-}" ] && continue; case "$guide" in \#*) continue;; esac
  test -e "$lab/logs/$id.exit" && continue
  while [ "$(active)" -ge "${MAXRUNS:-3}" ]; do sleep 20; done
  # Wafer shared-pool overload (03:30, 04:41 UTC): start only after 3 minutes without an explicit 429 in the ledger
  while python3 -I -c 'import json,sys,datetime as d
last=None
for l in open(sys.argv[1]):
    if "\"status\":429" in l: last=json.loads(l)["at"]
sys.exit(0 if last and (d.datetime.now(d.timezone.utc)-d.datetime.fromisoformat(last.replace("Z","+00:00"))).total_seconds()<180 else 1)' "$lab/meter/ledger.jsonl"; do sleep 30; done
  if [ -e "$lab/meter/halt.json" ]; then echo "$(date -u +%T) HALT present, no further runs"; break; fi
  # budget (10.12. 04:50 UTC): the guard holds the estimate of every 429 (0.40 USD at 04:49); start a run only while the
  # counted rest to the operative cap (cost, else hold, of every ledger row) is at least MINLEFT (0.22 USD)
  left=$(python3 -I -c 'import json,sys
rows=[json.loads(l) for l in open(sys.argv[1])]
print(round(2.95-sum((r["cost"] if r.get("cost") is not None else (r.get("hold") or 0)) for r in rows),4))' "$lab/meter/ledger.jsonl")
  if python3 -I -c 'import sys; sys.exit(0 if float(sys.argv[1]) < float(sys.argv[2]) else 1)' "$left" "${MINLEFT:-0.22}"; then echo "$(date -u +%T) not started $id: counted rest $left USD < ${MINLEFT:-0.22}"; break; fi
  port=8191; while (exec 3<>/dev/tcp/127.0.0.1/$port) 2>/dev/null; do port=$((port + 1)); done
  echo "$(date -u +%T) start $id ($guide seed $seed $city port $port)"
  bash "$lab/harness/run-one.sh" K14 "$guide" "$seed" "$city" "$port" "$id" p2k14 "$share" &
  sleep 60
done < <(cat "$plan_file")
wait
echo "$(date -u +%T) k14 queue done"
