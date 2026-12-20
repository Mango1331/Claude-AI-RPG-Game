# Probe 2b: regard notes, agenda/anchor facts and party/helper events in the owner's playtests (events*.json and chat.original.jsonl.gz)
import json, glob, gzip, collections
base = '/tmp/claude-0/s/406437854696/scratchpad/main-docs/testrun_10b'
tot = collections.Counter(); preds = collections.Counter()
def scan(evs):
    for e in evs:
        t = e.get('t'); d = e.get('d', {}); tot[t] += 1
        if t == 'memory.recorded' and d.get('memory', {}).get('regard'): tot['~regard'] += 1
        if t == 'fact.asserted': preds[d.get('fact', {}).get('p')] += 1
for f in sorted(set(glob.glob(base + '/user-202612*/originals/events*.json') + glob.glob(base + '/user-202612[1-2]*/avereth-events-*.json'))):
    for rec in json.load(open(f)): scan(rec.get('events', []))
for f in sorted(glob.glob(base + '/user-202612*/*/chat.original.jsonl.gz')):
    for l in gzip.open(f, 'rt'):
        if not l.strip(): continue
        av = (json.loads(l).get('extra') or {}).get('avereth') or {}
        for r in av.get('records') or []:
            if isinstance(r, dict): scan(r.get('events', []))
print({k: tot[k] for k in ['~regard', 'relation.set', 'relation.changed', 'party.member', 'party.agreement', 'helper.agreement', 'memory.recorded']})
print({k: preds[k] for k in ['agenda', 'voice', 'manner', 'interest', 'occupation']})
