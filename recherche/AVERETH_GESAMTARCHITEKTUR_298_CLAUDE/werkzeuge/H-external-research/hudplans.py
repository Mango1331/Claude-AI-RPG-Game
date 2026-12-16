import json, lzma, sys, collections, re
n=0; same=0; ex=[]; extra=0
for f in sys.argv[1:]:
    with lzma.open(f,'rt',encoding='utf-8') as fh:
        for line in fh:
            try:o=json.loads(line)
            except: continue
            if o.get('role')!='plan' or o.get('repair'): continue
            msgs=o['request']['messages']
            hud=[m for m in msgs if 'HOST HUD SELECTION' in (m.get('content') or '')]
            if not hud: continue
            n+=1
            user=msgs[1]['content']
            pm=user.split('PLAYER MESSAGE:')[-1].strip()[:300]
            try: content=o['response']['choices'][0]['message']['content']
            except Exception: content=''
            m=re.search(r'\{.*\}', content or '', re.S)
            try: j=json.loads(m.group(0))
            except Exception: j={}
            cmds=j.get('commands') or []; bound=set((j.get('hud_binding') or {}).get('seqs') or [])
            unbound=[c for c in cmds if c.get('seq') not in bound]
            if unbound: extra+=1
            if len(ex)<6: ex.append((pm[:120], [c.get('type') for c in cmds], sorted(bound)))
print('HUD plans',n,'with additional unbound commands',extra)
for e in ex: print(e)
