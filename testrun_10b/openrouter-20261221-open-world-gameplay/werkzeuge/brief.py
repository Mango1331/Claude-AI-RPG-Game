"""Extract the actual lore cue from the original sent requests. No simulation."""
from pathlib import Path
import csv,gzip,json,sys
root=Path(sys.argv[1])
w=csv.writer(sys.stdout,delimiter='\t',lineterminator='\n')
w.writerow(['segment','S','role','id','cue'])
for p in sorted(root.glob('*/tape.jsonl.gz.raw.jsonl.receipts*')):
 for line in (gzip.open(p,'rt') if p.suffix=='.gz' else p.open()):
    d=json.loads(line)
    if d['role']=='player':continue
    for m in d['request']['messages']:
        for text in str(m['content']).splitlines():
            if 'WILD COUNTRY' in text:
                w.writerow([p.parent.name,d['id'].split('/')[1],d['role'],d['response']['generation'],text[text.index('WILD COUNTRY'):]])
