#!/usr/bin/env python3
"""Naturtest 10.12.2026: billing reconciliation. Key usage since the start (meter/experiment_start.json) against the
ledger of the budget guard. Usage: billing_close.py <lab> <usage_now> [out.json]

The key usage is read separately (GET openrouter.ai/api/v1/key through the proxy) and passed in, so this script needs no
network and no credentials. Unclear calls (transport end without a result) keep their reservation; nothing is reset."""
import json, sys
from collections import defaultdict

lab, usage_now = sys.argv[1], float(sys.argv[2])
out = sys.argv[3] if len(sys.argv) > 3 else None
start = json.load(open(f"{lab}/meter/experiment_start.json"))
budget = json.load(open(f"{lab}/meter/budget.json"))
rows = [json.loads(l) for l in open(f"{lab}/meter/ledger.jsonl")]

billed = [r for r in rows if r.get("status") == 200 and isinstance(r.get("cost"), (int, float))]
refused = [r for r in rows if r.get("refused")]
rejected = [r for r in rows if r.get("status") not in (200, None) and not r.get("refused")]
unclear = [r for r in rows if r.get("status") is None and not r.get("refused")]

by_group, by_role, by_run = defaultdict(float), defaultdict(float), defaultdict(float)
for r in billed:
    by_group[r.get("group")] += r["cost"]; by_role[r.get("role")] += r["cost"]; by_run[r.get("run")] += r["cost"]
ledger = sum(r["cost"] for r in billed)
held_unclear = sum(r.get("hold") or 0 for r in unclear)
key_delta = usage_now - start["usage"]
cap = budget["cap"]
res = {
    "start_usage": start["usage"], "usage_now": usage_now, "key_delta": round(key_delta, 6),
    "ledger_billed": round(ledger, 6), "difference_key_minus_ledger": round(key_delta - ledger, 6),
    "calls_billed": len(billed),
    "rejected_before_generation": [{"at": r["at"], "run": r.get("run"), "role": r.get("role"), "status": r.get("status"), "error": r.get("error"), "hold": r.get("hold")} for r in rejected],
    "unclear_calls_kept_reserved": [{"at": r["at"], "run": r.get("run"), "error": r.get("error"), "hold": r.get("hold")} for r in unclear],
    "unclear_reserved_total": round(held_unclear, 6),
    "refused_by_guard": [{"at": r["at"], "run": r.get("run"), "refused": r.get("refused")} for r in refused],
    "by_group": {k: round(v, 6) for k, v in sorted(by_group.items(), key=lambda kv: str(kv[0]))},
    "by_role": {k: round(v, 6) for k, v in sorted(by_role.items(), key=lambda kv: str(kv[0]))},
    "by_run": {k: round(v, 6) for k, v in sorted(by_run.items(), key=lambda kv: str(kv[0]))},
    "cap": cap, "order_limit": 3.00,
    "spent_counted": round(max(key_delta, ledger + held_unclear), 6),
}
res["rest_to_cap"] = round(cap - res["spent_counted"], 6)
res["rest_to_order_limit"] = round(3.00 - res["spent_counted"], 6)
s = json.dumps(res, indent=1, ensure_ascii=False)
if out: open(out, "w").write(s + "\n")
print(json.dumps({k: v for k, v in res.items() if k not in ("by_run",)}, indent=1, ensure_ascii=False))
