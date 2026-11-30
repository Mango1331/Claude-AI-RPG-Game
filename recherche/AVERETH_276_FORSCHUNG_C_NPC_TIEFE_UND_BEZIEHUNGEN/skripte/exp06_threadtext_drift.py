"""Forschung C · Experiment 06 – Überschreiben Thread-Aktualisierungen den Inhalt persönlicher Anliegen?
Zählt je Lauf (entdoppelt über Lauf+Thread-ID+Text) Threads mit NPC-Bezug, deren Text bei einem Update ersetzt wurde,
und ob dabei Orts-/Zeitangaben (Treffpunkt, morgen, Abend) verschwanden. Nur lesend.
Aufruf: python3 -I exp06_threadtext_drift.py exp02_korpus.json"""
import json, sys, re, importlib.util, collections, difflib
spec = importlib.util.spec_from_file_location('k', __file__.replace('exp06_threadtext_drift.py', 'exp02_korpus_extraktion.py'))
k = importlib.util.module_from_spec(spec); spec.loader.exec_module(k)
WHEN = re.compile(r"\b(tomorrow|tonight|evening|morning|by dusk|at dawn|next week|in \w+ days?|at the [A-Z][\w' ]+|be at|meet)\b", re.I)
d = json.load(open(sys.argv[1]))
res = collections.Counter(); samples = []; best = {}
for r in d['runs']:
    if 'error' in r: continue
    hist = collections.defaultdict(list)
    for e in k.load(r['path']):
        if e.get('t') == 'thread.set':
            th = (e.get('d') or {}).get('thread') or e.get('d') or {}
            hist[th.get('id')].append(th)
    for tid, hs in hist.items():
        key = (tid, hs[0].get('text'))  # the same thread in a shared start prefix or a cumulative export: keep the longest history
        if key not in best or len(hs) > len(best[key][1]): best[key] = (r, hs)
for (tid, _), (r, hs) in best.items():
    if True:
        if not any(str(x).startswith('npc.') or x == 'pc' for x in (hs[-1].get('who') or [])): continue
        res['threads_with_npc_or_pc'] += 1
        texts = [h.get('text') for h in hs]
        if len(set(texts)) > 1:
            res['text_replaced'] += 1
            sim = difflib.SequenceMatcher(None, texts[0] or '', texts[-1] or '').ratio()
            if sim < 0.5: res['text_replaced_strongly'] += 1
            lost = [w.group(0) for w in WHEN.finditer(' '.join(texts[:-1])) if w.group(0).lower() not in (texts[-1] or '').lower()]
            if lost:
                res['when_where_lost'] += 1
                samples.append({'run': '/'.join(r['path'].split('/')[-3:]), 'id': tid, 'lost': sorted(set(lost))[:4], 'first': texts[0][:140], 'last': (texts[-1] or '')[:140]})
        if len({h.get('kind') for h in hs}) > 1: res['kind_changed'] += 1
print(json.dumps({'counts': dict(res), 'samples': samples[:12]}, ensure_ascii=False, indent=1))
