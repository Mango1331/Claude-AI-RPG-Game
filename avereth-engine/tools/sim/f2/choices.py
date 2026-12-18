"""Secondary paired contrasts for the confirmatory cohorts."""
from paths import read,title,out,group,pack,avg,paired
from collections import Counter
import sys
def diff(a,b):
 d={(x['seed'],x['cls']):x for x in a}
 assert len(d)==len(a)==len(b)
 return [(d[y['seed'],y['cls']],y) for y in b]
def display(tag,rows):
 print('\n## '+tag)
 title('Verlauf je Option','Wahl | Klasse | n | L15 / L29 | Tod Figuren / Tode | Versuche Gilde / Labor | Gold Gilde brutto / netto | persönliche Gilden-XP | bis L15 Eing. / aktiv / warten | L am Ende Ø | Angeb./Annahme/Beitrag/Tausch')
 for v,b in rows.items():
  for c,g in [('alle',b),*group(b,lambda x:x['cls']).items()]:
   t=[x for r in g for x in r['contract_log'] if x['source']=='guild' and not x.get('reverted') and x['outcome']=='done']
   p=[x for r in g for x in r['fe']['passives']]
   net=lambda k:str(sum(x[k+'_gross'] for x in t))+'/'+str(sum(x[k] for x in t))
   out(v,c,len(g),str(sum(bool(r['f']) for r in g))+'/'+str(sum(bool(r['e']) for r in g)),
       str(sum(r['dead'] for r in g))+'/'+str(sum(r['deaths'] for r in g)),
       '/'.join(str(sum(x['source']==j for r in g for x in r['contract_log'])) for j in ('guild','lab')),
       net('pay'),sum(x['xp'] for x in t),' / '.join(avg(r['f'][k] for r in g if r['f']) for k in ('inputs','active_minutes','idle_minutes')),
       avg(r['level'] for r in g),
       '/'.join(str(x) for x in (len(p),sum(x['status']=='accepted' for x in p),sum(x['causal']>0 for x in p),sum('lost_level' in x for x in p))))
 title('Vergleich am gemeinsamen Start','A → B | Ziel | nur A / nur B | Tod nur A / B | beide / geplant | Δ Eing. [95 %] | Δ aktiv [95 %] | Δ Warten [95 %] | Δ Gold [95 %]')
 root=list(rows)[0]
 for key in list(rows)[1:]:
  pairs=diff(rows[root],rows[key])
  for level in sorted({15,min(pairs[0][0]['spec']['stop_level'],29)}):
   def match(r):return next((i for i in r['fe']['checkpoints'] if i['level']==level),None)
   m=[(match(x),match(y)) for x,y in pairs]
   both=[(x,y) for x,y in m if x and y]
   if not both:continue
   def only(b):return str(sum(bool(x) and not y for x,y in b))+'/'+str(sum(bool(y) and not x for x,y in b))
   out(root+' → '+key,level,only(m),only([(x['dead'],y['dead']) for x,y in pairs]),str(len(both))+'/'+str(len(m)),
       *[paired([y[k]-x[k] for x,y in both]) for k in ('inputs','active_minutes','idle_minutes','gold')])
print('# Nebenvergleiche der Schlussprüfung\n\nJeweils die drei gleich häufigen Klassen. Die Gildenabrechnung nennt Gruppengold vor Aufteilung, persönlichen Anteil und persönlich gebuchte Quest-XP, auch bei vorzeitigem Ende. Für echte Gildenaufträge gibt das Archiv keine Gesamt-XP der Gruppe aus. Abgaben mit geteiltem Gold sind am positiven Unterschied zwischen Brutto- und Nettogold erkennbar. Versuche umfassen auch zurückgesetzte Wege. Die Übergangswerte sind kumulativ seit L1 und nur über gemeinsam erreichte Ziele gepaart. Zählt ein Nebenprofil nur bis 15 oder 24, sind 29 und der tatsächliche Endlevel gemeinsam zu lesen. Die Ablehnungsgruppe bleibt das Gegenstück zu allen drei Auswahlrichtungen.\n')
solo=pack([r for r in read('V_regular') if r['rep']<32])
party=pack(read('V_party'))
for name,rows in solo.items():display(name+' · Sofortkauf und Begleiter',{'solo':rows,'gruppe1':party[name]})
for name,labels in [('V_reserve',['wait','lab']),('V_choices',['decline','offensive','mixed','defensive'])]:
 arms=group(read(name),lambda r:r['tag'])
 display(name,{k:arms[k] for k in labels})
print('\n## Einsatzlog und tatsächliche Zahlungen')
title('Persönliche und geteilte Auszahlung bei der Gruppenstrategie','Arm | Gildenabgaben | davon mit Teilung | Gold brutto | persönliches Gold | persönliche Quest-XP')
for name,b in party.items():
 t=[x for r in b for x in r['contract_log'] if x['source']=='guild' and not x.get('reverted') and x['outcome']=='done']
 assert all(x['pay_gross']>=x['pay']>0 for x in t)
 out(name,len(t),sum(x['pay_gross']>x['pay'] for x in t),*[sum(x[k] for x in t) for k in ('pay_gross','pay','xp')])
title('Anfänger bis zum ersten Tod','Arm | n | abgeschlossen bei Versuch 1 | F-Tode | davon am Zielort | davon Jagden | davon L1 bis L3 | davon stärkere Gegner | Abstand ≥4 | häufigste Aushänge bei Tod in F')
novice=pack(read('V_novice'))
for name,b in novice.items():
 assert all(not r['gear_gold'] for r in b)
 t=[r for r in b if r['dead']]
 assert all(r['first_death']['attempt']==r['contract_log'][-1]['n'] and r['deaths']==1 and r['gear_gold']==0 for r in t)
 f=[r for r in t if not r['f']]
 out(name,len(b),sum(r['contract_log'][0]['outcome']=='done' for r in b),len(f),sum(r['first_death']['where']=='site' for r in f),
     sum(r['contract_log'][-1]['kind']=='hunt' for r in f),sum(r['first_death']['pc_level']<=3 for r in f),
     sum(r['first_death']['gap']>0 for r in f),sum(r['first_death']['gap']>=4 for r in f),', '.join(k+' × '+str(n) for k,n in Counter(r['contract_log'][-1]['species'] for r in f).most_common(5)))
title('Getrennte Herkunft bei freiem Laborersatz','Wahl | Herkunft | n mit mindestens einem Versuch | Versuche | Abgaben | Gold persönlich | XP persönlich')
for name,b in group(read('V_reserve'),lambda r:r['tag']).items():
 for source in ('guild','lab'):
  seen=[r for r in b if any(x['source']==source for x in r['contract_log'])]
  t=[x for r in b for x in r['contract_log'] if x['source']==source]
  done=[x for x in t if not x.get('reverted') and x['outcome']=='done']
  out(name,source,len(seen),len(t),len(done),sum(x['pay'] for x in done),sum(x['xp'] for x in done))

title('Anfänger im Paarvergleich','Bezugsarm | Ziel | nur Referenz / nur Fährte | Δ Fährte in Prozentpunkten [ca. 95 %]')
for name in ['product','frontier']:
 pairs=diff(novice[name],novice['Faehrte'])
 for key,l in [('f',15),('e',29)]:
  delta=[100*(int(bool(b[key]))-int(bool(a[key]))) for a,b in pairs]
  out(name,l,str(delta.count(-100))+'/'+str(delta.count(100)),paired(delta))
arms=group(read('V_choices'),lambda r:r['tag'])
title('Passivwahl relativ zur gemischten Wahl bis 24','Alternative | Paare | andere Entscheidungen oder Angebote | verändertes Auftragslog | veränderte Begegnungen | andere Zahl Tode | vier Plätze am Ende')
for name in ['offensive','defensive','decline']:
 pairs=diff(arms['mixed'],arms[name])
 changed=lambda key:sum(a[key]!=b[key] for a,b in pairs)
 out(name,len(pairs),sum(a['fe']['passives']!=b['fe']['passives'] for a,b in pairs),
     changed('contract_log'),changed('encounters'),changed('deaths'),
     sum(sum(x['status']=='accepted' and 'lost_level' not in x for x in b['fe']['passives'])==4 for a,b in pairs))
