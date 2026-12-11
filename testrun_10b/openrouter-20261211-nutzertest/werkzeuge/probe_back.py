#!/usr/bin/env python3
"""Nutzertest Phase 2 -> N4: Gegenprobe BACK-01 (zurueckgelassene Tiere wieder anwesend).

N3-W-42004 #23/#24: he had left two wild boars behind in the orchard brush and came back for them; the engine refused the
return (group_unclear), so the planner of #24 ("heavy slash at its chest") had no boar on PRESENT and asked for
{new:"the grown boar"}. N4 brings one of the pair back (world.js, D5). Sends the recorded planner request of #24 again
through the budget guard (run X-PROBE-BACK, group x): old (as recorded) and new (the request the N4 engine builds in the
chained replay #23 -> #24; it differs from the old one only in the PRESENT line). Nothing else changes (model, route,
temperature, reasoning). Reads only lab runs and probes/back/n4_t24_plan_messages.json; writes probes/back/.
The key is added by the guard; this script never sees it.
"""
import json, sys, time, urllib.request, concurrent.futures as cf, pathlib

GUARD = 'http://127.0.0.1:8791/r/X-PROBE-BACK/api/v1/chat/completions'
LAB = pathlib.Path('/home/user/lab')
RUN = 'nutzertest/runs/N3-W-42004/20261211-032113Z-nu_free_w_v3'
OUT = LAB / 'nutzertest/probes/back'
WANT = 'mon.wild_boar_1'
REPS = {'old': 3, 'new': 5}


def request(turn):
    for line in open(LAB / RUN / 'chat-completions.jsonl'):
        r = json.loads(line)
        if r.get('role') == 'plan' and r.get('turn') == turn and not r.get('repair'):
            return r['request']
    raise SystemExit(f'no plan request #{turn}')


def call(body):
    t0 = time.time()
    req = urllib.request.Request(GUARD, data=json.dumps(body).encode(), headers={'content-type': 'application/json'})
    with urllib.request.urlopen(req, timeout=240) as f:
        j = json.load(f)
    m = j['choices'][0]['message']
    return {'ms': int((time.time() - t0) * 1000), 'content': m.get('content'), 'cost': (j.get('usage') or {}).get('cost'),
            'provider': j.get('provider')}


def judge(content):
    try:
        cmds = json.loads(content or '').get('commands') or []
    except Exception:
        return 'unparsed', []
    targets = [c.get('target') for c in cmds if isinstance(c, dict)]
    return ('known' if WANT in targets else 'new' if any(isinstance(t, dict) and 'new' in t for t in targets) else 'other'), targets


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    tag = sys.argv[1] if len(sys.argv) > 1 else 'v1'
    old = request(24)
    new = json.loads(json.dumps(old))
    new['messages'] = json.load(open(OUT / 'n4_t24_plan_messages.json'))
    assert new['messages'][0] == old['messages'][0]
    jobs = [(arm, k, body) for arm, body in (('old', old), ('new', new)) for k in range(REPS[arm])]
    rows = []
    with cf.ThreadPoolExecutor(max_workers=2) as ex:
        futs = {ex.submit(call, j[-1]): j for j in jobs}
        for f in cf.as_completed(futs):
            arm, k, _ = futs[f]
            try:
                r = f.result()
                verdict, targets = judge(r['content'])
            except Exception as e:
                r, verdict, targets = {'error': str(e)}, 'error', []
            rows.append({'arm': arm, 'rep': k, 'verdict': verdict, 'targets': targets, **r})
            print(arm, k, verdict, targets, flush=True)
    rows.sort(key=lambda r: (r['arm'], r['rep']))
    (OUT / f'probe_{tag}.jsonl').write_text(''.join(json.dumps(r, ensure_ascii=False) + '\n' for r in rows))
    summary = {}
    for r in rows:
        s = summary.setdefault(r['arm'], {})
        s[r['verdict']] = s.get(r['verdict'], 0) + 1
    (OUT / f'summary_{tag}.json').write_text(json.dumps({'run': RUN, 'want': WANT, 'arms': summary,
                                                        'cost': sum(r.get('cost') or 0 for r in rows)}, indent=1))
    print(json.dumps(summary, indent=1))


if __name__ == '__main__':
    main()
