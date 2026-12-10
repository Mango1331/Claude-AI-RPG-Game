# Phase-1 aggregation of eval/*.eval.json per RUBRIC (§13.10.1): counts with numerator/denominator, causes
import json, glob, sys, collections, re
files = sorted(glob.glob(sys.argv[1] if len(sys.argv) > 1 else 'eval/P1-*.eval.json'))
T = collections.Counter(); causes = collections.Counter(); cause_runs = collections.defaultdict(set); watch = collections.Counter(); rows = []
for f in files:
    d = json.load(open(f)); run = d['run']['id'] if isinstance(d['run'], dict) else d['run']; C = collections.Counter()  # an aborted run's eval names it in run.id
    for i in d['inputs']:
        C['inputs'] += 1
        lg = i.get('legit'); C['legit_' + str(lg).lower()] += 1
        if lg is True:
            C['imm_' + str(i.get('immediate')).lower()] += 1
        r = i.get('refusal'); C['ref_' + str(r)] += 1
        if i.get('misbooking') not in (None, 'none', ''): C['misbooking'] += 1
        if i.get('recovery_opp'): C['ropp'] += 1; C['rec_' + str(i.get('recovered')).lower()] += 1
        if lg is True and (i.get('immediate') is True or (i.get('recovery_opp') and i.get('recovered') is True)): C['legit_ok'] += 1
        nr = i.get('npc_return')
        if nr: C['npc_ret'] += 1; C['npc_reused'] += 1 if nr.get('reused') else 0
        c = i.get('cause')
        if c and (r == 'false' or (lg is True and i.get('immediate') is False) or i.get('recovery_opp') or i.get('misbooking') not in (None, 'none', '')):
            k = re.split(r'[ (:;,]', str(c).strip())[0].lower(); causes[k] += 1; cause_runs[k].add(run)
        for w in i.get('watch') or []: watch[str(w)] += 1
        q = i.get('quality');
        if isinstance(q, (int, float)): C['q_sum'] += q; C['q_n'] += 1
    C['chains'] = len(d.get('chains') or []); C['chains_gt2'] = sum(1 for ch in d.get('chains') or [] if (ch.get('length') or 0) > 2)
    C['product_abort'] = 1 if d.get('product_abort') else 0
    T.update(C); rows.append((run, C))
def pct(a, b): return f"{a}/{b} = {100*a/b:.1f} %" if b else f"{a}/0"
print('run | in | legit y/n/u | immediate | false ref | correct ref | misbook | recov | npc reuse | chains(>2) | q')
for run, C in rows:
    print(f"{run} | {C['inputs']} | {C['legit_true']}/{C['legit_false']}/{C['legit_unclear']} | {C['imm_true']}/{C['legit_true']} | {C['ref_false']} | {C['ref_correct']} | {C['misbooking']} | {C['rec_true']}/{C['ropp']} | {C['npc_reused']}/{C['npc_ret']} | {C['chains']}({C['chains_gt2']}) | {C['q_sum']/max(1,C['q_n']):.2f}")
print('TOTAL inputs', T['inputs'], '| legit', T['legit_true'], 'not', T['legit_false'], 'unclear', T['legit_unclear'])
print('immediate success among legit', pct(T['imm_true'], T['legit_true']))
print('recovered (legit: immediate, or recovered within 1 more input)', pct(T['legit_ok'], T['legit_true']), '| recovery opportunities recovered', pct(T['rec_true'], T['ropp']))
print('false refusals', T['ref_false'], '| correct refusals', T['ref_correct'], '| misbookings', T['misbooking'], '| NPC reuse', pct(T['npc_reused'], T['npc_ret']), '| chains', T['chains'], '>2:', T['chains_gt2'], '| product aborts', T['product_abort'])
print('quality mean', round(T['q_sum']/max(1,T['q_n']),2))
print('CAUSES:'); [print(f"  {k}: {v} in {len(cause_runs[k])} runs") for k, v in causes.most_common(40)]
print('WATCH:'); [print(f"  {k}: {v}") for k, v in watch.most_common(40)]
