# Natural chats (read only): in extractor reports that carry at least one 'arrive' delta and a 'time' delta during travel,
# where does the travel time stand relative to the last arrive? (R3b rejects only minutes filed BEFORE a cut arrive.)
import json, gzip, glob, os
root = '/home/user/Claude-AI-RPG-Game/testrun_10b'
files = [f for f in glob.glob(root + '/**/*', recursive=True) if f.endswith('.jsonl') or f.endswith('.jsonl.gz')]
seen = set(); reports = 0; both = 0; all_before = 0; some_after_last = 0; only_after = 0; ex = []
for f in sorted(files):
    try:
        raw = gzip.open(f, 'rt', encoding='utf-8').read() if f.endswith('.gz') else open(f, encoding='utf-8').read()
    except Exception:
        continue
    key = hash(raw[:20000] + str(len(raw)))
    if key in seen: continue
    seen.add(key)
    for line in raw.split('\n')[1:]:
        if not line.strip(): continue
        try: m = json.loads(line)
        except Exception: continue
        if m.get('is_user') or m.get('is_system'): continue
        r = ((m.get('extra') or {}).get('avereth') or {})
        rawx = (r.get('extraction') or {}).get('raw') or {}
        deltas = rawx.get('deltas') if isinstance(rawx, dict) else None
        if not isinstance(deltas, list): continue
        reports += 1
        arr = [i for i, d in enumerate(deltas) if isinstance(d, dict) and d.get('type') == 'arrive']
        tim = [i for i, d in enumerate(deltas) if isinstance(d, dict) and d.get('type') == 'time' and d.get('during') in ('travel', None)]
        if not arr or not tim: continue
        both += 1
        last = arr[-1]
        after = [i for i in tim if i > last]
        before = [i for i in tim if i < last]
        if not after: all_before += 1
        else:
            some_after_last += 1
            if not before: only_after += 1
            if len(ex) < 6: ex.append((os.path.relpath(f, root)[:60], [(d.get('type'), d.get('minutes'), d.get('during')) for d in deltas if isinstance(d, dict) and d.get('type') in ('arrive', 'time')]))
print('distinct chat files', len(seen), '| extractor reports with raw deltas', reports)
print('reports with an arrive and a travel/untagged time delta:', both)
print('  every such time delta stands before the last arrive:', all_before)
print('  at least one stands after the last arrive:', some_after_last, '(only after:', only_after, ')')
for e in ex: print('   ', e)
