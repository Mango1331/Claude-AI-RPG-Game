# Wie lange nach Ende der Erzählung sendet der Spieler die nächste Eingabe, verglichen mit der Extraktionsdauer?
import json, statistics, datetime, sys
B='/home/user/Claude-AI-RPG-Game/testrun_10b/'
runs=[B+'user-20261202-204327-283/originals/chat.jsonl',B+'user-20261203-033638-284/originals/chat.jsonl',B+'user-20261207-020724-286/originals/chat.jsonl',
B+'user-20261212-025145-287/originals/chat_02.jsonl',B+'user-20261212-092111-287/originals/chat.jsonl',B+'user-20261212-092111-287/originals/chat_02.jsonl',
B+'user-20261213-083903-288/originals/chat.jsonl',B+'user-20261214-180151-290/Avereth Engine Test v4 - 2026-12-14@18h01m51s270ms.jsonl',
B+'user-20261215-024428-290/Avereth Engine Test v4 - 2026-12-15@02h44m28s303ms.jsonl']
def ts(s):
    if not s or not isinstance(s,str) or 'T' not in s: return None
    return datetime.datetime.fromisoformat(s.replace('Z','+00:00')).timestamp()
allrows=[]
for p in runs:
    L=[json.loads(l) for l in open(p,encoding='utf-8',errors='replace')][1:]
    rows=[]
    for i,m in enumerate(L):
        r=(m.get('extra') or {}).get('avereth') or {}
        if m.get('is_user') or not r.get('extraction'): continue
        x=r['extraction']
        if not isinstance(x.get('ms'),(int,float)): continue
        fin=ts(m.get('gen_finished'))
        if fin is None: continue
        # next user message
        nxt=None
        for j in range(i+1,len(L)):
            if L[j].get('is_user'): nxt=L[j]; break
        if not nxt: continue
        t=ts(nxt.get('send_date'))
        if t is None: continue
        gap=t-fin; ext=x['ms']/1000
        rows.append((gap,ext,gap-ext, (nxt.get('mes') or '')[:40].replace('\n',' '), bool(((nxt.get('extra') or {}).get('avereth') or {}).get('action_input'))))
    allrows+=rows
    sl=[r[2] for r in rows]
    if sl: print(p.split('/')[-2] if 'originals' not in p else p.split('/')[-3], 'n',len(rows),'gap med %.1f'%statistics.median([r[0] for r in rows]),'ext med %.1f'%statistics.median([r[1] for r in rows]),'slack med %.1f'%statistics.median(sl),'slack<3s',sum(1 for s in sl if s<3),'slack<0',sum(1 for s in sl if s<0))
sl=sorted(r[2] for r in allrows)
print('ALL n',len(allrows),'gap med %.1f'%statistics.median([r[0] for r in allrows]),'ext med %.1f'%statistics.median([r[1] for r in allrows]))
print('slack quantiles', [round(sl[int(q*(len(sl)-1))],1) for q in (0,.1,.25,.5,.75,.9)])
for th in (0,2,5,10):
    print(f'slack<{th}s:', sum(1 for s in sl if s<th), '/', len(sl))
if '-v' in sys.argv:
    for r in sorted(allrows,key=lambda r:r[2])[:25]: print('%.1f %.1f %.1f %s %s'%r)
