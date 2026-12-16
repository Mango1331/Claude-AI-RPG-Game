import json,sys,glob,collections,os
# count llm purposes in chat jsonl records (avereth records)
tot=collections.Counter(); per={}
for f in sorted(glob.glob('*/originals/chat*.jsonl')+glob.glob('*/chat*.jsonl')):
    c=collections.Counter(); turns=0
    try:
        lines=open(f,encoding='utf-8').read().splitlines()
    except Exception as e: continue
    for line in lines:
        try: m=json.loads(line)
        except: continue
        s=json.dumps(m)
        # find "purpose": "xxx"
        import re
        for p in re.findall(r'\\?"purpose\\?":\s*\\?"([a-z_]+)', s):
            c[p]+=1
        if m.get('is_user'): turns+=1
    if c:
        per[f]=(turns,dict(c)); tot+=c
for f,(t,c) in per.items():
    if any(k.startswith('forge') for k in c): print(f,t,c)
print('TOTAL',dict(tot))
print('files',len(per))
