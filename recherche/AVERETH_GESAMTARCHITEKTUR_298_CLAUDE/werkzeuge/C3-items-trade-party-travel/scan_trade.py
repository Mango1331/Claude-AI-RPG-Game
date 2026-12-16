import json, glob, os, collections, sys
root='/home/user/Claude-AI-RPG-Game/testrun_10b'
files=sorted(glob.glob(root+'/user-2026121*/**/*.jsonl', recursive=True)+glob.glob(root+'/openrouter-2026121*/**/*.jsonl', recursive=True))
TR={'buy','sell','offer.accept','pay','offer.decline'}
stat=collections.Counter(); bytype=collections.defaultdict(collections.Counter); routes=collections.Counter()
turns=0; trade_turns=0; tx=0; paycmd=0; hudtrade=0; routine=0; seen=set(); builds=collections.Counter(); cards=0; clar_lines=collections.Counter()
for fn in files:
    try:
        rows=[json.loads(l) for l in open(fn, encoding='utf-8') if l.strip()]
    except Exception as e:
        continue
    for m in rows:
        a=(m.get('extra') or {}).get('avereth')
        if not isinstance(a,dict) or not m.get('is_user'): continue
        key=(a.get('input_hash'), fn.split('/')[-1][:40])
        if key in seen: continue
        seen.add(key)
        turns+=1
        builds[str(a.get('build'))[:12]]+=1
        mes=m.get('mes','')
        if mes.strip().lower().startswith('#pay'): paycmd+=1
        ai=a.get('action_input') or (m.get('extra') or {}).get('avereth_action_input')
        if isinstance(ai,dict) and (ai.get('selection') or {}).get('kind','').startswith('trade'):
            hudtrade+=1
            if ai.get('tradeRoutine'): routine+=1
        evs=a.get('events',[])
        tx+=sum(1 for e in evs if e.get('t')=='transaction.completed')
        cards+=sum(1 for e in evs if e.get('t')=='decision.opened' and (e.get('d',{}).get('decision') or {}).get('kind')=='payment')
        oc=[e for e in evs if e.get('t')=='outcome.recorded']
        res=[]
        for o in oc: res+= (o.get('d',{}).get('outcome') or {}).get('resolutions',[]) or []
        tr=[r for r in res if r.get('type') in TR]
        if tr: trade_turns+=1
        for r in tr:
            bytype[r.get('type')][r.get('status')]+=1
            stat[r.get('status')]+=1
            line=str(r.get('line',''))[:28]
            if r.get('status') in ('clarify','refused','pending'): clar_lines[line.split(' —')[0]]+=1
print('Dateien',len(files),'Spielerzüge',turns,'mit Handels-/Zahlbefehl',trade_turns)
print('Status gesamt',dict(stat))
for k,v in bytype.items(): print(' ',k,dict(v))
print('transaction.completed',tx,'| Zahlkarten eröffnet',cards,'| #pay-Nachrichten',paycmd,'| HUD-Handel',hudtrade,'davon Routine',routine)
print('häufigste nicht ausgeführte Zeilenköpfe',clar_lines.most_common(12))
print('Builds',builds.most_common(8))
