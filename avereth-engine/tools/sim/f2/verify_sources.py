"""From the repository root, reconcile all F2 fingerprints with the actual Git blobs.
Matches core/engine.mjs traversal in Linux. No source checkout or run required.
The tool fingerprint covers .mjs/.json/.md. Python reports are pinned by commit.
"""
from pathlib import Path
import gzip, json,subprocess,hashlib
if not __debug__: raise RuntimeError('Assertions required')
sim=Path('avereth-engine/tools/sim')
state={}
files={}
plans=[json.load(gzip.open(p)) for p in (sim/'results/f2').rglob("plan.json.gz")]
assert plans, 'Run from the root of the archive checkout'
for p in plans:
    c=p['commit']
    assert state.setdefault(c,(p['product'],p['tool']))==(p['product'],p['tool'])
    if c in files:continue
    rows=subprocess.check_output(['git','ls-tree','-r','-z',c,'avereth-engine/src','avereth-engine/content',str(sim)])
    buckets=[{}, {}, {}]
    for row in rows.split(b'\0')[:-1]:
        info,k=row.split(b'\t',1)
        path=Path(k.decode()).relative_to('avereth-engine')
        i={'src':0,'content':1,'tools':2}[path.parts[0]]
        if i==2:
            path=path.relative_to('tools/sim')
            if path.suffix not in ('.md','.json','.mjs') or any(j.startswith('.') or j in ('node_modules','sim-out') for j in path.parts):continue
        buckets[i][path]=info.split()[-1]
    files[c]=buckets
blobs={k for group in files.values() for bucket in group for k in bucket.values()}
stream=subprocess.Popen(['git','cat-file','--batch'],stdin=subprocess.PIPE,stdout=subprocess.PIPE)
data={}
for sha in blobs:
    stream.stdin.write(sha+b'\n')
    stream.stdin.flush()
    got,ty,n=stream.stdout.readline().split()
    assert got==sha and ty==b'blob'
    data[sha]=stream.stdout.read(int(n))
    assert stream.stdout.read(1)==b'\n'
stream.stdin.close()
assert stream.wait()==0
def digest(buckets):
    h=hashlib.sha256()
    for b in buckets:
        for path in sorted(b,key=lambda p:p.parts):
            h.update(path.as_posix().encode());h.update(data[b[path]])
    return h.hexdigest()
for c,b in files.items():
    real=(digest(b[:2]),digest(b[2:]))
    assert real==state[c],(c,real,state[c])
print('All',len(plans),'plans, including incomplete, match Git objects. Source commits:',len(state))
