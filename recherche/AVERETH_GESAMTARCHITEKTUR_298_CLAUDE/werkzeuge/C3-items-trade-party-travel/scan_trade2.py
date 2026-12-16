import json, glob, lzma, collections, re
root='/home/user/Claude-AI-RPG-Game/testrun_10b'
files=sorted(glob.glob(root+'/openrouter-2026121*/**/chat.jsonl.xz', recursive=True))
TR={'buy','sell','offer.accept','pay','offer.decline','give'}
bytype=collections.defaultdict(collections.Counter); heads=collections.Counter()
turns=trade_turns=tx=paycmd=cards=hud=0; seen=set(); builds=collections.Counter()
txkinds=collections.Counter(); offers_created=0; offers_by=collections.Counter(); multi_turn=collections.Counter()
for fn in files:
    try: rows=[json.loads(l) for l in lzma.open(fn,'rt',encoding='utf-8') if l.strip()]
    except Exception as e: continue
    for m in rows:
        ex=m.get('extra') or {}
        a=ex.get('avereth')
        if not isinstance(a,dict): continue
        evs=a.get('events',[]) or []
        if not m.get('is_user'):
            # reply records: offers recorded from narration
            for e in evs:
                if e.get('t')=='offer.created': offers_created+=1; offers_by['reply']+=1
                if e.get('t')=='transaction.completed': txkinds['reply']+=1
            continue
        key=(a.get('input_hash'), fn)
        if key in seen: continue
        seen.add(key); turns+=1
        builds[str(a.get('build'))[-4:]]+=1
        if str(m.get('mes','')).strip().lower().startswith('#pay'): paycmd+=1
        if ex.get('avereth_action_input'): hud+=1
        for e in evs:
            if e.get('t')=='transaction.completed': txkinds['command']+=1
            if e.get('t')=='offer.created': offers_by['command']+=1
            if e.get('t')=='decision.opened' and (e.get('d',{}).get('decision') or {}).get('kind')=='payment': cards+=1
        res=[]
        for o in [e for e in evs if e.get('t')=='outcome.recorded']: res+=(o.get('d',{}).get('outcome') or {}).get('resolutions',[]) or []
        tr=[r for r in res if r.get('type') in TR]
        if tr: trade_turns+=1
        for r in tr:
            bytype[r.get('type')][r.get('status')]+=1
            if r.get('status')!='resolved': heads[(r.get('type'),r.get('status'),str(r.get('reason',''))[:60])]+=1
print('Kampagnen',len(files),'Spielerzüge',turns,'Züge mit Handels-/Zahl-/Übergabebefehl',trade_turns)
for k,v in sorted(bytype.items()): print(' ',k,dict(v))
print('transaction.completed nach Quelle',dict(txkinds),'| offer.created nach Quelle',dict(offers_by),'| Zahlkarten',cards,'| #pay',paycmd,'| HUD-Eingaben',hud)
print('Builds',builds.most_common(6))
print('Häufigste Nicht-Ausführungen:')
for k,v in heads.most_common(25): print('  ',v,k)
