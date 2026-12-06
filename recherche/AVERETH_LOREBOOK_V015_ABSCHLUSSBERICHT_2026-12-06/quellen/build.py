#!/usr/bin/env python3
"""Build Avereth World Lore v0.15 from v0.14 + new_entries.py + mods.py (scratchpad draft builder).

Usage: python3 -I build.py <v0.14.json> <out.json>
Keeps every untouched v0.14 entry byte-identical in its fields; new entries copy the field set of v0.14 uid 47.
"""
import copy, json, sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
ns = {}
exec(open(os.path.join(HERE, 'new_entries.py'), encoding='utf-8').read(), ns)
mods = {}
if os.path.exists(os.path.join(HERE, 'mods.py')):
    exec(open(os.path.join(HERE, 'mods.py'), encoding='utf-8').read(), mods)

src, out = sys.argv[1], sys.argv[2]
book = json.load(open(src, encoding='utf-8'))
entries = book['entries']

for uid, r in ns['REALMS'].items():
    entries[str(uid)]['content'] = r['content']
    if 'keys' in r:
        entries[str(uid)]['key'] = r['keys']

for uid, m in mods.get('MODS', {}).items():
    e = entries[str(uid)]
    for k, v in m.items():
        if k == 'keys':
            e['key'] = v
        elif k == 'replace':
            for old, new in v:
                assert e['content'].count(old) == 1, (uid, old)
                e['content'] = e['content'].replace(old, new)
        else:
            e[k] = v

for uid in mods.get('REMOVE', []):
    del entries[str(uid)]

template = copy.deepcopy(entries['47'])
nxt = max(int(k) for k in entries) + 1
for n in ns['NEW']:
    e = copy.deepcopy(template)
    e.update(uid=nxt, key=n['keys'], comment=n['comment'], content=n['content'], order=n['order'])
    if n.get('keysecondary'):
        e.update(keysecondary=n['keysecondary'], selectiveLogic=n.get('selectiveLogic', 0), selective=True)
    entries[str(nxt)] = e
    nxt += 1

book['originalData'] = {
    'name': 'Avereth World Lore v0.15',
    'description': ("Character Lore for the Avereth narrator card: static world canon, public custom of the five great powers "
                    "(Valedorn Crown, Caelreth, Duskreach, Ashen Scale Dominion, Verdant Fang Court), narrow-keyed subcultures, "
                    "species cards and two early legends told as tales, plus generation scaffolds. The Avereth Engine stays "
                    "authoritative for mechanics and state; see docs/LOREBOOK.md."),
}
json.dump(book, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
open(out, 'a', encoding='utf-8').write('\n')
print('entries', len(entries))
