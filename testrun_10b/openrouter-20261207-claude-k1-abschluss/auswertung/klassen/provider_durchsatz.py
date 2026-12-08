"""Provider speed per series and role from the guard ledger: median latency, median generated tokens
(completion + reasoning) and median tokens per second of successful calls. Roles as the guard guessed them."""
import json, statistics as st, collections, pathlib
lab = pathlib.Path(__file__).resolve().parents[2]
d = collections.defaultdict(list)
for line in (lab / 'meter' / 'ledger.jsonl').open():
    r = json.loads(line)
    if r.get('status') != 200 or not r.get('ms') or not r.get('completion'): continue
    ser = r['run'].split('-')[0]
    if ser not in ('A0', 'K1', 'K2', 'K3'): continue
    tok = r['completion'] + (r.get('reasoning') or 0)
    d[((r.get('role') or '').rstrip('?'), ser)].append((r['ms'], tok, r['at']))
print('rolle\tserie\taufrufe\tmedian_ms\tmedian_token\ttoken_je_s\tvon_utc\tbis_utc')
for (role, ser), v in sorted(d.items()):
    if len(v) < 30: continue
    print(role, ser, len(v), int(st.median(x[0] for x in v)), int(st.median(x[1] for x in v)),
          round(st.median(x[1] / (x[0] / 1000) for x in v), 1), min(x[2] for x in v)[11:16], max(x[2] for x in v)[11:16], sep='\t')
