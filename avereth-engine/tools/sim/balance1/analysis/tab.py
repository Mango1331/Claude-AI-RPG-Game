import json,sys,collections
# usage: tab.py results.jsonl rowkey colkey [metric]
f,rk,ck=sys.argv[1:4]; metric=sys.argv[4] if len(sys.argv)>4 else 'death'
rows=[json.loads(l) for l in open(f)]
def key(r,k):
    out=[]
    for part in k.split('+'):
        v=r['spec'].get(part) if part in r['spec'] else r.get(part)
        if isinstance(v,dict): v=''.join(f'{a}{b}' for a,b in v.items())
        if part=='foe' and isinstance(v,str) and '×' in v: v=v.split('×')[1]
        out.append(str(v))
    return '/'.join(out)
cells=collections.defaultdict(list)
for r in rows:
    if r['status']!='ok': continue
    cells[(key(r,rk),key(r,ck))].append(r)
R=sorted({a for a,b in cells}); C=sorted({b for a,b in cells}, key=lambda x:[(0,int(p),'') if p.lstrip('-').isdigit() else (1,0,p) for p in x.split('/')])
def val(rr):
    n=len(rr)
    if metric=='death': return f"{100*sum(r['outcome']=='death' for r in rr)/n:.0f}"
    if metric=='win': return f"{100*sum(r['outcome']=='win' for r in rr)/n:.0f}"
    if metric=='loss': return f"{100*sum(r['outcome']!='win' for r in rr)/n:.0f}"
    if metric=='dl': return f"{100*sum(r['outcome']=='death' for r in rr)/n:.0f}/{100*sum(r['outcome']!='win' for r in rr)/n:.0f}"
    if metric=='fled': return f"{100*sum(r['outcome']=='fled' for r in rr)/n:.0f}"
    if metric=='hp': 
        w=[r['hp_share'] for r in rr if r['outcome']=='win']; return f"{100*sorted(w)[len(w)//2]:.0f}" if w else '-'
    if metric=='rounds': x=sorted(r['rounds'] for r in rr); return str(x[len(x)//2])
    if metric=='pot': return f"{sum(r['potions'] for r in rr)/n:.2f}"
    if metric=='res': x=sorted((r['sta_used'] or 0)+(r['mp_used'] or 0) for r in rr); return str(x[len(x)//2])
print(metric, '|', rk, '\\', ck); print('row\t'+'\t'.join(C))
for a in R: print(a+'\t'+'\t'.join(val(cells[(a,b)]) if (a,b) in cells else '' for b in C))
