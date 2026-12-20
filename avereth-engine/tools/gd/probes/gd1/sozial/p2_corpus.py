# Probe 2: social mechanics in the owner's natural playtests (.283-.320): which social events occur at all?
import json, glob, gzip, collections, os, sys
base = '/tmp/claude-0/s/406437854696/scratchpad/main-docs/testrun_10b'
files = sorted(set(glob.glob(base + '/user-2026120[2-9]*/originals/events*.json') + glob.glob(base + '/user-202612[1-2]*/originals/events*.json') + glob.glob(base + '/user-202612[1-2]*/avereth-events-*.json')))
tot = collections.Counter()
for f in files:
    try: d = json.load(open(f))
    except Exception as e: print('skip', f, e); continue
    c = collections.Counter(); npcs = set(); turns = 0
    for rec in d:
        turns += 1 if rec.get('user') else 0
        for e in rec.get('events', []):
            t = e.get('t'); dd = e.get('d', {})
            c[t] += 1
            if t == 'entity.created' and dd.get('entity', {}).get('kind') == 'npc': npcs.add(dd['entity']['id'])
            if t == 'memory.recorded' or t == 'memory.added':
                m = dd.get('memory', dd)
                if m.get('regard'): c['~regard_note'] += 1
            if t == 'fact.set' or t == 'fact.created':
                fct = dd.get('fact', dd)
                if fct.get('p') == 'agenda': c['~agenda'] += 1
                if fct.get('p') in ('voice', 'manner', 'interest'): c['~anchor'] += 1
            if t in ('thread.opened', 'thread.updated', 'thread.set'):
                th = dd.get('thread', dd); c['~thread_' + str(th.get('kind'))] += 1
            if t == 'encounter.updated' or t == 'encounter.ended':
                pass
    keys = ['party.member', 'party.agreement', 'party.claim', 'helper.agreement', 'relation.set', 'relation.changed', '~regard_note', '~agenda', '~anchor', '~thread_plan', '~thread_promise', '~thread_debt', '~thread_rumor', 'level.up']
    name = f.replace(base + '/', '')[:60]
    print(f'{name:60s} userTurns={turns:3d} npcs={len(npcs):3d} ' + ' '.join(f'{k.replace("party.","p.")}={c[k]}' for k in keys if c[k]))
    tot.update(c); tot['~npcs'] += len(npcs); tot['~turns'] += turns
print('TOTAL', {k: v for k, v in tot.items() if k.startswith('~') or k.startswith('party') or k.startswith('helper') or k.startswith('relation') or k in ('memory.recorded','memory.added','fact.set')})
# list memory-ish event types seen
print(sorted(k for k in tot if 'memor' in k or 'fact' in k or 'thread' in k or 'surrender' in k or 'negotiat' in k))
