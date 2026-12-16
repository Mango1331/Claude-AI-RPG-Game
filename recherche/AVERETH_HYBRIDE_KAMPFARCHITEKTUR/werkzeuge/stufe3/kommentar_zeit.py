# Kampfforschung III: estimated time to the next action per variant over the archived combat inputs (rows of
# kommentar_replay.mjs). Told (C): the recorded narrator + extractor time of that input (unmeasured inputs: the median of
# the measured ones); commentary (B): an ESTIMATE from the recorded speed of the structured calls (0.35 s per 1k prompt
# tokens, 52 ms per completion token), low/mid/high = 60 tokens x0.6 / 90 tokens / 110 tokens x1.8; local (A): 0.
# The stage's film is common to all variants and left out. Usage: python3 kommentar_zeit.py <kommentar_rows.json> <out.json>
import json, statistics as S, sys
rows = json.load(open(sys.argv[1]))
modes = ['narrated', 'hybrid', 'mechanical', 'commentary', 'adaptive']
told = [(r['nMs'] + r['xMs']) / 1000 for r in rows if r['nMs'] > 0]
med = S.median(told)
def cs(p, out, k=1.0): return (0.35 * p / 1000 + 0.052 * out) * k
res = {}
for m in modes:
    for case, (o, k) in {'low': (60, 0.6), 'mid': (90, 1.0), 'high': (110, 1.8)}.items():
        t = 0
        for r in rows:
            v = r['cues'][m]['voice']
            if v == 'C': t += (r['nMs'] + r['xMs']) / 1000 if r['nMs'] > 0 else med
            elif v == 'B': t += cs(r['commentPrompt'], o, k)
        res.setdefault(m, {})[case] = round(t)
    res[m]['calls_imputed'] = sum((r['nCalls'] + r['xCalls'] if r['nCalls'] or r['xCalls'] else 2) if r['cues'][m]['voice'] == 'C' else (1 if r['cues'][m]['voice'] == 'B' else 0) for r in rows)
    res[m]['perFightMid'] = round(res[m]['mid'] / len({(r['src'], r['enc']) for r in rows}), 1)
json.dump({'toldMedianSec': med, 'byMode': res}, open(sys.argv[2], 'w'), indent=1)
print(json.dumps(res, indent=1))
