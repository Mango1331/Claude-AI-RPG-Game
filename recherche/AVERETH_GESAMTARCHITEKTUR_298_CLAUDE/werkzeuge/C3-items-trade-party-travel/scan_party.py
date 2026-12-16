import json, glob, lzma, collections
root='/home/user/Claude-AI-RPG-Game/testrun_10b'
files=sorted(glob.glob(root+'/openrouter-2026121*/**/chat.jsonl.xz', recursive=True))
c=collections.Counter(); seen=set(); calls=0; turns=0; party_turns=0; ev=collections.Counter(); partycmd=collections.Counter(); llmroles=collections.Counter()
for fn in files:
    try: rows=[json.loads(l) for l in lzma.open(fn,'rt',encoding='utf-8') if l.strip()]
    except Exception: continue
    for m in rows:
        a=(m.get('extra') or {}).get('avereth')
        if not isinstance(a,dict): continue
        key=(a.get('input_hash'),fn,m.get('is_user'),m.get('send_date'))
        if key in seen: continue
        seen.add(key)
        if m.get('is_user'):
            turns+=1
            n=(1 if a.get('party_call') else 0)+len(a.get('party_calls') or [])
            calls+=n
            if str(m.get('mes','')).strip().lower().startswith('#party'): partycmd[str(m.get('mes')).split()[1] if len(str(m.get('mes')).split())>1 else '']+=1
            for x in (a.get('plan') or {}).get('llm') or []: llmroles['planner']+=1
        for e in a.get('events',[]) or []:
            if e.get('t','').startswith('party.') or e.get('t')=='helper.agreement': ev[e['t']+('/'+str(e.get('d',{}).get('phase') or e.get('d',{}).get('mode') or ''))]+=1
print('Spielerzüge',turns,'party_decision-Aufrufe',calls)
print('#party-Befehle',dict(partycmd))
print('Partyereignisse',ev.most_common(15))
