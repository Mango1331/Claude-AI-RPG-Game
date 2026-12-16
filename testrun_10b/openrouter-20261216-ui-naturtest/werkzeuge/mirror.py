# Keep each physical response outside ST, even if a later call in its step fails.
import time,json,pathlib,os
root=pathlib.Path('spool')
root.mkdir(exist_ok=True)
old={}
while True:
 for n in ('ivo','linn','mara'):
  for ext in ('.last','.choice','.view'):
   p=pathlib.Path(n+ext)
   try:
    stamp=p.stat().st_mtime_ns
    if stamp==old.get(p):continue
    data=p.read_bytes()
    d=json.loads(data)
    if os.environ.get('OPENROUTER_API_KEY','secretnever').encode() in data: raise ValueError('key')
    file=root/(n+'-'+d['id'].replace('/','-')+ext)
    file.write_bytes(data)
    old[p]=stamp
   except (FileNotFoundError,json.JSONDecodeError):pass
 time.sleep(.025)
