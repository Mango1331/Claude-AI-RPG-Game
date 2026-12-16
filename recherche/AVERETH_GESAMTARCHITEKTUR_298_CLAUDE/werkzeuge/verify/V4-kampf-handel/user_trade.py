import json, collections, sys
root='/home/user/Claude-AI-RPG-Game/testrun_10b/'
RUNS={
 'User28 .287':'user-20261212-025145-287/originals/chat_02.jsonl',
 'User29 .287':'user-20261212-092111-287/originals/chat_02.jsonl',
 'User30 .288':'user-20261213-083903-288/snapshot_03/originals/chat.jsonl',
 'User32 .290':'user-20261214-180151-290/snapshot_02/Avereth Engine Test v4 - 2026-12-14@18h01m51s270ms (1).jsonl',
 'User33 .290':'user-20261215-024428-290/Avereth Engine Test v4 - 2026-12-15@02h44m28s303ms.jsonl',
}
TR={'buy','sell','offer.accept','pay','offer.decline','give'}
TOT=collections.Counter()
for name,fn in RUNS.items():
    rows=[json.loads(l) for l in open(root+fn,encoding='utf-8') if l.strip()]
    seen=set(); c=collections.Counter(); st=collections.defaultdict(collections.Counter); hudkinds=collections.Counter()
    ex_texts=[]
    for m in rows:
        a=(m.get('extra') or {}).get('avereth')
        if not isinstance(a,dict): continue
        evs=a.get('events') or []
        if not m.get('is_user'):
            c['reply_tx']+=sum(1 for e in evs if e.get('t')=='transaction.completed')
            continue
        k=a.get('input_hash')
        if k in seen: continue
        seen.add(k); c['turns']+=1
        hud=bool(a.get('action_input'))
        if hud: c['hud']+=1; hudkinds[(a['action_input'].get('selection') or {}).get('kind')]+=1
        plan=a.get('plan')
        if plan: c['planner']+=1; c['repaired']+=1 if plan.get('repaired') else 0
        res=[]
        for o in [e for e in evs if e.get('t')=='outcome.recorded']: res+=(o.get('d',{}).get('outcome') or {}).get('resolutions',[]) or []
        tr=[r for r in res if r.get('type') in TR]
        txn=sum(1 for e in evs if e.get('t')=='transaction.completed')
        c['cmd_tx']+=txn
        if tr or txn:
            c['trade_turns']+=1
            if hud: c['trade_hud']+=1
            else: c['trade_free']+=1
            if plan:
                c['trade_planner']+=1; c['trade_repaired']+=1 if plan.get('repaired') else 0
            if txn: c['trade_tx_hud' if hud else 'trade_tx_free']+=1
            if not hud: ex_texts.append((str(m.get('mes'))[:110], [(r.get('type'),r.get('status'),r.get('reason')) for r in tr], txn, bool(plan and plan.get('repaired'))))
        for r in tr: st[r.get('type')][('HUD' if hud else 'free')+':'+str(r.get('status'))]+=1
        if plan and not tr and not txn: c['other_planner']+=1; c['other_repaired']+=1 if plan.get('repaired') else 0
    print('=====',name, dict(c))
    print('  HUD-Auswahlarten', dict(hudkinds))
    for t,v in st.items(): print('  ',t,dict(v))
    for x in ex_texts: print('   FREI:',x)
    TOT.update(c)
print('GESAMT',dict(TOT))
