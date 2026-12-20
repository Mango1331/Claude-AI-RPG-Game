"""Combine authoritative tapes and separate completed charges on interrupted turns.
Run from an archive directory with kampagnen/ and auswertung/ subdirectories."""
import collections as C, csv, gzip, json, statistics, datetime, pathlib, os
from decimal import Decimal
P=pathlib.Path
def load(f): return json.loads(P(f).read_text())
def rows(f): return list(csv.DictReader(open(f),delimiter='\t'))
def dump(f,obj): P(f).write_text(json.dumps(obj,ensure_ascii=False,indent=1)+'\n')
def table(f,seq):
 with open(f,'w') as stream:
  w=csv.DictWriter(stream,fieldnames=list(seq[0]),delimiter='\t',lineterminator='\n');w.writeheader();w.writerows(seq)
def timings(times):
 if not times:return {}
 vals=sorted(times)
 return dict(n=len(vals),median_s=round(statistics.median(vals)/1000,2),p90_s=round(vals[int(.9*(len(vals)-1))]/1000,2),max_s=round(max(vals)/1000,2))
allCalls=[];summary={};seen=set()
for n,parts in load('segments.json').items():
 out=P('auswertung')/n;d=P('kampagnen')/n
 charges=[];steps=[];unsettled=[];issues=[];maps={0:'0'};cuts=[];checks=[]
 def charge(s,role,c):
  g=c['generation'];assert g and g not in seen;seen.add(g)
  charges.append(dict(profile=n,S=s,role=role,generation=g,provider=c.get('servedBy',''),model=c.get('model',''),finish=c.get('finish',''),ms=c.get('ms',''),input=c.get('input',''),output=c.get('output',''),tokens=c['tokens'],usd='%.9f'%c['usd']))
 def decision(s,ms,kind,label,value,inputs,decision_ms,roles):
  steps.append(dict(S=s,M=','.join(map(str,inputs)),kind=kind,label=str(label).replace('\n',' '),value=value,roles=','.join(roles),ms=ms,decision_ms=decision_ms,wait_ms=ms-decision_ms if ms else None))
  for i in inputs:maps[i]=s;maps[i+1]=s
 for j,part in enumerate(parts):
  prefix='ABCDEFGHIJK'[j]
  with gzip.open(d/(part+'.jsonl.gz')) as f:
   head=json.loads(next(f));records=[json.loads(line) for line in f]
  ss=[r for r in records if r['type']=='step']
  audit=load(d/(part+'.audit.json'))
  checks.append(dict(segment=prefix,file=part,steps=len(ss),inputs=audit['report']['inputs'],end=audit['report']['complete'],raw=audit['rawLength'],prefixMatches=audit['prefixMatches'],engine=audit.get('engineError','OK')))
  for x in audit['report']['issues']:issues.append({'S':prefix+str(x['step']),'reasons':','.join(x['reasons'])})
  for i,r in enumerate(ss,1):
   s=prefix+str(i);a=r['action'];c=r['calls']
   assert c[0]['role']=='player' and c[0]['model']=='local/codex' and not c[0]['response']['usd'] and not c[0]['response']['tokens']
   decision(s,r['ms'],a['kind'],a.get('label',a.get('text',''))+((' → '+a['next']['label']) if 'next' in a else ''),r['decision'].get('value'),r['inputs'],c[0]['response']['ms'],[v['role'] for v in c[1:]])
   for v in c[1:]:charge(s,v['role'],v['response'])
  pending=d/(part+'.jsonl.gz.pending')
  if pending.exists():
   x=load(pending);s=prefix+str(len(ss)+1)
   for c in x['charged']:
    if c['role']!='player':charge(s,c['role'],c)
   unsettled.append(dict(S=s,id=x['pending']['id'],role=x['pending']['role'],reserved=x['pending']['reserved']['usdPerCall']))
   if audit['rawLength']>audit['prefixMessages']:
    ix=audit['prefixMessages']
    with gzip.open(d/(part+'.chat.jsonl.gz')) as f:msg=json.loads(f.readlines()[ix+1])
    assert msg['is_user']
    decision(s,None,'ui*' if msg['extra'].get('avereth_action_input') else 'text*',msg['mes'],None,[ix],None,[c['role'] for c in x['charged'][1:]]+['interrupted'])
   if j+1<len(parts) and (d/(parts[j+1]+'.opened.json.gz')).exists():
    op=json.load(gzip.open(d/(parts[j+1]+'.opened.json.gz')))
    for c in op['calls']:charge(s+'R',c['role'],c['response'])
  cuts.append(len(steps))
 for k in ['history','route','places','actors']:
  data=rows(out/(k+'.tsv'))
  for r in data:r['S']=maps.get(int(r['M']),'?')
  table(out/(k+'.tsv'),data)
 table(out/'steps.tsv',steps);table(out/'calls.tsv',charges)
 if issues:table(out/'issues.tsv',issues)
 hist=rows(out/'history.tsv');pl=rows(out/'places.tsv');route=rows(out/'route.tsv')
 acts=[r for r in steps if r['M']]
 user=[r for r in hist if r['user']=='1']
 assert len(acts)==len(user) and [r['S'] for r in acts]==[r['S'] for r in user]
 assert all(r['S']!='?' for r in hist)
 def places(kind):return [r for r in pl if r['source']==kind and r['visits']]
 def times(sub):return {key:timings([x['wait_ms'] for x in sub if x['wait_ms'] and ('model' if x['roles'] else 'local' if x['M'] else 'nav')==key])for key in ['model','local','nav']}
 def byrole(sub):return dict(calls=len(sub),tokens=sum(x['tokens'] for x in sub),usd=round(sum(float(x['usd']) for x in sub),9))
 roles={k:byrole([r for r in charges if r['role']==k])for k in sorted(set(r['role'] for r in charges))}
 allCalls.extend(charges)
 final=load(out/'summary.json')
 stats=dict(segments=checks,actions=len(steps),inputs=len(acts),types=dict(C.Counter(r['kind']for r in acts)),**byrole(charges),roles=roles,reservations=unsettled,recordedSeconds=round(sum(x['ms'] or 0 for x in steps)/1000,2),wait=times(steps),first50=times(steps[:50]),last50=times(steps[-50:]),events=final['eventTotal'],messages=final['messages'],prefixIssues=len(final['issuesByPrefix']),issueSteps=len(issues),findings=dict(C.Counter(k for x in issues for k in x['reasons'].split(','))),visits=len(route),unique=len(set(x['id']for x in route)),visitedBySource=dict(C.Counter(x['source']for x in pl if x['visits'])),narrated=len([x for x in pl if x['source']=='reply']),narratedRevisits=[r['name'] for r in places('reply') if ',' in r['visits']],realDungeons=[r['name']for r in pl if r['visits'] and r['dungeon']=='true'],realms=sorted(set(r['realm'] for r in route)),clock=final['clock'],pc=final['pc']['sheet'])
 summary[n]=stats;dump(out/'stats.json',stats)
 print(n,{k:stats[k] for k in ['inputs','types','usd','messages','visits','visitedBySource','findings']})
table('auswertung/ledger.tsv',allCalls)
total=round(sum(r['usd']for r in summary.values()),9);held=round(sum(u['reserved']for r in summary.values()for u in r['reservations']),9)
assert total+held<=2
dump('KOSTEN.json',dict(knownUsd=total,reservesUsd=held,upperUSD=round(total+held,9),calls=len(allCalls),perCampaign={n:{k:r[k] for k in ['calls','tokens','usd','roles','reservations']}for n,r in summary.items()}))
