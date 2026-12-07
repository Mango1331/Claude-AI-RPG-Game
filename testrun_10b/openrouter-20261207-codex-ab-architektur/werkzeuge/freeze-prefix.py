"""Pin judgement before releasing its observed HUD, on the same saved prefix. No arm appears in the review files."""
import hashlib,json,re,subprocess,sys
from pathlib import Path
from datetime import datetime,timezone
lab=Path(__file__).resolve().parent.parent; b=lab/'analysis'/sys.argv[1]
phase=sys.argv[2]; dest=b/'freeze';dest.mkdir(exist_ok=True)
keys=json.loads((b/'key.private.json').read_text())
def rows(f):return [json.loads(x) for x in f.read_text().splitlines() if x.strip()]
def write(f,items):f.write_text(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in items))
def sha(f):return hashlib.sha256(f.read_bytes()).hexdigest()
for a,rid in keys.items():
    judgements=sorted((b/phase).glob(a+'-*.tsv'))
    if not judgements:continue
    nums=[int(x.split('\t',1)[0]) for f in judgements for x in f.read_text().splitlines() if x.strip()]
    if nums!=list(range(1,max(nums)+1)): raise ValueError(f'not consecutive {a} {phase}')
    story=rows(b/'story'/(a+'.jsonl'))
    pinned=dest/(a+'-'+phase+'-'+str(max(nums))+'.json')
    bundle={'review':{f.name:sha(f) for f in judgements},'through':max(nums),'storySHA256':hashlib.sha256(json.dumps(story[:max(nums)],ensure_ascii=False).encode()).hexdigest()}
    if not pinned.exists():pinned.write_text(json.dumps({**bundle,'frozenAt':datetime.now(timezone.utc).isoformat()},indent=2)+'\n')
    elif json.loads(pinned.read_text())['review']!=bundle['review']:raise ValueError('frozen review changed')
    if phase!='lesung1':continue
    root,=list((lab/'runs'/rid).glob('20*'));f=root/'chat.jsonl'
    if not f.exists():
        m=re.search(r'isolated instance (/[^\n]+)',(lab/'logs'/(rid+'.log')).read_text())
        f,=list((Path(m[1])/'data/default-user/chats/Avereth V4').glob('Avereth Live *.jsonl'))
    full=rows(f);chat=[m for m in full if not m.get('chat_metadata')];us=[i for i,m in enumerate(chat) if m.get('is_user')]
    end=us[len(nums)] if len(us)>len(nums) else len(chat)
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
