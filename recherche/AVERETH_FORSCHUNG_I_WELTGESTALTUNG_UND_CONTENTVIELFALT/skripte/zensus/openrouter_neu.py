#!/usr/bin/env python3
"""Ergaenzung: OpenRouter-Inhalte je Serienordner abzueglich der Namen des persoenlichen Elternlaufs (gleicher Seed).
Aufruf: python3 -I openrouter_neu.py <testrun_10b-Verzeichnis> <alle_events.json> <runs-Verzeichnis> <ausgabe.json>"""
import json, os, sys, gzip, tarfile, importlib.util
from collections import defaultdict
here = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('ors', os.path.join(here, 'openrouter_scan.py'))
# openrouter_scan liest sys.argv beim Import; daher Argumente temporaer setzen
argv = sys.argv[:]
sys.argv = [argv[0], argv[1], os.devnull]
ors = importlib.util.module_from_spec(spec); spec.loader.exec_module(ors)
sys.argv = argv
allr = json.load(open(argv[2], encoding='utf-8'))
seed_run = {}
for fn in os.listdir(argv[3]):
    r = json.load(open(os.path.join(argv[3], fn), encoding='utf-8'))
    for rec in r['records']:
        for ev in rec.get('events') or []:
            if ev['t'] == 'campaign.started':
                seed_run[str(ev['d'].get('seed'))] = r['run']
user_names = {}
for r in allr:
    pl = {p['name'] for p in r['places'] if p.get('name')}
    np_ = set()
    for e in r['entities']:
        if e['kind'] == 'npc':
            for n in (e.get('name'), (e.get('upd') or {}).get('name')):
                if n: np_.add(n.split()[0])
    cl = {q.get('client') for q in r['quests'] if q.get('client')}
    user_names[r['run']] = (pl, np_, cl)
folders = defaultdict(lambda: {'seed': None, 'places': {}, 'npcs': {}, 'clients': set()})
for label, nm, raw in ors.sources():
    if nm == 'ERROR': continue
    objs = ors.parse_text(nm, raw.decode('utf-8', 'replace'))
    folder = label
    f = folders[folder]
    for o in objs:
        for t, d in ors.iter_events_from_obj(o):
            if t == 'campaign.started' and not f['seed']:
                f['seed'] = str(d.get('seed'))
            elif t == 'place.created':
                p = d.get('place') or {}
                if p.get('by') != 'dungeon' and p.get('name'):
                    pop = p.get('population') or {}
                    f['places'][p['name']] = {'kind': p.get('kind'), 'parent': p.get('parent'), 'species': pop.get('species')}
            elif t == 'entity.created':
                e = d.get('entity') or {}
                if e.get('kind') == 'npc' and e.get('name'):
                    f['npcs'][e['name']] = (e.get('traits') or '')[:100]
            elif t == 'entity.updated':
                s = d.get('set') or {}
                if s.get('name') and str(d.get('id', '')).startswith('npc.'):
                    f['npcs'].setdefault(s['name'], '(update)')
            elif t == 'quest.created':
                q = d.get('quest') or {}
                if q.get('client'): f['clients'].add(q['client'])
pf = defaultdict(set); nf = defaultdict(set); cf = defaultdict(set); detail = {}
for folder, f in folders.items():
    run = seed_run.get(f['seed'])
    upl, unp, ucl = user_names.get(run, (set(), set(), set()))
    newp = {n: v for n, v in f['places'].items() if n not in upl}
    newn = {n: v for n, v in f['npcs'].items() if n.split()[0] not in unp}
    newc = sorted(c for c in f['clients'] if c not in ucl)
    detail[folder] = {'seed': f['seed'], 'parent_user_run': run, 'new_places': newp, 'new_npcs': newn, 'new_clients': newc}
    for n in newp: pf[n].add(folder)
    for n in newn: nf[n.split()[0]].add(folder)
    for c in newc: cf[c].add(folder)
out = {'folders': len(folders), 'folders_with_events': sum(1 for f in folders.values() if f['seed']),
       'new_places_by_folders': sorted(((n, len(s), sorted(s)[:3]) for n, s in pf.items()), key=lambda x: (-x[1], x[0])),
       'new_npc_first_names_by_folders': sorted(((n, len(s)) for n, s in nf.items()), key=lambda x: (-x[1], x[0])),
       'new_clients_by_folders': sorted(((n, len(s)) for n, s in cf.items()), key=lambda x: (-x[1], x[0])),
       'detail': detail}
json.dump(out, open(argv[4], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('folders', out['folders'], 'with events', out['folders_with_events'])
print('distinct new places', len(pf), 'distinct new npc names', len(nf), 'distinct new clients', len(cf))
print('TOP new places', [(n, c) for n, c, _ in out['new_places_by_folders'][:40]])
print('TOP new npc', out['new_npc_first_names_by_folders'][:50])
