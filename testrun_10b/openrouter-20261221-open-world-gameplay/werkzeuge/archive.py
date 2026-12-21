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
    for f in ('start','done','log','config.json','preflight.json','tape.jsonl.gz','tape.audit.json','port'):
        copy(r/f,dst)
    for f in ('Spielbericht.md','verify.json','recheck.json','tape.jsonl.gz.pending','replay-diagnose.json'):
        if (r/f).exists(): copy(r/f,dst)
    for suffix in ('raw.jsonl','raw.jsonl.receipts'):
        compress(r/('tape.jsonl.gz.'+suffix),dst)
    for f in (r/'auswertung').iterdir():
        if f.name=='chat.original.jsonl.gz':
            assert gzip.decompress(f.read_bytes())==(r/'tape.jsonl.gz.raw.jsonl').read_bytes()
        else:copy(f,dst/'auswertung')
for f in root.glob('contacts*'):copy(f,out/'diagnostik')
for f in root.glob('*.log'):
    if f.name.startswith(('w1-','w2-','w3-','release-','replay_','restart-')):copy(f,out/'diagnostik')
for f in ('economy.md','kite-economy.md','kite-economy.mjs','kite-helper.mjs','kite-helper.log','replay_334.jsonl','replay_334.mjs'):copy(root/f,out/'diagnostik')
for f in (root/'tooling').iterdir():copy(f,out/('werkzeuge' if f.suffix=='.patch' else 'diagnostik'))
for f in ('capture','run','setup.py','extra.py','choose.mjs','play.py','compact.py','s.py','key.py','partial.mjs','export.mjs','restart.mjs','replay.mjs','replayfix.diff','archive.py','scan.py','analyze.py','brief.py','settle.py','compare.py','final_pair.py','hud_issues.py','restart-ash.mjs','screens-w3','stage.mjs','screens'):
    if (root/f).is_file():copy(root/f,out/'werkzeuge')
for f in ('before.json','after.json','settlement.json'):
    if (root/f).exists():copy(root/f,out/'kosten')
if (root/'after.json').exists():
    for f in (root/'metrics').iterdir():copy(f,out/'auswertung')
