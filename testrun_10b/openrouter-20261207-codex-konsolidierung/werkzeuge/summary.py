"""Join the frozen judgements to the identified, separately clocked runs, only after release."""
from collections import Counter,defaultdict
from pathlib import Path
import math,statistics,json,sys,re
from blind_check import verify
lab=Path(__file__).resolve().parent.parent;group=lab/'analysis'/sys.argv[1]
def js(p):return json.loads(p.read_text())
def rows(p):return [json.loads(s) for s in p.open() if s.strip()]
def output(p,v):p.write_text(json.dumps(v,ensure_ascii=False,indent=1)+'\n')
def dist(xs):
 a=sorted(x for x in xs if x is not None)
 return {'n':len(a),'median':statistics.median(a) if a else None,'p90':a[math.ceil(.9*len(a))-1] if a else None,'max':max(a,default=None)}
def inputs(alias,phase):
 return {int(fields[0]):fields[1:] for f in sorted((group/phase).glob(alias+'-*.tsv')) for line in f.read_text().splitlines() if (fields:=line.split('\t')) and len(fields)>1}
if not all((group/name).is_file() for name in ('story-freeze.sha256','state-freeze.sha256')):raise SystemExit('Entblindung steht aus.')
complete=verify(group)
key=js(group/'key.private.json')
planned=set(js(lab/'meter'/'budget.json')['shares'])
manifests={p.parent.name:js(p) for p in (lab/'originals').glob('*/manifest.json') if js(p).get('cohort')=='Hauptvergleich'}
if set(key.values())!=planned or len(planned)!=8 or len(key)!=8 or not set(complete)<=set(key):raise SystemExit('Zuteilung und Studienplan stimmen nicht überein.')
played={key[a] for a in complete}
if played!=set(manifests) or len({manifests[k]['seed'] for k in played})!=4 or len({manifests[k]['variant'] for k in played})!=2:
 raise SystemExit('Gesicherte Studienmanifeste widersprechen dem gestoppten Design.')
if not (lab/'logs/operator-stop').is_file():raise SystemExit('Dokumentierter Operator-Stopp fehlt.')
unplayed=sorted(planned-played)
design={'planned':len(planned),'started':len(played),'unstarted':unplayed,'pairedSeeds':[],'stop':'operator_stop'}
dst=lab/'analysis'/('results-'+group.name);dst.mkdir(exist_ok=True)
cor={}
for f in group.glob('gegenrevision*.tsv'):
 for line in f.read_text().splitlines()[1:]:
  a,t,old,new,why=line.split('\t',4);cor[(a,int(t))]=(old,new,why)
collected={};opps=[];periods=defaultdict(list);counts=defaultdict(Counter);roleData=defaultdict(lambda:defaultdict(Counter));stepData=defaultdict(lambda:defaultdict(Counter)); hunt=[]
for a in sorted(complete):
 rid=key[a]
 arm=rid.split('-')[0];run,=(lab/'runs'/rid).glob('20*');m=js(run/'metrics.json');ev=js(run/'evaluation.json');v=js(run/'visits.json');checks=js(run/'campaign-check.json')
 h=rows(run/'affordances.jsonl');tech=rows(run/'mechanics.jsonl');details=rows(run/'domain.jsonl');tac=rows(run/'tactics.jsonl');story=rows(group/'story'/(a+'.jsonl'));N=m['inputs']
 if not (N==complete[a]==manifests[rid]['inputs']==len(story)==len(tech)==len(details)):raise ValueError('Bewertungen, Manifest und Spielaufzeichnungen haben verschiedene Längen.')
 n1=inputs(a,'lesung1');n2=inputs(a,'lesung2');c=Counter(inputs=N,players=N);assert set(n1)==set(n2)==set(range(1,N+1))
 for i in range(1,N+1):
  typ,goal=n1[i];grade,flags,evidence=n2[i];z=i-1
  if (a,i) in cor:
   old,new,why=cor[a,i];assert grade==old
   if old!=new:
    grade=new
    if new=='F':flags='-'
   evidence+=' Gegenrevision: '+why
  c[grade]+=1
  if 'W' in typ:c['movementIntent']+=1;c['move_'+grade]+=1
  if 'S' in typ:c['searchIntent']+=1
  if 'K' in typ:c['interactionIntent']+=1
  if 'H' in typ:c['huntIntent']+=1
  if '?' in typ:c['unclearHunt']+=1
  for k in ('lost','false','repeat','dep'):
   if k+':' in flags:c[k]+=1
  d=details[z];te=tech[z];track=te['search'];c['playedMinutes']+=te['minutes'];c['newPlaces']+=len(d['madePlaces'])
  if d['money']:c['turnsMoney']+=1
  if any(k=='transaction.completed' for k in d['eventTypes']):c['transactionTurns']+=1
  if any(k in d['eventTypes'] for k in ('party.member','party.joined','party.left')):c['partyChanges']+=1
  if any(k.startswith('dungeon.') for k in d['eventTypes']):c['dungeonEventTurns']+=1
  if any(k.startswith('combat.') for k in d['eventTypes']):c['combatEventTurns']+=1
  if 'board.shown' in d['eventTypes']:c['boardShown']+=1
  if 'board.failed' in d['eventTypes']:c['boardFailed']+=1
  if 'deed' in d['eventTypes']:c['deedEvents']+=1
  if te['travelTurn']:c['travelTurns']+=1
  if te['visits']:c['movementBookedTurns']+=1
  c['arrivalEvents']+=len(te['visits'])
  for item in track:
   if item.get('resumed') is not None:c['resumed']+=1
   else:c['freshSearchRolls']+=1;c['successfulSearches']+=int(item['success'])
   if item.get('hunt_population'):c['deterministicChecks']+=1;c['deterministicSuccesses']+=int(item['success'])
   if item.get('contact') and item['contact'] in te['spawned'] and item['contact'] in te['playerEntered']:c['securedContacts']+=1
  c['openSearchOutcomes']+=sum(bool(s.get('open')) for s in d['searchOutcomes'])
  c['searchesWithNamedFind']+=sum(bool(s.get('found')) for s in track)
  opps.append(dict(arm=arm,id=rid,turn=i,intent=typ,goal=goal,grade=grade,markers=flags,evidence=evidence,visited=d['place'],createdPlaces=d['madePlaces'],search=track,minutes=te['minutes']))
  if any(k in typ for k in ('H','?','J')) or d.get('quarryCases') or any(x.get('hunt_population') for x in track):
   hunt.append(dict(arm=arm,id=rid,turn=i,pregrade=typ,goal=goal,grade=grade,evidence=evidence,plan=d['planner'],before=te['from'],after=te['to'],hunts=d['huntBefore'],population=d['populationBefore'],checks=track,quarry=d.get('quarryCases',[]),records=d['searchRows'],outcomes=d['searchOutcomes'],spawned=te['spawned'],targets=d['availableAttackTargets'],minutes=te['minutes']))
 for k,sub in v['groups'].items():stepData[arm][k].update(sub)
 for k,sub in m['roles'].items():
  roleData[arm][k].update({field:num for field,num in sub.items() if isinstance(num,(int,float))})
 periods[arm].extend(m['times']);counts[arm].update(c)
 collected[rid]={'seed':m['seed'],'variant':arm,'judgements':c,'roles':m['roles'],'cost':m['billed'],'sample':m['sample'],'end':m['end'],'operatorStop':True,'class':ev.get('character'),'integrity':ev.get('integrity'),'fullFold':checks,'dungeon':ev.get('dungeon'),'coverage':ev.get('coverage'),'host':m['host'],'visits':v['groups']}
arms={}
for arm,c in counts.items():
 t=periods[arm];r=roleData[arm]
 arms[arm]={'judgements':c,'roles':r,'visits':stepData[arm],'cost':sum(g['cost'] for g in r.values()),'samples':{'visible':dist(v['visible'] for v in t if v['reply']=='narrator'),'usable':dist(v['usable'] for v in t),'narratorUsable':dist(v['usable'] for v in t if v['reply']=='narrator'),'player':dist(v['player'] for v in t)}}
output(dst/'design.json',design);output(dst/'runs.json',collected);output(dst/'arms.json',arms)
for name,vs in [('opportunities',opps),('hunts',hunt)]:(dst/(name+'.jsonl')).write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in vs))
