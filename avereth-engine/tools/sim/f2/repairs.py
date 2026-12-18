"""Reconcile repeated technical cases. Results with errors are never included in the decision tables."""
from pathlib import Path
import gzip, json, hashlib
from collections import Counter
import sys
root=Path('results/f2')
def load(p):
 for line in (p/'SHA256SUMS').read_text().splitlines():
  digest,name=line.split()
  assert hashlib.sha256((p/name).read_bytes()).hexdigest()==digest
 def info(file):
  with gzip.open(p/(file+'.json.gz')) as f:return json.load(f)
 perf,plan=info('perf'),info('plan')
 with gzip.open(p/'results.jsonl.gz') as f:
  rows={(r['case'],r['variant'],r['rep']):r for r in map(json.loads,f)}
 assert len(rows)==perf['jobs']
 return plan,perf,rows
extra=0
print('# Getrennte Archive der technischen Wiederholungen\n\n| Reihe | erste Quelle | neue Quelle | Zeilen | Fehler alt / neu | alte gültige Zeilen unverändert | gleiche Endstatus | zusätzliche ms |\n|---|---|---|---:|---|---:|---:|---:|')
for name in sys.argv[1:] or ['V_delve','V_single','V_cautious']:
 a,t,u=load(root/'incomplete'/name)
 b,_,v=load(root/name)
 assert a['config']==b['config'] and a['product']==b['product']
 assert set(u)==set(v)
 pairs=[(u[k],v[k]) for k in u]
 assert all(y['status']=='ok' and (x.get('seed') is None or x['seed']==y['seed']) for x,y in pairs)
 prior=[(x,y) for x,y in pairs if x['status']=='ok']
 same=sum(x==y for x,y in prior)
 ends=sum(x.get('outcome',x.get('ended'))==y.get('outcome',y.get('ended')) for x,y in prior)
 print(f"| {name} | `{a['commit'][:9]}` | `{b['commit'][:9]}` | {len(v)} | {len(u)-len(prior)} / 0 | {same}/{len(prior)} | {ends}/{len(prior)} | {t['ms']} |")
 assert ends==len(prior)
 assert name=='V_delve' or same==len(prior)
 extra+=t['ms']
print(f'\nDie {extra/1000:.3f} Sekunden dieser Erstläufe kommen zum Aufwand der gewerteten Reihen hinzu. Der Vergleich prüft Prüfsummen, Produktfingerabdruck, Konfiguration, identische Schlüssel und Seeds sowie die vollständigen Ergebniszeilen. Die korrigierten Läufe bleiben als eigene Archive mit geändertem Werkzeugfingerabdruck erhalten.')
