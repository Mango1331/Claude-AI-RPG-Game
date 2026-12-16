import json,glob,collections
base='/home/user/Claude-AI-RPG-Game/testrun_10b'
runs=['user-20261212-025145-287','user-20261212-092111-287','user-20261213-083903-288','user-20261214-061727-289','user-20261214-180151-290','user-20261215-024428-290']
for r in runs:
    files=sorted(glob.glob(base+'/'+r+'/**/*.jsonl',recursive=True),key=lambda f:-len(open(f,encoding='utf-8').read()))
    if not files: print(r,'no jsonl'); continue
    f=files[0]
    msgs=[]
    for l in open(f,encoding='utf-8'):
        try:m=json.loads(l)
        except:continue
        if 'mes' in m: msgs.append(m)
    c=collections.Counter(); last_user=None
    for m in msgs:
        ex=(m.get('extra') or {})
        av=ex.get('avereth') or {}
        evs=av.get('events') or []
        tx=[e for e in evs if isinstance(e,dict) and e.get('t')=='transaction.completed']
        if m.get('is_user'):
            ai=ex.get('avereth_action_input'); last_user=('hud:'+ai['selection']['kind']) if ai else ('cmd' if m['mes'].strip().startswith('#') else 'free')
            if tx: c[last_user+'|user-record']+=len(tx)
        else:
            if tx: c[(last_user or '?')+'|reply']+=len(tx)
    print(r,len(msgs),dict(c))
