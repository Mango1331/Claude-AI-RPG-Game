"""PULSE variants, offline. (1) Analytic: chance at the first journey after the usual opening (three closed indoor rolls:
arrival/registration/board) and at least one window in five like rolls. (2) Monte Carlo over the 15 historical
eligible-roll sequences (frame/phase per campaign, rows.json from pulse_stats.py): open rate by frame, windows per
10 eligible turns, gap between windows, first journey to a Dungeon. Dungeon frame stays on the current values in all
variants (its own encounter system). No product code is used; the current rule is re-implemented from rules.json.
Usage: python3 -I pulse_sim.py rows.json"""
import json, random, sys, collections, statistics as st
BASE = {'travel': {'day': 35, 'evening': 40, 'night': 45}, 'wild': {'day': 20, 'evening': 24, 'night': 28},
        'street': {'day': 10, 'evening': 12, 'night': 8}, 'inside': {'day': 6, 'evening': 8, 'night': 3}, 'dungeon': {'day': 15, 'evening': 15, 'night': 15}}
def current(frame, phase, m): b = BASE[frame][phase]; return min(60, 1.75 * b, b * (1 + .15 * m))
def additive(env, night_risky, step, cap_count, cap, base=3):
    ENV = {'travel': env['road'], 'wild': env['wild'], 'street': env['street'], 'inside': env['inside']}
    def f(frame, phase, m):
        if frame == 'dungeon': return current(frame, phase, 0)
        risky = frame in ('wild',) or (frame == 'travel' and env['road'] >= 7)
        night = night_risky if (phase == 'night' and risky) else (night_risky // 2 if phase == 'evening' and risky else 0)
        return min(cap, base + ENV[frame] + night + min(cap_count, step * m))
    return f
ENV_GPT = {'road': 7, 'wild': 12, 'street': 2, 'inside': 0}
ENV_SAFE = {'road': 4, 'wild': 12, 'street': 2, 'inside': 0}
V = {
 'V0 .268 (multiplikativ, gemeinsamer Count)': (current, False),
 'V0s .268, getrennte Counts Reise/Szene': (current, True),
 'M1 .268-Formel, Reise 20/24/28 statt 35/40/45, getrennte Counts': (lambda fr, ph, m: min(60, 1.75 * (20 if fr=='travel' and ph=='day' else 24 if fr=='travel' and ph=='evening' else 28 if fr=='travel' else BASE[fr][ph]), (20 if fr=='travel' and ph=='day' else 24 if fr=='travel' and ph=='evening' else 28 if fr=='travel' else BASE[fr][ph]) * (1 + .15 * m)), True),
 'A1 additiv 3+Umg.+Nacht5, +1/Fehlwurf max 10, Kappe 40': (additive(ENV_GPT, 5, 1, 10, 40), False),
 'A2 wie A1, getrennte Counts': (additive(ENV_GPT, 5, 1, 10, 40), True),
 'A3 wie A2, +2/Fehlwurf max 10': (additive(ENV_GPT, 5, 2, 10, 40), True),
 'A4 wie A2, bekannte sichere Route +4 statt +7': (additive(ENV_SAFE, 5, 1, 10, 40), True),
 'A5 wie A2, Reiseweg +12 (Start 15%)': (additive({'road': 12, 'wild': 12, 'street': 2, 'inside': 0}, 5, 1, 10, 40), True),
}
def bucket(frame): return 'travel' if frame in ('travel', 'wild') else 'scene'
out = []
# (1) analytic
out.append('| Variante | 1. Dungeonreise nach 3 Innenraum-Fehlwürfen (Tag) | ≥1 in 5 Reisewürfen ab Count 0 | ≥1 in 5 Innenraumwürfen |'); out.append('|---|---:|---:|---:|')
for name, (f, sep) in V.items():
    m_trip = 0 if sep else 3
    def atleast(frame):
        q = 1.0
        for m in range(5): q *= 1 - f(frame, 'day', m) / 100
        return 1 - q
    out.append(f"| {name} | {f('travel', 'day', m_trip):.1f}% | {100*atleast('travel'):.1f}% | {100*atleast('inside'):.1f}% |")
if '--trip-tiers' in sys.argv or True:
    out.append(''); out.append('Erste Reise nach 3 Innenraum-Fehlwürfen, Tag, nach Routenrisiko (A1 gemeinsamer Count / A2 getrennt):')
    for tier, v in (('sichere bekannte Route', 4), ('normaler Reiseweg', 7), ('Wildnisroute', 12), ('gefährliche Gegend', 17)):
        out.append(f"- {tier}: {min(40, 3+v+3):.0f}% / {min(40, 3+v):.0f}%  (.268 Reise: {current('travel','day',3):.2f}% / {current('travel','day',0):.0f}%)")
# (2) Monte Carlo over historical sequences
rows = json.load(open(sys.argv[1]))
seqs = collections.defaultdict(list)
for r in sorted(rows, key=lambda r: (str(r['seed']), r['src'], r['turn'])): seqs[(r['seed'], r['src'].split('::')[0].rsplit('/', 1)[0])].append(r)
seqs = list(seqs.values())
N = 4000; rnd = random.Random(20261129)
out.append(''); out.append(f'Monte Carlo: {len(seqs)} historische Wurffolgen ({sum(len(s) for s in seqs)} berechtigte Würfe), {N} Durchläufe je Variante, Ausgangscount 0.')
out.append('| Variante | Reise | Wildnis | Straße | Innenraum | Fenster je 10 Würfe | Median Abstand | erste Dungeonreise offen |'); out.append('|---|---:|---:|---:|---:|---:|---:|---:|')
for name, (f, sep) in V.items():
    opens = collections.Counter(); tot = collections.Counter(); gaps = []; first_d = []; per10 = []
    for _ in range(N):
        for seq in seqs:
            cnt = {'travel': 0, 'scene': 0}; shared = 0; last = None; done_first = False; o_here = 0
            for k, r in enumerate(seq):
                key = bucket(r['frame']) if sep else None
                m = cnt[key] if sep else shared
                p = f(r['frame'], r['phase'] or 'day', m)
                hit = rnd.random() * 100 < p
                tot[r['frame']] += 1; opens[r['frame']] += hit; o_here += hit
                if r['frame'] == 'travel' and r['go_dungeon'] and not done_first: first_d.append(hit); done_first = True
                if hit:
                    if last is not None: gaps.append(k - last)
                    last = k
                    if sep: cnt[key] = 0
                    else: shared = 0
                else:
                    if sep: cnt[key] += 1
                    else: shared += 1
            per10.append(10 * o_here / len(seq))
    pct = lambda fr: f"{100*opens[fr]/tot[fr]:.1f}%" if tot[fr] else '–'
    out.append(f"| {name} | {pct('travel')} | {pct('wild')} | {pct('street')} | {pct('inside')} | {st.mean(per10):.2f} | {st.median(gaps) if gaps else '–'} | {100*st.mean(first_d):.1f}% |")
print('\n'.join(out))
