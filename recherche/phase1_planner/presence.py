"""Phase 1: scene attribution of new people, creatures and objects in the extraction of every reply (same corpus and
dedup as extract_turns.py): accepted person.new/creature.new/object.new vs. rejected, by rule, per build band."""
import json, sys, os, collections, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from extract_turns_lib import chats
seen = set(); stats = collections.defaultdict(collections.Counter)
def band(b):
    try: v = int(str(b).rsplit('.', 1)[-1])
    except Exception: return None
    return '.205-.211' if v <= 211 else '.213-.235' if v <= 235 else '.241-.251' if v <= 251 else '.261-.268'
for run, src, data in chats(sys.argv[1]):
    try: msgs = [json.loads(l) for l in data.decode('utf-8').splitlines() if l.strip()]
    except Exception: continue
    for m in msgs:
        if not isinstance(m, dict) or m.get('is_user'): continue
        r = (m.get('extra') or {}).get('avereth') or {}
        b = band(r.get('build'))
        if not b or not r.get('extraction'): continue
        k = hashlib.sha1((m.get('mes') or '').encode()).hexdigest()
        if k in seen: continue
        seen.add(k)
        ev = r.get('events') or []
        for e in ev:
            if e.get('t') == 'entity.created': stats[b]['created:' + e['d']['entity'].get('kind', '?')] += 1
            if e.get('t') == 'object.created': stats[b]['created:object'] += 1
            if e.get('t') == 'delta.rejected':
                it = e['d'].get('item') or {}
                t = it.get('type')
                if t in ('person.new', 'creature.new', 'object.new', 'enter', 'person.named'):
                    stats[b][f"rej:{t}:{e['d'].get('rule')}"] += 1
        stats[b]['replies'] += 1
for b in sorted(stats):
    s = stats[b]
    print(b, 'replies', s['replies'], 'created', {k[8:]: v for k, v in s.items() if k.startswith('created:')})
    for k, v in sorted(((k, v) for k, v in s.items() if k.startswith('rej:')), key=lambda kv: -kv[1])[:14]: print('   ', k, v)
