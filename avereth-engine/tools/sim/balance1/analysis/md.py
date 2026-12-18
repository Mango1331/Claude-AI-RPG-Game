import json,sys,collections
# md.py file rowkeys colkeys [filter k=v ...] -> markdown table of death/loss
f=sys.argv[1]; rk=sys.argv[2].split('+'); ck=sys.argv[3].split('+'); flt=[a.split('=') for a in sys.argv[4:]]
NAMES={'warrior':'Krieger','mage':'Magier','rogue':'Schurke'}
def get(r,k):
    if k=='case': return r['case'].split('|')[0]
    if k=='pol': return ((r['spec'].get('profile_overrides') or {}).get('tactics') or {}).get('policy','heuristic')
    if k=='kitn':
        v=r['spec'].get('kit'); return v if isinstance(v,str) else '+'.join(x.split('.')[1] for x in v)
    v=r['spec'][k] if k in r['spec'] else r.get(k)
    if isinstance(v,dict): v=''.join(f'{a}{b}' for a,b in v.items())
    return NAMES.get(v,v) if isinstance(v,str) else v
import gzip
rows=[json.loads(l) for l in (gzip.open(f,'rt') if f.endswith('.gz') else open(f))]
rows=[r for r in rows if r['status']=='ok' and all(str(get(r,k))==v for k,v in flt)]
C=collections.defaultdict(list)
for r in rows: C[(tuple(get(r,k) for k in rk), tuple(get(r,k) for k in ck))].append(r)
sk=lambda t: [(0,x,'') if isinstance(x,(int,float)) else (1,0,str(x)) for x in t]
R=sorted({a for a,b in C}, key=sk); Co=sorted({b for a,b in C}, key=sk)
print('| '+' / '.join(rk)+' | '+' | '.join(' '.join(str(x) for x in c) for c in Co)+' |')
print('|'+'---|'*(len(Co)+1))
for a in R:
    cells=[]
    for b in Co:
        rr=C.get((a,b))
        if not rr: cells.append(''); continue
        n=len(rr); d=round(100*sum(r['outcome']=='death' for r in rr)/n); l=round(100*sum(r['outcome']!='win' for r in rr)/n)
        cells.append(f'{d}/{l}')
    print('| '+' · '.join(str(x) for x in a)+' | '+' | '.join(cells)+' |')
