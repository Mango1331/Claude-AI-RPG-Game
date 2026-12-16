import json, sys
f=sys.argv[1]
lines=open(f,encoding='utf-8').read().splitlines()
tot=sum(len(l.encode()) for l in lines)
ev=0; rec=0; swipeinfo=0; mes=0; swipes=0
for l in lines[1:]:
    o=json.loads(l)
    r=(o.get('extra') or {}).get('avereth') or {}
    ev+=len(json.dumps(r.get('events') or [], ensure_ascii=False).encode())
    rec+=len(json.dumps(r, ensure_ascii=False).encode())
    swipeinfo+=len(json.dumps(o.get('swipe_info') or [], ensure_ascii=False).encode())
    swipes+=len(json.dumps(o.get('swipes') or [], ensure_ascii=False).encode())
    mes+=len((o.get('mes') or '').encode())
print(json.dumps({'file':tot,'events_active':ev,'record_active':rec,'swipe_info':swipeinfo,'swipes_text':swipes,'mes_text':mes}))
print({k:round(100*v/tot,1) for k,v in {'events_active':ev,'record_active':rec,'swipe_info':swipeinfo,'swipes_text':swipes,'mes_text':mes}.items()})
