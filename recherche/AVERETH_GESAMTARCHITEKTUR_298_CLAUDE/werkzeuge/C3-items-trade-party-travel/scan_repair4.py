import json, glob, lzma, collections, re
exec(open('scan_repair3.py').read().split("for fn in files:")[0])
MONEY={'price_evidence','agreed_gold','max_gold','min_gold','any_price','money'}
turns_money=0; turns_only_money=0; n=0; ev_only=0
for fn in files:
    try: rows=[json.loads(l) for l in lzma.open(fn,'rt',encoding='utf-8') if l.strip()]
    except Exception: continue
    seen=set()
    for m in rows:
        a=(m.get('extra') or {}).get('avereth')
        if not isinstance(a,dict) or not m.get('is_user'): continue
        if a.get('input_hash') in seen: continue
        seen.add(a.get('input_hash'))
        plan=a.get('plan') or {}
        if not plan.get('repaired'): continue
        final=[c.get('type') for c in ((a.get('interp') or {}).get('commands') or [])]
        if not any(c in TR for c in final): continue
        raw=plan.get('raw') or []
        if len(raw)<2: continue
        c0,c1=cmds(raw[0]),cmds(raw[-1])
        if c0 is None or c1 is None: continue
        n+=1
        ks=set()
        if [c.get('type') for c in c0]!=[c.get('type') for c in c1]: ks.add('type')
        for a0,a1 in zip(c0,c1):
            for k in set(a0)|set(a1):
                if a0.get(k)!=a1.get(k) and k!='quote': ks.add(k)
        if ks & MONEY: turns_money+=1
        if ks and ks<=MONEY: turns_only_money+=1
        if ks=={'price_evidence'}: ev_only+=1
print(n,'Züge; Geldfeld geändert',turns_money,'; nur Geldfelder',turns_only_money,'; nur price_evidence',ev_only)
