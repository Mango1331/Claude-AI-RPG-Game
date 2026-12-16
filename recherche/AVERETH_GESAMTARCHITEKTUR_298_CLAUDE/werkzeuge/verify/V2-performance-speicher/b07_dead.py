# V2: Anteil toter Kreaturen am Zustand .288 (Entitäten, Fakten, Wissen, Erinnerungen, social, end_marks)
import json
s=json.load(open('/tmp/claude-0/s/736343001774/scratchpad/B-world-memory/state288.json'))
size=lambda o: len(json.dumps(o,separators=(',',':'),ensure_ascii=False).encode())
total=size(s)
dead={e['id'] for e in s['entities'].values() if e['kind']=='creature' and e.get('status')=='dead'}
named=[e for e in s['entities'].values() if e['id'] in dead and e.get('name')]
ent=sum(size(s['entities'][i]) for i in dead)
facts=[f for f in s['facts'].values() if f.get('s') in dead]
kn=s['knowledge']
# knowledge structure
kitems=[]
if isinstance(kn,dict):
    for k,v in kn.items():
        if k in dead or (isinstance(v,dict) and (v.get('who') in dead or v.get('about') in dead)): kitems.append((k,v))
mem=[m for m in s['memories'] if any(x in dead for x in (m.get('who') or [])+(m.get('about') or [])+(m.get('witnesses') or []))]
soc=sum(size(v) for k,v in (s.get('social') or {}).items() if k in dead)
em=sum(size(v) for k,v in (s.get('end_marks') or {}).items() if k in dead)
print('total',total,'dead',len(dead),'named dead',len(named))
print('entities',ent,'facts',len(facts),size(facts),'knowledge',len(kitems),size(dict(kitems)),'memories',len(mem),size(mem),'social',soc,'end_marks',em)
tot=ent+size(facts)+size(dict(kitems))+size(mem)+soc+em
print('sum',tot, round(100*tot/total,1),'%')
print('knowledge type',type(kn).__name__, list(kn.items())[:1] if isinstance(kn,dict) else kn[:1])
