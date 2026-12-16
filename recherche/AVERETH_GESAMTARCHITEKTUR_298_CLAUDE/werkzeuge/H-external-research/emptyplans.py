import json, lzma, sys, collections, re
n=0; empty=0; types=collections.Counter(); hud=0; hud_empty=0; ncmd=collections.Counter()
for f in sys.argv[1:]:
    with lzma.open(f,'rt',encoding='utf-8') as fh:
        for line in fh:
            try:o=json.loads(line)
            except: continue
            if o.get('role')!='plan' or o.get('repair'): continue
            r=o.get('response') or {}
            try: content=r['choices'][0]['message']['content'] or ''
            except Exception: continue
            m=re.search(r'\{.*\}', content, re.S)
            try: j=json.loads(m.group(0)) if m else None
            except Exception: j=None
            if j is None: continue
            n+=1
            cmds=j.get('commands') or []
            ishud=any('HOST HUD SELECTION' in (x.get('content') or '') for x in o['request']['messages'])
            hud+=ishud
            ncmd[min(len(cmds),4)]+=1
            if not cmds: empty+=1; hud_empty+=ishud
            for c in cmds: types[c.get('type')]+=1
print('plans',n,'empty',empty,round(100*empty/n,1),'% ; with HUD selection',hud,'(empty',hud_empty,')')
print('commands per plan',sorted(ncmd.items()))
print(types.most_common(25))
