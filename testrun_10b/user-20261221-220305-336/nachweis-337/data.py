import os,json,gzip,hashlib
from pathlib import Path
o=Path(os.environ['O'])/'originale'
for f in json.load(open(o/'MANIFEST.json'))['files']:
 d=(o/f['archive']).read_bytes()
 assert hashlib.sha256(d).hexdigest()==f['archive_sha256']
a=[json.loads(l)for l in gzip.decompress((o/'chat.original.jsonl.gz').read_bytes()).splitlines()][1:]
r=lambda i:a[i].get('extra',{}).get('avereth',{})
events=json.load(gzip.open(o/'events.original.json.gz'))
assert [(u['i'],u['events'])for u in events]==[(i,r(i)['events'])for i in range(len(a))if r(i).get('events')]
