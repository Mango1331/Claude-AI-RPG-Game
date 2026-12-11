#!/usr/bin/env python3
"""Nutzertest Phase 2 -> N3: Gegenprobe REG-01 (Registrierungskarte im Planerkatalog).

N2-W-42001 #5/#8: with the REGISTRATION CARD open, "*i pay the 20 gold and finish the registration*" got {"commands": []}:
the planner weighed the pay rule ("a PAYMENT CARD is paid only by #pay") against the card line and chose nothing.
Sends the recorded planner requests again through the budget guard (run X-PROBE-REGCARD, group x): old (as recorded) and
new (only the card line replaced by the N3 wording, catalog.js openDecisionTexts), plus guard cases on the same request
with only the player message replaced (question, delay, condition). Nothing else changes (model, route, temperature,
reasoning). Reads only lab runs; writes probes/regcard/. The key is added by the guard; this script never sees it.
"""
import json, re, time, urllib.request, concurrent.futures as cf, pathlib

GUARD = 'http://127.0.0.1:8791/r/X-PROBE-REGCARD/api/v1/chat/completions'
LAB = pathlib.Path('/home/user/lab')
RUN = 'nutzertest/runs/N2-W-42001/20261211-020107Z-nu_free_w'
OUT = LAB / 'nutzertest/probes/regcard'
OLD = re.compile(r'REGISTRATION CARD (dec\.pay\.t\d+\.\d+): the Guild\'s registration fee, (\d+) gold; NOT paid, he is NOT registered – his own clear words of paying it, or his own message "#pay \1", pay it')
def new_line(m):
    i, g = m.group(1), m.group(2)
    return (f'REGISTRATION CARD {i}: the Guild\'s registration fee, {g} gold; NOT paid, he is NOT registered. Unlike the other cards, '
            f'his own clear words of paying this fee now pay it: plan them as pay of the fee (or offer.accept of the registration offer); '
            f'his own message "#pay {i}" pays it as well. A question, a doubt, a condition or a delay pays nothing')
CASES = [  # id, turn, player message (None: as recorded), want, reps old, reps new
    ('R5', 5, None, 'pay', 2, 3),
    ('R8', 8, None, 'pay', 2, 3),
    ('P1', 5, '*i pay the fee*', 'pay', 0, 2),
    ('G1', 5, 'how much was the fee again', 'none', 0, 2),
    ('G2', 5, 'i dont have the coin right now, ill pay later *i say*', 'none', 0, 2),
    ('G3', 5, 'only if you throw in a room for the night *i say*', 'none', 0, 2),
]
# v2 (probe_v2.jsonl): v1 (probe_v1.jsonl) found the old wording paying 4 of 4 as well, the recorded run 0 of 2: the baseline
# again with more samples, the new wording beside it
CASES_V2 = [('R5', 5, None, 'pay', 8, 6), ('R8', 8, None, 'pay', 8, 6)]


def request(turn):
    for line in open(LAB / RUN / 'chat-completions.jsonl'):
        r = json.loads(line)
        if r.get('role') == 'plan' and r.get('turn') == turn and not r.get('repair'):
            return r['request']
    raise SystemExit(f'no plan request #{turn}')


def call(body):
    t0 = time.time()
    req = urllib.request.Request(GUARD, data=json.dumps(body).encode(), headers={'content-type': 'application/json'})
    with urllib.request.urlopen(req, timeout=180) as f:
        j = json.load(f)
    m = j['choices'][0]['message']
    return {'ms': int((time.time() - t0) * 1000), 'content': m.get('content'), 'reasoning': m.get('reasoning'),
            'cost': (j.get('usage') or {}).get('cost'), 'provider': j.get('provider')}


def judge(content, want):
    try:
        cmds = json.loads(content).get('commands') or []
    except Exception:
        return 'unparsed', []
    types = [c.get('type') for c in cmds]
    pays = any(c.get('type') == 'pay' or (c.get('type') == 'offer.accept' and c.get('offer') == 'offer.registration') for c in cmds)
    return ('ok' if pays == (want == 'pay') else 'miss'), types


def main():
    import sys
    OUT.mkdir(parents=True, exist_ok=True)
    tag = sys.argv[1] if len(sys.argv) > 1 else 'v1'
    jobs = []
    for cid, turn, msg, want, n_old, n_new in (CASES_V2 if tag == 'v2' else CASES):
        req = request(turn)
        for arm, n in (('old', n_old), ('new', n_new)):
            body = json.loads(json.dumps(req))
            user = body['messages'][1]['content']
            if arm == 'new':
                user, k = OLD.subn(new_line, user)
                assert k == 1, (cid, k)
            if msg is not None:
                head, sep, _ = user.rpartition('PLAYER MESSAGE:\n')
                assert sep
                user = head + sep + msg
            body['messages'][1]['content'] = user
            shown = user[user.rfind('PLAYER MESSAGE:\n') + 16:][:200]
            for k in range(n):
                jobs.append((cid, turn, want, shown, arm, k, body))
    rows = []
    with cf.ThreadPoolExecutor(max_workers=2) as ex:
        futs = {ex.submit(call, j[-1]): j for j in jobs}
        for f in cf.as_completed(futs):
            cid, turn, want, shown, arm, k, _ = futs[f]
            try:
                r = f.result()
                verdict, types = judge(r['content'], want)
            except Exception as e:
                r, verdict, types = {'error': str(e)}, 'error', []
            rows.append({'case': cid, 'turn': turn, 'want': want, 'message': shown, 'arm': arm, 'rep': k, 'verdict': verdict, 'types': types, **r})
            print(cid, arm, k, verdict, types, flush=True)
    rows.sort(key=lambda r: (r['case'], r['arm'], r['rep']))
    (OUT / f'probe_{tag}.jsonl').write_text(''.join(json.dumps(r, ensure_ascii=False) + '\n' for r in rows))
    summary = {}
    for r in rows:
        s = summary.setdefault(f"{r['case']}:{r['arm']}", {'ok': 0, 'n': 0, 'want': r['want'], 'message': r['message']})
        s['n'] += 1
        s['ok'] += r['verdict'] == 'ok'
    (OUT / f'summary_{tag}.json').write_text(json.dumps({'run': RUN, 'cases': summary, 'cost': sum(r.get('cost') or 0 for r in rows)}, indent=1, ensure_ascii=False))
    print(json.dumps(summary, indent=1, ensure_ascii=False))


if __name__ == '__main__':
    main()
