# Aggregates per-class and per-situation figures from ana/*.summary.json, intent.json, combat exports (offline).
import json,glob,os,collections,sys
A=sys.argv[1] if len(sys.argv)>1 else 'ana'
CLS={'ivo':'Magier','bero':'Krieger','tavi':'Schurke'}
PA={'Magier':['ivo-a','ivo-b','ivo-c','ivo-d2'],'Krieger':['bero-a','bero-b','bero-c2'],'Schurke':['tavi-a','tavi-b','tavi-c','tavi-d','tavi-e']}
PB=['B1-handel','B2-quest','B3-reise','B4-gefaehrten','B5-dungeon','B5b-dungeon','B6-fortsetzen']
S={os.path.basename(f)[:-13]:json.load(open(f)) for f in glob.glob(A+'/*.summary.json')}
I=json.load(open(A+'/intent.json'))
out={'phaseA':{},'phaseB':{}}
def block(names):
    b=collections.Counter(); v=collections.Counter(); runs=[]
    for n in names:
        s=S.get(n)
        if not s: continue
        b['inputs']+=s['inputs']; b['hud']+=s['hud']; b['text']+=s['text']; b['unsent']+=s.get('unsent',0); b['steps']+=s['steps']
        b['extractFailed']+=s.get('extractFailed',0); b['deltaRejected']+=s.get('deltaRejected',0); b['deaths']+=1 if s.get('pcDead') else 0
        for k,x in (s.get('voices') or {}).items(): v[k]+=x
        runs.append({'run':n,'city':s['campaign']['city'],'seed':s['campaign']['seed'],'complete':s['complete'],'inputs':s['inputs'],'level':s['level'],'gold':s['gold'],'status':s['status'],'quests':sorted(set(q for q in s.get('questStatus',[]) if q.endswith(('completed','failed')))) })
    ic=collections.Counter(r['cls'] for r in I if r['run'] in names)
    return {**b,'voices':dict(v),'intent':dict(ic),'runs':runs}
for c,ns in PA.items(): out['phaseA'][c]=block(ns)
for n in PB: out['phaseB'][n]=block([n])
print(json.dumps(out,indent=1,ensure_ascii=False))
