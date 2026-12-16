import json, lzma, sys, re
MONEY=re.compile(r'\b(gold|coin|coins|pay|paid|buy|sell|sold|price|cost|haggle|trade|purchase|offer|deal|cheaper|worth)\b', re.I)
n=0; offers=0; words=0; either=0; tradecmd=0; tradecmd_ctx=0
for f in sys.argv[1:]:
    with lzma.open(f,'rt',encoding='utf-8') as fh:
        for line in fh:
            try:o=json.loads(line)
            except: continue
            if o.get('role')!='plan' or o.get('repair'): continue
            msgs=o['request']['messages']; user=msgs[1]['content']
            pm=user.split('PLAYER MESSAGE:')[-1]
            hudtrade=any('"kind":"trade.' in (m.get('content') or '') for m in msgs)
            a=('OFFERS:' in user) or hudtrade; b=bool(MONEY.search(pm))
            n+=1; offers+=a; words+=b; either+=(a or b)
            try: content=o['response']['choices'][0]['message']['content'] or ''
            except Exception: content=''
            t=bool(re.search(r'"type"\s*:\s*"(buy|sell|pay|offer\.accept|offer\.decline)"', content))
            tradecmd+=t; tradecmd_ctx+=(t and (a or b))
print(f'plans {n}; trade context (OFFERS/HUD trade) {offers} ({100*offers/n:.1f}%); money words in message {words} ({100*words/n:.1f}%); either {either} ({100*either/n:.1f}%)')
print(f'plans with trade commands {tradecmd}; of them inside gate {tradecmd_ctx} ({100*tradecmd_ctx/max(1,tradecmd):.1f}%)')
