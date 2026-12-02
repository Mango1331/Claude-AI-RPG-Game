#!/usr/bin/env python3
"""Forschung .283 (Claude) - User23-Auswertung aus den Originalen, ohne Providerrequests.

Eingaben: calls.json (Ausgabe von Forschung F werkzeuge/st_log_parse.py auf originals/st_log_01.txt.gz, entpackt) und
originals/chat.jsonl. Ausgabe (JSON): Cachezaehler je Rolle, Reasoning-/Inhaltsanteile, Zusammensetzung der
Extractor-Antworten (Evidenzzitate, Nullfelder, Deltatypen), Theil-Sen-/OLS-Fit X-Dauer ~ Ausgabetokens aus den
Records (extraction.llm), Zugarten und Speicherzusammensetzung des Chats.
Aufruf: python3 -I user23_auswertung.py <calls.json> <chat.jsonl> [out.json]
"""
import json, sys, collections, statistics as st
calls = json.load(open(sys.argv[1])); chat = [json.loads(l) for l in open(sys.argv[2], encoding='utf-8') if l.strip()]
out = {}
# 1. cache counters and reasoning share per role (physical log)
roles = collections.defaultdict(lambda: dict(n=0, prompt=0, completion=0, cached=0, reasoning_chars=0, content_chars=0))
for k in calls:
    r = k.get('resp') or {}; u = r.get('usage') or {}; m = (r.get('choices') or [{}])[0].get('message') or {}
    a = roles[k['role']]; a['n'] += 1; a['prompt'] += u.get('prompt_tokens') or 0; a['completion'] += u.get('completion_tokens') or 0
    a['cached'] += (u.get('prompt_tokens_details') or {}).get('cached_tokens') or u.get('cached_tokens') or 0
    a['reasoning_chars'] += len(m.get('reasoning') or ''); a['content_chars'] += len(m.get('content') or '')
for a in roles.values():
    a['reasoning_share_chars'] = round(a['reasoning_chars'] / max(1, a['reasoning_chars'] + a['content_chars']), 3)
out['roles'] = roles
# 2. extractor answers: evidence, null fields, delta types
comp = dict(content_chars=0, evidence_chars=0, null_field_chars=0, fields=0, null_fields=0); types = collections.Counter()
def walk(o):
    if isinstance(o, dict):
        for k, v in o.items():
            comp['fields'] += 1
            if v is None:
                comp['null_fields'] += 1; comp['null_field_chars'] += len(json.dumps({k: None})) - 2
            if k == 'evidence' and isinstance(v, str):
                comp['evidence_chars'] += len(v)
            walk(v)
    elif isinstance(o, list):
        for v in o:
            walk(v)
for k in calls:
    if k['role'] != 'extractor' or not k.get('resp'):
        continue
    t = k['resp']['choices'][0]['message'].get('content') or ''; comp['content_chars'] += len(t)
    try:
        j = json.loads(t[t.find('{'):t.rfind('}') + 1])
    except Exception:
        continue
    walk(j); types.update(d.get('type') for d in j.get('deltas') or [])
comp['evidence_share'] = round(comp['evidence_chars'] / comp['content_chars'], 3); comp['null_share'] = round(comp['null_field_chars'] / comp['content_chars'], 3)
out['extractor_content'] = comp; out['delta_types'] = types.most_common()
# 3. X duration ~ output tokens from records (first call of each extraction)
pts = []
for m in chat[1:]:
    x = ((m.get('extra') or {}).get('avereth') or {}).get('extraction') or {}
    for c in x.get('llm') or []:
        if c.get('ms') and c.get('completion'):
            pts.append((c['completion'], c['ms'] / 1000))
def theil_sen(p):
    s = [(y2 - y1) / (x2 - x1) for i, (x1, y1) in enumerate(p) for x2, y2 in p[i + 1:] if x2 != x1]
    b = st.median(s); a = st.median([y - b * x for x, y in p]); return a, b
def ols(p):
    mx = st.mean(x for x, _ in p); my = st.mean(y for _, y in p)
    b = sum((x - mx) * (y - my) for x, y in p) / sum((x - mx) ** 2 for x, _ in p); a = my - b * mx
    r2 = 1 - sum((y - a - b * x) ** 2 for x, y in p) / sum((y - my) ** 2 for _, y in p); return a, b, r2
if len(pts) > 3:
    a, b = theil_sen(pts); oa, ob, r2 = ols(pts)
    out['x_fit'] = dict(n=len(pts), theil_sen=dict(fixed_s=round(a, 2), ms_per_token=round(b * 1000, 1)), ols=dict(fixed_s=round(oa, 2), ms_per_token=round(ob * 1000, 1), r2=round(r2, 2)),
                        median_ms=round(st.median(y for _, y in pts) * 1000), median_tokens=st.median(x for x, _ in pts))
# 4. turn kinds and storage composition
kinds = collections.Counter(); size = collections.Counter()
b = lambda v: len(json.dumps(v, ensure_ascii=False).encode())
for i, m in enumerate(chat[1:], 1):
    size['mes+swipes'] += b(m.get('mes', '')) + b(m.get('swipes', []))
    for k, v in (m.get('extra') or {}).items():
        if k != 'avereth':
            size['extra.' + k] += b(v); continue
        for rk, rv in (v or {}).items():
            size['avereth.' + rk] += b(rv)
    for s in m.get('swipe_info') or []:
        size['swipe_info'] += b(s)
    if m.get('is_user'):
        r = ((m.get('extra') or {}).get('avereth') or {})
        kind = 'hud:' + str((r.get('action_input') or {}).get('selection', {}).get('kind')) if r.get('action_input') else 'planner' if r.get('plan') else 'command' if m.get('mes', '').startswith('#') else 'other'
        kinds[kind] += 1
out['turn_kinds'] = kinds.most_common(); total = sum(len(json.dumps(m, ensure_ascii=False).encode()) + 1 for m in chat)
out['storage'] = dict(messages=len(chat) - 1, approx_bytes=total, top={k: [v, round(v / total, 3)] for k, v in size.most_common(10)})
print(json.dumps(out, indent=1, ensure_ascii=False))
if len(sys.argv) > 3:
    json.dump(out, open(sys.argv[3], 'w'), indent=1, ensure_ascii=False)
