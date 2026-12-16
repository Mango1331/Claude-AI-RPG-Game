# Summe Modellzeit je erzähltem Zug und Anteil vor dem sichtbaren Text (Planner+Erzähler) vs. danach (Extractor)
import json, statistics
B='/home/user/Claude-AI-RPG-Game/testrun_10b/'
runs=[B+'user-20261202-204327-283/originals/chat.jsonl',B+'user-20261203-033638-284/originals/chat.jsonl',B+'user-20261207-020724-286/originals/chat.jsonl',
B+'user-20261212-025145-287/originals/chat_02.jsonl',B+'user-20261212-092111-287/originals/chat.jsonl',B+'user-20261212-092111-287/originals/chat_02.jsonl',
B+'user-20261213-083903-288/originals/chat.jsonl',B+'user-20261214-180151-290/Avereth Engine Test v4 - 2026-12-14@18h01m51s270ms.jsonl',
B+'user-20261215-024428-290/Avereth Engine Test v4 - 2026-12-15@02h44m28s303ms.jsonl']
pre=[];post=[];tot=[]
for p in runs:
    L=[json.loads(l) for l in open(p,encoding='utf-8',errors='replace')][1:]
    u=None
    for m in L:
        r=(m.get('extra') or {}).get('avereth') or {}
        if m.get('is_user'): u=r; continue
        n=(r.get('narration') or {}).get('ms'); x=r.get('extraction') or {}
        if not isinstance(n,(int,float)): continue
        before=n+sum(c.get('ms',0) for k in ('plan','board','forge') for c in ((u or {}).get(k) or {}).get('llm') or [])
        after=sum(c.get('ms',0) for c in x.get('llm') or [])
        pre.append(before/1000); post.append(after/1000); tot.append((before+after)/1000)
q=lambda a,f: sorted(a)[int(f*(len(a)-1))]
print('n',len(tot),'vor Text: med %.1f p90 %.1f'%(statistics.median(pre),q(pre,.9)),'| Extractor danach: med %.1f p90 %.1f'%(statistics.median(post),q(post,.9)),'| Summe med %.1f p90 %.1f, >60s: %d'%(statistics.median(tot),q(tot,.9),sum(1 for t in tot if t>60)))
