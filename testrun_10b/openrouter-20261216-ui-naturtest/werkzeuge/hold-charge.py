# Keep the entire maximum cost for the lost response charged against the common cap.
# No generation or individual receipt is inferred from the key delta.
import json,pathlib,time
p=pathlib.Path('account.jsonl')
rows=[json.loads(line) for line in p.read_text().splitlines()]
r=rows[-1]
lock=pathlib.Path('account.jsonl.lock')
assert len(rows)==175 and r['id']==lock.read_text()=='13b41ee7-aae7-48c4-b4e5-b574ad445d69/78/2'
assert r['reserve']==0.2 and json.loads(pathlib.Path('linn.gz.pending').read_text())['pending']['id']==r['id']
assert pathlib.Path('linn.log').read_text().find('aborted due to timeout')>=0
with p.open('a') as f:
 import os
 f.write(json.dumps(dict(id=r['id'],usd=r['reserve'],held=True,reason='missing provider response, maximum permanently withheld',at=int(time.time()*1000)))+'\n')
 f.flush()
 os.fsync(f.fileno())
lock.rename('account.jsonl.linn-withheld')
