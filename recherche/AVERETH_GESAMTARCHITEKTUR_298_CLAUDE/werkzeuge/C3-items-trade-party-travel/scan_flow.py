import json, glob, lzma, collections
root='/home/user/Claude-AI-RPG-Game/testrun_10b'
files=sorted(glob.glob(root+'/openrouter-2026121*/**/chat.jsonl.xz', recursive=True))
TR={'buy','sell','offer.accept','pay'}
acc_total=0; acc_after_ask=0; asks=0; asks_then_acc=0; calls=collections.Counter(); trade_turn_calls=[]; tx_turns=0
for fn in files:
    try: rows=[json.loads(l) for l in lzma.open(fn,'rt',encoding='utf-8') if l.strip()]
    except Exception: continue
    seq=[]; seen=set()
    for i,m in enumerate(rows):
        a=(m.get('extra') or {}).get('avereth')
        if not isinstance(a,dict) or not m.get('is_user'): continue
        if a.get('input_hash') in seen: continue
        seen.add(a.get('input_hash'))
        res=[]
        for o in [e for e in a.get('events',[]) if e.get('t')=='outcome.recorded']: res+=(o.get('d',{}).get('outcome') or {}).get('resolutions',[]) or []
        tr=[(r.get('type'),r.get('status')) for r in res if r.get('type') in TR]
        tx=any(e.get('t')=='transaction.completed' for e in a.get('events',[]))
        # model calls of this player turn: planner calls + party calls; narrator+extractor are on the reply (counted as 2 if a reply follows)
        pc=len(((a.get('plan') or {}).get('llm')) or [])
        seq.append((tr,tx,pc))
    for k,(tr,tx,pc) in enumerate(seq):
        if any(t=='offer.accept' and s=='resolved' for t,s in tr):
            acc_total+=1
            if any(any(t in ('buy','sell','pay') and s in ('pending','conditional','clarify') for t,s in seq[j][0]) for j in range(max(0,k-3),k)): acc_after_ask+=1
        if any(t in ('buy','sell') and s in ('pending',) for t,s in tr):
            asks+=1
            if any(any(t=='offer.accept' and s=='resolved' for t,s in seq[j][0]) for j in range(k+1,min(len(seq),k+4))): asks_then_acc+=1
        if tr: trade_turn_calls.append(pc)
print('offer.accept resolved',acc_total,'davon in den 3 Zügen zuvor ein offener buy/sell/pay',acc_after_ask)
print('buy/sell pending (kein Preis)',asks,'davon innerhalb von 3 Zügen ein angenommenes Angebot',asks_then_acc)
import statistics
print('Planneraufrufe je Handelszug: Mittel',round(statistics.mean(trade_turn_calls),2),'Median',statistics.median(trade_turn_calls),'n',len(trade_turn_calls), 'Verteilung',collections.Counter(trade_turn_calls).most_common(5))
