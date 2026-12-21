"""Fixed L8 answers on D2. Does not claim that D2 issues the L8 request. No provider."""
from pathlib import Path
import tempfile,subprocess,shutil,json,sys
engine,old,lab,dest=[Path(s).resolve() for s in sys.argv[1:]]
source=Path(__file__).parent
tool=(source if (source/'fold.mjs').exists() else source/'tools')/'fold.mjs'
read=lambda p:json.loads(p.read_bytes())
with tempfile.TemporaryDirectory() as t:
    root=Path(t)
    for name in ('old','L8','L8R'):shutil.copytree(lab/name,root/name)
    # This counterfactual passes historical L8 model outputs where H would be called.
    # Require the saved L8 requests to match the verified L8 reference below.
    v=tool.read_text()
    i=v.index('            assert.equal(call.engine,call.sent,')
    j=v.index("            if (mode==='old')",i)
    (root/'cross.mjs').write_text(v[:i]+"            assert.equal(mode, 'L8');\n"+v[j:])
    subprocess.run(['node',str(root/'cross.mjs'),'L8',str(engine),'--retry','L8R','--labor',t,'--root',str(old),'--tag','cross'],check=True,stdout=sys.stderr)
    out=root/'fold/cross'
    data=[]
    for f in sorted(out.glob('*.json')):
        d=read(f)
        a=read(lab/'fold/L8+L8R'/f.name)
        h=read(lab/'fold/H+HR'/f.name)
        assert a['before']['sha256']==h['before']['sha256']==d['before']['sha256']
        assert d['reply']==a['reply']==h['reply']
        assert d['checks']['duplicateBlocked'] and d['checks']['reload']
        assert d['calls'][0]['engine']==h['calls'][0]['sent']
        assert len(a['calls'])==len(d['calls'])
        for u,w in zip(a['calls'],d['calls']):
            assert u['sent']==u['engine']==w['sent'] and u['id']==w['id']
        same=d['after']['sha256']==a['after']['sha256']
        if f.stem=='Cliff86':
            assert all(i['path'][:2]==['last','rejected'] for i in a['diff']+d['diff'] if i not in a['diff'] or i not in d['diff'])
            assert sorted(map(str,d['rejected']))==sorted(map(str,a['rejected']))
        if f.stem=='Ford8':
            assert a['actors'][-1]['template']=='laborer' and d['actors'][-1]['template']=='bandit'
            assert d['after']['scene']['threats']==d['after']['attackTargetHere']==['npc.bandit_1']
            assert d['after']['encounter'] is None and not d['after']['pendingCombat'] and not d['after']['pendingIntents']
            assert d['after']['pc']==d['before']['pc'] and any(e['t']=='fact.asserted' and e['d']['fact']['o']=='long knife' for e in d['events'])
        data.append(dict(case=f.stem,same=same,eventsIdentical=d['events']==a['events'],before=d['before']['sha256'],D=a['after']['sha256'],D2=d['after']['sha256'],generations=[x['id']for x in a['calls']],differentRequest=d['calls'][0]['engine']!=a['calls'][0]['sent']))
        print(f.stem,same,d['events']==a['events'],d['status'],d['rejected'][0]['rule'] if d['rejected'] else '')
    assert len(data)==16 and [x['case'] for x in data if not x['same']]==['Cliff86','Ford8']
    dest.mkdir(parents=True,exist_ok=True)
    (dest/'index.json').write_text(json.dumps(data,indent=1)+'\n')
    for x in data:
        if not x['same'] or not x['eventsIdentical']:shutil.copyfile(out/(x['case']+'.json'),dest/(x['case']+'.json'))
