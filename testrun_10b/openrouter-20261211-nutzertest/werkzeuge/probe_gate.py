#!/usr/bin/env python3
"""Nutzertest Phase 2 -> N3: Gegenprobe DUN-01 (Halt am eigenen Zugang eines Dungeons).

N2-M-42003 #32: GO to the Old Crown Catacombs; the reply brings him to the chapelyard gate where the wardens ask his name
and business; the extractor reported a halt ("the shut chapelyard gate ... before the stair") and the engine left him on the
road an hour out. Sends the recorded extractor request again through the budget guard (run X-PROBE-GATE, group x): old (as
recorded) and new (only the N3 sentence added to the GO line, movement.js travelTargetLines), plus a guard case on the same
request with only the end of the reply replaced (he turns back halfway: a real halt). Nothing else changes (model, route,
temperature, reasoning). Reads only lab runs; writes probes/gate/. The key is added by the guard; this script never sees it.
"""
import json, re, sys, time, urllib.request, concurrent.futures as cf, pathlib

GUARD = 'http://127.0.0.1:8791/r/X-PROBE-GATE/api/v1/chat/completions'
LAB = pathlib.Path('/home/user/lab')
RUN = 'nutzertest/runs/N2-M-42003/20261211-020147Z-nu_free_m'
OUT = LAB / 'nutzertest/probes/gate'
ANCHOR = ' Only a crossing reaches an interior section.'
NEW = (' Reaching that access, its gate or yard or its keepers (met, questioned, kept waiting or turned away there), is arriving '
       'at loc.old_crown_catacombs, never a halt; a halt is only what stops him before he gets there.')
CUT = 'An hour, as the clerk had said.'
TURNBACK = ('Half an hour out the ankle he had turned at the wellshaft began to throb in earnest, and by the second milestone '
            'every step of it argued with him. He stood a while at the roadside, looking west toward where the chapel would be, '
            'then turned and limped back the way he had come, toward the walls of Alderwatch and a bed.')
CASES = [  # id, reply change, want, reps old, reps new
    ('A32', None, 'arrive', 4, 6),
    ('H1', 'turnback', 'halt', 2, 4),
]


def request(turn):
    for line in open(LAB / RUN / 'chat-completions.jsonl'):
        r = json.loads(line)
        if r.get('role') == 'extract' and r.get('turn') == turn and not r.get('repair'):
            return r['request']
    raise SystemExit(f'no extract request #{turn}')


def call(body):
    t0 = time.time()
    req = urllib.request.Request(GUARD, data=json.dumps(body).encode(), headers={'content-type': 'application/json'})
    with urllib.request.urlopen(req, timeout=240) as f:
        j = json.load(f)
    m = j['choices'][0]['message']
    return {'ms': int((time.time() - t0) * 1000), 'content': m.get('content'), 'cost': (j.get('usage') or {}).get('cost'),
            'provider': j.get('provider')}


def judge(content, want):
    halts = []
    for line in (content or '').splitlines():
        try:
            d = json.loads(line)
        except Exception:
            continue
        if isinstance(d, dict) and d.get('type') == 'halt' and d.get('step') in (1, None, '1'):
            halts.append(d.get('reason'))
    return ('ok' if bool(halts) == (want == 'halt') else 'miss'), halts


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    tag = sys.argv[1] if len(sys.argv) > 1 else 'v1'
    jobs = []
    for cid, change, want, n_old, n_new in CASES:
        req = request(32)
        for arm, n in (('old', n_old), ('new', n_new)):
            body = json.loads(json.dumps(req))
            user = body['messages'][-1]['content']
            if arm == 'new':
                assert user.count(ANCHOR) == 1, cid
                user = user.replace(ANCHOR, ANCHOR + NEW)
            if change == 'turnback':
                head, sep, rest = user.partition(CUT)
                assert sep
                tail = rest[rest.index('\n\nQUEST OUTCOME CHECK'):]
                user = head + TURNBACK + tail
            body['messages'][-1]['content'] = user
            for k in range(n):
                jobs.append((cid, want, arm, k, body))
    rows = []
    with cf.ThreadPoolExecutor(max_workers=2) as ex:
        futs = {ex.submit(call, j[-1]): j for j in jobs}
        for f in cf.as_completed(futs):
            cid, want, arm, k, _ = futs[f]
            try:
                r = f.result()
                verdict, halts = judge(r['content'], want)
            except Exception as e:
                r, verdict, halts = {'error': str(e)}, 'error', []
            rows.append({'case': cid, 'want': want, 'arm': arm, 'rep': k, 'verdict': verdict, 'halts': halts, **r})
            print(cid, arm, k, verdict, halts, flush=True)
    rows.sort(key=lambda r: (r['case'], r['arm'], r['rep']))
    (OUT / f'probe_{tag}.jsonl').write_text(''.join(json.dumps(r, ensure_ascii=False) + '\n' for r in rows))
    summary = {}
    for r in rows:
        s = summary.setdefault(f"{r['case']}:{r['arm']}", {'ok': 0, 'n': 0, 'want': r['want']})
        s['n'] += 1
        s['ok'] += r['verdict'] == 'ok'
    (OUT / f'summary_{tag}.json').write_text(json.dumps({'run': RUN, 'cases': summary, 'cost': sum(r.get('cost') or 0 for r in rows)}, indent=1, ensure_ascii=False))
    print(json.dumps(summary, indent=1, ensure_ascii=False))


if __name__ == '__main__':
    main()
