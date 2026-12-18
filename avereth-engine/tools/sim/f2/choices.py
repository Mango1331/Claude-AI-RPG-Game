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
 title('Verlauf je Option','Wahl | Klasse | n | L15 / L29 | Tod Figuren / Tode | Versuche Gilde / Labor | Gilde brutto / netto | Quest-XP brutto / netto | bis L15 Eing. / aktiv / warten | L am Ende Ø | Angeb./Annahme/Beitrag/Tausch')
 for v,b in rows.items():
  for c,g in [('alle',b),*group(b,lambda x:x['cls']).items()]:
   t=[x for r in g for x in r['contract_log'] if x['source']=='guild' and not x.get('reverted') and x['outcome']=='done']
   p=[x for r in g for x in r['fe']['passives']]
   net=lambda k:str(sum(x.get(k+'_gross',x[k]) for x in t))+'/'+str(sum(x[k] for x in t))
   out(v,c,len(g),str(sum(bool(r['f']) for r in g))+'/'+str(sum(bool(r['e']) for r in g)),
       str(sum(r['dead'] for r in g))+'/'+str(sum(r['deaths'] for r in g)),
       '/'.join(str(sum(x['source']==j for r in g for x in r['contract_log'])) for j in ('guild','lab')),
       net('pay'),net('xp'),' / '.join(avg(r['f'][k] for r in g if r['f']) for k in ('inputs','active_minutes','idle_minutes')),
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
print('# Nebenvergleiche der Schlussprüfung\n\nJeweils die drei gleich häufigen Klassen. Brutto und Netto über alle vollständig gebuchten Gildenaufträge, auch bei vorzeitigem Ende. Die Übergangswerte sind kumulativ seit L1 und nur über gemeinsam erreichte Ziele gepaart. Zählt ein Nebenprofil nur bis 15 oder 24, sind 29 und der tatsächliche Endlevel gemeinsam zu lesen. Die Ablehnungsgruppe bleibt das Gegenstück zu allen drei Auswahlrichtungen.\n')
solo=pack([r for r in read('V_regular') if r['rep']<32])
party=pack(read('V_party'))
for name,rows in solo.items():display(name+' · Sofortkauf und Begleiter',{'solo':rows,'gruppe1':party[name]})
for name,labels in [('V_reserve',['wait','lab']),('V_choices',['decline','offensive','mixed','defensive'])]:
 arms=group(read(name),lambda r:r['tag'])
 display(name,{k:arms[k] for k in labels})
