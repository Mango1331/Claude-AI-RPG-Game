# Kampfforschung III: where the saving of the commentary sits, and what the prose no longer adds there.
# Input: the rows of kommentar_replay.mjs (voice per mode and input) and the stage-1 replay rows
# (daten/kampfregie_replay_zeilen.json: the extractor's counterfactual contributions `xAdded` per input).
# 1) Sums per variant (calls, prompt tokens, estimated model time) as kommentar_zeit.py computes them, plus one
#    COUNTERFACTUAL variant that is no mode of the code: "adaptive with told ends" (every fight end that adaptive
#    comments is told instead).
# 2) Inputs without a told reply (voice A or B) whose recorded extraction added a world contribution from the prose.
#    Left out as no loss: scene-level entries (combat.intent, scene.position, scene.awareness) and what the engine books
#    itself since stage 2/3 (quest.ready, dungeon.booked via the local turn end; time.advanced via the fight clock).
#    The rule is coarse and mechanical (stage 1 counted hybrid by hand: 4 of 21; this rule: 5 of 21).
# No model call. Usage: python3 kommentar_ende.py <kommentar_rows.json> <kampfregie_replay_zeilen.json> <out.json>
import json, statistics as S, sys
rows = json.load(open(sys.argv[1]))
x = {(r['src'], r['u']): r for r in json.load(open(sys.argv[2]))}
med = S.median([(r['nMs'] + r['xMs']) / 1000 for r in rows if r['nMs'] > 0])
COVERED = {'combat.intent', 'scene.position', 'scene.awareness', 'quest.ready', 'dungeon.booked', 'time.advanced'}
def cs(p, out, k=1.0): return (0.35 * p / 1000 + 0.052 * out) * k
VARIANTS = {m: (lambda m: lambda r: r['cues'][m]['voice'])(m) for m in ['narrated', 'hybrid', 'mechanical', 'commentary', 'adaptive']}
VARIANTS['adaptive_told_ends (counterfactual)'] = lambda r: 'C' if r['ended'] and r['cues']['adaptive']['voice'] == 'B' else r['cues']['adaptive']['voice']
res = {}
for name, voice in VARIANTS.items():
    C = [r for r in rows if voice(r) == 'C']; B = [r for r in rows if voice(r) == 'B']
    t = {case: round(sum((r['nMs'] + r['xMs']) / 1000 if r['nMs'] > 0 else med for r in C) + sum(cs(r['commentPrompt'], o, k) for r in B))
         for case, (o, k) in {'low': (60, 0.6), 'mid': (90, 1.0), 'high': (110, 1.8)}.items()}
    lost = []
    for r in rows:
        if voice(r) == 'C': continue
        w = [e for e in x[(r['src'], r['u'])]['xAdded'] if e not in COVERED]
        if w: lost.append({'src': r['src'], 'u': r['u'], 'ended': r['ended'], 'voice': voice(r), 'world': w})
    res[name] = {
        'C': len(C), 'B': len(B), 'A': len(rows) - len(C) - len(B),
        'calls': sum(r['nCalls'] + r['xCalls'] for r in C) + len(B),
        'promptTokens': sum(r['nPrompt'] + r['xPrompt'] for r in C) + sum(r['commentPrompt'] for r in B),
        'modelSec': t,
        'endsTold': sum(1 for r in rows if r['ended'] and voice(r) == 'C'),
        'endsCommented': sum(1 for r in rows if r['ended'] and voice(r) == 'B'),
        'worldLoss': {'inputs': len(lost), 'onEnds': sum(1 for l in lost if l['ended']), 'onB': sum(1 for l in lost if l['voice'] == 'B'), 'rows': lost},
    }
ends = [r for r in rows if r['ended']]
out = {'inputs': len(rows), 'fightEnds': len(ends),
       'endsWithWorldFromProse': sum(1 for r in ends if [e for e in x[(r['src'], r['u'])]['xAdded'] if e not in COVERED]),
       'variants': res}
json.dump(out, open(sys.argv[3], 'w'), indent=1, ensure_ascii=False)
for n, v in res.items():
    print(f"{n:38s} C/B/A {v['C']}/{v['B']}/{v['A']}  calls {v['calls']}  tokens {v['promptTokens']}  sec {v['modelSec']}  ends told/commented {v['endsTold']}/{v['endsCommented']}  world lost {v['worldLoss']['inputs']} (ends {v['worldLoss']['onEnds']})")
