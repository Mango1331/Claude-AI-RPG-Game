"""Reconcile all Runner archives and emit a linked Markdown index. Run from tools/sim."""
from pathlib import Path
import gzip, json, hashlib, subprocess
from collections import Counter,defaultdict
import sys
sha=lambda f:hashlib.sha256(f.read_bytes()).hexdigest()
url='https://github.com/Mango1331/Claude-AI-RPG-Game'
archives=Path('results/f2')
base='avereth-engine/tools/sim/results/f2/'
ref=sys.argv[1] if len(sys.argv)>1 else subprocess.check_output(['git','rev-parse','HEAD'],text=True).strip()
phases=dict(S='Screening',H='Hauptreihen',O='Optimierung',R='Technische Nachprüfung',V='Bestätigung')
types={'adventure.run':'Karrieren','tactics.fight':'Kämpfe','tactics.chain':'Ketten','f2/critical.mjs#criticalTask':'Kämpfe','f2/delve.mjs#delveTask':'Dungeons'}
tot=Counter()
timing=0
links={}
identities=defaultdict(set)
summaries=[]
for phase,title in phases.items():
 rows=[]
 subtotal=Counter()
 ms=0
 for a in sorted(archives.glob(phase+'_*')):
  if not a.is_dir():continue
  name=a.name
  checks=a/'SHA256SUMS'
  listing=[line.split() for line in checks.read_text().splitlines()]
  assert set(file for _,file in listing)=={p.name for p in a.iterdir() if p!=checks}
  for digest,file in listing:assert sha(a/file)==digest
  def load(file):return json.load(gzip.open(a/(file+'.json.gz')))
  perf=load('perf')
  p=load('plan')
  cfg=p['config']
  src=p['commit']
  assert perf['workers']==cfg['workers']
  jobs=perf['jobs']
  assert jobs==cfg['reps']*len(cfg['variants'])*len(load('cases'))
  n,keys,pair,arms,violations=0,set(),{},set(),0
  with gzip.open(a/'results.jsonl.gz') as f:
   for raw in f:
    r=json.loads(raw)
    assert r['status']=='ok'
    k=(r['case'],r['variant'],r['rep'])
    assert k not in keys
    keys.add(k)
    arms.add(r['variant'])
    i=(r['pair'],r['rep'])
    assert pair.setdefault(i,r['seed'])==r['seed']
    violations+=len(r.get('violations',[]))
    n+=1
  assert n==jobs and len(arms)==len(cfg['variants'])
  ident=phase+':'+name
  for seed in set(pair.values()):identities[seed].add(ident)
  ms+=perf['ms']
  kind=types[cfg['task']]
  subtotal[kind]+=jobs
  links[src]=(p['product'],p['tool'])
  rows.append(f"| [{name}]({url}/tree/{ref}/{base}{name}) | {kind} | {cfg['seed_base']} | {len(pair)} | {len(arms)} | {cfg['reps']} | {jobs} | {violations} | {perf['workers']} | {perf['ms']} | [`{src[:9]}`]({url}/commit/{src}) | `{sha(checks)[:16]}` |")
 if rows:
  summaries.append((title,subtotal,ms,rows))
  tot.update(subtotal)
  timing+=ms
print('# Verzeichnis der Roharchive\n')
print(f'Archivstand [`{ref}`]({url}/tree/{ref}/{base}). Alle dort pro Reihe aufgeführten SHA-256-Werte, Jobzahlen, eindeutigen Zeilen, Status und Startpaarungen wurden geprüft. Jede Zeile ist genau ein Runnerjob. Die getrennten Wirkungsproben am Ende einer Laufbahn erhöhen die Zahl der Einzelkämpfe nicht.\n')
print('| Phase | Kämpfe | Ketten | Dungeonläufe | Karrieren | Runner s |\n|---|---:|---:|---:|---:|---:|')
for title,t,ms,_ in summaries+[('Gesamt',tot,timing,None)]:print(f"| {title} | {t['Kämpfe']} | {t['Ketten']} | {t['Dungeons']} | {t['Karrieren']} | {ms/1000:.3f} |")
print(f"\n{tot['Ketten']+tot['Dungeons']} Mehrfachläufe insgesamt. {timing/3600000:.2f} Stunden gemessene reale Runnerdauer. Das ist die Summe der je Reihe protokollierten Zeiten über alle vier Worker gemeinsam. Andere lokale Arbeit, etwa eine gezielte Testprobe, konnte zeitweise Rechenleistung beanspruchen. Das ist kein CPU-Zeitvergleich. Packen, Git-Vorgänge und nachgelagerte Tests sind nicht eingerechnet.")
overlaps=Counter(tuple(sorted(v)) for v in identities.values() if len(v)>1)
print('\nÜberlappende numerische Startseeds zwischen Reihen, jeweils einmal pro verschiedener Zahl gezählt. Innerhalb von Reihen werden Sets, Eröffnungen und Regelarme mit demselben Start ausdrücklich gepaart.\n')
for vs,n in sorted(overlaps.items()):print('* '+', '.join(vs)+' · '+str(n))
print('\nPaare bezeichnet verschiedene Schlüssel aus Fallfamilie und Wiederholung. Wdh. ist die Wiederholungszahl pro Zelle. Die Verstöße zählen explizite Verletzungen im Feld violations der Laufbahnen bzw. Dungeons. Die übrigen Reihen prüfen auf erfolgreiche Berechnung. Die letzte Spalte zeigt den SHA-256-Präfix der jeweiligen SHA256SUMS. Vollständige Prüfsummen liegen im verlinkten Archiv. Den exakten Varianteninhalt und die Startwerte liefern plan.json.gz sowie results.jsonl.gz.')
for title,t,ms,rows in summaries:
 print('\n## '+title+'\n')
 print('| Reihe | Art | Basis | Paare | Arme | Wdh. | Jobs | Verstöße | Worker | ms | Quelle | Summenliste |\n|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|')
 print(*rows,sep='\n')
print('\n## Quellstände und Fingerabdrücke\n\n| Git | Engine und Inhalt | Werkzeuge |\n|---|---|---|')
for git,(src,tools) in links.items():print(f'| `{git}` | `{src}` | `{tools}` |')
