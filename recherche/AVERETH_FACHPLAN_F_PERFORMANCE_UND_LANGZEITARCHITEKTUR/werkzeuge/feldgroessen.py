# Fachplan F · F2: Feldgrößen einer Chatdatei je Pfad (aktive Nachricht, Record, Swipe-Kopien), Anteil an der Datei.
#   python3 -I feldgroessen.py <chat.jsonl>
import json, sys
from collections import Counter
def size(x):
    return len(json.dumps(x, ensure_ascii=False, separators=(',', ':')).encode('utf-8'))
path = sys.argv[1]
lines = [l for l in open(path, encoding='utf-8').read().split('\n') if l.strip()]
head = json.loads(lines[0]); msgs = [json.loads(l) for l in lines[1:]]
total = sum(len(l.encode('utf-8')) for l in lines)
agg = Counter()
for m in msgs:
    ex = m.get('extra') or {}
    r = ex.get('avereth') or {}
    for k, v in m.items():
        if k in ('extra', 'swipe_info', 'swipes'): continue
        agg['top.' + (k if k.startswith('avereth_') or k == 'mes' else 'st_other')] += size(v)
    agg['swipes'] += size(m.get('swipes', []))
    for si in m.get('swipe_info') or []:
        sx = (si or {}).get('extra') or {}
        if 'avereth' in sx:
            sr = sx['avereth'] or {}
            for kk in ('events','hud','panel'):
                if kk in sr: agg['swipe_info.rec.'+kk] += size(sr[kk])
            agg['swipe_info.rec.rest'] += size({a:b for a,b in sr.items() if a not in ('events','hud','panel')})
        agg['swipe_info.extra.display_text'] += size(sx.get('display_text', '')) if 'display_text' in sx else 0
        agg['swipe_info.other'] += size({k: v for k, v in (si or {}).items() if k != 'extra'}) + size({k: v for k, v in sx.items() if k not in ('avereth', 'display_text')})
    for k, v in ex.items():
        if k == 'avereth': continue
        agg['extra.' + (k if k.startswith('avereth') or k == 'display_text' else 'st_other')] += size(v)
    for k, v in r.items():
        if k == 'extraction' and isinstance(v, dict):
            for kk, vv in v.items():
                agg['rec.extraction.' + (kk if kk in ('raw', 'llm') else 'rest')] += size(vv)
        elif k == 'plan' and isinstance(v, dict):
            for kk, vv in v.items():
                agg['rec.plan.' + (kk if kk in ('raw', 'llm') else 'rest')] += size(vv)
        elif k == 'narration' and isinstance(v, dict):
            agg['rec.narration.context'] += size(v.get('context', {})) if 'context' in v else 0
            agg['rec.narration.rest'] += size({a: b for a, b in v.items() if a != 'context'})
        else:
            agg['rec.' + k] += size(v)
print('file', path, 'messages', len(msgs), 'bytes', total, 'header', len(lines[0].encode('utf-8')))
s = sum(agg.values())
for k, v in sorted(agg.items(), key=lambda kv: -kv[1]):
    print(f'{k:34s} {v:>10d} {100*v/total:6.1f}%')
print('sum_measured', s)
