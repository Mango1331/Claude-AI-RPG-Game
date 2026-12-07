"""Cross-run actual stored completions for frozen, preselected cases. Counterfactuals never replace source."""
import json,sys,subprocess
from pathlib import Path
lab=Path(__file__).resolve().parent.parent;group=lab/'analysis/blind-main'
ids=json.loads((group/'key.private.json').read_text())
cases=json.loads((lab/'analysis/replay-cases.json').read_text()); dst=lab/'analysis/replays';dst.mkdir(exist_ok=True)
for alias,turns in cases.items():
 if not list((lab/'runs'/ids[alias]).glob('*/chat-completions.jsonl')):continue
 if not all(any(int(line.split('\t',1)[0])==n for f in (group/'lesung2').glob(alias+'-*.tsv') for line in f.read_text().splitlines()) for n in turns):continue
 run,=list((lab/'runs'/ids[alias]).glob('20*'))
 for arm in sys.argv[1:]:
  target=arm.split('@')[0];extra=['--portable'] if target!=arm else []
  file=dst/(alias+'-on-'+arm+'.jsonl')
  with file.with_suffix('.tmp').open('w') as f:subprocess.run(['node',str(lab/'harness/replay-original.mjs'),str(run),str(lab/target/'avereth-engine'),*extra,*map(str,turns)],check=True,stdout=f)
  file.with_suffix('.tmp').replace(file)
