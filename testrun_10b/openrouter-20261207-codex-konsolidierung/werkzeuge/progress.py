"""Private monitoring without disclosing any player story or the blind assignment."""
import json
from pathlib import Path
from collections import Counter
import datetime
root=Path(__file__).resolve().parents[1]
def rows(file):
 if not file.exists():return []
 return [json.loads(x) for x in file.read_text().splitlines() if x.strip()]
rs=rows(root/'meter/ledger.jsonl')
print(datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'), 'USD', round(sum(r.get('cost') or 0 for r in rs),9),'hold',round(sum(r.get('hold') or 0 for r in rs),6),'HTTP',dict(Counter(r.get('status') for r in rs if r.get('attempt') and not r.get('releases'))))
b=root/'analysis/blind-main'
for f in sorted((b/'story').glob('*.jsonl')):
 a=f.stem
 sizes=[sum(sum(1 for line in g.open() if line.strip()) for g in (b/d).glob(a+'-*.tsv')) for d in ['lesung1','lesung2']]
 print(a,len(rows(f)),*sizes,'abgeschlossen' if (b/'complete'/(a+'.json')).exists() else 'laufend')
for f in sorted((root/'logs').glob('*.exit')):print(f.name,f.read_text().strip())
