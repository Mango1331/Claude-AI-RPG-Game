import os,json,gzip,hashlib
from pathlib import Path
o=Path(os.environ['O'])/'originale'
d=o.parent.parent/'user-20261220-191349-333'/'originale'
def lines(name):return [json.loads(x)for x in gzip.decompress((name/'chat.original.jsonl.gz').read_bytes()).splitlines()]
a=lines(o)[1:];b=lines(d)[1:]
def r(i):return a[i].get('extra',{}).get('avereth',{})
events=json.load(gzip.open(o/'events.original.json.gz'))
log=gzip.decompress((o/'st.redacted.txt.gz').read_bytes()).decode('utf-16')
