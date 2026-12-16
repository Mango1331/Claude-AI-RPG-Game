# V2: perf.engine_ms und fold-Werte aus den Spieler-Records der persönlichen Chats
import json,sys,statistics as st
allv=[];folds=[]
for fn in sys.argv[1:]:
    L=[json.loads(l) for l in open(fn,encoding='utf-8') if l.strip()]
    v=[]
    for m in L[1:]:
        if not m.get('is_user'): continue
        p=((m.get('extra') or {}).get('avereth') or {}).get('perf')
        if p and 'engine_ms' in p: v.append(p['engine_ms']); folds.append(p.get('fold_ms',0))
    allv+=v
    if v: print(fn.split('/')[-1],'n',len(v),'median',st.median(v),'max',max(v))
s=sorted(allv);print('ALL n',len(s),'median',st.median(s),'p90',s[int(len(s)*0.9)],'max',s[-1],'fold median',st.median(folds))
