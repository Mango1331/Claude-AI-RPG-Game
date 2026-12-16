import json, collections
exec(open('reject_rules.py').read().split('rules=')[0])
acc=0; rej=collections.Counter(); keys=collections.Counter()
for p in runs:
    for l in open(p,encoding='utf-8',errors='replace'):
        m=json.loads(l)
        if m.get('is_user'): continue
        r=(m.get('extra') or {}).get('avereth')
        if not r: continue
        for e in r.get('events') or []:
            if e.get('t')=='memory.recorded':
                d=e.get('d') or {}
                if d.get('regard') or 'regard' in json.dumps(d)[:2000]: acc+=1
                keys[tuple(sorted(d.keys()))[:6]]+=1
        for x in r.get('rejected') or []:
            if x.get('rule') in ('regard_evidence','regard_value','regard_player','regard_scope','regard_mood','regard_holder','plan_evidence','standpoint_evidence'): rej[x['rule']]+=1
print('memory.recorded with regard',acc, 'rejected',dict(rej))
print(keys.most_common(5))
