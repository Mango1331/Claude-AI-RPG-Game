# V2: Anteil narration.context, swipe_info-Kopien, events an der Chatdatei
import json,sys
for fn in sys.argv[1:]:
    L=[json.loads(l) for l in open(fn,encoding='utf-8') if l.strip()]
    total=sum(len(json.dumps(x,ensure_ascii=False).encode()) for x in L)
    ctx=0;swi=0;ev=0;ctx_last20=0
    replies=[i for i,m in enumerate(L[1:]) if not m.get('is_user') and not m.get('is_system')]
    keep=set(replies[-20:])
    for i,m in enumerate(L[1:]):
        r=(m.get('extra') or {}).get('avereth') or {}
        c=(r.get('narration') or {}).get('context')
        n=len(json.dumps(c,ensure_ascii=False).encode()) if c is not None else 0
        ev+=len(json.dumps(r.get('events',[]),ensure_ascii=False).encode())
        sn=0
        for s in m.get('swipe_info') or []:
            if isinstance(s,dict):
                sr=((s.get('extra') or {}).get('avereth') or {})
                sc=(sr.get('narration') or {}).get('context')
                if sc is not None: sn+=len(json.dumps(sc,ensure_ascii=False).encode())
                swi+=len(json.dumps(s,ensure_ascii=False).encode())
        ctx+=n+sn
        if i in keep: ctx_last20+=n+sn
    print(fn.split('/')[-1],'msgs',len(L)-1,'MB',round(total/1e6,2),'ctx%',round(100*ctx/total,1),'ctx_outside_last20%',round(100*(ctx-ctx_last20)/total,1),'swipe_info%',round(100*swi/total,1),'events(main)%',round(100*ev/total,1))
