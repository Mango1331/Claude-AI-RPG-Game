import os,sys,time,json,subprocess,pathlib
home=pathlib.Path(__file__).parent
name,*args=sys.argv[1:]
box=home/name/'box'
def view(previous=None):
 for i in range(1200):
  if (box/'view.json').exists():
   try:v=json.loads((box/'view.json').read_text())
   except FileNotFoundError:continue
   if previous!=v['id']:return v['id'],json.loads(v['request']['messages'][-1]['content'])['screen']
  if (box.parent/'done').exists():sys.exit("Runner ended")
  time.sleep(.15)
 sys.exit('No new view')
id,s=view()
if args and args[0]!='full':
 step,*args=args
 assert str(step)==id.split('/')[1],id
 for a in args:
  cs=[c for c in s['controls'] if not c.get('disabled')]
  if a.startswith('{'):d=json.loads(a)
  elif a.startswith(':'):d=dict(text=a[1:])
  elif a=='STOP':d=dict(stop=True)
  else:
   matches=[c for c in cs if str(c['key'])==a or c['label'].splitlines()[0]==a]
   if len(matches)!=1: print('Unavailable or ambiguous:',a);break
   d=dict(key=matches[0]['key'])
  if 'key' in d:
   assert any(c['key']==d['key'] for c in cs)
   pick=next(c for c in cs if c['key']==d['key'])
   if pick.get('options'):
    if 'value' not in d: print('Select option via integer value',pick);break
    d['value']=int(d['value']);assert 0<=d['value']<len(pick['options'])
  if 'text' in d:assert s['composer'] is not None and 0<len(d['text'])<=160 and not d['text'].strip().startswith('#')
  subprocess.run(['node',home/'choose.mjs',box,id,json.dumps(d)],check=True)
  if d.get('stop'):sys.exit('Stop sent')
  id,s=view(id)
print('S'+id.split('/')[1],(s['chat'][-1][-230:] if s['chat'] else '').replace('\n',' '),s['panel'][-180:].replace('\n',' '))
print(' '.join(str(c['key'])+c['label'].splitlines()[0][:23]+str(c.get('options','')) for c in s['controls'] if not c.get('disabled') and (len(s['controls'])<15 or c['key']>10) and not c['label'].startswith(('Read ＋','Regenerate','Starter ','Tools','Stats and','Toggle classic'))))
