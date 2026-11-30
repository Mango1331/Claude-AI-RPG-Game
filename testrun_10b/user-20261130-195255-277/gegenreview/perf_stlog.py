"""Performance User22 aus dem ST-Log (nur lesen). Aufruf: python3 -I perf_stlog.py ../originals/st_log_01.txt > daten/perf_stlog.json
Rollen nach dem ersten Systemtext des Requests; Usage und created aus der folgenden Response. Ein Request ohne folgende
Response ist ein Abbruch. Keine Kostenrechnung (das Log enthält keine Preise)."""
import sys, re, json, datetime
b = open(sys.argv[1], 'rb').read()
t = (b.decode('utf-16') if b[:2] == b'\xff\xfe' else b.decode('utf-8')).replace('\r\n', '\n')
ROLES = [('AVERETH NARRATOR', 'narrator'), ('You read one reply of a text RPG narrator', 'extractor'),
         ('You are the command interpreter', 'planner'), ("You write the official contracts on an Adventurers' Guild board", 'board'),
         ('Decide for the named NPC alone', 'party_decision')]
marks = [(m.start(), m.group(1)) for m in re.finditer(r'^Chat Completion (request|response): \{', t, re.M)]
abort = [m.start() for m in re.finditer(r'^Generation failed AbortError', t, re.M)]
rows = []
for i, (pos, kind) in enumerate(marks):
    end = marks[i + 1][0] if i + 1 < len(marks) else len(t)
    seg = t[pos:end]
    if kind == 'request':
        role = next((r for sig, r in ROLES if sig in seg[:4000]), 'other')
        num = lambda k: (re.search(rf'^\s*{k}: (\S+?),?$', seg, re.M) or [None, None])[1]
        rows.append({'role': role, 'model': num('model'), 'max_tokens': num('max_tokens'), 'reasoning_effort': num('reasoning_effort'),
                     'temperature': num('temperature'), 'stream': num('stream'), 'chars': len(seg), 'response': None,
                     'aborted': any(pos < a < end for a in abort)})
    else:
        u = {k: int(v) for k, v in re.findall(r'^\s*(prompt_tokens|completion_tokens|total_tokens|cached_tokens): (\d+)', seg, re.M)[:4]}
        created = re.search(r'^\s*created: (\d+)', seg, re.M)
        fin = re.search(r"finish_reason: '(\w+)'", seg)
        rows[-1]['response'] = {'created_utc': datetime.datetime.fromtimestamp(int(created.group(1)), datetime.timezone.utc).strftime('%H:%M:%S') if created else None,
                                'finish': fin.group(1) if fin else None, **u}
summary = {}
for r in rows:
    s = summary.setdefault(r['role'], {'requests': 0, 'responses': 0, 'aborted': 0, 'prompt': 0, 'completion': 0, 'cached': 0, 'max_prompt': 0})
    s['requests'] += 1
    if r['aborted']: s['aborted'] += 1
    if r['response'] and 'prompt_tokens' in r['response']:
        s['responses'] += 1; s['prompt'] += r['response']['prompt_tokens']; s['completion'] += r['response']['completion_tokens']
        s['cached'] += r['response'].get('cached_tokens', 0); s['max_prompt'] = max(s['max_prompt'], r['response']['prompt_tokens'])
tot = {k: sum(v[k] for v in summary.values()) for k in ('requests', 'responses', 'aborted', 'prompt', 'completion', 'cached')}
print(json.dumps({'summary': summary, 'total': tot, 'rows': rows}, indent=1, ensure_ascii=False))
