"""Phase 1: manual labels (from reading the player's own words, the planner commands, the engine decision, narration
and extraction of every flagged turn) applied to labeled.json; everything not flagged keeps its bucket reading.
Writes classified.json and prints the tables. Indices refer to the deterministic lists of buckets.py/anomaly filter."""
import json, re, sys, collections
r = json.load(open(sys.argv[1]))
def real_rej(x): return [y for y in x['move_rej'] if not y.startswith('expected:met') and not y.startswith('expected:desk')]
T = [x for x in r if x['bucket'] == 'text_only']
P = [x for x in r if x['bucket'] == 'plan_only']
A = [x for x in r if x['bucket'] == 'both' and (real_rej(x) or (not x['moved'] and 'scene' not in x['plan_moves']) or 'scene' in x['plan_moves'])]
NORM = [x for x in r if x['bucket'] == 'both' and x not in A]
COND = re.compile(r"\b(if|when|once|after|before|later|tomorrow|tonight|in the morning|would you|will you|can you|could you|shall we|should we|first)\b|\?", re.I)
C = [x for x in NORM if COND.search(re.sub(r'"[^"]*"', '', x['input']))]
W = re.compile(r"\b(road|lane|path|door|gate|outside|upstairs|downstairs|home|inn|market|shop|street|ride|lead|show me|take me|bring me|visit|stop by|set off|leave|out|back|across|through|there|room|stairs|ladder|tavern|square|camp|bridge|ford|cave|ruin|chapel|dungeon|catacomb|warren|tunnel|hall|counter|board)\b", re.I)
N = [x for x in r if x['bucket'] == 'none' and W.search(re.sub(r'"[^"]*"', '', x['input']))]
L = {}
def lab(x, cls, cause, note=''): L[id(x)] = (cls, cause, note)
for i in (5, 6, 36, 48, 61, 78, 87, 101, 105, 110): lab(T[i], 'missing_go', 'planner')
for i in (13, 121): lab(T[i], 'ambiguous', '-')
lab(P[5], 'false_go', 'planner', 'departure while still listening to directions'); lab(P[10], 'false_go', 'planner', 'set off before the asked consent')
lab(P[15], 'real_instead_of_local', 'planner', 'harmless: no move booked')
for i, (cls, cause) in {2: ('access', 'planner'), 3: ('engine_refused', 'engine/topology'), 4: ('access', 'planner'), 7: ('engine_refused', 'engine/topology'),
        8: ('no_arrival', 'narrator'), 9: ('real_instead_of_local', 'planner'), 10: ('real_instead_of_local', 'planner'),
        14: ('wrong_target', 'planner'), 15: ('wrong_target', 'planner'), 16: ('wrong_target', 'planner'), 17: ('access', 'planner'),
        18: ('no_arrival', 'extractor/engine'), 19: ('no_arrival', 'extractor/engine'), 20: ('no_arrival', 'extractor/engine'),
        21: ('engine_refused', 'engine/topology'), 22: ('engine_refused', 'engine/topology'), 23: ('engine_refused', 'engine/topology'), 24: ('engine_refused', 'engine/topology'),
        25: ('no_arrival', 'narrator'), 28: ('wrong_target', 'planner'), 29: ('interrupted_ok', 'narrator (companion)'), 30: ('ambiguous', '-'),
        33: ('no_arrival', 'extractor/engine'), 34: ('no_arrival', 'extractor/engine'), 35: ('no_arrival', 'extractor/engine'), 36: ('no_arrival', 'extractor/engine'),
        37: ('local_instead_of_real', 'planner'), 39: ('local_instead_of_real', 'planner'), 46: ('interrupted_ok', 'narrator (street event)'),
        47: ('interrupted_ok', 'narrator (street event)'), 48: ('access', 'planner'), 51: ('no_arrival', 'extractor'), 53: ('wrong_target', 'planner+extractor'),
        55: ('local_instead_of_real', 'planner'), 58: ('invented_connection', 'narrator')}.items():
    lab(A[i], cls, cause)
lab(C[56], 'false_go', 'planner', 'entered the first section although he stops outside to listen')
lab(N[66], 'missing_go', 'planner'); lab(N[70], 'missing_go', 'planner')
def band(b):
    v = int(str(b).rsplit('.', 1)[-1]) if b else 0
    return '.205-.211' if v <= 211 else '.213-.235' if v <= 235 else '.241-.251' if v <= 251 else '.261-.268'
for x in r:
    cls = L.get(id(x))
    if cls: x['cls'], x['cause'], x['note'] = cls
    elif x['bucket'] in ('both', 'plan_only'): x['cls'], x['cause'], x['note'] = 'move_ok', '-', ''
    else: x['cls'], x['cause'], x['note'] = 'no_move_ok', '-', ''
    x['band'] = band(x['build']); x['personal'] = x['run'].startswith('user-')
json.dump(r, open(sys.argv[2], 'w'))
MOVE_INTENT = {'move_ok', 'missing_go', 'access', 'wrong_target', 'local_instead_of_real', 'real_instead_of_local', 'engine_refused', 'no_arrival', 'interrupted_ok', 'invented_connection'}
PLANNER_ERR = {'missing_go', 'access', 'wrong_target', 'local_instead_of_real', 'real_instead_of_local'}
def table(rows, title):
    print(f"\n### {title}")
    print('| Band | Planner-Züge | Bewegungsabsicht | Planner korrekt | fehlender GO | Zugang/Eintritt | falsche Identität | lokal statt Wechsel | Wechsel statt lokal | falsch positiv | nach Engine/Extraktion nicht angekommen | Narrator |')
    print('|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|')
    for b in ['.205-.211', '.213-.235', '.241-.251', '.261-.268', 'alle']:
        rs = [x for x in rows if b == 'alle' or x['band'] == b]
        intent = [x for x in rs if x['cls'] in MOVE_INTENT]
        cnt = collections.Counter(x['cls'] for x in rs)
        perr = sum(cnt[k] for k in PLANNER_ERR)
        ok = len(intent) - perr
        pct = lambda n, d: f"{n} ({100*n/d:.1f} %)" if d else str(n)
        booked = sum(1 for x in rs if x['plan_moves'])
        print(f"| {b} | {len(rs)} | {len(intent)} | {pct(ok, len(intent))} | {cnt['missing_go']} | {cnt['access']} | {cnt['wrong_target']} | {cnt['local_instead_of_real']} | {cnt['real_instead_of_local']} | {cnt['false_go']} von {booked} GO-Zügen | {cnt['engine_refused'] + cnt['no_arrival'] - sum(1 for x in rs if x['cls']=='no_arrival' and x['cause']=='narrator')} | {cnt['invented_connection'] + sum(1 for x in rs if x['cls']=='no_arrival' and x['cause']=='narrator')} |")
table(r, 'Alle Läufe')
table([x for x in r if x['personal']], 'Persönliche Läufe User08–19')
table([x for x in r if not x['personal']], 'Automatisierte Modellserien')
print('\nambiguous', sum(1 for x in r if x['cls'] == 'ambiguous'), 'interrupted_ok', sum(1 for x in r if x['cls'] == 'interrupted_ok'))
print('\nerrors:')
for x in r:
    if x['cls'] not in ('move_ok', 'no_move_ok'):
        print(f"- {x['band']} {x['build'][-3:]} {x['run'][:45]} t{x['turn']} {x['cls']} [{x['cause']}] {x['input'][:90]!r}")
