import os,json,time,sys
m=os.environ['MAIL']
def view(timeout=65):
 end=time.time()+timeout
 while not os.path.exists(m+'.view'):
  if time.time()>end:print('waiting');sys.exit()
  time.sleep(.12)
 return json.load(open(m+'.view'))
def send(a):
 v=view()
 s=v['screen']
 d=a if type(a)==dict else {'key':a} if type(a)==int else {'label':a}
 if 'label' in d:
  label=d.pop('label')
  match=[x for x in s['controls'] if not x.get('disabled') and (x['label'].split('\n')[0]==label or (label.startswith('~') and label[1:].lower() in x['label'].lower()))]
  if len(match)!=1: print('stop',label);return False
  d['key']=match[0]['key']
 if 'key' in d:
  el=next((x for x in s['controls'] if x['key']==d['key'] and not x.get('disabled')),None)
  if not el or el['kind'] in ('choose','fill') and 'value' not in d:print('stop',d);return False
 if 'text' in d and s['composer']==None: print('no text');return False
 with open(m+'.tmp2','w') as f:json.dump(dict(id=v['id'],decision=d),f)
 os.unlink(m+'.view');os.rename(m+'.tmp2',m+'.choice')
 return True
if __name__=='__main__':
 for a in json.loads(sys.argv[1]):
  if not send(a):break
 v=view(int(sys.argv[2]));s=v['screen']
 print(v['id'].split('/')[1],s['panel'][-int(sys.argv[3]):] if int(sys.argv[3]) else '',('TEXT' if s['composer']!=None else ''))
 print(' '.join(str(x['key'])+x['label'].split('\n')[0][:42] for x in s['controls'] if not x.get('disabled') and (x['key']>10 or s['dialog']) and not x['label'].startswith(('Starter ','Letzte Antwort','Historische Kampf','Im Atlas anzeigen','Alaric ·','Kampfplätze','Initiative','Kartenstil','Zoom auf','Verkleinern','Vergrößern','Karte verschieben','Klassene','Sternbild','Herkunft','ATK auf','MATK auf','DEF auf','MDEF auf','Max. ','Animation anhalten','Werkzeuge','Werte und','Lesen ＋','Meldung schließen'))))
 if len(sys.argv)>4:print(s['chat'][-1][-490:])
