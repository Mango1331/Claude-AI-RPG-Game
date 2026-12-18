"""Career tables on retained and lost paths. From tools/sim: python3 f2/paths.py H_regular H_risk ... > tables.md"""
from collections import Counter,defaultdict
from pathlib import Path
from statistics import mean,median,stdev
from math import sqrt
import gzip,sys,json,hashlib
def read(name):
 d=Path('results/f2')/name
 for line in (d/'SHA256SUMS').read_text().splitlines():
  sha,path=line.split()
  assert sha==hashlib.sha256((d/path).read_bytes()).hexdigest()
 p=json.load(gzip.open(d/'plan.json.gz'))['config']
 assert p['task']=='adventure.run'
 with gzip.open(d/'results.jsonl.gz') as f: rs=[json.loads(line) for line in f]
 assert len(rs)==len(set((r['case'],r['variant'],r['rep']) for r in rs))==json.load(gzip.open(d/'perf.json.gz'))['jobs']
 for r in rs:
  assert r['status']=='ok' and r['gold']==r['start_gold']+sum(r['gold_by'].values())
  r['f']=next((x for x in r['fe']['checkpoints'] if x['level']==15),None)
  r['e']=next((x for x in r['fe']['checkpoints'] if x['level']==29),None)
  r['tag']=r['spec']['label'] if name in ('O_builds','R_ward') else r['case'].split('|')[0]
  r['dead']=int(r['deaths']>0)
 for rr in group(rs,lambda r:(r['case'],r['rep'])).values():
  assert len(rr)==len(p['variants']) and len(set(r['seed'] for r in rr))==1
 return rs
def group(seq,fun):
 d=defaultdict(list)
 for r in seq:d[fun(r)].append(r)
 return d
def ci(h,n):
 if not n:return '–'
 z=1.96;p=h/n;w=1+z*z/n;c=(p+z*z/(2*n))/w;t=z*sqrt(p*(1-p)/n+z*z/(4*n*n))/w
 return f'{h}/{n} [{100*(c-t):.1f}…{100*(c+t):.1f}]'
def q(xs,p):
 a=sorted(xs);x=(len(a)-1)*p;i=int(x);return a[i]+(a[min(i+1,len(a)-1)]-a[i])*(x-i)
def band(xs):
 return '/'.join(f'{q(xs,p):.0f}' for p in [.1,.5,.9]) if xs else '–'
def avg(xs):
 a=list(xs);return '–' if not a else f'{mean(a):.1f}'
def out(*x):print('| '+' | '.join(str(v) for v in x)+' |')
def title(s,cols):
 print('\n### '+s+'\n')
 print('| '+cols+' |');print('|'+'---|'*(1+cols.count('|')))
def stage(r,key,k):return r[key][k]-(r['f'][k] if key=='e' else 0)
def paired(xs):
 if len(xs)<2:return '–'
 m=mean(xs);t=(2.05 if len(xs)<64 else 2)*stdev(xs)/sqrt(len(xs))
 return f'{m:+.1f} [{m-t:+.1f}…{m+t:+.1f}]'
def pack(rs):return group(rs,lambda r:r['variant'])
def byclass(rs):
 for k,g in pack(rs).items():
  yield k,g
  for c,v in group(g,lambda r:r['cls']).items():yield '↳ '+c,v
def chapter(rs,ref=('product','frontier','Grove'),full=True):
 title('Ziel und Verlust','Arm | L15 | L29 | L30+ | mit Tod [95 %] | Tode/Reload | verlorene Eing./Min. gesamt | Abbruchgründe vor Ziel | Verstöße')
 for v,b in byclass(rs):
  early=Counter(r['ended'] for r in b if r['level']<r['spec']['stop_level'])
  out(v,sum(bool(r['f']) for r in b),sum(bool(r['e']) for r in b),sum(r['level']>=30 for r in b),ci(sum(r['dead'] for r in b),len(b)),str(sum(r['deaths'] for r in b))+'/'+str(sum(r['reloads'] for r in b)),str(sum(r['lost_inputs'] for r in b))+'/'+str(sum(r['fe']['lost_minutes'] for r in b)),dict(early),sum(r['violation_count'] for r in b))
 title('Übergänge','Arm | Strecke | n | Eing. Mittel | p10/50/90 | aktive Min. Mittel | p10/50/90 | Warten Mittel | Welt Mittel | verworfene Min. Mittel | Gold p10/50/90')
 for v,b in byclass(rs):
  for key in ['f','e']:
   a=[r for r in b if r[key]]
   if not a:continue
   f=lambda k:[stage(r,key,k) for r in a]
   out(v,key.upper(),len(a),avg(f('inputs')),band(f('inputs')),avg(f('active_minutes')),band(f('active_minutes')),avg(f('idle_minutes')),avg(f('minute')),avg(f('lost_minutes')),band([r[key]['gold'] for r in a]))
 title('Startpaare','Vergleich | Ziel | nur Ref./nur Arm | Tod nur Ref./nur Arm im Gesamtlauf | beide erreicht | Δ Eing. [95 %] | Δ aktiv [95 %] | Δ Warten [95 %]')
 arms=pack(rs)
 for base in ref:
  if base not in arms:continue
  byseed={r['seed']:r for r in arms[base]}
  for v,b in arms.items():
   if v==base:continue
   for key in ['f','e']:
    pairs=[(byseed[r['seed']],r) for r in b]
    either=lambda k:str(sum(bool(a[k]) and not c[k] for a,c in pairs))+'/'+str(sum(not a[k] and bool(c[k]) for a,c in pairs))
    both=[(a,c) for a,c in pairs if a[key] and c[key]]
    if not both:continue
    out(v+' gg. '+base,key.upper(),either(key),either('dead'),len(both),*[paired([stage(c,key,k)-stage(a,key,k) for a,c in both]) for k in ('inputs','active_minutes','idle_minutes')])
 if not full:return
 title('Vertrag nach Stufe beim Aufbruch','Arm | Rang | Art | versucht/gebucht | bezahlt G brutto/netto | Quest-XP | Weg und Arbeit Min. Mittel | häufige gemeldete Fenster | Gildenbeförderungen im Gesamtarm')
 for v,b in pack(rs).items():
  for (ph,k),g in sorted(group([x for r in b for x in r['contract_log']],lambda x:('F' if x['pc_level_start']<15 else 'E' if x['pc_level_start']<30 else 'D',x['source']+' '+x['kind'])).items()):
   done=[x for x in g if not x.get('reverted') and x['outcome']=='done']
   add=lambda f:sum(x.get(f) or 0 for x in done)
   out(v,ph,k,str(len(g))+'/'+str(len(done)),str(add('pay_gross'))+'/'+str(add('pay')),add('xp'),avg(x['minutes'] for x in done),str(Counter(str(x.get('window')) for x in done).most_common(2)),sum(len(r['promotions']) for r in b))
 if rs[0]['contract_log'] and 'route' in rs[0]['contract_log'][0]:
  title('Weg je Auftrag · Gilde','Arm | angekündigter Hinweg | Versuche | bezahlt | Tod | Hinweg real Min. Mittel | Halte | G / XP pro Abgabe | Rückzug oder Abbruch')
  for v,b in pack(rs).items():
   trips=[x for r in b for x in r['contract_log'] if x.get('route',{}).get('planned') is not None and x['source']=='guild']
   for k,g in group(trips,lambda x:'bis 1 h' if x['route']['planned']<=60 else '1–5 h' if x['route']['planned']<=300 else 'über 5 h').items():
    done=[x for x in g if not x.get('reverted') and x['outcome']=='done']
    deaths=sum(x['outcome']=='death' for x in g)
    out(v,k,len(g),len(done),deaths,avg(x['route']['outward'] for x in g if x['route']['outward'] is not None),sum(x['route']['stops'] for x in g),avg(x['pay'] for x in done)+' / '+avg(x['xp'] for x in done),len(g)-len(done)-deaths)
 title('Gefahr pro Begegnung einschließlich Rückspulen','Arm | Rang beim Kontakt | Weg/Ort | n | Sieg/Flucht/Tod | Tränke | rückgängig | höchste Stufe | ab L22')
 for v,b in pack(rs).items():
  for (k,loc),g in sorted(group([x for r in b for x in r['encounters']],lambda x:('F' if (x[4] or 1)<15 else 'E' if x[4]<30 else 'D',x[1])).items()):
   high=[(x[4] or 0)+(x[6] or 0) for x in g]
   out(v,k,loc,len(g),'/'.join(str(sum(x[3]==t for x in g)) for t in ('win','fled','death')),sum(x[8] for x in g),sum(x[5] for x in g),max(high),sum(x>=22 for x in high))
 title('Erworbene Entwicklung bis zum Ende','Arm | Angebote O/R/L | Annahmen | Tausch | ≥1 lokale Wirkung | erstes Motiv (häufigstes) | L erster Erwerb p10/50/90 | PP≥2 Techniken | gelernte/benutzte Techniken | Klassenentwicklungen | E-Teil am Ende | Gold p10/50/90')
 for v,b in byclass(rs):
  offer=[x for r in b for x in r['fe']['passives']]
  first=[next((x for x in r['fe']['passives'] if x['status']=='accepted'),None) for r in b]
  skills=[x for r in b for x in r['fe']['skills']]
  out(v,'/'.join(str(sum(x.get('quality')==t for x in offer)) for t in ['ordinary','rare','legendary']),sum(x['status']=='accepted' for x in offer),sum('lost_level' in x for x in offer),sum(x['causal']>0 for x in offer),Counter(x['name'] for x in first if x).most_common(1),band([x['gained_level'] for x in first if x]),sum(p>=2 for r in b for p in r['skills_end'].values()),str(len(skills))+'/'+str(sum(x['uses']>0 for x in skills)),sum(bool(r['class']) for r in b),sum('E' in r['gear_ranks'] for r in b),band([r['gold'] for r in b]))
 if not any(r.get('trials') for r in rs):return
 forked='trial_start' in rs[0]
 title('Kontrollen ab E-Rückkehr' if forked else 'Kontrollen am Endstand ab L29','Arm | Prüfung | mit Prüfstand | entfallen | begonnen ≥30 | ohne Rast S/F/T | mit Rast S/F/T | Siege nur vorher/nur nachher | Rastminuten Mittel')
 for v,b in byclass(rs):
  for key,g in group([x for r in b if (r.get('trial_start') if forked else r['e']) for x in r.get('trials',[])],lambda x:x['id']).items():
   done=[x for x in g if 'loaded' in x]
   w=lambda x,t:x[t]['outcome']=='win'
   rates=lambda k:'/'.join(str(sum(x[k]['outcome']==t for x in done)) for t in ['win','fled','death'])
   out(v,key,len(g),len(g)-len(done),sum(x['loaded']['pc_level']>=30 for x in done),rates('loaded'),rates('rested'),str(sum(w(x,'loaded') and not w(x,'rested') for x in done))+'/'+str(sum(w(x,'rested') and not w(x,'loaded') for x in done)),avg(x['rested']['rest_minutes'] for x in done))
if __name__=='__main__':
 print('# Laufbahnen · Tabellenanhang\n\nJe Fall und Arm folgen die Klassenzeilen. F endet beim Aufstieg auf 15, E beim Erreichen von 29. Endabrechnung und Anschlussproben enthalten die tatsächliche Abgabe und mögliche Überschreitung. Zeiten sind Weltminuten. Rückgesetzte Eingaben sind enthalten, verworfene Weltzeit ist separat. Wilson für die Einzelquote, annähernde zweiseitige Intervalle für Mittelwerte der Differenzen bei gemeinsamem Ziel. Verschiedene Arme und Profile mit denselben Seeds sind abhängig. PP≥2 zählt Techniken mit Proficiency ab 2. Die Spalte zu lokaler Wirkung zählt Angebote mit mindestens einem nachgewiesenen Beitrag.')
 for name in sys.argv[1:]:
  for key,rs in group(read(name),lambda r:r['tag']).items():
   print('\n## '+name+' · '+key)
   chapter(rs,ref=() if name in ('O_builds','R_ward') else ('product','frontier','Grove'))
