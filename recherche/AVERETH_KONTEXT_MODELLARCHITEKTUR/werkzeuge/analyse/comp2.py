import json,gzip,re,statistics as st,collections as C
CAP='/tmp/claude-0/s/938891345353/scratchpad/cap/'
def load(k): return json.loads(gzip.open(CAP+k+'/rows.json.gz').read())
med=lambda x: round(st.median(x)) if x else 0
HEAD=re.compile(r"^([A-Z][A-Z0-9'’ ()&/\-]{2,}?)(?=:| —| \(|$)")
def sections(text):
    out=C.Counter(); cur='(top)'
    for line in text.split('\n'):
        m=HEAD.match(line)
        if m and len(m.group(1))>=3: cur=m.group(1).strip()
        out[cur]+=len(line)+1
    return out
for purpose in ['extract','plan','forge','party_decision']:
    sysl=[];usr=[];secs=C.defaultdict(list);n=0
    for k in ['pilot','mara','linn','ivo']:
        for r in load(k):
            if r['kind']!='llm' or r['purpose']!=purpose: continue
            n+=1; m=r['messages']; sysl.append(len(m[0]['content'])); u=m[-1]['content']; usr.append(len(u))
            for s,v in sections(u).items(): secs[s].append(v)
    if not n: continue
    print(f'== {purpose}: n={n} system chars median {med(sysl)} (distinct {len(set(sysl))}) user chars median {med(usr)} max {max(usr)}')
    for s,v in sorted(secs.items(),key=lambda kv:-sum(kv[1]))[:28]:
        print(f'   {s[:34]:34s} n={len(v):3d} med={med(v):5d} max={max(v):5d} share_of_user={sum(v)/sum(usr)*100:4.1f}%')
