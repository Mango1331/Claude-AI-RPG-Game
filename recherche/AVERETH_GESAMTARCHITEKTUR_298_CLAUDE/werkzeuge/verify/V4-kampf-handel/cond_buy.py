import json, glob, lzma, collections
root='/home/user/Claude-AI-RPG-Game/testrun_10b'
files=sorted(glob.glob(root+'/openrouter-2026121*/**/chat.jsonl.xz', recursive=True))
c=collections.Counter()
for fn in files:
    try: rows=[json.loads(l) for l in lzma.open(fn,'rt',encoding='utf-8') if l.strip()]
    except Exception: continue
    seen=set(); pending=None
    for m in rows:
        a=(m.get('extra') or {}).get('avereth')
        if not isinstance(a,dict): continue
        evs=a.get('events') or []
        if m.get('is_user'):
            if a.get('input_hash') in seen: pending=None; continue
            seen.add(a.get('input_hash'))
            res=[]
            for o in [e for e in evs if e.get('t')=='outcome.recorded']: res+=(o.get('d',{}).get('outcome') or {}).get('resolutions',[]) or []
            kinds=[(r.get('type'),r.get('status')) for r in res if r.get('type') in ('buy','sell')]
            pending=kinds or None
            for k in kinds: c[k]+=1
        else:
            if pending:
                tx=[e for e in evs if e.get('t')=='transaction.completed']
                for k in pending:
                    if tx: c[('reply_tx_after',)+k]+=1
                pending=None
for k,v in sorted(c.items(), key=str): print(k,v)
