"""Forschung C · Experiment 04 – Steckt Haltungsinformation bereits in Erinnerungen und freien Fakten?
Sucht in eindeutigen (entdoppelten) narrated-Erinnerungen mit NPC-Beteiligung und freien NPC-Fakten nach Wörtern für
Haltung/Beziehung gegenüber Alaric. Nur lesend; Wortliste ist ein grober Indikator, keine Klassifikation.
Aufruf: python3 -I exp04_haltung_in_erinnerungen.py exp02_korpus.json"""
import json, sys, re, importlib.util, collections
spec = importlib.util.spec_from_file_location('k', __file__.replace('exp04_haltung_in_erinnerungen.py', 'exp02_korpus_extraktion.py'))
k = importlib.util.module_from_spec(spec); spec.loader.exec_module(k)
RE = re.compile(r"\b(trust\w*|distrust\w*|doubt\w*|grateful|gratitude|thank\w*|respect\w*|resent\w*|admir\w*|warm\w* to|likes?|liked|dislik\w*|suspicious|suspects?|wary|impress\w*|offend\w*|insult\w*|angry with|forgiv\w*|owes?|owed|won't forget|will not forget|fond|flirt\w*|rival\w*|jealous\w*|betray\w*|disappoint\w*|reassess\w*|vouch\w*|sceptic\w*|skeptic\w*|worth)\b", re.I)
d = json.load(open(sys.argv[1]))
seen = set(); hits = []; total = 0; by_run = collections.Counter()
for r in d['runs']:
    if 'error' in r: continue
    for e in k.load(r['path']):
        t, dd = e.get('t'), e.get('d') or {}
        if t == 'memory.recorded':
            m = dd.get('memory') or dd
            if (m.get('kind') or 'narrated') != 'narrated' or (m.get('importance') or 5) < 6: continue
            if not any(str(x).startswith('npc.') for x in (m.get('who') or [])): continue
            key = ('m', m.get('text'))
            if key in seen: continue
            seen.add(key); total += 1
            if RE.search(str(m.get('text'))): hits.append(('memory', '/'.join(r['path'].split('/')[-3:]), m.get('text')[:170])); by_run[r['path']] += 1
        elif t == 'fact.asserted':
            f = dd.get('fact') or dd
            if not str(f.get('s', '')).startswith('npc.'): continue
            key = ('f', f.get('s'), f.get('p'), f.get('o'))
            if key in seen: continue
            seen.add(key)
            txt = f"{f.get('p')}: {f.get('o')}"
            if RE.search(txt) and f.get('p') not in ('occupation',):
                hits.append(('fact', '/'.join(r['path'].split('/')[-3:]), txt[:170]))
print(json.dumps({'unique_social_memories': total, 'memory_hits': sum(1 for h in hits if h[0] == 'memory'),
                  'fact_hits': sum(1 for h in hits if h[0] == 'fact'), 'samples': hits[:40]}, ensure_ascii=False, indent=1))
