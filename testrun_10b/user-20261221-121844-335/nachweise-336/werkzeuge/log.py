from data import *
import re,ast,statistics,collections
from statistics import median
for f in json.loads((o/'MANIFEST.json').read_text())['files']:
 raw=(o/f['archive']).read_bytes()
 assert hashlib.sha256(raw).hexdigest()==f['archive_sha256']
 assert hashlib.sha256(gzip.decompress(raw) if raw[:2]==b'\x1f\x8b' else raw).hexdigest()==f['decoded_sha256']
assert [(i,r(i)['events'])for i in range(len(a)) if r(i).get('events')]==[(e['i'],e['events'])for e in events]
assert sum(len(e['events'])for e in events)==525
def field(s,indent=6):
 vals=[]
 for hit in re.finditer(r'(?m)^ {%d}content: (.+)'%indent,s):
  val=''
  for l in s[hit.start():].splitlines():
   l=l.strip().removeprefix('content: ')
   more=l.endswith(' +')
   l=l.removesuffix(' +').removesuffix(',')
   assert l[0] in ["'",'"','`'],l[:70]
   val+=ast.literal_eval(l) if l[0]!='`' else ast.literal_eval('"'+l[1:-1].replace('"','\\"')+'"')
   if not more:break
  vals.append(val)
 return vals
def fix(v):
 try:return v.encode('cp850').decode()
 except:return v
requests=[]
for i,chunk in enumerate(log.replace('\r','').split('Chat Completion request: ')[1:]):
 req,res=(chunk.split('Chat Completion response: ')+[''])[:2]
 msgs=list(map(fix,field(req)));roles=re.findall("^      role: '(.*?)'",req,re.M)
 assert len(roles)==len(msgs),(i,len(roles),len(msgs))
 reply=field(res,8)
 usage=[int(t)for t in re.findall(r'    (?:prompt|completion|total)_tokens: (\d+)',res)]
 role='N' if 'AVERETH NARRATOR' in msgs[0] else 'X' if msgs[0].startswith('You read one reply') else 'aux'
 row=dict(role=role,messages=msgs,roles=roles,reply=fix(reply[0]) if reply else None,usage=usage,stream='stream: true' in req,low="reasoning_effort: 'low'" in req)
 requests.append(row)
 print(i,role,len(msgs),sum(map(len,msgs)),usage[:2],len(row['reply'] or ''),msgs[0][:21] if role=='aux' else '')
Path('requests.json').write_text(json.dumps(requests,ensure_ascii=False))
for role in ('N','X'):
 for j,(i,m) in enumerate(zip([i for i in range(66) if 'narration'in r(i)], [m for m in requests if m['role']==role],strict=True)):
  Path(role+str(i)).write_text('\n'.join(m['messages']))
  if m['reply']:Path('ans'+role+str(i)).write_text(m['reply'])
  if role=='N' and m['reply'] and m['reply'].strip()!=a[i]['mes'].strip():print('diff',i,len(a[i]['mes']),len(m['reply']))
