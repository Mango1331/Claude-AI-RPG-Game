"""Pack only the approved evidence categories. Never copy a live config or a sandbox."""
from pathlib import Path
import gzip, json, shutil, sys, hashlib
root=Path(__file__).resolve().parent
out=Path(sys.argv[1]).resolve()
def copy(f,dest):
    target=dest/f.name
    target.parent.mkdir(exist_ok=True,parents=True)
    shutil.copyfile(f,target)
def compress(f,dest):
    data=f.read_bytes()
    target=dest/(f.name+'.gz')
    target.write_bytes(gzip.compress(data,compresslevel=8,mtime=0))
    assert gzip.decompress(target.read_bytes())==data
for name in sys.argv[2:]:
    r=root/name
    assert (r/'done').exists()
    assert not json.loads((r/'config.json').read_text())['approved']
    dst=out/'kampagnen'/name
    for f in ('start','done','log','config.json','preflight.json','tape.jsonl.gz','tape.audit.json','port','runner'):
        copy(r/f,dst)
    for f in ('Spielbericht.md','verify.json','recheck.json','tape.jsonl.gz.pending','replay-diagnose.json'):
        if (r/f).exists(): copy(r/f,dst)
    for suffix in ('raw.jsonl','raw.jsonl.receipts'):
        compress(r/('tape.jsonl.gz.'+suffix),dst)
    for f in (r/'auswertung').iterdir():
        if f.name=='chat.original.jsonl.gz':
            assert gzip.decompress(f.read_bytes())==(r/'tape.jsonl.gz.raw.jsonl').read_bytes()
        else:copy(f,dst/'auswertung')
for f in root.glob('*.log'):
    if f.name.startswith(('quick-','brief-','probe-','release.','smoke.','runner-')) or f.name.endswith(('.capture.log','.screen.log')):copy(f,out/'diagnostik')
for f in ('capture','run','guard.py','plan.py','choose.mjs','play.py','compact.py','s.py','key.py','partial.mjs','export.mjs','runner.patch','archive.py','scan.py','analyze.py','settle.py','stage.mjs','screens','screen-finals','pair-shots','discoveries','initial_guard.py','brief.py'):
    copy(root/f,out/'werkzeuge')
for f in ('before.json','after.json','settlement.json'):
    if (root/f).exists():copy(root/f,out/'kosten')
if (root/'after.json').exists():
    for f in (root/'metrics').iterdir():copy(f,out/'auswertung')
for f in (root/'stage').glob('*/*.png'):copy(f,out/'buehne'/f.parent.name)
