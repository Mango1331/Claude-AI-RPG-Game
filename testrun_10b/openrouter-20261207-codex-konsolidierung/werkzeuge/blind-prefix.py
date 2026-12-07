"""Use the prepared neutral projections' field names. Keep the final incomplete turn out of a live prefix."""
import argparse, json, os, re, secrets, shutil, tempfile
from pathlib import Path
p=argparse.ArgumentParser()
p.add_argument('stage', choices=['init','story','state','reveal'])
p.add_argument('group')
p.add_argument('keys', nargs='*')
a=p.parse_args()
lab=Path(__file__).resolve().parent.parent
b=lab/'analysis'/a.group
def rows(f): return [json.loads(x) for x in f.read_text().splitlines() if x.strip()]
def write(f,items):
    f.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.NamedTemporaryFile(mode='w',encoding='utf-8',dir=f.parent,delete=False) as tmp:
        tmp.writelines(json.dumps(x,ensure_ascii=False)+'\n' for x in items)
    os.replace(tmp.name,f)
if a.stage=='init':
    b.mkdir(exist_ok=False); keys=list(a.keys)
    if len(set(keys))!=len(keys): raise RuntimeError('duplicated sample')
    secrets.SystemRandom().shuffle(keys)
    (b/'key.private.json').write_text(json.dumps({f'R{i:02}':k for i,k in enumerate(keys,1)},indent=2)+'\n');os.chmod(b/'key.private.json',0o600)
    raise SystemExit
key=json.loads((b/'key.private.json').read_text())
if a.stage=='reveal':
    if not (b/'state-freeze.sha256').is_file():raise RuntimeError('state decisions still open')
    print(json.dumps(key));raise SystemExit
for alias,rid in key.items():
    roots=list((lab/'runs'/rid).glob('20*'));root=roots[0] if roots else None
    if not root:continue
    if a.stage=='state':
        if not (b/'story-freeze.sha256').is_file():raise RuntimeError('story still open')
        if not (root/'affordances.jsonl').is_file():continue
        d=json.loads((root/'digest.json').read_text())['turns'];hud=rows(root/'affordances.jsonl')
        write(b/'state'/(alias+'.jsonl'),[dict(turn=t['turn'],before=t['where_before'],after=t['where_after'],present=t['present_after'],moved=t['engine']['moved'],entered=t['engine']['entered'],created=t['engine']['created'],next_player=d[i+1]['player'] if i+1<len(d) else None,hud=hud[i]) for i,t in enumerate(d)])
        continue
    f=root/'chat.jsonl'
    final=f.is_file()
    if not final:
        log=lab/'logs'/(rid+'.log')
        match=re.search(r'isolated instance (/[^\n]+)',log.read_text()) if log.exists() else None
        saved=list((Path(match[1])/'data/default-user/chats/Avereth V4').glob('Avereth Live *.jsonl')) if match else []
        if not saved:continue
        f=saved[0]
    try: chat=[m for m in rows(f) if not m.get('chat_metadata')]
    except (OSError,ValueError):continue
    us=[i for i,m in enumerate(chat) if m.get('is_user')]
    out=[]
    for n,u in enumerate(us if final else us[:-1],1):
        m=chat[u+1] if u+1<len(chat) and not chat[u+1].get('is_user') else None
        out.append(dict(turn=n,player=chat[u]['mes'],reply=('system' if m.get('is_system') else 'narrator') if m else 'none',prose=m.get('mes','') if m else ''))
    dest=b/'story'/(alias+'.jsonl')
    if dest.exists():
        previous=rows(dest)
        if previous!=out[:len(previous)]:raise RuntimeError('saved earlier story prefix changed: '+alias)
    write(dest,out)
    if final and (root/'run.json').is_file():
        done=b/'complete';done.mkdir(exist_ok=True)
        (done/(alias+'.json')).write_text(json.dumps({'inputs':len(out)})+'\n')
