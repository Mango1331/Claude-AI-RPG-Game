import json, collections, glob, lzma
files=sorted(glob.glob('/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261211-nutzertest/kampagnen/**/chat.jsonl.xz',recursive=True))
files+=sorted(glob.glob('/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261210-*/kampagnen/**/chat.jsonl.xz',recursive=True))
TY=collections.Counter(); rej=collections.Counter(); acc_regard=0; replies=0; acc_thread_plan=0
for f in files:
    for l in lzma.open(f,'rt',encoding='utf-8',errors='replace'):
        try: m=json.loads(l)
        except: continue
        if m.get('is_user'): continue
        r=(m.get('extra') or {}).get('avereth')
        if not r or 'events' not in r: continue
        replies+=1
        for x in r.get('rejected') or []:
            rej[(x.get('type'),x.get('rule'))]+=1
        for e in r.get('events') or []:
            if e.get('t')=='delta.rejected': continue
            s=json.dumps(e.get('d') or {})
            if "\"facet\"" in s: acc_regard+=1; TY[e.get("t")]+=1
print('files',len(files),'replies',replies,'events with facet (accepted regard)',acc_regard)
reg=[(k,v) for k,v in rej.items() if k[0]=='memory.regard']
print(sorted(reg,key=lambda x:-x[1]))
th=[(k,v) for k,v in rej.items() if k[0] and k[0].startswith('thread')]
print(sorted(th,key=lambda x:-x[1])[:8])
print('total rejections',sum(rej.values()))
print(TY)
