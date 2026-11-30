# Fachplan E · Tabellen aus grid_F/E_r276.json, plan_r276.json und plan_r277.json (Vorprobe).
# Usage: python3 -I analyze_plan.py <datendir>   -> schreibt <datendir>/TABELLEN_FACHPLAN_E.md
import json, sys, os
D = sys.argv[1]
ld = lambda n: json.load(open(os.path.join(D, n))) if os.path.exists(os.path.join(D, n)) else None
P = ld('plan_r276.json')['rows']; V = (ld('plan_r277.json') or {'rows': []})['rows']
GF = ld('grid_F_r276.json')['rows']; GE = ld('grid_E_r276.json')['rows']
L = []
out = L.append
CLS = ['warrior', 'mage', 'rogue']
def f(x, k=1):
    return '–' if x is None else (f"{x:.{k}f}".replace('.', ',') if isinstance(x, float) else str(x))
def find(rows, **kw):
    return [r for r in rows if all(r.get(k) == v for k, v in kw.items())]
def wmr(rows, key='clear', **kw):
    vals = []
    for c in CLS:
        r = find(rows, cls=c, **kw)
        vals.append('–' if not r or r[0].get(key) is None else f(r[0][key], 0) if isinstance(r[0][key], float) else str(r[0][key]))
    return '/'.join(vals)
def avg(rows, key, **kw):
    xs = [r[key] for r in find(rows, **kw) if r.get(key) is not None]
    return sum(xs) / len(xs) if xs else None
R = lambda b: 'mit' if b else 'ohne'

out('# Fachplan E · erzeugte Tabellen\n')
out('Alle Werte: Räumquote in % (W/M/R = Warrior/Mage/Rogue als Solist bzw. als Anführer der Gruppe). Simulation gegen den Produktstand .276 (`d2a4ba58`), Vorprobe .277 gegen `27bd6846`. Rohdaten im selben Ordner. Profile: **V** vorsichtig (unter 40 % LP Trank, sonst Defensivskill als Hauptaktion; Forschung-E-Politik), **A** entschlossen (keine Trank-/Defensivhauptaktion), **A+T** wie A, Tränke außerhalb des Kampfes vor der Rastentscheidung, **A+N** wie A mit Notfalltrank unter 25 % LP ohne Defensivskill. Rast jeweils bei < 70 % LP oder < 50 % Ressource.\n')

for band, G, solo, party in [('F', GF, 'solo-L12', 'L10'), ('E', GE, 'solo-L27', 'L25')]:
    out(f'\n## Experiment K – Kalibrierraster {band} (n = 30 je Zelle)\n')
    out('| Etage | Spannen | Gruppengröße | Gefolge | Solo V offen | Solo V Hinterhalt | Solo A offen | Solo A Hinterhalt | Gruppe 3 | Gruppe 4 (Mage) |')
    out('|---|---|---|---|---|---|---|---|---|---|')
    spans = sorted({r['spans'] for r in G})
    for fl in ['tierbau', 'goblinfeste', 'gruft']:
        for sp in spans:
            for size in ['standard', 'small']:
                for ret in [False, True]:
                    kw = dict(floor=fl, spans=sp, size=size, retinue=ret)
                    p4 = find(G, case=f'party4-{party}', **kw)
                    out(f"| {fl} | {sp} | {'klein (1–2)' if size == 'small' else 'Raster (2–3/1–2)'} | {R(ret)} | {wmr(G, case=solo, **kw)} | {wmr(G, case=solo + '-stealth', **kw)} | {wmr(G, case=solo + '-A', **kw)} | {wmr(G, case=solo + '-A-stealth', **kw)} | {wmr(G, case=f'party3-{party}', **kw)} | {p4[0]['clear'] if p4 else '–'} |")

POLS_F = ['P0_none', 'P1_potions', 'P2_rest', 'P3_rest_potions', 'A0_none', 'A2_rest', 'A5_between', 'A6_emergency']
POLS_E = ['P0_none', 'P2_rest', 'P3_rest_potions', 'A0_none', 'A2_rest', 'A5_between', 'A6_emergency']
NAME = {'P0_none': 'V ohne Rast', 'P1_potions': 'V Tränke', 'P2_rest': 'V Rast', 'P3_rest_potions': 'V Rast+Tränke', 'A0_none': 'A ohne Rast', 'A2_rest': 'A Rast', 'A5_between': 'A+T Tränke vor Rast', 'A6_emergency': 'A+N Rast+Notfalltrank'}
for band, exp, spans, levels, pols, n in [('F', 'P1', ['F_K', 'F_H'], [11, 13], POLS_F, 60), ('E', 'P2', ['E_K', 'E_H'], [26, 28], POLS_E, 40)]:
    out(f'\n## Kandidatenmatrix {band}: starker Solist (n = {n})\n')
    out('| Etage | Spannen | Gefolge | Level | ' + ' | '.join(NAME[p] for p in pols) + ' | Hinterhalt V (Rast+Tränke) | Hinterhalt A (Rast) | A Rast: Rasten · Std · Endlevel · Beförderungen |')
    out('|---|---|---|---|' + '---|' * (len(pols) + 3))
    for fl in ['tierbau', 'goblinfeste', 'gruft']:
        for sp in spans:
            for ret in [False, True]:
                for lv in levels:
                    kw = dict(exp=exp, floor=fl, spans=sp, retinue=ret)
                    cells = [wmr(P, case=f'solo-strong-L{lv}', policy=p, **kw) for p in pols]
                    stc = f'solo-strong-L{lv}-stealth' if band == 'F' else ('solo-strong-L26-stealth' if lv == 26 else None)
                    sv = wmr(P, case=stc, policy='P3_rest_potions', **kw) if stc else '–'
                    sa = wmr(P, case=stc, policy='A2_rest', **kw) if stc else '–'
                    k5 = dict(case=f'solo-strong-L{lv}', policy='A2_rest', **kw)
                    res = f"{f(avg(P, 'rests', **k5))} · {f(avg(P, 'restH', **k5))} · {f(avg(P, 'endLevel', **k5))} · {f(avg(P, 'promotions', **k5))}"
                    out(f"| {fl} | {sp} | {R(ret)} | {lv} | " + ' | '.join(cells) + f" | {sv} | {sa} | {res} |")

for band, exp, spans, gcases, n in [('F', 'P1', ['F_K', 'F_H'], ['party3-L10-template', 'party4-L10-template', 'party3-L10-fine', 'party4-L10-fine'], 60), ('E', 'P2', ['E_K', 'E_H'], ['party3-L25-Ecommon', 'party4-L25-Ecommon'], 40)]:
    out(f'\n## Kandidatenmatrix {band}: Gruppen (n = {n}; Anführer W/M/R)\n')
    out('| Etage | Spannen | Gefolge | Fall | V ohne Rast | A ohne Rast | V mit Rast | Begleitertode (V ohne Rast) | PC-End-LP (V ohne Rast) |')
    out('|---|---|---|---|---|---|---|---|---|')
    for fl in ['tierbau', 'goblinfeste', 'gruft']:
        for sp in spans:
            for ret in [False, True]:
                for gc in gcases:
                    kw = dict(exp=exp, floor=fl, spans=sp, retinue=ret, case=gc)
                    out(f"| {fl} | {sp} | {R(ret)} | {gc} | {wmr(P, policy='P0_none', **kw)} | {wmr(P, policy='A0_none', **kw)} | {wmr(P, policy='P2_rest', **kw)} | {f(avg(P, 'allyDead', policy='P0_none', **kw), 2)} | {f(avg(P, 'endHp', policy='P0_none', **kw), 2)} |")

out('\n## F: angemessen entwickelte, aber nicht starke Solisten (L7/L9, F fine, Skills P2; V mit Rast + 3 Tränken, A mit Rast)\n')
out('| Etage | Spannen | Gefolge | L7 V | L7 A | L9 V | L9 A |'); out('|---|---|---|---|---|---|---|')
for fl in ['tierbau', 'goblinfeste', 'gruft']:
    for sp in ['F_K', 'F_H']:
        for ret in [False, True]:
            kw = dict(exp='P1', floor=fl, spans=sp, retinue=ret)
            out(f"| {fl} | {sp} | {R(ret)} | {wmr(P, case='solo-dev-L7', policy='P3_rest_potions', **kw)} | {wmr(P, case='solo-dev-L7', policy='A2_rest', **kw)} | {wmr(P, case='solo-dev-L9', policy='P3_rest_potions', **kw)} | {wmr(P, case='solo-dev-L9', policy='A2_rest', **kw)} |")

out('\n## Referenz: unveränderte Einstiegsetage Glimmerdeep F1, L1-Solist mit Rast und Wachstum (n = 60)\n')
out('| Klasse | V offen | V Hinterhalt | A offen | A Hinterhalt | Endlevel (A offen) | Rasten (A offen) |'); out('|---|---|---|---|---|---|---|')
for c in CLS:
    g = lambda pol, st, k='clear': (find(P, exp='REF', cls=c, policy=pol, stealthOpen=st) or [{}])[0].get(k)
    out(f"| {c} | {g('P2_rest', False)} | {g('P2_rest', True)} | {g('A2_rest', False)} | {g('A2_rest', True)} | {f(g('A2_rest', False, 'endLevel'))} | {f(g('A2_rest', False, 'rests'))} |")

out('\n## Fortschritt während einer Expedition (Kandidat, ohne Gefolge; Solo A Rast, Gruppe V ohne Rast; Mittel über Klassen, nur geräumte Läufe)\n')
out('| Band | Fall | Startlevel | Endlevel | Kampf-XP des PC | Kämpfe | Beförderungen (Skill-Proficiency) | getötete Gegner |'); out('|---|---|---|---|---|---|---|---|')
for band, exp, sp, cases in [('F', 'P1', 'F_K', [('solo-strong-L11', 'A2_rest', 11), ('solo-strong-L13', 'A2_rest', 13), ('party3-L10-template', 'P0_none', 10), ('party4-L10-template', 'P0_none', 10)]), ('E', 'P2', 'E_K', [('solo-strong-L26', 'A2_rest', 26), ('solo-strong-L28', 'A2_rest', 28), ('party3-L25-Ecommon', 'P0_none', 25), ('party4-L25-Ecommon', 'P0_none', 25)])]:
    for case, pol, lv in cases:
        kw = dict(exp=exp, spans=sp, retinue=False, case=case, policy=pol)
        out(f"| {band} | {case} | {lv} | {f(avg(P, 'endLevel', **kw))} | {f(avg(P, 'xpPc', **kw), 0)} | {f(avg(P, 'fights', **kw))} | {f(avg(P, 'promotions', **kw))} | {f(avg(P, 'killsPerClear', **kw))} |")

if V:
    out('\n## Vorprobe .277-Kopf (`27bd6846`) gegen .276 – gleiche Slotziehungen, F_K mit Gefolge\n')
    out('| Etage | Fall | Profil | .276 W/M/R | .277 W/M/R |'); out('|---|---|---|---|---|')
    same = tot = 0
    for r in V:
        if r['exp'] == 'REF':
            continue
        kw = {k: r[k] for k in ['exp', 'floor', 'spans', 'retinue', 'case', 'policy', 'cls']}
        o = find(P, **kw)
        tot += 1; same += bool(o and o[0]['clear'] == r['clear'] and o[0].get('rests') == r.get('rests'))
    for fl in ['tierbau', 'goblinfeste', 'gruft']:
        for case, pol in [('solo-strong-L11', 'P3_rest_potions'), ('solo-strong-L11', 'A2_rest'), ('solo-strong-L13', 'A6_emergency'), ('solo-strong-L13-stealth', 'A2_rest'), ('party3-L10-template', 'P0_none'), ('party4-L10-template', 'A0_none')]:
            kw = dict(exp='P1', floor=fl, spans='F_K', retinue=True, case=case, policy=pol)
            out(f"| {fl} | {case} | {NAME[pol]} | {wmr(P, **kw)} | {wmr(V, **kw)} |")
    out(f'\nÜbereinstimmung Räumquote und Rasten: {same} von {tot} Vorprobenzeilen identisch.')
open(os.path.join(D, 'TABELLEN_FACHPLAN_E.md'), 'w').write('\n'.join(L) + '\n')
print('\n'.join(L)[:3000])
