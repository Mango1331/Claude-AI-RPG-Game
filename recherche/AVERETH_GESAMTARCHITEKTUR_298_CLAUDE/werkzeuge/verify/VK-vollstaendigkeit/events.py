import json,sys,collections,os
files=sys.argv[1:]
for fn in files:
    c=collections.Counter(); n=0; size=os.path.getsize(fn)
    with open(fn) as f:
        for i,line in enumerate(f):
            line=line.strip()
            if not line: continue
            try: m=json.loads(line)
            except: continue
            if i==0 and 'chat_metadata' in m: continue
            n+=1
            rec=(m.get('extra') or {}).get('avereth') or {}
            for e in rec.get('events',[]) or []:
                c[e.get('t')]+=1
    print('==',fn,'msgs',n,'bytes',size)
    keys=[k for k in c if k and any(k.startswith(p) for p in ('pulse','dungeon','anchor','party','pc.','character','creation','death','entity.died','sheet','time','clock','rest','population','growth','career','camp','scene.moved','travel','journey','memory','fact','knowledge','regard'))]
    print({k:c[k] for k in sorted(keys)})
    print('ALL',dict(c.most_common()))
    print('total types',len(c),'total events',sum(c.values()))
