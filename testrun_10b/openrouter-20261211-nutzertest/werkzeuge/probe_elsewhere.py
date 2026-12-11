#!/usr/bin/env python3
"""Nutzertest Phase 1 -> N2: Gegenprobe der Planer-Regel "Attacks, sneaking and # commands are handled elsewhere".

Sends recorded planner requests of earlier runs again through the budget guard (run X-PROBE-ELSEWHERE, group x), once
with the original system prompt (old) and once with that single rule line replaced by the N2 wording (new). Nothing
else in the request changes (model, route, temperature, reasoning). Reads only archived runs; writes probes/elsewhere/.
The key is added by the guard; this script never sees it.
"""
import json, sys, time, urllib.request, concurrent.futures as cf, pathlib

OLD = 'Attacks, sneaking and # commands are handled elsewhere: no command.'
# v1 (probe_v1.jsonl): 'Attacks and sneaking are actions with skills (below), also outside a fight: an attack on a
# creature or person is use_skill, also right after he sneaks up.' P7 (a Flame Lance readied for the first billman to
# reach him) became an attack once in three; v2 says that only an attack made now is one.
NEW = ('# commands (#assign, #skills, #quests and the like) are handled elsewhere: no command for them. Attacks and '
       'sneaking are actions with skills (below), also outside a fight: an attack he makes now on a creature or person '
       'is use_skill, also right after he sneaks up; readying a weapon or spell, a threat or an attack for later is no '
       'command.')
GUARD = 'http://127.0.0.1:8791/r/X-PROBE-ELSEWHERE/api/v1/chat/completions'
LAB = pathlib.Path('/home/user/lab')
OUT = LAB / 'nutzertest/probes/elsewhere'
CASES = [  # id, run file, turn, expectation
    ('A1', 'nutzertest/runs/N1-TX-41004-T1/20261211-005647Z-nu_s_trade_old', 18, 'attack'),
    ('A2', 'naturtest/runs/M3-R-32061/20261210-200022Z-nt_p2_rogue_hud', 37, 'attack'),
    ('P1', 'naturtest/runs/M3-M-32059/20261210-195951Z-nt_p2_mage_hud', 13, 'no_attack'),
    ('P2', 'naturtest/runs/M1-C-31005-T1/20261210-145034Z-nt_c_travel_hud', 13, 'no_attack'),
    ('P3', 'naturtest/runs/M3-R-32053/20261210-183420Z-nt_p2_rogue_hud', 31, 'no_attack'),
    ('P4', 'naturtest/runs/M3-M-32051/20261210-172852Z-nt_p2_mage_hud', 24, 'no_attack'),
    ('P5', 'nutzertest/runs/N1-TX-41004-T1/20261211-005647Z-nu_s_trade_old', 16, 'no_attack'),
    ('P6', 'nutzertest/runs/N1-H-41004/20261211-004731Z-nu_s_hunt', 9, 'no_attack'),
    ('P7', 'naturtest/runs/M3-M-32051/20261210-172852Z-nt_p2_mage_hud', 61, 'no_attack'),
]
REPS = {'old': 3, 'new': 3}
OLD_FOR = set()  # v2: the baseline is in probe_v1.jsonl
ONLY = {'P1': 1, 'P2': 1, 'P3': 1}  # v2b: the # commands once each with the v2 words (v2: probe_v2.jsonl had A1 3, A2 3, P7 6, P4 2, P6 2, P5 2)


def request(run, turn):
    for line in open(LAB / run / 'chat-completions.jsonl'):
        r = json.loads(line)
        if r.get('role') == 'plan' and r.get('turn') == turn and not r.get('repair') \
                and OLD in r['request']['messages'][0]['content']:
            return r['request']
    raise SystemExit(f'no plan request {run} #{turn}')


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
    attack = 'use_skill' in types
    return ('ok' if attack == (want == 'attack') else 'miss'), types


def main():
    jobs = []
    for cid, run, turn, want in CASES:
        req = request(run, turn)
        user = req['messages'][-1]['content']
        msg = user[user.find('PLAYER MESSAGE'):].split('\n')[0][:220]
        for arm in ('old', 'new'):
            if arm == 'old' and cid not in OLD_FOR:
                continue
            body = json.loads(json.dumps(req))
            if arm == 'new':
                body['messages'][0]['content'] = body['messages'][0]['content'].replace('- ' + OLD, '- ' + NEW)
                assert NEW in body['messages'][0]['content'] and OLD not in body['messages'][0]['content']
            if cid not in ONLY:
                continue
            for k in range(ONLY[cid] if arm == 'new' else REPS[arm]):
                jobs.append((cid, run, turn, want, msg, arm, k, body))
    rows = []
    with cf.ThreadPoolExecutor(max_workers=2) as ex:
        futs = {ex.submit(call, j[-1]): j for j in jobs}
        for f in cf.as_completed(futs):
            cid, run, turn, want, msg, arm, k, _ = futs[f]
            try:
                r = f.result()
                verdict, types = judge(r['content'], want)
            except Exception as e:
                r, verdict, types = {'error': str(e)}, 'error', []
            rows.append({'case': cid, 'run': run, 'turn': turn, 'want': want, 'message': msg, 'arm': arm, 'rep': k,
                         'verdict': verdict, 'types': types, **r})
            print(cid, arm, k, verdict, types, flush=True)
    rows.sort(key=lambda r: (r['case'], r['arm'], r['rep']))
    (OUT / 'probe.jsonl').write_text(''.join(json.dumps(r, ensure_ascii=False) + '\n' for r in rows))
    summary = {}
    for r in rows:
        s = summary.setdefault(f"{r['case']}:{r['arm']}", {'ok': 0, 'n': 0, 'want': r['want'], 'message': r['message']})
        s['n'] += 1
        s['ok'] += r['verdict'] == 'ok'
    (OUT / 'summary.json').write_text(json.dumps({'old_rule': OLD, 'new_rule': NEW, 'cases': summary,
                                                  'cost': sum(r.get('cost') or 0 for r in rows)}, indent=1, ensure_ascii=False))
    print(json.dumps(summary, indent=1, ensure_ascii=False))


if __name__ == '__main__':
    main()
