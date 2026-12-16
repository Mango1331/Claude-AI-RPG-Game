import json,glob,re,collections,sys,os
base='/home/user/Claude-AI-RPG-Game/testrun_10b'
pat=re.compile(r'"rule":\s*"((?:regard|anchor)_[a-z_]+)"')
for r in ['user-20261212-025145-287','user-20261212-092111-287','user-20261213-083903-288','user-20261214-180151-290','user-20261215-024428-290']:
    files=[f for f in glob.glob(base+'/'+r+'/**/*.jsonl',recursive=True)]
    seen=collections.Counter(); msgs=0; replies=0
    keyset=set()
    for f in files:
        for i,l in enumerate(open(f,encoding='utf-8')):
            try:m=json.loads(l)
            except:continue
            if 'mes' not in m or m.get('is_user'): continue
            ex=(m.get('extra') or {}).get('avereth') or {}
            s=json.dumps(ex.get('events',''))+json.dumps(ex.get('extraction',''))
            rules=set(pat.findall(json.dumps(ex)))
            k=(m.get('send_date'),m.get('mes')[:80])
            if k in keyset: continue
            keyset.add(k); replies+=1
            for x in rules: seen[x]+=1
    print(r,'replies',replies,dict(seen))
