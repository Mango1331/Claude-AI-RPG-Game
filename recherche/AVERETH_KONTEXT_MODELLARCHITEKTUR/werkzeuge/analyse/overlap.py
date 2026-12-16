import json,gzip,re,collections as C
CAP='/tmp/claude-0/s/938891345353/scratchpad/cap/'
rows=json.loads(gzip.open(CAP+'ivo/rows.json.gz').read())
r=[r for r in rows if r['kind']=='ctx' and r['narr']][40]
msgs=r['narr']['request']['messages']
get=lambda p:[m['content'] for m in msgs if m['content'].startswith(p)][0]
contract=get('AVERETH RPG — SANDBOX'); style=get('AVERETH NARRATOR — STYLE'); out=get('OUTPUT FORMAT'); eng=get('[AVERETH ENGINE')
def sh(t,n=6):
    w=re.findall(r"[a-z']+",t.lower()); return set(tuple(w[i:i+n]) for i in range(len(w)-n+1))
S={'contract':sh(contract),'style':sh(style),'output':sh(out),'engine':sh(eng)}
for a in S:
  for b in S:
    if a<b: print(a,b,len(S[a]&S[b]))
# concept duplication: key topics in contract that are restated in engine block
for kw in ['gold','copper','OPEN DECISION','SEARCH','Alaric controls','invent no','NEW NAMES','handles','PLAYER ACTIONS','engine block','listed','READY','turn-in','tracker','status block','fact report']:
    print(f"{kw:18s} contract:{contract.count(kw):2d} engine:{eng.count(kw):2d} style:{style.count(kw)} output:{out.count(kw)}")
