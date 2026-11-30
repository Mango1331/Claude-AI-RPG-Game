#!/usr/bin/env python3
"""Forschung F: corpus of archived NATURAL extractor answers (testrun_10b user runs and OpenRouter series, recent
builds) joined with the turn that caused them. One row per narrated reply with an extraction record:
run, build, turn kind (from the player message's outcome), the engine's resolutions, X raw deltas (types), accepted /
rejected, X answer size, X calls (tokens, ms) when recorded. Reads only; one main chat per run (no chat-N copies).
usage: python3 -I x_korpus.py <repo-root> <out.jsonl> [--min-build 222]
"""
import sys, os, json, gzip, re

def builds(v):
    m = re.search(r'\.(\d{3})$', v or '')
    return int(m.group(1)) if m else None

def load_chat(path):
    op = gzip.open if path.endswith('.gz') else open
    with op(path, 'rt', encoding='utf-8') as f:
        lines = f.read().splitlines()
    out = []
    for l in lines[1:]:
        try: out.append(json.loads(l))
        except Exception: pass
    return out

def main(root, dst, min_build=222):
    base = os.path.join(root, 'testrun_10b')
    runs = []
    for d in sorted(os.listdir(base)):
        p = os.path.join(base, d)
        if not os.path.isdir(p) or d == 'archiv': continue
        cands = [os.path.join(p, 'originals', 'chat.jsonl'), os.path.join(p, 'chat.jsonl.gz'), os.path.join(p, 'chat.jsonl')]
        cands += [os.path.join(p, 'fortsetzung_2', 'originals', 'chat_M49_M78.jsonl')]
        found = [c for c in cands if os.path.exists(c)]
        if found: runs.append((d, found))
    rows = 0
    with open(dst, 'w', encoding='utf-8') as out:
        for run, files in runs:
            seen = set()
            for f in files:
                chat = load_chat(f)
                for i, m in enumerate(chat):
                    r = (m.get('extra') or {}).get('avereth') or {}
                    x = r.get('extraction')
                    if m.get('is_user') or not x or not isinstance(x, dict): continue
                    b = builds(r.get('build'))
                    if b is None or b < min_build: continue
                    key = (m.get('mes') or '')[:200]
                    if key in seen: continue  # cumulative exports repeat earlier messages
                    seen.add(key)
                    # the player message of this reply
                    u = next((chat[j] for j in range(i - 1, -1, -1) if chat[j].get('is_user')), None)
                    ur = ((u or {}).get('extra') or {}).get('avereth') or {}
                    oc = next((e['d'].get('outcome') for e in (ur.get('events') or []) if e.get('t') == 'outcome.recorded'), None) or {}
                    res = [x2.get('type') for x2 in (oc.get('resolutions') or [])]
                    raw = x.get('raw') if isinstance(x.get('raw'), dict) else None
                    deltas = (raw or {}).get('deltas') or []
                    rej = r.get('rejected') or []
                    calls = x.get('llm') or []
                    row = {
                        'run': run, 'build': b, 'msg': i, 'status': x.get('status'), 'repaired': x.get('repaired'),
                        'kind': oc.get('kind'), 'resolutions': res, 'hud': bool(ur.get('action_input')),
                        'pulse_open': any('PULSE' in a for a in (oc.get('extra') or [])),
                        'expected_keys': list((oc.get('expected_keys') or {}).values()),
                        'delta_types': [d.get('type') for d in deltas if isinstance(d, dict)],
                        'rejected_types': [j.get('type') for j in rej], 'raw_chars': len(json.dumps(raw, ensure_ascii=False)) if raw else None,
                        'raw': raw, 'reply_chars': len(m.get('mes') or ''), 'input': ((u or {}).get('mes') or '')[:200],
                        'x_calls': [{k: c.get(k) for k in ('purpose', 'ms', 'prompt', 'completion', 'reasoning', 'cached', 'finish')} for c in calls],
                    }
                    out.write(json.dumps(row, ensure_ascii=False) + '\n'); rows += 1
    print(rows, 'rows from', len(runs), 'runs')

if __name__ == '__main__':
    a = sys.argv[1:]
    mb = int(a[a.index('--min-build') + 1]) if '--min-build' in a else 222
    main(a[0], a[1], mb)
