import gzip,json,sys
for n in sys.argv[1:]:
 s=t=ui=0
 try:
  with gzip.open(n+'/tape.jsonl.gz') as f:
   for row in f:
    d=json.loads(row)
    if d.get('type')=='step':
     s+=1
     t+=len(d['inputs'])
     if 'text' not in d['decision']:ui+=len(d['inputs'])
 except (FileNotFoundError,EOFError, ValueError):pass
 print(n,s,'steps',t,'inputs',ui,'UI')
