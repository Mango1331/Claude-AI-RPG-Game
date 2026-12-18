"""Career development and cash. Run in tools/sim. Uses recorded transactions only."""
from paths import read,title,out,group,avg,band,pack,ci,Counter
from statistics import median
import sys
def count(xs):return sum(bool(x) for x in xs)
def rng(xs):
 a=list(xs);return band(a)
def triples(*xs):return '/'.join(str(x) for x in xs)
print('# Entwicklung, Gegner und Ausgaben im Holdout\n\nJe Profil alle Starts einschließlich Tod und Abbruch. Die Klassenzeilen sind Teilmengen. Für jede Phase sind nur Figuren mit tatsächlicher Buchung in ihr enthalten. F1 bis L7, F2 von 8 bis 14, E1 von 15 bis 21, E2 ab 22 einschließlich der letzten Buchung beim Überschreiten. Bewegungen und Geld sind im angenommenen Verlauf gemessen. Die Todeszahlen schließen rückgängig gemachte Kämpfe ein. Gesamt-XP und Proficiency sind keine Zahl freier Punkte.\n')
print('P2 und P3 zählen Figuren mit wenigstens einer anfänglichen Technik auf dieser oder höherer Proficiency. Spezial schließt den Grundangriff aus. Die Klassenspalte bezeichnet eine tatsächlich gebuchte Entwicklung. Bei erlernten Techniken und Angeboten zählen die einzelnen Einträge. Ein lokaler Beitrag ist ein geänderter Rechenschritt. Widerstandsaktivierungen und das Ergebnis eines ganzen Kampfes lassen sich daraus nicht vollständig ableiten. Die Geldbereiche stehen für p10/50/90.\n')
for name in sys.argv[1:]:
 rs=read(name)
 print('\n## '+name)
 title('Entwicklung bis zum Ende','Arm | Klasse | n | Klassenentwicklung | P2 / P3 | Spezial P2 / P3 | weitere Techniken gelernt / benutzt / P2 | material gelernt / benutzt | häufigste weitere Technik | Passive O/R/L angenommen | Wirkung / Tausch / abgelehnt | Viererbelegung')
 for tag,b in pack(rs).items():
  for cls,g in [('alle',b),*group(b,lambda x:x['cls']).items()]:
   def rank(r,special):
    return max([0]+[r['skills_end'].get(k,0) for k in r['start']['skills'] if not special or 'basic' not in k])
   learned=[(k,r) for r in g for k in r['fe']['skills']]
   mat=[k for k,r in learned if k['source']=='material']
   acc=[k for r in g for k in r['fe']['passives'] if k['status']=='accepted']
   top=Counter(k['id'] for k,r in learned).most_common(1)
   out(tag,cls,len(g),count(r['class'] for r in g),
       *[triples(*[count(rank(r,s)>=p for r in g) for p in (2,3)]) for s in (False,True)],
       triples(len(learned),count(k['uses'] for k,r in learned),count(r['skills_end'].get(k['id'],0)>=2 for k,r in learned)),
       triples(len(mat),count(k['uses'] for k in mat)),top[0][0]+' × '+str(top[0][1]) if top else '–',
       triples(*[count(k['quality']==q for k in acc) for q in ['ordinary','rare','legendary']]),
       triples(count(k['causal'] for k in acc),count('lost_level' in k for k in acc),count(k['status']=='declined' for r in g for k in r['fe']['passives'])),
       count(sum(k['status']=='accepted' and 'lost_level' not in k for k in r['fe']['passives'])==4 for r in g))
 title('Tatsächliche Quellen','Arm | Phase | n | Kampf- / Quest-XP | Gildenabgaben / Laborabgaben | Minimum unter 10 G | Phase Ende G | Ausrüstung in G brutto | mit Ausrüstungskauf | Ausgaben für Unterricht | Nettozuwachs G')
 for tag,b in pack(rs).items():
  for ph in ('F1','F2','E1','E2'):
   g=[r['fe']['phases'][ph] for r in b if ph in r['fe']['phases']]
   if not g:continue
   def total(k):return sum(x['gold_by'].get(k,0) for x in g)
   out(tag,ph,len(g),triples(*[sum(x['xp_by'].get(k,0) for x in g) for k in ('combat','quest')]),
       triples(*[sum(x[k]['done'] for x in g) for k in ('guild','lab')]),count(x['min_gold']<10 for x in g),
       rng(x['end_gold'] for x in g),-total('gear'),count(x['gold_by'].get('gear',0)<0 for x in g),
       -sum(total(k) for k in ('manual','stone','skill','tuition','lesson','training','study')),rng(x['end_gold']-x['start_gold'] for x in g))
 title('Risiko und Mittel über den vollen Lauf','Arm | Klasse | n | F-Tode | E-Tode | mit F-Tod [95 %] | PULSE passt / Kämpfe | mit E-Teil am Ende | E-Grundwert / E-Effekt mit Beitrag (Figuren) | Gold am Ende')
 for tag,b in pack(rs).items():
  for cls,g in [('alle',b),*group(b,lambda x:x['cls']).items()]:
   def dead(r):return [e for e in r['encounters'] if e[3]=='death']
   def changed(r,k):return any(x.get('rank')=='E' and x['causal'] for x in r['fe'][k])
   out(tag,cls,len(g),count(e[4]<15 for r in g for e in dead(r)),count(15<=e[4]<30 for r in g for e in dead(r)),
       ci(count(any(e[4]<15 for e in dead(r)) for r in g),len(g)),
       triples(*[sum(r['road_pulse'][k] for r in g) for k in ('matched','fights')]),count('E' in r['gear_ranks'] for r in g),
       triples(*[count(changed(r,k) for r in g) for k in ('gear_base','gear')]),rng(r['gold'] for r in g))
