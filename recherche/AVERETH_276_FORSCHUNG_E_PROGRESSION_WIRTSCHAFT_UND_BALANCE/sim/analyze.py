# Forschung E · tables from out/dungeon_results.json (python3 -I analyze.py out)
import json, sys, statistics as st
out = sys.argv[1]
d = json.load(open(f'{out}/dungeon_results.json')); rows = d['rows']
S = {'loc.glimmerdeep_grotto': 'Glimmerdeep', 'loc.mossback_warrens': 'Mossback', 'loc.old_crown_catacombs': 'Old Crown'}
def f(x, k=1):
    return '–' if x is None else (f"{x:.{k}f}" if isinstance(x, float) else str(x))
L = []
P = lambda *a: L.append(' '.join(str(x) for x in a))
# ---------------- A
P('## A · Solo, heutiger Content: Räumquote % ohne Rast / mit Rast (+2 Tränke), in Klammern Rasthäufigkeit/Stunden')
cols = [(1,'rookie'),(3,'rookie'),(5,'rookie'),(5,'developed'),(7,'developed'),(7,'strong'),(9,'developed'),(12,'developed')]
for dg in S:
    P(f'\n### {S[dg]} F1'); P('| Klasse | ' + ' | '.join(f'L{l} {k[:4]}' for l,k in cols) + ' |'); P('|---|' + '---|'*len(cols))
    for cls in ['warrior','mage','rogue']:
        cells = []
        for l,k in cols:
            g = {r['policy']: r for r in rows if r['exp']=='A' and r['dungeon']==dg and r['cls']==cls and r['level']==l and r['kind']==k}
            if not g: cells.append('–'); continue
            n, re, po = g['none'], g['rest'], g['potions']
            cells.append(f"{n['clear']}/{re['clear']} ({f(re['rests'])}/{f(re['restH'],0)}h)")
        P(f'| {cls} | ' + ' | '.join(cells) + ' |')
# ---------------- D
P('\n## D · Gruppengröße (Begleiter auf PC-Level, Vorlagenausrüstung), ohne Rast: Räumquote % · Kampfrunden gesamt · End-HP PC')
for dg in S:
    P(f'\n### {S[dg]} F1'); P('| Klasse/Level | solo | 2 | 3 | 4 | 5 |'); P('|---|---|---|---|---|---|')
    for cls in ['warrior','mage','rogue']:
        for lv in [3,6]:
            cells = []
            for p in [1,2,3,4,5]:
                r = next((r for r in rows if r['exp']=='D' and r['dungeon']==dg and r['cls']==cls and r['level']==lv and r['party']==p), None)
                cells.append(f"{r['clear']} · {f(r['rounds'])} · {f(r['endHp'],2)}" if r else '–')
            P(f'| {cls} L{lv} | ' + ' | '.join(cells) + ' |')
P('\n## DE · E-Ebenen, Gruppengröße (E-common-Begleiter): Räumquote % ohne Rast / mit Rast+2 Tränke')
for dg,fl in [('loc.old_crown_catacombs',2),('loc.mossback_warrens',2)]:
    P(f'\n### {S[dg]} E{fl}'); P('| Klasse/Level | solo | 2 | 3 | 4 |'); P('|---|---|---|---|---|')
    for cls in ['warrior','mage','rogue']:
        for lv in [18,22,26]:
            cells=[]
            for p in [1,2,3,4]:
                g = {r['policy']: r for r in rows if r['exp']=='DE' and r['dungeon']==dg and r['cls']==cls and r['level']==lv and r['party']==p}
                cells.append(f"{g['none']['clear']}/{g['rest']['clear']}" if g else '–')
            P(f'| {cls} L{lv} | ' + ' | '.join(cells) + ' |')
# ---------------- B
P('\n## B · Balancemodelle (Mittel über drei F-Dungeons): Räumquote % · Rasten · Raststunden · Tränke · Runden · End-HP')
cases = ['solo-dev-L5-rest','solo-strong-L7-none','solo-strong-L7-rest','party3-dev-L6-none','party4-dev-L6-none','party4-rookie-L3-none','party4-rookie-L3-rest']
models = sorted({r['model'] for r in rows if r['exp']=='B'}, key=lambda m: m)
for case in cases:
    P(f'\n### {case}'); P('| Modell | Warrior | Mage | Rogue | Mittel Runden | Mittel Rasten/h | Tränke |'); P('|---|---|---|---|---|---|---|')
    for m in models:
        rr = [r for r in rows if r['exp']=='B' and r['model']==m and r.get('case')==case]
        def cl(c):
            x=[r['clear'] for r in rr if r['cls']==c]; return f"{st.mean(x):.0f}" if x else '–'
        ok=[r for r in rr if r['rounds'] is not None]
        mean=lambda k: st.mean([r[k] for r in ok if r[k] is not None]) if ok else None
        P(f"| {m} | {cl('warrior')} | {cl('mage')} | {cl('rogue')} | {f(mean('rounds'))} | {f(mean('rests'))}/{f(mean('restH'))} | {f(mean('potions'))} |")
P('\n## B je Dungeon (solo-strong-L7-rest / party4-dev-L6-none), Räumquote W/M/R')
for m in models:
    cells=[]
    for dg in S:
        a=[r for r in rows if r['exp']=='B' and r['model']==m and r['dungeon']==dg and r.get('case')=='solo-strong-L7-rest']
        b=[r for r in rows if r['exp']=='B' and r['model']==m and r['dungeon']==dg and r.get('case')=='party4-dev-L6-none']
        g=lambda rr: '/'.join(str(next(r['clear'] for r in rr if r['cls']==c)) for c in ['warrior','mage','rogue'])
        cells.append(f"{g(a)} · {g(b)}")
    P(f'| {m} | ' + ' | '.join(cells) + ' |')
P('\n## BE · E-Ebenen und Modelle: solo-E24-rest / party4-E20-none, Räumquote W/M/R')
for m in ['M0_ist','M1_verteilt','M5_boss_gefolge','M6_kombi']:
    cells=[]
    for dg in ['loc.old_crown_catacombs','loc.mossback_warrens']:
        a=[r for r in rows if r['exp']=='BE' and r['model']==m and r['dungeon']==dg and r.get('case')=='solo-E24-rest']
        b=[r for r in rows if r['exp']=='BE' and r['model']==m and r['dungeon']==dg and r.get('case')=='party4-E20-none']
        g=lambda rr: '/'.join(str(next(r['clear'] for r in rr if r['cls']==c)) for c in ['warrior','mage','rogue'])
        cells.append(f"{g(a)} · {g(b)}")
    P(f'| {m} | ' + ' | '.join(cells) + ' |')
P('\n## U21 · natürliche Gruppe (PC Mage L1, vier trainierte L3) je Modell: Räumquote · Runden · End-HP · Begleitertod')
for m in models:
    cells=[]
    for dg in S:
        r=next((r for r in rows if r['exp']=='U21' and r['model']==m and r['dungeon']==dg),None)
        cells.append(f"{r['clear']} · {f(r['rounds'])} · {f(r['endHp'],2)} · {f(r['allyDead'],2)}")
    P(f'| {m} | ' + ' | '.join(cells) + ' |')
open(f'{out}/TABELLEN_DUNGEON.md','w').write('\n'.join(L))
print('\n'.join(L))

# ---------------- C (rank gap) from rank_results.json
try:
    rr = json.load(open(f'{out}/rank_results.json'))['C']
except Exception:
    rr = []
if rr:
    C = []
    C.append('## C · Kämpfe gegen schwächere/gleiche/stärkere Gegner (ein Kampf, volle Ressourcen, 2 Tränke): Sieg % / HP-Verlust % bei Sieg')
    for shape in ['single', 'group3', 'elite']:
        for party in [1, 2]:
            C.append(f'\n### {shape}, Gruppe {party}')
            C.append('| Klasse L | Gegner | −5 | −2 | ±0 | +2 | +4 |'); C.append('|---|---|---|---|---|---|---|')
            for cls in ['warrior', 'mage', 'rogue']:
                for lv in [5, 10, 14, 20, 25]:
                    for an in ['wolf', 'bear', 'goblin']:
                        cells = []
                        for gap in [-5, -2, 0, 2, 4]:
                            x = next((r for r in rr if r['cls'] == cls and r['level'] == lv and r['gap'] == gap and r['anchor'] == an and r['shape'] == shape and r['party'] == party), None)
                            cells.append(f"{x['win']}/{x['hpLostPct'] if x['hpLostPct'] is not None else '–'}" if x else '–')
                        C.append(f'| {cls} {lv} | {an} | ' + ' | '.join(cells) + ' |')
    open(f'{out}/TABELLEN_RANG.md', 'w').write('\n'.join(C))
