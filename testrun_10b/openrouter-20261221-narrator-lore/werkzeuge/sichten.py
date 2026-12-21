"""Verknüpft die von Hand gelesenen freien Wege mit Ereignissen und Belegen, ohne Modell."""
from pathlib import Path
import csv,json,sys,collections
base=Path(sys.argv[1]) if len(sys.argv)>1 else Path('auswertung')
rows=list(csv.DictReader((base/'antrieb/initiative.tsv').open(),delimiter='\t'))
index={(x['run'],int(x['M'])):x for x in rows}
assert len(rows)==len(index)
groups=collections.defaultdict(list)
picked=set()
with (base/'wege.tsv').open('w',newline='')as f:
 keys='run M S absicht erscheinung folge lesart pulse exposure halt minutes nNPC nCreatures starts firstAttackSide searchChecks input receiptLines'.split()
 w=csv.DictWriter(f,fieldnames=keys,delimiter='\t',lineterminator='\n',extrasaction='ignore')
 w.writeheader()
 for line in (base/'lesart.txt').read_text().splitlines():
    if not line or line.startswith('#'):continue
    run,m,kind,level,follow,note=line.split(' ',5)
    k=run,int(m)
    if not any(r['run']==run for r in rows):continue
    assert k not in picked
    picked.add(k)
    x=index[k]
    assert kind in ('Weg','Anschluss','Suche')
    assert level in ('Kulisse','Spur','Ort','Figur','-')
    if follow!='-':
        for n in follow.split(','):assert int(n)>int(m) and (run,int(n))in index
    w.writerow(dict(x,absicht=kind,erscheinung=level,folge=follow,lesart=note))
    if kind=='Weg':groups[run].append((level,follow,x))
for name,lst in groups.items():
 for tag,group in [('alle',lst),('ohne offenen PULSE',[v for v in lst if not v[2]['pulse'].startswith('open.')])]:
    c=collections.Counter(o[0] for o in group)
    print(name,tag,'N',len(group),'Min',sum(int(v[2]['minutes']) for v in group),'Folge',sum(v[1]!='-' for v in group),dict(c))
