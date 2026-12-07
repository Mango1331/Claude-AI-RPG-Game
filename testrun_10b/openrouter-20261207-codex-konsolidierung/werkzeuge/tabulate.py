"""Derived tables. Each run keeps its variant and sample; only comparable saved prefixes contribute to the paired table."""
from pathlib import Path
from collections import Counter,defaultdict
import csv,json,sys,statistics,math
lab=Path(__file__).resolve().parent.parent; dest=lab/'analysis'/'tables';dest.mkdir(exist_ok=True)
def write(name,columns,lines):
 with (dest/(name+'.tsv')).open('w') as f:
  w=csv.writer(f,delimiter='\t',lineterminator='\n');w.writerow(columns)
  for line in lines:
   if len(line)!=len(columns):raise ValueError(f'Falsche Spaltenzahl in {name}')
   w.writerow(line)
def js(f):return json.loads(Path(f).read_text())
def rows(f):return [json.loads(v) for v in Path(f).open() if v.strip()]
groups=sys.argv[1:] or ['blind-main']; byrun=[];perrole=[];byarm=[];pairs=[];exposure=[];fails=[];times=[];hunts=[];visits=[];travel=[];starts={}
for group in groups:
 root=lab/'analysis'/('results-'+group);design=js(root/'design.json');R=js(root/'runs.json');S=js(root/'arms.json');O=rows(root/'opportunities.jsonl');H=rows(root/'hunts.jsonl')
 if design['pairedSeeds'] or len(R)!=4 or len({v['seed'] for v in R.values()})!=4 or len(design['unstarted'])!=4:
  raise ValueError('Die freigegebene Auswertung verlangt vier eigenständige Kampagnen ohne Seedpaar.')
 for rid,v in R.items():
  arm=v['variant'];s=v['sample'];c=v['judgements'];folder,=(lab/'runs'/rid).glob('20*')
  m=js(folder/'metrics.json');ev=js(folder/'evaluation.json');D=rows(folder/'domain.jsonl');M=rows(folder/'mechanics.jsonl');V=js(folder/'visits.json')
  st=js(folder/'campaign-check.json');raw=js(folder/'run.json');starts[rid]=dict(seed=v['seed'],initial=st['initialEvents'],klass=v['class'],paired=raw['setup'].get('pairedStart'),load=st['savedReloadEqual'],revision=st['revisions'])
  byrun.append([group,rid,v['seed'],'begonnen',c['inputs'],c.get('C',0),*[c.get(z,0) for z in ('F','P','L','O','movementIntent','searchIntent','freshSearchRolls','successfulSearches','repeat','lost','false','dep')],m['billed'],s['visible']['median'],s['visible']['p90'],s['usable']['median'],s['usable']['p90'],s['usable']['max'],v['end']['kind'],v['end'].get('why'),'operator_stop'])
  for role,g in v['roles'].items():perrole.append([group,rid,role,*[g.get(z,0) for z in ['successful','non200','repair','recovery','prompt','completion','cached','reasoning','cost','http200','empty','truncated']]])
  for t in s['longest']:times.append([group,rid,t['turn'],t['reply'],t['visible'],t['usable'],t['player']])
  evs=Counter(t for d in D for t in d['eventTypes']);reasons=Counter()
  for d in M:
   for q in d.get('rejections',[]):reasons[q.get('rule','?')]+=1
  records=[e for msg in js(folder/'avereth-events.json') for e in msg['events']];transitions=Counter(e['d'].get('to') for e in records if e['t']=='quest.status')
  exposure.append([rid,c.get('boardShown',0),evs.get('board.failed',0),transitions['active'],transitions['completed'],evs.get('transaction.completed',0),evs.get('encounter.started',0),evs.get('encounter.ended',0),sum(v for k,v in evs.items() if k.startswith('dungeon.')),evs.get('party.member',0),evs.get('skill.learned',0),evs.get('level.up',0),evs.get('stat.assigned',0),sum(reasons.values()),json.dumps(dict(reasons),ensure_ascii=False)])
  for name,z in V['groups'].items():visits.append([group,rid,name,*[z.get(k,0) for k in ('inputs','local','explicit','missing','inferred','sequential','invalid-visit','explicit-passed-visit-check','subject-refused','scene-refused','all-refusals')]])
  for t in rows(folder/'provider-attempts.jsonl'):
   if t['status']!=200:fails.append([group,rid,t['role'],t['turn'],t['status'],t['attempt'],t['error']])
  os=[o for o in O if o['id']==rid];travel.append([group,rid,sum('W'in o['intent'] for o in os),c.get('move_F',0),c.get('move_P',0),c.get('move_L',0),c.get('travelTurns',0),c.get('movementBookedTurns',0),c.get('arrivalEvents',0),c.get('newPlaces',0),c.get('playedMinutes',0)])
 for arm,v in S.items():
  s=v['samples'];c=v['judgements'];g=Counter()
  for role,z in v['roles'].items():g.update({k:n for k,n in z.items() if isinstance(n,(int,float))})
  xs=[o for o in O if o['arm']==arm and o['grade'] in ('F','L','P','O')]
  byarm.append([arm,c['inputs'],len(xs),*[c.get(z,0) for z in ('F','P','L','O','movementIntent','searchIntent','freshSearchRolls','successfulSearches','repeat','lost','false','dep')],g.get('http200',g['successful']),g['non200'],g['repair'],g['recovery'],g['prompt'],g['completion'],g['cached'],g['reasoning'],round(v['cost'],9),s['visible']['n'],s['visible']['median'],s['visible']['p90'],s['usable']['n'],s['usable']['median'],s['usable']['p90'],g['successful'],g['empty'],g['truncated']])
 # The four counterparts did not run. Their measurements do not exist.
 for rid in design['unstarted']:
  byrun.append([group,rid,int(rid.split('-')[1]),'nicht gestartet',*([None]*22),'operator_stop'])
 for h in H:hunts.append([h['id'],h['turn'],h['pregrade'],h['goal'],h['grade'],h['evidence'],len(h['checks']),bool(h.get('quarry')),json.dumps(h.get('quarry',[]),ensure_ascii=False),h['minutes']])
write('kampagnen','Gruppe Lauf Seed Startstatus Eingaben Erstellung Voll Teilweise Verloren Offen Bewegungsabsichten Suchabsichten Suchwürfe Erfolge Korrekturzüge Verlustmarker Falschmarker Folgemarker USD Sichtbar_Median_ms Sichtbar_p90_ms Bedienbar_Median_ms Bedienbar_p90_ms Max_ms Technisches_Ende Technische_Ursache Studienende'.split(),sorted(byrun,key=lambda row:(row[2],row[1])))
write('arme','Stand Eingaben Spielgelegenheiten Voll Teilweise Verloren Offen Bewegungsabsichten Suchabsichten Suchwürfe Erfolge Korrekturzüge Verlustmarker Falschmarker Folgemarker Calls_200 Fehler Repair Recovery Input Output Cache Reasoning USD Narrationen Sichtbar_Median_ms Sichtbar_p90_ms Zeitmessungen Bedienbar_Median_ms Bedienbar_p90_ms Stop_mit_Text Leer_200 Abbruch_Tokenlimit'.split(),byarm)
write('paarpraefixe','Gruppe Seed Lauf Gemeinsame_Länge Ohne_Erstellung Voll Teilweise Verloren Offen Korrekturzüge'.split(),pairs)
write('aufrufe','Gruppe Lauf Rolle Antworten Fehler Repairs Recoveries Input Output Cache Reasoning USD HTTP_200 Leer_200 Abbruch_Tokenlimit'.split(),perrole)
write('lange_zuege','Gruppe Lauf Eingabe Antwort Sichtbar_ms Bedienbar_ms Spieler_ms'.split(),times)
write('exposition','Lauf Brettanzeigen Brettfehler Aufträge_aktiviert Aufträge_abgeschlossen Transaktionen Kämpfe_begonnen Kämpfe_beendet Dungeon_Events party.member skill.learned Stufenanstiege Attributzuweisungen Abgewiesene_Meldungen Gründe'.split(),exposure)
write('besuche','Gruppe Lauf Gruppe_Besuche Eingaben Lokal Explizit Fehlend Abgeleitet Sequenziell Besuchsfehler Besuchscheck_passiert Subjekt_verworfen Szenenkontext_verworfen Alle_Ablehnungen'.split(),visits)
write('providerfehler','Gruppe Lauf Rolle Eingabe HTTP Versuch Fehler'.split(),fails)
write('jagd-kandidaten','Lauf Eingabe Kennung Ziel Urteil Befund Prüfungen Population_aufgelöst Konkrete_Ergebnisse Minuten'.split(),hunts)
write('reise','Gruppe Lauf Selbstgewählte_Wege Voll Teilweise Verloren Technische_Reisezüge Bewegungsbuchungszüge Ankünfte Neue_Orte Gesamtminuten'.split(),travel)
(dest/'starts-und-revisionen.json').write_text(json.dumps(starts,ensure_ascii=False,indent=1)+'\n')
