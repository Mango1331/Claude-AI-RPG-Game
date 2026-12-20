import json,collections,sys
rows=[json.loads(l) for l in open('baseline100/results.jsonl')]
print('fights',len(rows))
err=[r for r in rows if r['errors']]
print('fights with error',len(err))
by=collections.defaultdict(list)
for r in rows: by[r['scenario']].append(r)
full=[s for s,v in by.items() if all(x['errors'] for x in v)]
print('scenarios',len(by),'fully err',len(full))
print(sorted(full))
msgs=collections.Counter(e for r in err for e in r['errors'])
print(msgs.most_common(8))
# valid cells: no errors at all?
valid={s:v for s,v in by.items() if not any(x['errors'] for x in v)}
part={s:v for s,v in by.items() if any(x['errors'] for x in v) and not all(x['errors'] for x in v)}
print('valid(no err)',len(valid),'partial',len(part))
def stats(cells):
  binary=0;le2=0;eq1=0
  for s,v in cells.items():
    vv=[x for x in v if not x['errors']]
    w=sum(x['outcome']=='pc' for x in vv)/len(vv)
    if w<=0.05 or w>=0.95: binary+=1
    rs=len(set(x['rounds'] for x in vv))
    if rs<=2: le2+=1
    if rs==1: eq1+=1
  return len(cells),binary,le2,eq1
print('non-full cells stats (n,binary,<=2 rounds,1 round)',stats({**valid,**part}))
print('fully valid only',stats(valid))
outc=collections.Counter(r['outcome'] for r in err)
print('outcomes among error fights',outc)
