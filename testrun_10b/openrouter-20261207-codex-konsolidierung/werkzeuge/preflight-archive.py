"""Preserve transport failures before ST could create any chat, outside campaign denominators."""
import json,lzma,sys,hashlib
from pathlib import Path
lab=Path(__file__).resolve().parents[1]
ledger=list(map(json.loads,(lab/'meter/ledger.jsonl').open()))
for pid in sorted({r.get('run','') for r in ledger}):
 if not pid or (lab/'originals'/pid/'manifest.json').exists() or not (lab/'logs'/(pid+'.exit')).is_file():continue
 if list((lab/'runs'/pid).glob('*/run.json')):raise RuntimeError('unarchived existing chat '+pid)
 if any(r.get('role') not in ('preflight','settlement',None) and not r.get('releases') for r in ledger if r.get('run')==pid):raise RuntimeError('non-preflight interruption requires inspection '+pid)
 dest=lab/'analysis'/'vorlaeufe'/pid;dest.mkdir(parents=True,exist_ok=True)
 key=pid.split('-')[0]
 import subprocess,shutil
 for ext in ['log','exit']:shutil.copyfile(lab/'logs'/(pid+'.'+ext),dest/('runner.'+ext))
 records=[r for r in ledger if r.get('run')==pid]
 (dest/'ledger.jsonl').write_text(''.join(json.dumps(r)+'\n' for r in records))
 shutil.copyfile(lab/'meter'/('bodies-'+pid+'.jsonl'),dest/'provider.jsonl')
 (dest/'manifest.json').write_text(json.dumps({'id':pid,'commit':subprocess.check_output(['git','-C',str(lab/key),'rev-parse','HEAD'],text=True).strip(),'inputs':0,'costUSD':sum(r.get('cost') or 0 for r in records),'end':'provider preflight before campaign start'},indent=2)+'\n')
