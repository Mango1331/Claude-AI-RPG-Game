#!/usr/bin/env python3
"""Extrahiert neue Workflow-Ergebnisse aus den Journalen nach p2/wf/ (schreibt nur neue Dateien)."""
import json, os
BASE = '<home>/.claude/projects/-home-user-Claude-AI-RPG-Game/86e74b4f-b6c1-5a92-af35-37331046aaac/subagents/workflows/'
OUT = '<arbeitsordner>/p2/wf/'
for w in ('wf_b0fafe72-7bd', 'wf_37303ff9-8b4', 'wf_a7a1b6fc-1d4', 'wf_c3a25cd3-930', 'wf_37913d8f-a42'):
    labels = {}
    pre = w[:11]
    if not os.path.exists(BASE + w + '/journal.jsonl'):
        continue
    for l in open(BASE + w + '/journal.jsonl'):
        j = json.loads(l)
        if j['type'] == 'started':
            labels[j['key']] = j.get('label') or ''
        elif j['type'] == 'result':
            lab = labels.get(j['key'], j['key'])
            kind, _, name = lab.partition(':')
            fn = f"{OUT}{pre}_{kind}_{name or 'gesamt'}.json"
            if os.path.exists(fn):
                continue
            r = j.get('result')
            v = r.get('value', r) if isinstance(r, dict) else r
            if isinstance(v, str):
                try:
                    v = json.loads(v)
                except Exception:
                    pass
            json.dump(v, open(fn, 'w'), ensure_ascii=False, indent=1)
            print('neu:', fn)
        elif j['type'] in ('done', 'finished', 'completed', 'workflow_result'):
            print(w, 'ENDE', j['type'])
