# Naturtest: quick per-run scan of digest.json (refusal lines, planner failures, extraction states, rejected world lines)
import json, sys, glob, re, collections
REF = re.compile(r'^\d+\. (NOT [A-Z ]+|CANNOT [A-Z ]+|NOTHING TO DO|CLARIFY|WANTS(?: TO [A-Z]+)?|PRICE OPEN|REFUSED|NOT AGREED[A-Z ]*|OPEN DECISION)')
for runid in sys.argv[1:]:
    for f in glob.glob(f'/home/user/Claude-AI-RPG-Game/.wt/lab/runs/{runid}/*/digest.json'):
        D = json.load(open(f)); T = D['turns']
        ext = collections.Counter(); rej = collections.Counter(); out = []
        for t in T:
            x = t.get('extraction') or {}
            if x: ext[x.get('status') + ('+inc' if x.get('incomplete') else '') + ('+emg' if x.get('emergency') else '') + ('+rep' if x.get('repaired') else '')] += 1
            for w in t.get('w_events') or []:
                m = re.match(r'REJECTED (\S+)', w)
                if m: rej[m.group(1)] += 1
            plan = t.get('plan') or {}
            if plan.get('failed'): out.append(f"  T{t['turn']} PLAN FAILED: {str(plan.get('failed'))[:160]}")
            for a in t.get('actions') or []:
                m = REF.match(a)
                if m: out.append(f"  T{t['turn']} {a[:200]}")
            if (t.get('prose') or '').startswith('```') and 'NOT EXECUTED' in (t.get('prose') or ''): out.append(f"  T{t['turn']} NOT EXECUTED")
        print(f"== {runid}: {len(T)} turns, extraction {dict(ext)}, rejected {dict(rej.most_common(6))}")
        print('\n'.join(out))
