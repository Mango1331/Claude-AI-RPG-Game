from collections import defaultdict
from pathlib import Path
import json,hashlib
lab=Path(__file__).resolve().parent.parent;g=defaultdict(list);runrows=[]
js=lambda f:json.loads(f.read_text())
for f in sorted((lab/'originals').glob('*/manifest.json')):
 m=js(f);rid=m['key'];root,=(lab/'runs'/rid).glob('20*');c=js(root/'campaign-check.json');raw=js(root/'run.json');res=js(root/'metrics.json');ev=js(root/'evaluation.json')
 if m['cohort']!='Vorlauf':
  s=m['seed']; g[(m['cohort'],s)].append((rid,c['initialEvents'],m['persona'],m['hashes']['card'],m['hashes']['lore'],m['hashes']['preset'],m['worldContentTree'],m['ST_commit'],m['model'],m['reasoningEffort'],m['providerOrder'],m['maxInputs'],m['maxMinutes'],m['shareUSD'],m['readPauseMs'],m['hashes']['harness']))
 runrows.append(dict(lauf=rid,serie=m['cohort'],foldFehler=c['foldErrors'],speichernNeuladen=c['savedReloadEqual'],revisionen=c['revisions'],host=res['host'],integritaet=ev.get('integrity'),end=m['end']))
names=['erste_Welt','Spielerprofil','Karte','Lore','Preset','Weltinhalte','ST','Modell','Reasoning','Route','Eingabegrenze','Zeitgrenze','Budget','Lesepause','Runner']
groups=[]
for (co,seed),rr in sorted(g.items()):
 assert len(rr)==2,(co,seed)
 a,b=rr; groups.append(dict(serie=co,seed=seed,laeufe=[a[0],b[0]],identisch={k:a[i]==b[i] for i,k in enumerate(names,1)}))
(lab/'analysis'/'integritaet-und-paarstart.json').write_text(json.dumps(dict(paare=groups,laeufe=runrows),ensure_ascii=False,indent=2)+'\n')
