#!/usr/bin/env python3
"""Read the three held-out F/E combat series with Python 3.11+ from tools/sim.
python3 f2/battle.py [roles open sets] > check.tsv
Structured records: subsection, dimensions in header order separated by /, then metrics as in combat.py.
A reference is displayed in the subsection. Changes are comparison minus reference.
A slot interaction is the LONG-minus-SHORT difference of the two paired kit effects.
No pooled comparison between series. Commit, seed base, performance and distinct seeds are printed.
"""
from pathlib import Path
import gzip
import json
import hashlib
import sys
import csv
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path('f2').resolve()))
import combat as c
out=csv.writer(sys.stdout,delimiter='\t',lineterminator='\n')
def evaluate(tag):
    name='V_'+tag
    path=Path('results/f2')/name
    rows=c.load(path)
    sums={k:v for v,k in (l.split() for l in (path/'SHA256SUMS').read_text().splitlines())}
    with (path/'perf.json.gz').open('rb') as f:
        if hashlib.file_digest(f,'sha256').hexdigest()!=sums['perf.json.gz']:raise ValueError('bad perf')
    with gzip.open(path/'perf.json.gz','rt') as f:perf=json.load(f)
    with gzip.open(path/'plan.json.gz','rt') as f:plan=json.load(f)
    if perf['jobs']!=len(rows): raise ValueError('incomplete')
    seeds={r['seed'] for r in rows}
    out.writerow([name,plan['commit'],plan['config']['seed_base'],len(seeds),perf['jobs'],perf['workers'],perf['ms']])
    if tag=='sets':
        for r in rows: r['role']=r['role'].removesuffix('-'+r['band'])
    def table(title,by,fields,base=None,axis='arm',where=''):
        cols=[col for part in fields.split() for col in c.FAMILIES.get(part,part).split(',')]
        key=title+(f'-vs-{axis}={base}' if base else '')
        out.writerow([key,by.replace(' ','/'),*cols])
        for dims,d in c.tables(rows,by.split(),where.split(),base,axis):
            out.writerow([key,'/'.join(str(v) for v in dims),*[c.fmt(d[col]) for col in cols]])
    total='n seeds W F D U rounds decisions hp actions attacks guard step ward drink basic mp sta hits taken damage received crit ambcrit enemycrit enemyamb hit95 action95 in95 in_action95 hitmax actionmax refusals fallbacks'
    delta='n seeds W F D Wgain Wloss deltaW deltaW95 deltaD deltaD95 bothW hpWW hpWW95 decisionsWW decisionsWW95 dSTA dMP dDrink transitions'
    core='n W F D hp decisions drink guard step ward basic crit ambcrit enemycrit enemyamb hit95 action95 in95'
    technique='n W F D hp decisions drink guard step ward basic skill sta mp hit95 action95 in95 win95 death95'
    table('overall','arm',total)
    table('phase','rank arm',total)
    table('class','cls arm',total)
    table('role','role arm',core)
    table('roleclass','role cls',core,where='arm=Faehrte')
    table('cell','cls role band kit',technique,where='arm=Faehrte')
    for base in (['product','frontier','combo_a','a_crit'] if tag=='open' else ['product','frontier'] if tag=='roles' else ['frontier']):
        for key,dims in [('overall','arm'),('phase','rank'),('role','role'),('class','cls'),('roleclass','role cls')]:
            table(key,dims,delta,base,where='arm=Faehrte')
    if tag=='open':
        for dims in ['arm','cls arm','cls kit arm']:
            table('ambush'+str(len(dims.split())),dims,delta,'pc','opening','opening=ambush')
    if tag=='sets':
        table('distance','band cls arm',core)
        table('sets','cls kit arm',total+' skill')
        table('setband','cls kit band',technique,where='arm=Faehrte')
        for label,by in [('range','arm'),('rangeclass','cls'),('rangerole','role cls'),('rangecell','role cls kit')]:
            table(label,by,delta,'SHORT','band','arm=Faehrte' if by!='arm' else '')
        swaps=[('single','duel'),('aoe','area'),('single','ward'),('duel','ward'),('duel','area')]
        for base,alt in swaps:
            for label,by in [('swap','cls kit'),('cell','cls role band kit')]:
                table(label,by,delta,base,'kit','arm=Faehrte kit='+alt)
        out.writerow(['interaction','cls/role/swap','n','Wshort','Wlong','dW','dW95','HPshort','HPlong','dHP','dHP95'])
        for base,alt in swaps:
            groups={}
            for x,y in c.paired(rows,base,'kit',lambda r:r['arm']=='Faehrte' and r['kit']==alt):
                groups.setdefault((x['cls'],x['role']),{}).setdefault((x['seed'],x['rep'],x['pair']),{})[x['band']]=(x,y)
            for key,starts in sorted(groups.items()):
                if len(starts)!=64:raise ValueError('incomplete interaction')
                diffs=[]
                for k,levels in starts.items():
                    def effect(band):
                        a,b=levels[band]
                        return {'seed':k[0],'W':100*((a['tag']=='W')-(b['tag']=='W')),'HP':a['hp']-b['hp']}
                    diffs.append((effect('LONG'),effect('SHORT')))
                def values(field):
                    a,b=c.delta(diffs,lambda x:x[field])
                    return [c.fmt(sum(row[i][field] for row in diffs)/len(diffs)) for i in [1,0]]+[c.fmt(a),b]
                out.writerow(['interaction','/'.join((*key,base+'-'+alt)),len(diffs),*values('W'),*values('HP')])
    return seeds

if __name__=='__main__':
    allseeds=set()
    for arg in sys.argv[1:] or ['roles','open','sets']:
        if arg not in ('roles','open','sets'):raise ValueError('choose roles, open or sets')
        seeds=evaluate(arg)
        if allseeds.intersection(seeds): raise ValueError('seed overlap between held-out series')
        allseeds.update(seeds)
