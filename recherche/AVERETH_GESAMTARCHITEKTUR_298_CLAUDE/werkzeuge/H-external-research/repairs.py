import json, lzma, sys, collections, re
cnt=collections.Counter(); ex={}
for f in sys.argv[1:]:
    with lzma.open(f,'rt',encoding='utf-8') as fh:
        for line in fh:
            try:o=json.loads(line)
            except: continue
            if not o.get('repair') or o.get('role')!='plan': continue
            last=o['request']['messages'][-1]['content']
            # normalise numbers and quotes
            for part in re.split(r';\s|\n', last)[:3]:
                k=re.sub(r'"[^"]*"','"…"',part); k=re.sub(r'\d+','N',k)[:110]
                cnt[k]+=1
for k,v in cnt.most_common(25): print(v,k)
