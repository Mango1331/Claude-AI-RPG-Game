from pathlib import Path
import gzip,os,re
hits=[]
for f in Path('.').rglob('*'):
 if f.is_file():
  raw=f.read_bytes()
  if raw[:2]==b'\x1f\x8b':raw=gzip.decompress(raw)
  if os.environ.get('OPENROUTER_API_KEY','nonexistent_zero').encode() in raw or re.search(rb'sk-or-v1-[0-9a-zA-Z]{8,}|Bearer [a-zA-Z0-9._-]{16,}|-----BEGIN (RSA |OPENSSH )?PRIVATE KEY-----',raw):hits.append(str(f))
print('suspect:',hits)
