import json, statistics as st, glob, os, re, collections
B='/home/user/run307'
steps=json.load(open(B+'/analysis/steps.json'))
runs=['A1-krieger','A1-krieger-r','A2-schurke','A3-magier','A3-magier-r','A3-magier-r2','A3-magier-r3','A4-ersatz']
def pct(a,p):
    a=sorted(a); 
    if not a: return None
    k=(len(a)-1)*p; f=int(k); c=min(f+1,len(a)-1); return a[f]+(a[c]-a[f])*(k-f)
cat=collections.defaultdict(list); dec=collections.defaultdict(list); retries=0; rows=[]
for r in runs:
    T=[json.loads(l) for l in open(f'{B}/mail/{r}.timing')]
    S={s['id']:s for s in steps[r]}
    # last entry per step
    by=collections.OrderedDict()
    for t in T:
        sid=t['id'].rsplit('/',1)[0]; n=int(t['id'].rsplit('/',1)[1])
        if n>0: retries+=1
        by.setdefault(sid,[]).append(t)
    keys=list(by)
    for i,sid in enumerate(keys):
        s=S.get(sid)
        d=sum(t['chosen']-t['shown'] for t in by[sid])/1000
        if i+1<len(keys) and s:
            w=(by[keys[i+1]][0]['shown']-by[sid][-1]['chosen'])/1000
            c='freitext' if s['text'] else (('lokal_gebucht' if s['inputs'] else 'lokal_bedienung') if s['local'] else 'ui_erzählt')
            cat[c].append(w); dec[c].append(d)
            rows.append((r,sid.split('/')[-1],c,s['label'] or ('TEXT' if s['text'] else ''),round(w,1),round(d,1)))
out={}
for c in cat:
    a=cat[c]; out[c]={'n':len(a),'median_s':round(st.median(a),1),'p90_s':round(pct(a,.9),1),'max_s':round(max(a),1),'mittel_s':round(sum(a)/len(a),1),
       'claude_entscheidung_median_s':round(st.median(dec[c]),1)}
out['entscheidungs_wiederholungen']=retries
# roles from receipts
R=collections.defaultdict(lambda: collections.Counter()); served=collections.Counter(); reserve={}
for l in open(B+'/account.jsonl'):
    e=json.loads(l)
    if 'reserve' in e: reserve[e['id']]=e['role']; continue
    role=reserve.get(e['id'],'?'); u=e.get('usage',{})
    R[role]['calls']+=1; R[role]['usd']+=e['usd']; R[role]['prompt']+=u.get('prompt',0); R[role]['completion']+=u.get('completion',0)
    R[role]['reasoning']+=u.get('reasoning',0); R[role]['cached']+=u.get('cached',0); R[role]['ms']+=e.get('ms',0); served[e.get('servedBy')]+=1
roles={k:{**{x:(round(v,6) if x=='usd' else v) for x,v in c.items()},'ms_mittel':round(c['ms']/c['calls'])} for k,c in R.items()}
fl=collections.Counter()
for f in glob.glob(B+'/logs/A*.log'):
    for l in open(f):
        if '"finish":"length"' in l:
            m=re.search(r'"role":"(\w+)"',l); fl[m.group(1) if m else '?']+=1
out['rollen']=roles; out['servedBy']=dict(served); out['finish_length']=dict(fl)
out['gesamt_usd']=round(sum(c['usd'] for c in R.values()),6); out['gesamt_calls']=sum(c['calls'] for c in R.values())
json.dump(out,open(B+'/analysis/auswertung.json','w'),indent=1,ensure_ascii=False)
with open(B+'/analysis/wartezeiten.tsv','w') as f:
    f.write('lauf\tschritt\tart\taktion\twarten_s\tclaude_s\n')
    for row in rows: f.write('\t'.join(map(str,row))+'\n')
print(json.dumps(out,indent=1,ensure_ascii=False))
