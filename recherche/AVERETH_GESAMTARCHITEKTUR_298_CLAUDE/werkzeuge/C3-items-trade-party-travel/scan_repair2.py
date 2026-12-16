import json, glob, lzma, collections, re
root='/home/user/Claude-AI-RPG-Game/testrun_10b'
files=sorted(glob.glob(root+'/openrouter-2026121*/**/chat.jsonl.xz', recursive=True))
TR={'buy','sell','offer.accept','pay'}
reasons=collections.Counter(); keys=collections.Counter(); ex=None
for fn in files:
    try: rows=[json.loads(l) for l in lzma.open(fn,'rt',encoding='utf-8') if l.strip()]
    except Exception: continue
    seen=set()
    for m in rows:
        a=(m.get('extra') or {}).get('avereth')
        if not isinstance(a,dict) or not m.get('is_user'): continue
        if a.get('input_hash') in seen: continue
        seen.add(a.get('input_hash'))
        plan=a.get('plan') or {}
        if not plan.get('repaired'): continue
        cmds=[c.get('type') for c in ((a.get('interp') or {}).get('commands') or [])]
        if not any(c in TR for c in cmds): continue
        for x in plan.get('llm') or []:
            for k in x.keys(): keys[k]+=1
        errs=plan.get('repair_errors') or plan.get('errors') or [x.get('errors') for x in plan.get('llm') or [] if x.get('errors')]
        if ex is None: ex={k:(str(v)[:300]) for k,v in plan.items() if k!='raw'}
        for e in (errs or []):
            for s in (e if isinstance(e,list) else [e]):
                s=re.sub(r'step \d+|seq \d+|offer\.[\w.]+|obj\.[\w.]+|npc\.[\w.]+|"[^"]*"','_',str(s))
                reasons[s[:110]]+=1
print(keys.most_common(20)); print(json.dumps(ex,ensure_ascii=False)[:1500])
for r,n in reasons.most_common(15): print(n,r)
