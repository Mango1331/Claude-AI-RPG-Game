from pathlib import Path
import collections,json,sys
lab=Path(__file__).resolve().parent.parent;dest=lab/'analysis'/'tables'
def rows(f):return [json.loads(v) for v in f.open() if v.strip()]
groups=sys.argv[1:] or ['blind-main'];out=[];tab=[]
for cohort in groups:
 d=lab/'analysis'/cohort
 if not (d/'state-freeze.sha256').is_file():raise RuntimeError('reviews still open')
 for a,rid in json.loads((d/'key.revealed.json').read_text()).items():
  if not rid.startswith('B'):continue
  folder,=(lab/'runs'/rid).glob('20*');v=json.loads((folder/'visits.json').read_text())
  m={z['turn']:z for z in rows(folder/'mechanics.jsonl')};n=rows(d/'story'/(a+'.jsonl'));g=collections.defaultdict(list)
  for s in v['localRows']:
   if s['stop'] is not None or s['effective'] is not None or s['subjectRefused'] or s['invalidVisit'] or s['rule']=='scene_context' and s['arrives']>=2:g[s['turn']].append(s)
  for i,rs in sorted(g.items()):
   z=m[i];report={s['seq']:s['details'] for s in z['steps']};arr={j:y['at'] for j,y in report.items() if y['type']=='arrive'}
   out.append(dict(id=rid,alias=a,turn=i,source=z['from'],end=z['to'],moves=z['visits'],arrives=arr,player=n[i-1]['player'],story=n[i-1]['prose'],effects=[{**s,'delta':report[s['seq']]} for s in rs]))
   def brief(v):return (v if isinstance(v,str) else json.dumps(v,ensure_ascii=False))[:68]
   selected=[(s['seq'],s['type'],s['stop'],s['effective'],s['rule'],brief(report[s['seq']].get('at') or report[s['seq']].get('holder') or report[s['seq']].get('who') or report[s['seq']].get('s') or report[s['seq']].get('ref') or '')) for s in rs]
   tab.append([rid,i,brief(z['from']),brief(z['to']),'; '.join(str(j)+'='+brief(v) for j,v in arr.items()),json.dumps(selected,ensure_ascii=False)])
dest.mkdir(exist_ok=True)
(dest/'besuchseinzelbelege.jsonl').write_text(''.join(json.dumps(z,ensure_ascii=False)+'\n' for z in out))
(dest/'besuchsmeldungen.tsv').write_text('Lauf\tEingabe\tStart\tEnde\tGemeldete_Ankünfte\tLokal_seq_Typ_stop_effektiv_Ablehnung_Subjekt\n'+''.join('\t'.join(map(str,z))+'\n' for z in tab))
