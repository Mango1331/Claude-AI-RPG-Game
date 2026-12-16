import json, collections, statistics
B='/home/user/Claude-AI-RPG-Game/testrun_10b/'
runs=[B+'user-20261202-204327-283/originals/chat.jsonl',B+'user-20261203-033638-284/originals/chat.jsonl',B+'user-20261207-020724-286/originals/chat.jsonl',
B+'user-20261212-025145-287/originals/chat_02.jsonl',B+'user-20261212-092111-287/originals/chat.jsonl',B+'user-20261212-092111-287/originals/chat_02.jsonl',
B+'user-20261213-083903-288/originals/chat.jsonl',B+'user-20261214-180151-290/Avereth Engine Test v4 - 2026-12-14@18h01m51s270ms.jsonl',
B+'user-20261215-024428-290/Avereth Engine Test v4 - 2026-12-15@02h44m28s303ms.jsonl']
stat=collections.Counter(); deltas=[]; ms=[]; waits=[]; kinds=collections.Counter(); bykind=collections.defaultdict(list)
types=collections.Counter(); events_by_kind=collections.defaultdict(collections.Counter)
rej=collections.Counter()
for p in runs:
    msgs=[json.loads(l) for l in open(p,encoding='utf-8',errors='replace')][1:]
    last_user=None
    for m in msgs:
        r=(m.get('extra') or {}).get('avereth')
        if not r: continue
        if m.get('is_user'):
            last_user=r
            w=(r.get('perf') or {}).get('wait_ms')
            if isinstance(w,(int,float)): waits.append(w)
            continue
        x=r.get('extraction')
        if not x: continue
        stat[x.get('status')]+=1
        if x.get('status')!='applied': continue
        n=x.get('deltas') or 0
        deltas.append(n)
        if isinstance(x.get('ms'),(int,float)): ms.append(x['ms'])
        ai=(last_user or {}).get('action_input')
        k=('hud:'+(ai.get('selection') or {}).get('kind','?')) if ai else ('planner' if (last_user or {}).get('plan') else 'other')
        bykind[k].append(n)
        raw=x.get('raw') or {}
        for d in raw.get('deltas',[]) if isinstance(raw,dict) else []:
            types[d.get('type')]+=1
        evs=[e['t'] for e in r.get('events',[]) if e['t'] not in ('extract.applied',)]
        events_by_kind[k]['with_world_events' if evs else 'no_world_events']+=1
        for e in r.get('events',[]):
            if e['t']=='extract.rejected': rej[(e['d'].get('rule'))]+=1
print('status',dict(stat))
print('applied: deltas median',statistics.median(deltas),'zero-delta share',sum(1 for d in deltas if d==0),'/',len(deltas))
print('extract ms median',statistics.median(ms),'p90',sorted(ms)[int(len(ms)*.9)])
print('wait_ms n',len(waits),'nonzero',sum(1 for w in waits if w>0), sorted(waits)[-10:] if waits else None)
for k,v in sorted(bykind.items(), key=lambda x:-len(x[1])):
    print(f'{k:24s} n={len(v):3d} zero={sum(1 for d in v if d==0):3d} median={statistics.median(v)} events:{dict(events_by_kind[k])}')
print('line types',types.most_common(40))
print('rejected rules',rej.most_common(20))
