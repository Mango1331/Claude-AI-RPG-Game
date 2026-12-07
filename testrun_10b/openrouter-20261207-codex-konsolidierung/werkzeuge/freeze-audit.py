"""Mutation tests on invented anonymous samples. No live key, story, run or HUD projection is accessed."""
import json,shutil,subprocess,sys,tempfile
from pathlib import Path
with tempfile.TemporaryDirectory() as tmp:
    lab=Path(tmp); harness=lab/'harness';harness.mkdir()
    script=harness/'freeze-prefix.py';shutil.copy(Path(__file__).with_name(script.name),script)
    g=lab/'analysis'/'fictional';story=g/'story';phase=g/'lesung2'
    story.mkdir(parents=True);phase.mkdir();(g/'key.private.json').write_text(json.dumps({'R01':'synthetic','R02':'synthetic-alternate'}))
    source=story/'R01.jsonl';first=phase/'R01-001.tsv';second=phase/'R01-002.tsv'
    def stories(texts):source.write_text(''.join(json.dumps({'player':s},ensure_ascii=False)+'\n' for s in texts))
    def pin(ok=True,alias='R01'):
        p=subprocess.run([sys.executable,str(script),'fictional','lesung2',alias],capture_output=True,text=True)
        assert (p.returncode==0)==ok,p.stderr
    stories(['Crème']);first.write_text('1\tP\n');pin()
    stories(['Crème','Teich']);second.write_text('2\tF\n')
    first.write_text('1\tL\n');pin(False)
    assert not (g/'freeze/R01-lesung2-2.json').exists()
    first.write_text('1\tP\n');stories(['Änderung','Teich']);pin(False)
    stories(['Crème','Teich']);pin()
    assert set(json.loads((g/'freeze/R01-lesung2-1.json').read_text())['review'])=={first.name}
    first.unlink();pin(False);first.write_text('1\tP\n')
    stories(['geschändert','Teich']);pin(False)
    # A reader for a different alias is never blocked by unrelated material.
    (story/'R02.jsonl').write_text('{"player":"entirely invented"}\n');(phase/'R02-001.tsv').write_text('1\tO\n');pin(True,'R02')
    stories(['Crème','Teich']);pin()
    (phase/'R01-003.tsv').write_text('3\tP\n');pin(False)
    print('Verified prefix extension, edited/deleted previous judgement, changed previous story, UTF-8 compatibility, missing story and independent reader.')
    # Alternate invisible campaign, invented prose/HUD only. Exercise the same pin with a fold and prove it
    # cannot release HUD from a modified original, even when both anonymous story and judgement are unchanged.
    stage=g/'lesung1';stage.mkdir()
    run=lab/'runs'/'synthetic'/'2099';run.mkdir(parents=True)
    (harness/'derive.mjs').write_text("""import fs from 'node:fs'; import path from 'node:path';
        const dir=process.argv[2]; const count=fs.readFileSync(path.join(dir,'chat.jsonl'),'utf8').trim().split('\\n').map(JSON.parse).filter(m=>m.is_user).length;
        for(const [name,row] of [['affordances.jsonl',{after:{scene:'mock',people:[]}}],['tactics.jsonl',{}]])
            fs.writeFileSync(path.join(dir,name),Array.from({length:count},()=>JSON.stringify(row)+'\\n').join(''));
    """)
    synthetic=[dict(turn=1,player='A',reply='system',prose='P'),dict(turn=2,player='B',reply='none',prose='')]
    source.write_text(''.join(json.dumps(x)+'\n' for x in synthetic))
    original=[dict(is_user=True,mes='A'),dict(is_user=False,is_system=True,mes='P'),dict(is_user=True,mes='B')]
    def raw(): (run/'chat.jsonl').write_text(''.join(json.dumps(x)+'\n' for x in original))
    def lane1(ok):
        out=subprocess.run([sys.executable,str(script),'fictional','lesung1','R01'],capture_output=True,text=True)
        assert (out.returncode==0)==ok,(out.stdout,out.stderr)
    raw();(stage/first.name).write_text('1\tP\n');lane1(True)
    output=g/'state/R01.jsonl';saved=output.read_bytes()
    original[1]['mes']='other prose';raw();(stage/second.name).write_text('2\tO\n');lane1(False)
    assert output.read_bytes()==saved
    original[1]['mes']='P';raw();lane1(True)
    assert len(output.read_text().splitlines())==2
    print('Verified system-only and empty replies in the original fold, phase isolation and withholding HUD after a source mismatch.')
