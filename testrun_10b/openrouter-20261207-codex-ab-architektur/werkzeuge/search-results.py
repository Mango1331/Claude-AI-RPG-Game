from collections import defaultdict
import csv,json
from pathlib import Path
lab=Path(__file__).resolve().parent.parent; dest=lab/'analysis'/'tables'
def lines(f):return [json.loads(r) for r in Path(f).open() if r.strip()]
out=[]; selected=[]
for g in ['blind-main','blind-opt','blind-visit']:
 d=lab/'analysis'/g
 if not (d/'key.revealed.json').exists():continue
 key=json.loads((d/'key.revealed.json').read_text())
 occ=lines(lab/'analysis'/('results-'+g)/'opportunities.jsonl');op={(r['id'],r['turn']): r for r in occ}
 for a,r in key.items():
  root,=(lab/'runs'/r).glob('20*');m=lines(root/'mechanics.jsonl');dom=lines(root/'domain.jsonl');ss=lines(d/'story'/(a+'.jsonl'));hs=lines(root/'tactics.jsonl')
  for i,t in enumerate(m):
   if not t['search']:continue
   n=i+1;o=op[(r,n)];x=dom[i];state=hs[i]
   for j,c in enumerate(t['search'],1):
    out.append([r,a,n,j,c.get('seq'),c.get('what'),c.get('roll'),c.get('success'),c.get('resumed'),c.get('hunt_population'),c.get('contact'),c.get('found'),t['minutes'],json.dumps(x['searchOutcomes'],ensure_ascii=False),','.join(t['spawned']),','.join(x['availableAttackTargets']),o['grade'],o['evidence']])
   if any(c.get('success') for c in t['search']):
    selected.append(dict(lauf=r,alias=a,eingabe=n,spieler=ss[i]['player'],antwort=ss[i]['prose'],naechste=ss[i+1]['player'] if i+1<len(ss) else None,suche=t['search'],ergebnis=x['searchOutcomes'],minutenImZug=t['minutes'],ort=x['place'],ziele=x['availableAttackTargets'],gegenstandAmBoden=state['ground'],besitz=state['carried'],urteil=o['grade'],begruendung=o['evidence']))
with (dest/'suchwuerfe.tsv').open('w') as f:
 w=csv.writer(f,delimiter='\t',lineterminator='\n');w.writerow('Lauf Alias Eingabe Wurf_im_Zug Schritt Fokus Wurf Erfolg Fortgesetzt Jagdpopulation Kontakt Fund Spielminuten_im_Zug Suchausgang Erzeugte_Entitäten Angriffsziele Zugurteil Begründung'.split());w.writerows(out)
(dest/'erfolgreiche-suchen.jsonl').write_text(''.join(json.dumps(q,ensure_ascii=False)+'\n' for q in selected))
