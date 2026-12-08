#!/usr/bin/env bash
# K3 series with its repeats (K3_SERIE_NACHTRAG.md). Events for the operator: run ends, guard refusals, a halt, and a short cost/progress line every 15 minutes.
cd /home/user/k1lab
seen_exit=" $(ls logs/*.exit 2>/dev/null | tr "\n" " ")"; refusals=$(grep -c REFUSED logs/guard.log 2>/dev/null || true); last=$(date +%s); halted=0
summary() { python3 - <<'PY'
import json,collections
rows=[json.loads(l) for l in open('meter/ledger.jsonl') if l.strip()] if __import__('os').path.exists('meter/ledger.jsonl') else []
tot=sum((r.get('cost') or r.get('hold') or 0) for r in rows)
pl=collections.Counter(r['run'] for r in rows if r.get('role')=='player' and r.get('status')==200)
err=sum(1 for r in rows if r.get('status') not in (200,None) or r.get('error'))
print(f"progress: total {tot:.4f} USD · player turns {dict(sorted(pl.items()))} · errors {err}")
PY
}
while true; do
  for f in logs/*.exit; do [ -e "$f" ] || continue; case " $seen_exit " in *" $f "*) ;; *) seen_exit="$seen_exit $f"; echo "run ended: $(basename $f .exit) exit $(cat $f) · $(tail -1 logs/$(basename $f .exit).log | cut -c1-160)";; esac; done
  n=$(grep -c REFUSED logs/guard.log 2>/dev/null || true); if [ "${n:-0}" -gt "$refusals" ]; then grep REFUSED logs/guard.log | tail -n $((n-refusals)) | cut -c1-200; refusals=$n; fi
  if [ $halted = 0 ] && [ -e meter/halt.json ]; then echo "HALT: $(cat meter/halt.json)"; halted=1; fi
  if [ -e logs/K3-24042.exit ] && [ -e logs/K3-24041b.exit ] && [ -e logs/K3-24046b.exit ] && [ -e logs/K3-24049b.exit ]; then echo "K3 series and repeats finished"; summary; exit 0; fi
  if ! pgrep -f budget_guard.mjs >/dev/null; then echo "GUARD DOWN"; fi
  now=$(date +%s); if [ $((now-last)) -ge 900 ]; then summary; last=$now; fi
  sleep 30
done
