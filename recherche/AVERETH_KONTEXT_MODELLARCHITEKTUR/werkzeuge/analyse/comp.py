import json,gzip,re,statistics as st,collections as C
CAP='/tmp/claude-0/s/938891345353/scratchpad/cap/'
def load(k): return json.loads(gzip.open(CAP+k+'/rows.json.gz').read())
def med(x): return round(st.median(x)) if x else 0
def p90(x): x=sorted(x); return x[int(0.9*(len(x)-1))] if x else 0
seg=C.defaultdict(list); tot=[]; ptoks=[]; sec=C.defaultdict(list); prof=C.Counter(); nhist=[]
def kind(m):
    c=m['content']
    if m['role']!='system': return 'history'
    if c.startswith('AVERETH NARRATOR — STYLE'): return 'style(preset)'
    if c.startswith('AVERETH RPG — SANDBOX NARRATOR CONTRACT'): return 'contract(card)'
    if c.startswith('[AVERETH ENGINE'): return 'engine_block'
    if c.startswith('OUTPUT FORMAT (final instruction)'): return 'output(preset)'
    if c.startswith('[Start a new Chat]'): return 'newchat'
    return 'lore(world_info)'
n=0
for k in ['pilot','mara','linn','ivo']:
  for r in load(k):
    if r['kind']!='ctx' or not r['narr']: continue
    n+=1; msgs=r['narr']['request']['messages']; d=C.Counter()
    for m in msgs: d[kind(m)]+=len(m['content'])
    for kk in ['style(preset)','lore(world_info)','contract(card)','newchat','history','engine_block','output(preset)']: seg[kk].append(d[kk])
    tot.append(sum(d.values())); ptoks.append(r['narr']['response']['input'])
    nhist.append(sum(1 for m in msgs if m['role']!='system'))
    for s in r['sections']: sec[s['name']].append(s['tokens'])
    prof[r['diag'].get('profile')]+=1
print('narrator calls',n)
ratio=sum(tot)/sum(ptoks); print('chars/token (actual)',round(ratio,2),'prompt tokens median',med(ptoks),'p90',p90(ptoks),'max',max(ptoks))
print(f"{'segment':20s} {'median ch':>9s} {'p90':>7s} {'max':>7s} {'~tok med':>8s} {'share':>6s}")
T=sum(tot)
for kk,v in seg.items(): print(f"{kk:20s} {med(v):9d} {p90(v):7d} {max(v):7d} {round(med(v)/ratio):8d} {sum(v)/T*100:5.1f}%")
print('history msgs median',med(nhist))
print('profiles',dict(prof))
print('\nengine block sections (estimated tokens; present in N of',n,'calls)')
for name,v in sorted(sec.items(),key=lambda kv:-sum(kv[1])): print(f"  {name:24s} n={len(v):3d} med={med(v):4d} p90={p90(v):4d} max={max(v):4d} total_share={sum(v)/sum(sum(x) for x in sec.values())*100:4.1f}%")
