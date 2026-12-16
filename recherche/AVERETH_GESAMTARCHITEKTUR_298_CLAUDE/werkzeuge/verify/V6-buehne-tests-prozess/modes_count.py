import json,glob,os,collections,gzip
base='/home/user/Claude-AI-RPG-Game/testrun_10b'
def msgs(f):
    op=gzip.open if f.endswith('.gz') else open
    with op(f,'rt',encoding='utf-8') as h:
        t=h.read()
    if '.jsonl' in f:
        for l in t.splitlines():
            try: m=json.loads(l)
            except: continue
            if 'mes' in m: yield m
    else:
        try: j=json.loads(t)
        except: return
        arr=j if isinstance(j,list) else (j.get('chat') if isinstance(j,dict) else None)
        for m in arr or []:
            if isinstance(m,dict) and 'mes' in m: yield m
tot=collections.Counter(); per=collections.defaultdict(collections.Counter)
seen=set()
for f in glob.glob(base+'/user-*/**/*.json*',recursive=True):
    if 'avereth-events' in f: continue
    run=os.path.relpath(f,base).split('/')[0]
    for m in msgs(f):
        if not m.get('is_user'): continue
        ai=(m.get('extra') or {}).get('avereth_action_input')
        if not ai: continue
        key=(run,ai.get('id'))
        if key in seen: continue
        seen.add(key)
        mode=ai.get('mode'); kind=(ai.get('selection') or {}).get('kind')
        own = not ai.get('generated') and m.get('mes')!=ai.get('label')
        per[run][mode]+=1
        if mode=='hud_free': per[run]['hud_free:'+str(kind)]+=1
for r in sorted(per):
    print(r, dict(per[r]))
