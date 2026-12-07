"""Compare two complete modern.mjs request captures, grouped by the exact differing text."""
import collections,difflib,gzip,json,sys
def requests(path):
    with gzip.open(path,'rt') as f:
        return [json.loads(x) for x in f]
old,new = map(requests,sys.argv[1:3])
assert [(x['id'],x['purpose']) for x in old]==[(x['id'],x['purpose']) for x in new]
patterns = collections.defaultdict(list)
for a,b in zip(old,new):
    if a['messages']==b['messages']: continue
    assert len(a['messages'])==len(b['messages'])
    delta=[]
    for i,(l,r) in enumerate(zip(a['messages'],b['messages'])):
        assert {k:v for k,v in l.items() if k!='content'}=={k:v for k,v in r.items() if k!='content'}
        p,q=l['content'].splitlines(keepends=True),r['content'].splitlines(keepends=True)
        for tag,i1,i2,j1,j2 in difflib.SequenceMatcher(None,p,q,autojunk=False).get_opcodes():
            if tag!='equal': delta.append({'message':i,'role':l['role'],'old':''.join(p[i1:i2]),'new':''.join(q[j1:j2])})
    patterns[json.dumps(delta,ensure_ascii=False)].append([a['id'],a['purpose'],b['js_chars']-a['js_chars']])
print(json.dumps({'requests':len(old),'patterns':[{'diff':json.loads(k),'rows':rows} for k,rows in patterns.items()]},ensure_ascii=False,indent=1))
