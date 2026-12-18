"""Reconcile repeated paths across technical fixes. Run from tools/sim after O_bridge."""
from paths import read,group,Counter
old={(x['case'], x['seed']): x for x in read('H_regular') if x['variant']=='Spur'}
new=read('O_bridge')
assert len(new)==30 and len(set(x['seed'] for x in new))==30
print('# Technische Brücke H → O\n\nJe zehn Standardstarts pro Klasse. Identisches Profil Spur sowie die H-Besetzung und die H-Endprüfung. Unterschiede durch das neue Messfeld route und den geänderten Content-Hash sind in der Spalte zum ganzen Lauf ausgenommen.\n')
print('| Klasse | identisch / n | identische L15 / L29 | Tode vor / nach | Δ Weltminuten gesamt | abweichende Felder |\n|---|---|---|---|---|---|')
for c,b in group(new,lambda x:x['cls']).items():
 changes=Counter()
 same=0
 pairs=[(old[x['case'],x['seed']],x) for x in b]
 for a,x in pairs:
  for t in x['contract_log']:t.pop('route',None)
  assert a['variant']==x['variant'] and a['spec']==x['spec']
  diff={k for k in set(a)|set(x) if k!='content_hash' and a.get(k)!=x.get(k)}
  changes.update(diff)
  same+=not diff
 def ident(k):return sum(a[k]==x[k] for a,x in pairs)
 print('|',c,'|',same,'/',len(b),'|',ident('f'),'/',ident('e'),'|',sum(a['deaths'] for a,x in pairs),'/',sum(x['deaths'] for a,x in pairs),'|',sum(x['minutes']-a['minutes'] for a,x in pairs),'|',', '.join(k+' × '+str(v) for k,v in sorted(changes.items())) or '–','|')
