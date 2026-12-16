import json, glob, sys, collections, os
B='/home/user/Claude-AI-RPG-Game/testrun_10b/'
runs=[B+'user-20261202-204327-283/originals/chat.jsonl',B+'user-20261203-033638-284/originals/chat.jsonl',B+'user-20261207-020724-286/originals/chat.jsonl',
B+'user-20261212-025145-287/originals/chat_02.jsonl',B+'user-20261212-092111-287/originals/chat.jsonl',B+'user-20261212-092111-287/originals/chat_02.jsonl',
B+'user-20261213-083903-288/originals/chat.jsonl',B+'user-20261214-180151-290/Avereth Engine Test v4 - 2026-12-14@18h01m51s270ms.jsonl',
B+'user-20261215-024428-290/Avereth Engine Test v4 - 2026-12-15@02h44m28s303ms.jsonl']
tot_turns=0; by_kind=collections.Counter(); per_turn_hist=collections.Counter(); purposes=collections.Counter()
kinds_calls=collections.defaultdict(list)
details=[]
for path in runs:
    lines=[json.loads(l) for l in open(path, encoding='utf-8', errors='replace')]
    build=None
    msgs=lines[1:]
    for i,m in enumerate(msgs):
        r=(m.get('extra') or {}).get('avereth')
        if not r: continue
        build = r.get('build') or build
        if not m.get('is_user'): continue
        # player turn: find following reply
        calls=[]
        for c in (r.get('plan') or {}).get('llm') or []: calls.append(c.get('purpose'))
        if not r.get('plan'):
            for c in (r.get('interp') or {}).get('llm') or []: calls.append(c.get('purpose'))
        for c in (r.get('forge') or {}).get('llm') or []: calls.append(c.get('purpose'))
        if r.get('party_call'): calls.append('party_decision')
        for _ in r.get('party_calls') or []: calls.append('party_decision')
        reply=None
        for j in range(i+1,len(msgs)):
            if msgs[j].get('is_user'): break
            rr=(msgs[j].get('extra') or {}).get('avereth')
            if rr and not msgs[j].get('is_system'): reply=rr; break
        narr = 0
        if reply is not None and not reply.get('system_answer') and (reply.get('extraction') or reply.get('narration')):
            narr=1; calls.append('narrator')
        if reply is not None:
            for c in (reply.get('extraction') or {}).get('llm') or []: calls.append(c.get('purpose'))
        # classify turn kind
        txt=m.get('mes','')
        ai=r.get('action_input')
        if r.get('command') and not narr: kind='panel/#cmd'
        elif txt.strip().startswith('#'): kind='#cmd+narr'
        elif ai: kind='hud:'+str((ai.get('selection') or {}).get('kind'))[:20]+':'+str(ai.get('mode'))
        elif r.get('route')=='v3': kind='planner->v3(combat/skill)'
        else: kind='planner->v4(story)'
        tot_turns+=1
        n=len(calls)
        per_turn_hist[n]+=1
        for p in calls: purposes[p]+=1
        kinds_calls[kind].append(n)
        details.append((os.path.basename(os.path.dirname(path)),i,kind,calls, txt[:60].replace('\n',' ')))
print('runs',len(runs)); print('turns',tot_turns)
print('purposes',purposes.most_common())
print('hist calls/turn',sorted(per_turn_hist.items()))
for k,v in sorted(kinds_calls.items(), key=lambda x:-len(x[1])):
    v=sorted(v); print(f'{k:45s} n={len(v):4d} median={v[len(v)//2]} max={v[-1]} sum={sum(v)}')
if '-v' in sys.argv:
    for d in details:
        if len(d[3])>=5: print(d)
