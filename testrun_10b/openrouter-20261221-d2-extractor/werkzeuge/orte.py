"""One row per actually visited place ID and save lineage. No network or models."""
import csv,sys
from pathlib import Path
out=Path(sys.argv[1])
def read(name):
    with (out/(name+'.tsv')).open() as f:
        yield from csv.DictReader(f,delimiter='\t')
sites={(x['run'],x['id']):x for x in read('sites')}
entries={}
for r in read('route'):
    k=r['run'],r['id']
    if k not in entries:
        assert r['return']=='False'
        if k in sites:
            origin='camp' if r['id'].startswith('loc.camp.') else 'ruin'
        elif r['source']=='dungeon':origin='room'
        elif r['source']=='content':origin='base'
        elif r['atlas']:origin='atlas'
        elif r['source']=='reply':origin='story'
        else:origin='other'
        entries[k]=[r['run'],r['realm'],r['place'],origin,r['source'],r['atlas'],r['id'],[r['M']]]
    else:
        assert r['return']=='True'
        entries[k][-1].append(r['M'])
w=csv.writer(sys.stdout,delimiter='\t',lineterminator='\n')
w.writerow(['run','realm','place','origin','source','atlas','id','arrivalM','returns'])
for *cols,visits in entries.values():
    w.writerow([*cols,','.join(visits),len(visits)-1])
