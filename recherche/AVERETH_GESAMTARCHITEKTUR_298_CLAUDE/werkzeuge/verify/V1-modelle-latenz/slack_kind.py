# Slack (Abstand Erzählungsende -> nächste Sendung minus Extraktionsdauer) getrennt nach Art der vorangehenden Spielereingabe
import json, statistics, datetime, collections
B='/home/user/Claude-AI-RPG-Game/testrun_10b/'
runs=[B+'user-20261202-204327-283/originals/chat.jsonl',B+'user-20261203-033638-284/originals/chat.jsonl',B+'user-20261207-020724-286/originals/chat.jsonl',
B+'user-20261212-025145-287/originals/chat_02.jsonl',B+'user-20261212-092111-287/originals/chat.jsonl',B+'user-20261212-092111-287/originals/chat_02.jsonl',
B+'user-20261213-083903-288/originals/chat.jsonl',B+'user-20261214-180151-290/Avereth Engine Test v4 - 2026-12-14@18h01m51s270ms.jsonl',
B+'user-20261215-024428-290/Avereth Engine Test v4 - 2026-12-15@02h44m28s303ms.jsonl']
def ts(s):
    if not isinstance(s,str) or 'T' not in s: return None
    return datetime.datetime.fromisoformat(s.replace('Z','+00:00')).timestamp()
by=collections.defaultdict(list); seen=set()
for p in runs:
    L=[json.loads(l) for l in open(p,encoding='utf-8',errors='replace')][1:]
    lastu=None
    for i,m in enumerate(L):
        r=(m.get('extra') or {}).get('avereth') or {}
        if m.get('is_user'): lastu=r; continue
        x=r.get('extraction')
        if not x or not isinstance(x.get('ms'),(int,float)): continue
        fin=ts(m.get('gen_finished'))
        nxt=next((L[j] for j in range(i+1,len(L)) if L[j].get('is_user')),None)
        if fin is None or not nxt: continue
        t=ts(nxt.get('send_date'))
        if t is None: continue
        key=(m.get('gen_finished'),nxt.get('send_date'))
        if key in seen: continue
        seen.add(key)
        sel=((lastu or {}).get('action_input') or {}).get('selection') or {}
        k=sel.get('kind') or ('freitext' if (lastu or {}).get('plan') else 'sonst')
        k={'attack':'kampf','phase':'kampf','flee':'kampf','move':'kampf'}.get(k,k)
        by[k].append((t-fin, x['ms']/1000))
for k,v in sorted(by.items(), key=lambda kv:-len(kv[1])):
    sl=[g-e for g,e in v]
    print(f'{k:16s} n={len(v):3d} gap_med={statistics.median([g for g,e in v]):6.1f}s ext_med={statistics.median([e for g,e in v]):5.1f}s slack_med={statistics.median(sl):6.1f}s slack<10s={sum(1 for s in sl if s<10)}')
