import json, collections, statistics
B='/home/user/Claude-AI-RPG-Game/testrun_10b/'
runs=[B+'user-20261213-083903-288/originals/chat.jsonl',B+'user-20261214-180151-290/Avereth Engine Test v4 - 2026-12-14@18h01m51s270ms.jsonl',B+'user-20261215-024428-290/Avereth Engine Test v4 - 2026-12-15@02h44m28s303ms.jsonl']
keys=collections.Counter(); cached=collections.defaultdict(list); prompt=collections.defaultdict(list)
for path in runs:
    for l in open(path,encoding='utf-8',errors='replace'):
        m=json.loads(l); r=(m.get('extra') or {}).get('avereth')
        if not r: continue
        lists=[]
        for k in ('plan','interp','extraction','forge'):
            v=r.get(k)
            if isinstance(v,dict): lists+= [(k,c) for c in (v.get('llm') or [])]
        for k,c in lists:
            for kk in c: keys[kk]+=1
            p=c.get('purpose')
            for ck in ('cached','cached_tokens','prompt_cached','cache'):
                if ck in c: cached[p].append(c[ck])
            if 'prompt_tokens' in c: prompt[p].append(c['prompt_tokens'])
print(keys.most_common(40))
for p,v in cached.items():
    print(p,len(v),statistics.median([x or 0 for x in v]) if v else None, sum(1 for x in v if x))
