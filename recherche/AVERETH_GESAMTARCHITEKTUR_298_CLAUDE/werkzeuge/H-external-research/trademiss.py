import json, lzma, sys, re
MONEY=re.compile(r'\b(gold|coin|coins|pay|paid|buy|sell|sold|price|cost|haggle|trade|purchase|offer|deal|cheaper|worth)\b', re.I)
k=0
for f in sys.argv[1:]:
    with lzma.open(f,'rt',encoding='utf-8') as fh:
        for line in fh:
            o=json.loads(line)
            if o.get('role')!='plan' or o.get('repair'): continue
            msgs=o['request']['messages']; user=msgs[1]['content']; pm=user.split('PLAYER MESSAGE:')[-1].strip()
            hud=any('"kind":"trade.' in (m.get('content') or '') for m in msgs)
            if 'OFFERS:' in user or hud or MONEY.search(pm): continue
            c=o['response']['choices'][0]['message']['content'] or ''
            m=re.findall(r'"type"\s*:\s*"(buy|sell|pay|offer\.accept|offer\.decline)"', c)
            if m and k<8: k+=1; print(m, '|', pm[:140].replace('\n',' '))
