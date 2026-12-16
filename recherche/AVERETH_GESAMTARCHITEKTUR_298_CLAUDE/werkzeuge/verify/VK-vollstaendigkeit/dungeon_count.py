import json,sys,collections,glob,os
tot=collections.Counter(); per=[]
for fn in sys.argv[1:]:
    c=collections.Counter()
    try:
        for l in open(fn):
            try: m=json.loads(l)
            except: continue
            rec=(m.get('extra') or {}).get('avereth') or {}
            for e in rec.get('events',[]) or []:
                t=e.get('t','')
                if t.startswith('dungeon.') or t in ('pulse.rolled','party.member','entity.died') or t.startswith('creation') or (t=='entity.updated' and (e.get('d',{}).get('set',{}) or {}).get('status')=='dead' and e['d'].get('id')=='pc'):
                    c[t]+=1
    except Exception as ex: continue
    if c: per.append((fn,c)); tot.update(c)
print('files with hits',len(per))
print(dict(tot))
for fn,c in per:
    if c.get('dungeon.party') or c.get('dungeon.reset'): print(fn, c.get('dungeon.party'), c.get('dungeon.reset'))
