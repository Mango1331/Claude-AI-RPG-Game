#!/usr/bin/env python3
"""Natürliche Gelegenheiten der Klassen K2 (Gildenniederlassung) und K3 (Brett-Ortsidentität) je Lauf, aus den Originalen.
K2: Betreten eines Orts mit Gildennamen ohne Niederlassung (guild_branch-Ablehnung, hall-Ablehnungen 'not at a Guild hall',
erzeugte Niederlassung). K3: vom Brett geschaffener Ort, dessen Name eine Attributvariante eines bestehenden Orts ist
(Erkennung über die Namensform; Startorte aus dem ersten Zustand), und population-Ablehnungen mit dieser Population."""
import json, lzma, re, sys
from pathlib import Path
LAB = Path(__file__).resolve().parents[1]
lab = lambda t: re.sub(r'^(the|a|an) ', '', re.sub(r'\s+', ' ', re.sub(r"[^a-z0-9' ]+", ' ', (t or '').lower())).strip())
APART = set('north south east west northern southern eastern western upper lower inner outer middle first second third fourth fifth last new far near little great lesser greater big small other'.split())
TIE = set('of in on at by near behind beside beyond below above beneath under over outside inside past across along opposite between off from to toward towards for with and'.split())
sig = lambda l: [w for w in l.split() if len(w) > 2 and w not in ('the', 'and', 'old')]
def variant(a, b):
    x, y = lab(a).split(), lab(b).split()
    lo, sh = (x, y) if len(x) >= len(y) else (y, x)
    ex = lo[:len(lo) - len(sh)]
    if not ex or len(ex) > 2 or lo[len(ex):] != sh: return False
    if any("'" in w or re.search(r'\d', w) or w in APART or w in TIE for w in ex): return False
    return len(sig(' '.join(sh))) >= 3
for key in sys.argv[1:]:
    msgs = [json.loads(l) for l in lzma.open(LAB / 'originals' / key / 'chat.jsonl.xz', 'rt') if l.strip()][1:]
    names = {'loc.start': None}
    start = re.search(r'Location:\s*Public roadside verge outside ([A-Za-z]+)', json.dumps(msgs[:3]))
    known = [f'public roadside verge outside {start.group(1)}'] if start else []
    k2 = {'guild_branch_refused': 0, 'not_at_hall_refused': 0, 'branch_established': 0}
    k3 = {'variant_places': [], 'population_refusals_on_variant': 0}
    t = 0; variants = set(); places = {}
    if start: places['loc.' + start.group(1).lower() + '.verge'] = known[0]
    for m in msgs:
        if m.get('is_user'): t += 1
        r = (m.get('extra') or {}).get('avereth') or {}
        for e in r.get('events') or []:
            d = e.get('d') or {}
            if e.get('t') == 'place.created':
                p = d['place']
                if p.get('by') == 'guild' and any(variant(n, p['name']) for n in known): variants.add(p['id']); k3['variant_places'].append((t, p['name']))
                known.append(p['name'])
            if e.get('t') == 'quest.created' and (d.get('quest') or {}).get('hunt'):
                q = d['quest']; at = q['hunt']['at']
                where = next((o.get('where') for o in q.get('objectives') or [] if o.get('verb') == 'DEFEAT'), None)
                pname = places.get(at)
                if where and pname and lab(pname) != lab(where): k3.setdefault('variant_resolved', []).append((t, where, pname))
            if e.get('t') == 'place.created': places[d['place']['id']] = d['place']['name']
            if e.get('t') == 'place.updated' and 'guild_hall' in json.dumps(d.get('set', {})): k2['branch_established'] += 1
            if e.get('t') == 'cmd.resolved' and 'not at a Guild hall' in json.dumps(d): k2['not_at_hall_refused'] += 1
            if 'reject' in e.get('t', ''):
                if d.get('rule') == 'guild_branch': k2['guild_branch_refused'] += 1
                if d.get('rule') == 'population' and (d.get('item') or {}).get('population') in variants: k3['population_refusals_on_variant'] += 1
    print(json.dumps({'key': key, 'inputs': t, 'K2': k2, 'K3': k3}, ensure_ascii=False))
