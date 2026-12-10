#!/usr/bin/env python3
"""Mechanik-Naturtest: long-campaign table (Phase 3) from the 'campaign' block of eval/M3-*.eval.json (P2_EVAL_BRIEF).

Usage: python3 -I harness/campaign_table.py <lab> [glob]   (default glob M3-*.eval.json)
Prints Markdown: per run quests, hunts, fights, places and returns, NPC continuity, quality per half, end, continuable."""
import glob, json, os, re, sys

lab = sys.argv[1]
pat = sys.argv[2] if len(sys.argv) > 2 else 'M3-*.eval.json'
cand = {}
for line in open(os.path.join(lab, 'logs', 'runs.txt'), encoding='utf-8'):
    m = re.search(r'id=(\S+)', line)
    if m and line.split()[1:2]:
        cand[m.group(1)] = line.split()[1]
de = lambda x: f'{x:.2f}'.replace('.', ',') if isinstance(x, (int, float)) else '–'
g = lambda d, *ks: [d.get(k) if isinstance(d, dict) else None for k in ks]
print('| Lauf | Kandidat | Klasse | Eingaben | Quests ang./erl. | Jagden vers./erl. | Kämpfe (gew./fl./verl.) | Orte / Rückkehr | NPC zurück / wiederverw. / Doppel | Qualität 1./2. Hälfte | Ende | fortsetzbar |')
print('|---|---|---|---|---|---|---|---|---|---|---|---|')
tot = {}
for f in sorted(glob.glob(os.path.join(lab, 'eval', pat))):
    d = json.load(open(f, encoding='utf-8'))
    rid = d['run']['id'] if isinstance(d['run'], dict) else d['run']
    c = d.get('campaign') or {}
    cls = (d['run'].get('class') if isinstance(d['run'], dict) else None) or {'W': 'Warrior', 'R': 'Rogue', 'M': 'Mage'}.get(rid.split('-')[1], '?')
    qa, qc = g(c.get('quests'), 'accepted', 'completed')
    ha, hc = g(c.get('hunts'), 'attempted', 'completed')
    fc, fw, ff, fl = g(c.get('fights'), 'count', 'won', 'fled', 'lost')
    pv, pr = g(c.get('places'), 'distinct_visited', 'returns_to_known_place')
    nr, nu, nd = g(c.get('npc_continuity'), 'returns', 'reused', 'duplicates')
    q1, q2 = g(c.get('quality_halves'), 'first', 'second')
    end = c.get('end') or {}
    cont = (c.get('continuable') or {}).get('verdict') if isinstance(c.get('continuable'), dict) else c.get('continuable')
    print(f'| {rid} | {cand.get(rid, "?")} | {cls} | {c.get("inputs_evaluated", len(d["inputs"]))} | {qa}/{qc} | {ha}/{hc} | {fc} ({fw}/{ff}/{fl}) | {pv} / {pr} | {nr} / {nu} / {nd} | {de(q1)} / {de(q2)} | {end.get("end_kind") or end.get("kind") or "–"} | {cont or "–"} |')
    for k, v in (('quests_acc', qa), ('quests_done', qc), ('hunts', ha), ('hunts_done', hc), ('fights', fc), ('won', fw), ('fled', ff), ('lost', fl), ('places', pv), ('returns', pr), ('npc_ret', nr), ('npc_reused', nu), ('npc_dup', nd)):
        if isinstance(v, int): tot[k] = tot.get(k, 0) + v
print('\nSummen: ' + ', '.join(f'{k} {v}' for k, v in tot.items()))
