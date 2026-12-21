"""First view with this warning in the latest chat line, per last saved M."""
import csv,sys,gzip,json
from pathlib import Path
w=csv.writer(sys.stdout,delimiter='\t',lineterminator='\n')
w.writerow(['segment','afterM','shownAtS','warning','excerpt'])
for n in sorted(Path(sys.argv[1]).glob('*/tape.jsonl.gz')):
  seen=set()
  for s in map(json.loads,gzip.open(n,'rt')):
    if s['type']=='start':length=len(s['opening'])
    if s['type']!='step':continue
    q=s['calls'][0]
    assert q['role']=='player'
    chat=json.loads(q['request']['messages'][-1]['content'])['screen']['chat']
    latest=chat[-1] if chat else ''
    for token in ['WORLD TAKEOVER INCOMPLETE','ACTION NOT POSSIBLE','NOT APPLIED','ACTION ERROR','OVERREACH','INCOMPLETE WORLD UPDATE','NOT CONFIRMED','COULD NOT BE APPLIED']:
        index=latest.find(token)
        if index>=0 and (length,token) not in seen:
            w.writerow([n.parent.name,length-1,q['id'].split('/')[1],token,' '.join(latest[index:index+228].split())])
            seen.add((length,token))
    length=s['patch']['from']+len(s['patch']['tail'])
