"""Use only combat starts still in E. Pair within class, same planned seed and earned path."""
from paths import read,title,out,group,avg,ci,band,paired
from collections import Counter
import sys
print('# Späte Kämpfe auf erworbenem Stand\n')
print('Jede Spalte zu Effekten zählt Kämpfe mit mindestens einem lokal nachgewiesenen Beitrag. Jede Prüfkopie verwendet ihr damaliges Inventar. Spätere Käufe können nicht hineinreichen. Die Spanne beim Sieganteil ist Wilson 95 %. Nur Starts in E zählen in den Kampfspalten. Kein Nachfüllen vor der Probe. Quellen von Einsätzen sind die ausgeführten Techniken. Ein Einsatz allein belegt noch keine Wirkung.\n')
def trials(r):return {t['id']:t for t in r['trials']}
def check(x):
 if not x:return False
 assert x['loaded']['pc_level']==x['rested']['pc_level']
 return x['loaded']['pc_level']<30
def elig(t):
 return 'loaded' in t and check(t)
def w(t,mode):return t[mode]['outcome']=='win'
def paid(x):
 return [k for k in x['strikes']['skills'] if k.startswith('dyn.')]
def count(seq):return sum(bool(x) for x in seq)
def source(xs,k,test):
 return count(any(test(e) for e in x['effects'][k]) for x in xs if x.get('effects'))
for name in sys.argv[1:]:
 rs=read(name)
 print('\n## '+name)
 tags=group(rs,lambda r:r['tag'] if name=='O_builds' else r['variant'])
 keys=list(trials(rs[0]))
 title('Prüfstand vor dem ersten Kampf','Arm | Klasse | E-Kopie / Starts | L p10/50/90 | Tränke p10/50/90 | Gold p10/50/90 | E-Kopie fehlt / Vorlast gescheitert / danach ab 30 (je Prüfung)')
 for label,rows in tags.items():
  for cls,b in group(rows,lambda r:r['cls']).items():
   states=[r['trial_start'] for r in b if r['trial_start']]
   assert all(24<=s['level']<30 for s in states)
   cells=[]
   for k in keys:
    a=[trials(r)[k] for r in b]
    cells.append(k+' '+str(len(b)-len(states))+'/'+str(count('preload' in x and not 'loaded' in x for x in a))+'/'+str(count('loaded' in x and not elig(x) for x in a)))
   out(label,cls,str(len(states))+'/'+str(len(b)),*[band([s[k] for s in states]) for k in ('level','potions','gold')],', '.join(cells))
 for cls,rows in group(rs,lambda r:r['cls']).items():
  arms=group(rows,lambda r:r['tag'] if name=='O_builds' else r['variant'])
  title(cls+' · Vergleich nach Gegnerrolle','Arm | Gruppe | Siege vor Rast [95 %] | Flucht/Tod | HP nachher Ø alle | E-Basis / E-Zusatzeffekt / Passiv wirksam | dynam. Offensivtechnik | Rast Min. Ø | S/F/T nach Rast | Sieg nur davor / nur danach')
  seen={}
  for tag,b in arms.items():
   seen[tag]={}
   for k in keys:
    pool={(r['seed'],r['rep']):trials(r)[k] for r in b}
    assert len(pool)==len(b)
    seq=[x for x in pool.values() if elig(x)]
    seen[tag][k]=pool
    if not seq:continue
    s=[x['loaded'] for x in seq]
    rates=lambda mode,values:'/'.join(str(count(x[mode]['outcome']==z for x in seq)) for z in values)
    fx=lambda k:source(s,k,lambda x:x.get('rank')=='E' and x['causal'])
    out(tag,k,ci(count(w(x,'loaded') for x in seq),len(seq)),rates('loaded',['fled','death']),avg(x['hp_after'] for x in s),
        str(fx('gear_base'))+'/'+str(fx('gear'))+'/'+str(source(s,'passives',lambda x:x['causal'])),count(paid(x) for x in s),avg(x['rested']['rest_minutes'] for x in seq),rates('rested',['win','fled','death']),
        str(count(w(x,'loaded') and not w(x,'rested') for x in seq))+'/'+str(count(not w(x,'loaded') and w(x,'rested') for x in seq)))
  comparisons=([('plain','master'),('stone','hybrid'),('old','stone'),('stone','reader'),('master','hybrid')] if name=='O_builds' else [('product','Faehrte'),('frontier','Faehrte')])
  title(cls+' · Gemeinsame E-Starts','A → B | Lage | beide E / geplant | ohne Rast nur A / nur B | Δ Sieg in Punkten [95 %] | mit Rast nur A / nur B | Δ Sieg in Punkten [95 %]')
  for a,b in comparisons:
   for k in keys:
    u,v=seen[a][k],seen[b][k]
    assert set(u)==set(v)
    joint=[(x,v[j]) for j,x in u.items() if elig(x) and elig(v[j])]
    def gap(mode):
     d=[100*(int(w(y,mode))-int(w(x,mode))) for x,y in joint]
     return str(d.count(-100))+'/'+str(d.count(100)),paired(d) if any(d) else 'kein Wechsel'
    out(a+' → '+b,k,str(len(joint))+'/'+str(len(u)),*gap('loaded'),*gap('rested'))
print('\nΔ aus gepaarten Indikatoren mit t-Näherung wie in den Laufbahntabellen. Bei wenigen Wechseln haben die Rohzahlen Vorrang. Kein Wechsel in einer endlichen Stichprobe beweist keine Gleichwertigkeit. Rollen und Rast im selben Lauf teilen den Ausgangszustand. Nur die geplanten Arme vergleichen. Die Bedingungen des Erwerbs, die Auswahl überlebender Figuren und der vor der Prüfung erreichte Level können sich zwischen den Armen unterscheiden.')
