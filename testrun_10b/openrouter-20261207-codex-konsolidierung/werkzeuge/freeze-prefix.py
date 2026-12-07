"""Pin judgement before releasing its observed HUD, on the same saved prefix. No arm appears in the review files."""
import fcntl,hashlib,json,os,re,subprocess,sys,tempfile
from pathlib import Path
from datetime import datetime,timezone
lab=Path(__file__).resolve().parent.parent; b=lab/'analysis'/sys.argv[1]
phase=sys.argv[2]; dest=b/'freeze';dest.mkdir(exist_ok=True)
keys=json.loads((b/'key.private.json').read_text())
def rows(f):return [json.loads(x) for x in f.read_text().splitlines() if x.strip()]
def replace_text(f,text):
    with tempfile.NamedTemporaryFile(mode='w',encoding='utf-8',dir=f.parent,delete=False) as tmp:
        tmp.write(text)
    os.replace(tmp.name,f)
def write(f,items):replace_text(f,''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in items))
def story_hashes(story):
    # Same UTF-8 bytes as json.dumps(story[:n], ensure_ascii=False), streamed once.
    digest=hashlib.sha256(b'['); hashes={}
    for n,row in enumerate(story,1):
        if n>1:digest.update(b', ')
        digest.update(json.dumps(row,ensure_ascii=False).encode())
        end=digest.copy();end.update(b']');hashes[n]=end.hexdigest()
    return hashes
def freeze(a,rid):
    judgements=sorted((b/phase).glob(a+'-*.tsv'))
    previous=sorted(dest.glob(a+'-'+phase+'-*.json'))
    if not judgements and not previous:return
    story=rows(b/'story'/(a+'.jsonl'))
    hashes=story_hashes(story)
    documents={f.name:f.read_bytes() for f in judgements}
    reviews={name:hashlib.sha256(data).hexdigest() for name,data in documents.items()}
    # Each pin binds exactly the files present at its creation. New blocks can add
    # files but cannot replace or remove the material used to release previous HUD.
    for path in previous:
        pin=json.loads(path.read_text())
        if any(reviews.get(name)!=digest for name,digest in pin['review'].items()):
            raise ValueError('frozen review changed '+path.name)
        if hashes.get(pin['through'])!=pin['storySHA256']:
            raise ValueError('frozen story changed '+path.name)
    nums=[int(x.split(b'\t',1)[0]) for data in documents.values() for x in data.splitlines() if x.strip()]
    if not nums:return
    through=nums[-1]
    if nums!=list(range(1,through+1)) or through not in hashes:raise ValueError(f'not consecutive or beyond observed story {a} {phase}')
    pinned=dest/(a+'-'+phase+'-'+str(through)+'.json')
    bundle={'review':reviews,'through':through,'storySHA256':hashes[through]}
    if not pinned.exists():replace_text(pinned,json.dumps({**bundle,'frozenAt':datetime.now(timezone.utc).isoformat()},indent=2)+'\n')
    elif json.loads(pinned.read_text())['review']!=reviews:raise ValueError('frozen review set changed '+pinned.name)
    if phase!='lesung1':return
    root,=list((lab/'runs'/rid).glob('20*'));f=root/'chat.jsonl'
    if not f.exists():
        m=re.search(r'isolated instance (/[^\n]+)',(lab/'logs'/(rid+'.log')).read_text())
        f,=list((Path(m[1])/'data/default-user/chats/Avereth V4').glob('Avereth Live *.jsonl'))
    full=rows(f);chat=[m for m in full if not m.get('chat_metadata')];us=[i for i,m in enumerate(chat) if m.get('is_user')]
    if len(us)<through:raise ValueError('fold source shorter than the pinned story '+a)
    end=us[through] if len(us)>through else len(chat)
    # Check that the exact original player and visible reply being folded are the story the reader saw.
    for j,u in enumerate(us[:through]):
        m=chat[u+1] if u+1<end and not chat[u+1].get('is_user') else None
        observed=dict(turn=j+1,player=chat[u]['mes'],reply=('system' if m.get('is_system') else 'narrator') if m else 'none',prose=m.get('mes','') if m else '')
        if story[j]!=observed:raise ValueError('fold source differs from the pinned story '+a)
    tmp=lab/'analysis'/'working-fold'/a;tmp.mkdir(parents=True,exist_ok=True)
    write(tmp/'chat.jsonl',[full[0],*chat[:end]] if full[0].get('chat_metadata') else chat[:end])
    subprocess.run(['node',str(lab/'harness/derive.mjs'),str(tmp),str(lab/rid.split('-')[0]/'avereth-engine')],check=True,capture_output=True)
    hud=rows(tmp/'affordances.jsonl'); ready=[]
    for j,u in enumerate(us[:len(nums)]):
        m=chat[u+1] if u+1<end and not chat[u+1].get('is_user') else {}
        ev=(m.get('extra') or {}).get('avereth',{}).get('events',[])
        before=hud[j-1]['after']['scene'] if j else ''
        ready.append(dict(turn=j+1,before=before,after=hud[j]['after']['scene'],present=[p['label'] for p in hud[j]['after']['people']],moved=[e['d'].get('at',e['d'].get('location')) for e in ev if e['t']=='scene.moved'],entered=[e['d']['id'] for e in ev if e['t']=='scene.entered'],created=[e['d']['place']['id'] for e in ev if e['t']=='place.created'],hud=hud[j],next_player=story[j+1]['player'] if j+1<len(story) else chat[us[j+1]]['mes'] if j+1<len(us) else None))
    destdir=b/'state';destdir.mkdir(exist_ok=True);target=destdir/(a+'.jsonl')
    if target.exists():
        prior=rows(target)
        if any({k:v for k,v in x.items() if k!='next_player'}!={k:v for k,v in y.items() if k!='next_player'} for x,y in zip(prior,ready)):raise ValueError('existing observed state changed '+a)
    write(target,ready)
    extra=b/'neutral-detail';extra.mkdir(exist_ok=True);write(extra/(a+'.jsonl'),rows(tmp/'tactics.jsonl'))

# Only writers for this alias/phase serialize. Different readers can pin independently.
lockdir=lab/'analysis'/'working-fold'/'locks';lockdir.mkdir(parents=True,exist_ok=True)
for a,rid in keys.items():
    if len(sys.argv)>3 and a!=sys.argv[3]:continue
    with (lockdir/(b.name+'-'+a+'-'+phase)).open('a') as lock:
        fcntl.flock(lock,fcntl.LOCK_EX)
        freeze(a,rid)
