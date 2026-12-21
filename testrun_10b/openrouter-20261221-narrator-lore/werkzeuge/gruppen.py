"""Numerators and denominators from documented movement choices, receipts and the host fold."""
from collections import Counter
import csv,statistics as st,sys,json
from pathlib import Path
from decimal import Decimal
root=Path(sys.argv[1])if len(sys.argv)>1 else Path('auswertung')
def read(name):return list(csv.DictReader((root/(name+'.tsv')).open(),delimiter='\t'))
data={k:read(k) for k in ['wege','antrieb/initiative','antrieb/kaempfe','versand/anfragen','overview','hud-hinweise','actions','orte','extraction']}
pairs={'W3':'Rain Brook','A':'Regen Bach','B':'Shower Ford','C':'Moss River'}
pilots=' '.join(pairs.values())
final='Hazel Cliff Sedge'
allruns=pilots+' '+final+' Heath Grove'
groups={**pairs,'Pilot':pilots,'B-lang':'Hazel','D-lang':'Cliff Sedge','D':'Heath Grove','Alle':allruns}
def stats(names):
 names=names.split()
 def select(key):
    return [r for r in data[key] if r.get('run',r.get('segment'))in names]
 overview=select('overview')
 assert len(overview)==len(names)
 meta={k:sum(int(r[k])for r in overview) for k in ['steps','inputs','uiInputs','textInputs','events','elapsedMinutes','fights','groupFights','kills','xpEarned','searchChecks','guildEvents']}
 actions=Counter(r['kind']for r in select('actions'))
 assert sum(actions.values())==meta['steps']
 ways=[x for x in select('wege')if x['absicht']=='Weg']
 non=[x for x in ways if not x['pulse'].startswith('open.')]
 assert all(len(json.loads(x['starts']or '[]'))==0 or not x['ongoing'] for x in select('antrieb/initiative'))
 inv=select('antrieb/initiative')
 first={(r['run'],r['M']) for r in inv if json.loads(r['firstHere']or '[]')}
 allways={(r['run'],r['M'])for r in ways}
 ordinary={(r['run'],r['M'])for r in non}
 clicked={(r['run'],r['M'])for r in inv if r['kind']in ('click','choose')}
 wayCues=Counter(tag for r in inv if (r['run'],r['M']) in allways for tag in json.loads(r['cues']or '[]'))
 assert meta['inputs']==len(inv)
 fights=select('antrieb/kaempfe')
 assert len(fights)==meta['fights']
 calls=[r for r in select('versand/anfragen')if r['role']!='player']
 assert len(calls)==sum(int(x['calls'])for x in overview)
 narr=[r for r in calls if r['role']=='narrator']
 cues=Counter(k for r in narr for k in json.loads(r['cues']))
 median=lambda a,k:st.median(int(x[k])for x in a)if a else 0
 extract=select('extraction')
 warning=Counter(x['warning']for x in select('hud-hinweise'))
 places=select('orte')
 out=dict(runs=','.join(names),**meta,clicks=actions['click'],choices=actions['choose'],texts=actions['text'],stop=actions['stop'],
    wayUI=len(clicked & allways),noOpenUI=len(clicked & ordinary),noOpenUIFirst=len(clicked & first & ordinary),wayNoNew=wayCues['no_new'],wayWild=wayCues['wild'],
    ways=len(ways),wayMinutes=sum(int(x['minutes'])for x in ways),noOpen=len(non),noOpenMinutes=sum(int(x['minutes'])for x in non),
    noOpenNewPresence=sum(int(x['nNPC'])+int(x['nCreatures'])>0 for x in non),
    noOpenFirstPresence=sum((x['run'],x['M'])in first for x in non),
    noOpenFollow=sum(x['folge']!='-'for x in non),noOpenSearchChecks=sum(int(x['searchChecks'])for x in non),
    noOpenStarts=sum(len(json.loads(x['starts']or '[]'))for x in non),openStarts=sum(len(json.loads(x['starts']or '[]'))for x in ways if x not in non),
    hostileTrigger=sum(x['triggerSide']=='hostile'for x in fights),
    hostileFirst=sum(x['firstAttackSide']=='hostile'for x in fights),pcTrigger=sum(x['triggerSide']=='pc'for x in fights),
    places=len(places),story=sum(x['origin']=='story'for x in places),returns=sum(int(x['returns'])for x in places),
    narrator=len(narr),closedLine=cues['no_new'],exception=cues['exception'],oneGroup=cues['one_group'],wild=cues['wild'],
    medianNarrIn=median(narr,'input'),medianNarrOut=median(narr,'output'),medianNarrMs=median(narr,'ms'),
    takeoverSteps=len(extract),medianTakeoverMs=median(extract,'totalMs'),limitedExtract=sum(x['role']=='extract'and x['finish']=='length'for x in calls),
    incompleteHUD=warning['WORLD TAKEOVER INCOMPLETE'],overreachHUD=warning['OVERREACH'],
    paid=len(calls),usd=f"{sum(Decimal(r['usd'])for r in calls):.9f}")
 return out
rows=[dict(group=k,**stats(ns)) for k,ns in {**groups,**{n:n for n in allruns.split()}}.items()
      if set(ns.split())<=set(x['run']for x in data['overview'])]
with (root/'gruppen.tsv').open('w',newline='')as f:
 w=csv.DictWriter(f,fieldnames=rows[0],delimiter='\t',lineterminator='\n')
 w.writeheader()
 w.writerows(rows)
for r in rows:
 print(r['group'],r['ways'],r['noOpen'],r['noOpenNewPresence'],r['narrator'],r['incompleteHUD'],r['usd'])
