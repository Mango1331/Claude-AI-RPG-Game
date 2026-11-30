"""Forschung C · Experiment 07 – Ankerquote je wiederkehrender Person.
Je Lauf: NPCs mit mindestens zwei Eintritten (scene.entered, Näherung für spätere Begegnung) und ob sie mindestens einen
Anker (voice/manner/interest) erhielten; entdoppelt über (Lauftyp, NPC-ID, erster Ankerwert) für gemeinsame Startpräfixe.
Aufruf: python3 -I exp07_anker_quote.py exp02_korpus.json"""
import json, sys, importlib.util, collections
spec = importlib.util.spec_from_file_location('k', __file__.replace('exp07_anker_quote.py', 'exp02_korpus_extraktion.py'))
k = importlib.util.module_from_spec(spec); spec.loader.exec_module(k)
d = json.load(open(sys.argv[1]))
def typ(p): return 'npc_pilot' if 'npcpilot' in p else ('persoenlich' if ('/user12/' in p or '/user-2026' in p) else 'openrouter')
agg = collections.defaultdict(lambda: collections.Counter()); seen = set(); examples = collections.defaultdict(list)
for r in d['runs']:
    if 'error' in r: continue
    t = typ(r['path']); ent = collections.Counter(); anc = collections.defaultdict(list)
    for e in k.load(r['path']):
        dd = e.get('d') or {}
        if e.get('t') == 'scene.entered':
            for i in (dd.get('ids') or ([dd.get('id')] if dd.get('id') else [])):
                if str(i).startswith('npc.'): ent[i] += 1
        if e.get('t') == 'fact.asserted':
            f = dd.get('fact') or dd
            if str(f.get('s', '')).startswith('npc.') and str(f.get('p')) in ('voice', 'manner', 'interest'): anc[f['s']].append(f"{f['p']}: {f['o']}")
    for npc, n in ent.items():
        if n < 2: continue
        key = (t, npc, anc[npc][0] if anc[npc] else None, r['path'].split('/')[-3] if t == 'openrouter' else r['path'])
        if (t, npc, anc[npc][0] if anc[npc] else '-') in seen: continue
        seen.add((t, npc, anc[npc][0] if anc[npc] else '-'))
        agg[t]['returning_npcs'] += 1
        if anc[npc]: agg[t]['with_anchor'] += 1; examples[t].append(f"{npc}: {anc[npc][-1][:80]}")
print(json.dumps({t: dict(v) for t, v in agg.items()}, indent=1)); print(json.dumps({t: v[:12] for t, v in examples.items()}, ensure_ascii=False, indent=1))
