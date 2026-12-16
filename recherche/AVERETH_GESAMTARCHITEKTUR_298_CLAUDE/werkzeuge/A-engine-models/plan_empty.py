import json, glob, lzma, collections, re
files = sorted(glob.glob('/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261211-nutzertest/kampagnen/**/chat.jsonl.xz', recursive=True))
files += sorted(glob.glob('/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261210-*/kampagnen/**/chat.jsonl.xz', recursive=True))
B='/home/user/Claude-AI-RPG-Game/testrun_10b/'
user=[B+'user-20261202-204327-283/originals/chat.jsonl',B+'user-20261203-033638-284/originals/chat.jsonl',B+'user-20261207-020724-286/originals/chat.jsonl',
B+'user-20261212-025145-287/originals/chat_02.jsonl',B+'user-20261212-092111-287/originals/chat.jsonl',B+'user-20261212-092111-287/originals/chat_02.jsonl',
B+'user-20261213-083903-288/originals/chat.jsonl',B+'user-20261214-180151-290/Avereth Engine Test v4 - 2026-12-14@18h01m51s270ms.jsonl',
B+'user-20261215-024428-290/Avereth Engine Test v4 - 2026-12-15@02h44m28s303ms.jsonl']
def load(f):
    op = lzma.open(f,'rt',encoding='utf-8',errors='replace') if f.endswith('.xz') else open(f,encoding='utf-8',errors='replace')
    return [json.loads(l) for l in op][1:]
for label, fl in [('runner', files), ('user', user)]:
    c=collections.Counter(); types=collections.Counter(); ncmd=collections.Counter(); onlyother=0; total=0; mapped=collections.Counter()
    for f in fl:
        try: msgs=load(f)
        except Exception as e: continue
        for m in msgs:
            if not m.get('is_user'): continue
            r=(m.get('extra') or {}).get('avereth') or {}
            pl=r.get('plan')
            if not pl or pl.get('failed'): 
                if pl and pl.get('failed'): c['failed']+=1
                continue
            cmds=(r.get('interp') or {}).get('commands')
            if cmds is None: continue
            total+=1
            ncmd[min(len(cmds),4)]+=1
            for x in cmds: types[x.get('type')]+=1
            if cmds and all(x.get('type') in ('other',) for x in cmds): onlyother+=1
            mapped[str(pl.get('mapped'))[:20] if not isinstance(pl.get('mapped'),dict) else 'v3:'+str(pl['mapped'].get('kind'))]+=1
            if r.get('action_input'): c['hud_free']+=1
    print(label,'planned turns',total,'failed',c['failed'],'hud_free',c['hud_free'])
    print('  commands per plan',sorted(ncmd.items()))
    print('  empty plans share', round(ncmd[0]/max(total,1),3), ' only-"other" plans', onlyother, round(onlyother/max(total,1),3))
    print('  types',types.most_common(25))
    print('  mapped',mapped.most_common(10))
