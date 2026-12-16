import json, glob, collections
root='/home/user/Claude-AI-RPG-Game/testrun_10b'
files=sorted(glob.glob(root+'/user-*/**/*.jsonl', recursive=True))
tot=collections.Counter(); per=collections.Counter()
for fn in files:
    try: rows=[json.loads(l) for l in open(fn,encoding='utf-8') if l.strip()]
    except Exception: continue
    camp=fn.split('/testrun_10b/')[1].split('/')[0]
    for m in rows:
        a=(m.get('extra') or {}).get('avereth')
        if not isinstance(a,dict): continue
        if m.get('is_user'): tot['turns']+=1; tot['party_calls']+=(1 if a.get('party_call') else 0)+len(a.get('party_calls') or [])
        for e in a.get('events',[]) or []:
            if e.get('t','').startswith('party.') or e.get('t')=='helper.agreement': per[camp]+=1; tot[e['t']]+=1
            if e.get('t')=='transaction.completed': tot['tx']+=1
print(dict(tot)); print(per.most_common(12))
