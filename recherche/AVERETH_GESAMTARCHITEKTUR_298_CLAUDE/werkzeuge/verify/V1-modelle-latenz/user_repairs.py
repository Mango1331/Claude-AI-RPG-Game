# Planner-Reparaturen und -Recoveries in den persönlichen Nutzerläufen
import json, glob
B='/home/user/Claude-AI-RPG-Game/testrun_10b/'
runs=sorted(set(glob.glob(B+'user-*/originals/chat*.jsonl')+glob.glob(B+'user-*/*.jsonl')+glob.glob(B+'user-*/snapshot_*/originals/chat*.jsonl')+glob.glob(B+'user-*/snapshot_*/*.jsonl')))
tot_plan=0; rep=[]
seen=set()
for p in runs:
    try: L=[json.loads(l) for l in open(p,encoding='utf-8',errors='replace')][1:]
    except Exception as e: continue
    for i,m in enumerate(L):
        r=(m.get('extra') or {}).get('avereth') or {}
        if not m.get('is_user') or not r.get('plan'): continue
        key=(r.get('input_hash'),m.get('send_date'))
        if key in seen: continue
        seen.add(key)
        pl=r['plan']; tot_plan+=1
        purp=[c.get('purpose') for c in pl.get('llm') or []]
        if len(purp)>1: rep.append((p.split('testrun_10b/')[1][:45],i,r.get('build'),purp,pl.get('recovery'),(m.get('mes') or '')[:70].replace('\n',' '), [str(x)[:160] for x in (pl.get('raw') or [])][:1]))
print('dedup planner turns',tot_plan,'with >1 call',len(rep))
for x in rep: print(x[:6])
