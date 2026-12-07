from pathlib import Path
from collections import Counter
import csv,json,sys
lab=Path(__file__).resolve().parents[1]
group=sys.argv[1] if len(sys.argv)>1 else 'blind-main'
root=lab/'analysis'/('results-'+group)
src=root/'opportunities.jsonl'
design=json.loads((root/'design.json').read_text())
if design['pairedSeeds'] or design['started']!=4 or len(design['unstarted'])!=4:raise ValueError('Ungepaartes Zwischendesign erwartet.')
ops=list(map(json.loads,src.open())); tags={'i':'Objektidentität','p':'Lokale Präsenz','d':'Dungeonbegegnung','t':'Lebenszustand','s':'Suchabsicht','h':'Kauf, Zahlung oder Dienstleistung','g':'Freiwillige Hilfe oder Übergabe'}
(lab/'analysis/tables').mkdir(exist_ok=True)
with (lab/'analysis/tables/fachgelegenheiten.tsv').open('w') as stream:
 w=csv.writer(stream,delimiter='\t',lineterminator='\n');w.writerow(['Stand','Klasse','Gelegenheiten','F','P','L','O','Korrektureingaben','Falschmarker','Schutzmarker'])
 for arm in sorted({o['arm'] for o in ops}):
  for key,kind in tags.items():
   rs=[o for o in ops if o['arm']==arm and key in o['intent'] and o['grade']!='C'];c=Counter(o['grade'] for o in rs)
   w.writerow([arm,kind,len(rs),*([c[x] for x in 'FPLO']+[sum(x in o['markers'] for o in rs) for x in ['repeat:','false:','protection:']] if rs else [None]*7)])
