import json,glob,os,sys,collections
base='/home/user/Claude-AI-RPG-Game/testrun_10b'
runs=sorted(glob.glob(base+'/user-2026121*'))
for r in runs:
    for f in glob.glob(r+'/**/*.jsonl',recursive=True):
        c=collections.Counter(); seen=0
        for line in open(f,encoding='utf-8'):
            try: m=json.loads(line)
            except: continue
            if not m.get('is_user'): continue
            ai=(m.get('extra') or {}).get('avereth_action_input')
            if not ai: continue
            k=ai.get('selection',{}).get('kind')
            if k in ('quest.accept','quest.turn_in','board.read','guild.register','trade.accept','trade.ask'):
                tag=k+'|'+ai.get('mode','?')+('|guildRoutine' if ai.get('guildRoutine') else '')+('|tradeRoutine' if ai.get('tradeRoutine') else '')+('|gen' if ai.get('generated') else '')
                c[tag]+=1
        print(os.path.relpath(f,base)[:90]); 
        for k,v in sorted(c.items()): print('   ',v,k)
