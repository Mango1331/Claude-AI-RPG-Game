"""Offline match archived requests against the exact product git trees. Run in the report directory."""
from pathlib import Path
import tempfile,subprocess,sys,json,gzip,hashlib
from collections import defaultdict
versions=defaultdict(list)
for path in sorted(Path('kampagnen').glob('*/tape.jsonl.gz')):
    with gzip.open(path,'rt')as f:header=json.loads(next(f))
    rev=header['versions']['narrator'].split()[-1].split('-')[-1]
    version='W3' if rev=='295' or rev.endswith('.295') else rev
    versions[version].append(path.parent.name)
sha={'W3':'0a7a7dac270bbda863cd9c6cc88c7d8a0336babe','A':'21866c0afcda9f4a11cee68450b3deb8b760a419','B':'5a79ee8838d60de9243d09d6ebb3e250fbcc8f94','C':'1594ba2bb0a8a98677726475929d08331d2badc5','D':'8160e384630e703605bc9c7cef3ccafe6379b418'}
for v,runs in sorted(versions.items()):
    with tempfile.TemporaryDirectory() as d:
        for name in ['presets/Avereth Narrator V4.json','content/narrator/Avereth_Narrator_Contract_v4.txt','lorebook/Avereth_World_Lore_v0.15.json']:
            f=Path(d)/name
            f.parent.mkdir(parents=True,exist_ok=True)
            data=subprocess.check_output(['git','-C',sys.argv[1],'show',sha[v]+':avereth-engine/'+name])
            f.write_bytes(data)
        subprocess.run([sys.executable,'werkzeuge/versand.py','kampagnen','--engine',d,'--out','auswertung/versand/'+v,'--runs',','.join(runs)],check=True)
