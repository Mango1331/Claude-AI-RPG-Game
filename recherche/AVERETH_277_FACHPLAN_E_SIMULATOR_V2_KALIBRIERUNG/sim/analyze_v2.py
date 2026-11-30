# Fachplan E · Simulator V2 · Tabellen aus checks_v2.json, compare_v1/v2_r277.json und calib_*_r277.json.
# Usage: python3 -I analyze_v2.py <datendir>  -> <datendir>/TABELLEN_V2.md
import json, os, sys
from statistics import mean, pstdev
D = sys.argv[1]
ld = lambda n: json.load(open(os.path.join(D, n))) if os.path.exists(os.path.join(D, n)) else None
L = []
out = L.append
CLS = ['warrior', 'mage', 'rogue']
def f(x, k=1):
    if x is None: return '–'
    if isinstance(x, float): return f"{x:.{k}f}".replace('.', ',')
    return str(x)
def m(x, key='mean', k=1):
    return f(x.get(key), k) if isinstance(x, dict) else f(x, k)
def find(rows, **kw):
    return [r for r in rows if all(r.get(a) == b for a, b in kw.items())]
def wmr(rows, key='clear', **kw):
    vals = []
    for c in CLS:
        r = find(rows, cls=c, **kw)
        v = r[0].get(key) if r else None
        vals.append(m(v, k=0) if isinstance(v, dict) else f(v))
    return '/'.join(vals)

out('# Simulator V2 · erzeugte Tabellen\n')
out('Räumquote in % je Klasse **W/M/R** (Warrior/Mage/Rogue als Solist bzw. Anführer). Produkt .277 (`cd5a9536`, Prüfwerkzeuge `27bd6846`), Gegenproben zusätzlich gegen .276 (`d2a4ba58`). Profile: A entschlossen, V vorsichtig, K klassengerecht (Rogue mit Heimlichkeit), K0/A0 ohne Rast. Startband `v1`: Nahkämpfer SHORT, Mage MEDIUM; `MEDIUM`: alle Gegner MEDIUM.\n')

# ------------------------------------------------------------ Gegenproben
C = ld('checks_v2.json')
if C:
    c = C['checks']
    out('## Gegenproben GPT-E-01–05\n')
    out('| Probe | .277 | .276 |'); out('|---|---|---|')
    o7, o6 = c['E01_open_attack_277'], c['E01_open_attack_276']
    out(f"| offener erklärter Angriff (n {o7['n']}): First Strike / PC-Angriff in Runde 0 | {o7['first_strike']} / {o7['pcAttackInRound0']} | {o6['first_strike']} / {o6['pcAttackInRound0']} |")
    q7, q6 = c['E01_quicker_foe_277'], c['E01_quicker_foe_276']
    out(f"| schnellere Großkatze, Mage erklärt Flame Lance (n {q7['n']}): erste Aktion durch den Gegner / PC in Runde 0 | {q7['firstRecordByFoe']} / {q7['pcRound0']} | {q6['firstRecordByFoe']} / {q6['pcRound0']} |")
    a7, a6 = c['E01_ambush_277'], c['E01_ambush_276']
    out(f"| Hinterhalt nach Heimlichkeitsprobe (n {a7['n']}, Chance {f(a7['chance'])} %): gelungen / Hinterhalt / Opening-Krit / Hinterhalt ohne Probe | {a7['stealthOk']} / {a7['ambush']} / {a7['openingCrit']} / {a7['ambushWithoutStealth']} | {a6['stealthOk']} / {a6['ambush']} / {a6['openingCrit']} / {a6['ambushWithoutStealth']} |")
    ph = c['E01_ordered_phase_277']
    out(f"| geordneter Zug Mage (Schritt weg, dann Lanze) | {', '.join(r['kind'] + ':' + (r['phase_slot'] or '-') for r in ph['records'])} | – |")
    mb7, mb6 = c['E01_multiband_277'], c['E01_multiband_276']
    out(f"| eine Gruppe über zwei Bänder (R2-06): Bänder · eine Gruppe · im Kampf | {mb7['bands']} · {mb7['oneGroup']} · {mb7['inEncounter']} | {mb6['bands']} · {mb6['oneGroup']} · {mb6['inEncounter']} |")
    h = c['E01_hidden_attacker_277']
    out(f"| verborgener Angreifer, Dreiergruppe (n {h['n']} gelungene Proben): Hinterhalt · alarmierte Mitglieder treten nach der Eröffnung bei | {h['ambush']} · {h['alertedJoined']} | – |")
    ps7, ps6 = c['E01_party_stealth_277'], c['E01_party_stealth_276']
    out(f"| Heimlichkeit mit eigener Gruppe (K1.3): nur Begleiter anwesend · Probe gegen | {'automatisch' if ps7['onlyParty']['automatic'] else 'Wurf'} · {ps7['withFoe']['label']} | {'automatisch' if ps6['onlyParty']['automatic'] else 'Wurf'} · {ps6['withFoe']['label']} |")
    fr = c['E01_fresh_target_277']
    out(f"| zusätzlich angegriffenes Ziel einer anderen Gruppe: Gegner im Kampf vorher → nachher | {fr['before']} → {fr['after']} ({fr['reason']}) | – |")
    co7, co6 = c['E01_creature_opens_277'], c['E01_creature_opens_276']
    out(f"| Kreatur eröffnet (Rast unterbrochen, n {co7['n']}): First Strike / Kreatur in Runde 0 | {co7['first_strike']} / {co7['creatureRound0']} | {co6['first_strike']} / {co6['creatureRound0']} |")
    e2 = c['E02_companions_277']
    out(f"| Begleiter: XP-Anteile normal | {e2['normal']['shares']} | – |")
    out(f"| Begleiter wartet (nicht im Kampf) | {e2['oneWaits']['shares']} (wartend: {e2['oneWaits']['waitedOut']}) | – |")
    ds = e2['deathSeries']
    out(f"| Begleiter bei 3 LP an vorderster Front (n {ds['n']}): tot · tot mit XP-Anteil · tot mit PP · Partystatus | {ds['dead']} · {ds['deadWithShare']} · {ds['deadWithPp']} · {ds['deadMode']} | – |")
    fl = e2.get('flight')
    if fl:
        out(f"| Flucht Alarics mit Begleiter gegen drei stärkere Goblins (n {fl['n']}): entkommen · Pool > 0 (vor der Flucht besiegt) · Begleiter mit XP-Anteil · Begleiter mit PP · Alaric mit PP · Begleiterzustand danach | {fl['escaped']} · {fl['withPool']} · {fl['compWithShare']} · {fl['compWithPp']} · {fl['pcWithPp']} · Modus {fl['compMode']}, entkommen {fl['compEscaped']}, tot {fl['compDead']} | – |")
    lu = e2['levelUps']
    out(f"| eigene Levelaufstiege über vier Kämpfe (Start {lu['start']}) | Ende {lu['end']}, Aufstiege {lu['ups']}, {lu['npcStatAssignments']} eigene Punktbuchungen | – |")
    p3 = c['E03_pp_277']
    out(f"| PP: Leistungsfaktor P1…P5 | {p3['powerFactors']} | – |")
    out(f"| PP je qualifizierter Nutzung (ppAward, Klassenaffinität) | W {p3['ppAward']['warrior']} · M {p3['ppAward']['mage']} · R {p3['ppAward']['rogue']} | – |")
    out(f"| PP Warrior qualifiziert · gegen L5 (nicht qualifiziert) · Übertrag 70+18 PP | {[(x['skill'], x['gained'], x['to']) for x in p3['qualified_warrior']['pp']]} · {p3['not_qualified_low_foes']['pp']} · {[(x['skill'], x['from'], x['to']) for x in p3['carry_over']['pp']]} | – |")
    out(f"| PP defensiv (Guard unter Angriff) | {p3['defensive_guard']} | – |")
    out(f"| Level 29 + 2.910 XP | {c['E05_level_cap_277']['events']} | – |")

# ------------------------------------------------------------ Zerlegung
V1 = ld('compare_v1_r277.json'); V2 = ld('compare_v2_r277.json')
if V1 and V2:
    rows = V1['rows'] + V2['rows']
    out('\n## Experiment Z – Zerlegung alter gegen neuen Simulator (gleiche Etagen und Slotziehungen)\n')
    out('D0 V1 unverändert · D1 V2-Produktpfade mit V1-Politik und V1-PP · D2 mit Produkt-PP · D3 mit Klassenstrategie K · D4 K auf den neuen Kandidatenetagen (Klamm/Feste/Gruft K2).\n')
    out('| Fall | Etage | Gefolge | D0 | D1 | D2 | D3 | D4 |'); out('|---|---|---|---|---|---|---|---|')
    for cid in ['F_solo_L11_A', 'F_solo_L11_V', 'F_solo_L11_A_stealth', 'E_solo_L26_A', 'F_party3_L10_V0']:
        for fl in ['tierbau', 'goblinfeste', 'gruft']:
            for ret in [False, True]:
                cells = []
                for st in ['D0', 'D1', 'D2', 'D3']:
                    cells.append(wmr(rows, step=st, id=cid, floor=fl, retinue=ret) if find(rows, step=st, id=cid, floor=fl, retinue=ret) else '–')
                d4fl = {'tierbau': 'klamm', 'goblinfeste': 'feste', 'gruft': 'gruft'}[fl]
                cells.append(wmr(rows, step='D4', id=cid, floor=d4fl, retinue=ret) if find(rows, step='D4', id=cid, floor=d4fl, retinue=ret) else '–')
                out(f"| {cid} | {fl} | {'mit' if ret else 'ohne'} | " + ' | '.join(cells) + ' |')
    out('\n**Mittlere Veränderung der Räumquote je Schritt (Punkte, über alle Zellen und Klassen; Spannweite):**\n')
    out('| Schritt | Ursache | Zellen | Mittel | Min | Max |'); out('|---|---|---|---|---|---|')
    def deltas(a, b, ids=None, floor_map=None):
        ds = []
        for r in find(rows, step=b):
            if ids and r['id'] not in ids: continue
            fl = r['floor']
            src_floor = {'klamm': 'tierbau', 'feste': 'goblinfeste'}.get(fl, fl) if floor_map else fl
            o = find(rows, step=a, id=r['id'], floor=src_floor, retinue=r['retinue'], cls=r['cls'])
            if o: ds.append(r['clear'] - o[0]['clear'])
        return ds
    for a, b, why, ids, fm in [('D0', 'D1', '(1) Produktpfade (Initiative statt neutralem Einstieg, echter Hinterhalt, Gruppenbindung, Kampfende/XP) + (2) individuelles Begleiterwachstum in Gruppenzellen', None, False),
                               ('D1', 'D2', '(3) tatsächliche PP-Buchungen statt pauschaler 18 PP', None, False),
                               ('D2', 'D3', '(4) Klassenstrategie statt V1-Politik', ['F_solo_L11_A', 'F_solo_L11_A_stealth', 'E_solo_L26_A', 'F_party3_L10_V0'], False),
                               ('D3', 'D4', '(5) neue Kandidatenetagen (O-A2/A4/A7)', None, True)]:
        ds = deltas(a, b, ids, fm)
        if ds: out(f"| {a}→{b} | {why} | {len(ds)} | {f(mean(ds))} | {min(ds)} | {max(ds)} |")
    # solo-only path effect without companions
    ds = [d for d in deltas('D0', 'D1', ['F_solo_L11_A', 'F_solo_L11_V', 'F_solo_L11_A_stealth', 'E_solo_L26_A'])]
    if ds: out(f"| D0→D1 nur Solo | (1) ohne Begleitereffekt | {len(ds)} | {f(mean(ds))} | {min(ds)} | {max(ds)} |")
    # companion growth counterfactual
    pr = find(rows, step='D2', id='F_party3_L10_V0')
    gaps = [r['companionCoupledGap']['mean'] for r in pr if isinstance(r.get('companionCoupledGap'), dict)]
    if gaps: out(f"\n(2) Begleiterwachstum, kontrafaktisch gemessen (D2-Gruppenzellen): Summe (gekoppeltes Level − tatsächliches Level) über beide Begleiter im Mittel {f(mean(gaps), 2)} Level je Expedition (Spannweite {f(min(gaps), 2)}–{f(max(gaps), 2)}).")
    pp = [(r['ppGained']['mean'], r['flat18']['mean'], r['promotions']['mean'], r['flat18Promotions']['mean']) for r in find(rows, step='D2') if isinstance(r.get('ppGained'), dict) and isinstance(r.get('flat18'), dict) and r['id'].startswith('F_solo')]
    if pp: out(f"(3) PP je geräumter F-Etage (Solo, D2): Produkt {f(mean(x[0] for x in pp))} PP / {f(mean(x[2] for x in pp), 2)} Beförderungen gegenüber V1-Regel {f(mean(x[1] for x in pp))} PP / {f(mean(x[3] for x in pp), 2)} Beförderungen.")
    ppe = [(r['ppGained']['mean'], r['flat18']['mean'], r['promotions']['mean'], r['flat18Promotions']['mean']) for r in find(rows, step='D2', id='E_solo_L26_A') if isinstance(r.get('ppGained'), dict) and isinstance(r.get('flat18'), dict)]
    if ppe: out(f"(3) PP je geräumter E-Etage (Solo L26, D2): Produkt {f(mean(x[0] for x in ppe))} PP / {f(mean(x[2] for x in ppe), 2)} Beförderungen gegenüber V1-Regel {f(mean(x[1] for x in ppe))} PP / {f(mean(x[3] for x in ppe), 2)} Beförderungen.")

# ------------------------------------------------------------ Kalibrierung
def calib(part):
    d = ld(f'calib_{part}_r277.json')
    return d['rows'] if d else []
FS = calib('F_solo')
if FS:
    out('\n## Experiment C – Kalibrierung F, starker Solist (n = 40 je Zelle, Startband v1)\n')
    out('| Etage | Spannen | Level | A | V | K | K0 (ohne Rast) | K: Tod · Rückzug · Rasten · Unterbrechungen · Endlevel (Kampf+Quest) · Beförderungen |'); out('|---|---|---|---|---|---|---|---|')
    for fl in ['klamm', 'feste', 'gruft']:
        for sp in ['F_L', 'F_K', 'F_H']:
            for lv in [11, 13]:
                if not find(FS, floor=fl, spans=sp, level=lv, startBand='v1'): continue
                cells = [wmr(FS, floor=fl, spans=sp, level=lv, profile=p, startBand='v1') if find(FS, floor=fl, spans=sp, level=lv, profile=p, startBand='v1') else '–' for p in ['A', 'V', 'K', 'K0']]
                k = find(FS, floor=fl, spans=sp, level=lv, profile='K', startBand='v1')
                det = ' / '.join(f"{r['death']}·{r['retreat']}·{m(r['rests'])}·{m(r['interrupts'], k=2)}·{m(r['levelEnd'])}·{m(r['promotions'])}" for r in sorted(k, key=lambda r: CLS.index(r['cls'])))
                out(f"| {fl} | {sp} | {lv} | " + ' | '.join(cells) + f" | {det} |")
    out('\n**Unsicherheit (95 %-Wilson-Intervall der Räumquote, K, F_K):**\n')
    out('| Etage | Level | Warrior | Mage | Rogue |'); out('|---|---|---|---|---|')
    for fl in ['klamm', 'feste', 'gruft']:
        for lv in [11, 13]:
            cs = []
            for cl in CLS:
                r = find(FS, floor=fl, spans='F_K', level=lv, profile='K', startBand='v1', cls=cl)
                cs.append(f"{r[0]['clear']} ({r[0]['clearCI'][0]}–{r[0]['clearCI'][1]})" if r else '–')
            out(f"| {fl} | {lv} | " + ' | '.join(cs) + ' |')
    out('\n**Startband MEDIUM (alle Gegner auf MEDIUM, K, F_K) gegen v1:**\n')
    out('| Etage | Level | v1 | MEDIUM |'); out('|---|---|---|---|')
    for fl in ['klamm', 'feste', 'gruft']:
        for lv in [11, 13]:
            out(f"| {fl} | {lv} | {wmr(FS, floor=fl, spans='F_K', level=lv, profile='K', startBand='v1')} | {wmr(FS, floor=fl, spans='F_K', level=lv, profile='K', startBand='MEDIUM')} |")
FPR = calib('F_prof')
if FPR:
    out('\n## Weitere Profile (F_K, Startband v1; n = 40)\n')
    out('| Etage | Level | A (Rast) | AT Tränke vor Rast | AN Notfalltrank | A0 ohne Rast | K | K Warrior/Mage mit Heimlichkeit · Rogue ohne |'); out('|---|---|---|---|---|---|---|---|')
    for fl in ['klamm', 'feste', 'gruft']:
        for lv in [11, 13]:
            st = '/'.join(m(find(FPR, floor=fl, level=lv, cls=cl, case=f'solo-L{lv}-' + ('open' if cl == 'rogue' else 'stealth'))[0]['clear'], k=0) if find(FPR, floor=fl, level=lv, cls=cl, case=f'solo-L{lv}-' + ('open' if cl == 'rogue' else 'stealth')) else '–' for cl in CLS)
            out(f"| {fl} | {lv} | {wmr(FS, floor=fl, spans='F_K', level=lv, profile='A', startBand='v1')} | {wmr(FPR, floor=fl, level=lv, profile='AT')} | {wmr(FPR, floor=fl, level=lv, profile='AN')} | {wmr(FPR, floor=fl, level=lv, profile='A0')} | {wmr(FS, floor=fl, spans='F_K', level=lv, profile='K', startBand='v1')} | {st} |")
FV = calib('F_var')
if FV:
    out('\n## Experiment C – Varianten der F-Kandidaten (F_K, je genau eine Änderung; n = 40)\n')
    out('| Variante | Etage | L11 K | L11 A | L13 K | L13 A | K L11: Rasten · Tod |'); out('|---|---|---|---|---|---|---|')
    base = FS
    for fl in ['klamm', 'feste', 'gruft']:
        out(f"| Kandidat | {fl} | {wmr(base, floor=fl, spans='F_K', level=11, profile='K', startBand='v1')} | {wmr(base, floor=fl, spans='F_K', level=11, profile='A', startBand='v1')} | {wmr(base, floor=fl, spans='F_K', level=13, profile='K', startBand='v1')} | {wmr(base, floor=fl, spans='F_K', level=13, profile='A', startBand='v1')} | – |")
        for v in ['ohne_gefolge', 'fern_gefolge', 'gross', 'sechs', 'vier', 'baer_boss', 'kette']:
            if not find(FV, floor=fl, variant=v): continue
            k = sorted(find(FV, floor=fl, variant=v, level=11, profile='K'), key=lambda r: CLS.index(r['cls']))
            det = ' / '.join(f"{m(r['rests'])}·{r['death']}" for r in k)
            out(f"| {v} | {fl} | {wmr(FV, floor=fl, variant=v, level=11, profile='K')} | {wmr(FV, floor=fl, variant=v, level=11, profile='A')} | {wmr(FV, floor=fl, variant=v, level=13, profile='K')} | {wmr(FV, floor=fl, variant=v, level=13, profile='A')} | {det} |")
FD = calib('F_dev')
if FD:
    out('\n## Angemessen entwickelte, nicht starke F-Solisten (F fine, P2; F_K)\n')
    out('| Etage | L7 K | L7 A | L9 K | L9 A |'); out('|---|---|---|---|---|')
    for fl in ['klamm', 'feste', 'gruft']:
        out(f"| {fl} | {wmr(FD, floor=fl, level=7, profile='K')} | {wmr(FD, floor=fl, level=7, profile='A')} | {wmr(FD, floor=fl, level=9, profile='K')} | {wmr(FD, floor=fl, level=9, profile='A')} |")
FP = calib('F_party')
if FP:
    out('\n## Gruppen F (Anführer L10 fine P2; Begleiter laut Zusammensetzung; n = 40)\n')
    out('| Zusammensetzung | Etage | Spannen | K0 Räumung | K Räumung | Begleitertode (K0) | PC-Schadensanteil (K0, Mittel) | Begleiter-Levelgewinn (K0) | Begleiter-PP (K0) |'); out('|---|---|---|---|---|---|---|---|---|')
    for pk in ['p3_W', 'p3_M', 'p3_R', 'p4_W', 'p3_weak', 'p3_strong']:
        for fl in ['klamm', 'feste', 'gruft']:
            for sp in ['F_K', 'F_H']:
                a = find(FP, case=pk, floor=fl, spans=sp, profile='K0'); b = find(FP, case=pk, floor=fl, spans=sp, profile='K')
                if not a: continue
                a = a[0]
                out(f"| {pk} | {fl} | {sp} | {a['clear']} ({a['clearCI'][0]}–{a['clearCI'][1]}) | {b[0]['clear'] if b else '–'} | {m(a['companionDeaths'], k=2)} | {m(a['pcDamageShare'], k=2)} | {m(a['companionLevelGain'], k=2)} | {m(a['ppCompanions'])} |")
ES = calib('E_solo')
if ES:
    out('\n## Experiment C – Kalibrierung E, starker Solist (n = 30 je Zelle)\n')
    out('| Etage | Spannen | Level | A | K | K0 | K: Tod · Rasten · Endlevel · Anteil mit D-Übertritt (L30+) im Kampf |'); out('|---|---|---|---|---|---|---|')
    for fl in ['klamm', 'feste', 'gruft']:
        for sp in ['E_K', 'E_H']:
            for lv in [26, 28]:
                cells = [wmr(ES, floor=fl, spans=sp, level=lv, profile=p) for p in ['A', 'K', 'K0']]
                k = sorted(find(ES, floor=fl, spans=sp, level=lv, profile='K'), key=lambda r: CLS.index(r['cls']))
                det = ' / '.join(f"{r['death']}·{m(r['rests'])}·{m(r['levelEndAll'])}·{round(100 * r['dCross'] / max(1, r['n']))}%" for r in k)
                out(f"| {fl} | {sp} | {lv} | " + ' | '.join(cells) + f" | {det} |")
EV = calib('E_var')
if EV:
    out('\n## E-Varianten (K, L26; dev = L25 E fine P3)\n')
    out('| Etage | E_L | E_K ohne Gefolge | E_K Startband MEDIUM | E_K dev L25 |'); out('|---|---|---|---|---|')
    for fl in ['klamm', 'feste', 'gruft']:
        out(f"| {fl} | {wmr(EV, floor=fl, spans='E_L', case='solo-L26')} | {wmr(EV, floor=fl, spans='E_K', variant='ohne_gefolge')} | {wmr(EV, floor=fl, spans='E_K', startBand='MEDIUM')} | {wmr(EV, floor=fl, spans='E_K', case='dev-L25')} |")
EP = calib('E_party')
if EP:
    out('\n## Gruppen E (K0, ohne Rast; n = 30)\n')
    out('| Zusammensetzung | Etage | Spannen | Räumung (95 %) | Begleitertode | PC-Schadensanteil | Begleiter-Levelgewinn |'); out('|---|---|---|---|---|---|---|')
    for pk in ['p3_W', 'p4_W', 'p3_weak']:
        for fl in ['klamm', 'feste', 'gruft']:
            for sp in ['E_K', 'E_H']:
                a = find(EP, case=pk, floor=fl, spans=sp)
                if not a: continue
                a = a[0]
                out(f"| {pk} | {fl} | {sp} | {a['clear']} ({a['clearCI'][0]}–{a['clearCI'][1]}) | {m(a['companionDeaths'], k=2)} | {m(a['pcDamageShare'], k=2)} | {m(a['companionLevelGain'], k=2)} |")

# ------------------------------------------------------------ KP and edge
KPR = calib('KP')
if KPR:
    out('\n## Oberkante des Vergleichsbands: K ohne Notfalltrank (KP), mit Rast (Räumquote %; Tod % in Klammern)\n')
    out('| Etage | Spannen | Level | Warrior | Mage | Rogue | Rasten W/M/R |'); out('|---|---|---|---|---|---|---|')
    for fl in ['klamm', 'feste', 'gruft']:
        for sp, lvls in [('F_K', [11, 13]), ('F_H', [11, 13]), ('E_K', [26, 28]), ('E_H', [26, 28])]:
            for lv in lvls:
                rr = [find(KPR, floor=fl, spans=sp, level=lv, cls=cl) for cl in CLS]
                if not all(rr): continue
                rr = [x[0] for x in rr]
                out(f"| {fl} | {sp} | {lv} | " + ' | '.join(f"{x['clear']} ({x['death']})" for x in rr) + ' | ' + '/'.join(m(x['rests']) for x in rr) + ' |')
EDG = calib('edge')
if EDG:
    out('\n## Grenzproben: schwerere Spannen (F_HH 9–11/11–12/12–13, E_HH 24–26/26–27/27–28) und Kette (keine Rast vor Wächter und Boss)\n')
    out('| Etage | Profil | Level | A | V | K | KP | KP Kette auf F_H/E_H |'); out('|---|---|---|---|---|---|---|---|')
    for fl in ['klamm', 'feste', 'gruft']:
        for sp, lvls in [('F_HH', [11, 13]), ('E_HH', [26, 28])]:
            for lv in lvls:
                cells = [wmr(EDG, floor=fl, spans=sp, level=lv, profile=p, variant=None) if find(EDG, floor=fl, spans=sp, level=lv, profile=p, variant=None) else '–' for p in ['A', 'V', 'K', 'KP']]
                ket = wmr(EDG, floor=fl, spans=sp[:3], level=lv, profile='KP', variant='kette')
                out(f"| {fl} | {sp} | {lv} | " + ' | '.join(cells) + f" | {ket} |")
    out('\n| Gruppe (K0, ohne Rast) | Etage | Spannen | Räumung (95 %) | Begleitertode |'); out('|---|---|---|---|---|')
    for fl in ['klamm', 'feste', 'gruft']:
        for sp in ['F_HH', 'E_HH']:
            for pk in ['p3_W', 'p3_weak']:
                a = find(EDG, floor=fl, spans=sp, case=pk)
                if a: out(f"| {pk} | {fl} | {sp} | {a[0]['clear']} ({a[0]['clearCI'][0]}–{a[0]['clearCI'][1]}) | {m(a[0]['companionDeaths'], k=2)} |")

RT = calib('retreat')
if RT:
    out('\n## Rückzug aus aussichtslosen Kämpfen (F_K-Varianten, L11; n = 40)\n')
    out('| Variante | Etage | Klasse | KP: Räumung · Tod · Rückzug | KR (Rückzug unter 20 % LP auch mit Tränken): Räumung · Tod · Rückzug |'); out('|---|---|---|---|---|')
    for fl, v in [('klamm', 'baer_boss'), ('gruft', 'fern_gefolge'), ('feste', 'kette')]:
        for cl in CLS:
            a = find(RT, floor=fl, variant=v, cls=cl, profile='KP'); b = find(RT, floor=fl, variant=v, cls=cl, profile='KR')
            if a and b: out(f"| {v} | {fl} | {cl} | {a[0]['clear']} · {a[0]['death']} · {a[0]['retreat']} | {b[0]['clear']} · {b[0]['death']} · {b[0]['retreat']} |")

# ------------------------------------------------------------ ablation
AB = ld('ablation_r277.json')
if AB:
    ab = AB['rows']
    out('\n## Experiment K-Ablation – Beitrag der Bausteine der Klassenstrategie (n = 30; Räumquote %, Tod %)\n')
    VAR = ['A', 'K', 'noEmergency', 'noDefensive', 'weakest', 'noTopUp', 'noAdvance', 'noKite', 'noEvasive', 'K2']
    out('| Etage | Spannen | Level | Klasse | ' + ' | '.join(VAR) + ' |'); out('|' + '---|' * (4 + len(VAR)))
    for (fl, sp, lv) in [('gruft', 'E_K', 26), ('feste', 'E_H', 26), ('feste', 'F_K', 11), ('klamm', 'F_K', 11), ('gruft', 'F_K', 11)]:
        for cl in CLS:
            cells = []
            for v in VAR:
                r = find(ab, floor=fl, spans=sp, level=lv, cls=cl, variant=v)
                cells.append(f"{r[0]['clear']} ({r[0]['death']})" if r else '–')
            out(f"| {fl} | {sp} | {lv} | {cl} | " + ' | '.join(cells) + ' |')

# ------------------------------------------------------------ rank crossings
if FS or ES:
    out('\n## Rangübertritte während der Expedition (K mit Rast, alle Läufe)\n')
    out('| Band | Etage | Spannen | Level | Klasse | Übertritt F→E bzw. E→D (Anteil) | im Kampf Nr. (Mittel) | häufigster Abschnitt |'); out('|---|---|---|---|---|---|---|---|')
    for rows_, spans_, lvls in [(FS, ['F_K', 'F_H'], [11, 13]), (ES, ['E_K', 'E_H'], [26, 28])]:
        for fl in ['klamm', 'feste', 'gruft']:
            for sp in spans_:
                for lv in lvls:
                    for cl in CLS:
                        kw = {'startBand': 'v1'} if rows_ is FS else {}
                        r = find(rows_, floor=fl, spans=sp, level=lv, profile='K', cls=cl, **kw)
                        if not r: continue
                        r = r[0]
                        if rows_ is FS:
                            share = round(100 * r.get('eCross', 0) / max(1, r['n'])); at = r.get('eCrossFight'); sec = '–'
                        else:
                            share = round(100 * r['dCross'] / max(1, r['n'])); at = r.get('dCrossFight'); sec = (r.get('dCrossAt') or [['–']])[0][0]
                        out(f"| {'F→E' if rows_ is FS else 'E→D'} | {fl} | {sp} | {lv} | {cl} | {share} % | {m(at)} | {sec} |")

# ------------------------------------------------------------ progress
if FS or ES:
    out('\n## Fortschritt während einer Expedition (K mit Rast, Kandidatenspannen, nur geräumte Läufe; Mittel ± SD)\n')
    out('| Band | Etage | Klasse | Start | Kampf-XP | Quest-XP (W3-a) | Endlevel | Kampfrunden | Zeit (Std.) | Tränke Kampf | PP | Beförderungen | Taten (feats) |'); out('|---|---|---|---|---|---|---|---|---|---|---|---|---|')
    for rows_, sp, lv in [(FS, 'F_K', 11), (ES, 'E_K', 26)]:
        for fl in ['klamm', 'feste', 'gruft']:
            for cl in CLS:
                r = find(rows_, floor=fl, spans=sp, level=lv, profile='K', cls=cl, **({'startBand': 'v1'} if rows_ is FS else {}))
                if not r: continue
                r = r[0]
                mm = lambda x, k=0: f"{m(x, k=k)} ± {m(x, 'sd', k=k)}" if isinstance(x, dict) else '–'
                hours = {**r['minutes'], 'mean': r['minutes']['mean'] / 60, 'sd': r['minutes']['sd'] / 60} if isinstance(r.get('minutes'), dict) else None
                out(f"| {sp[0]} | {fl} | {cl} | {lv} | {mm(r['xpCombat'])} | {m(r['xpQuest'], k=0)} | {mm(r['levelEnd'], 1)} | {m(r['rounds'])} | {m(hours)} | {m(r['potionsFight'], k=2)} | {m(r['ppGained'], k=0)} | {m(r['promotions'], k=2)} | {m(r['deeds'], k=2)} |")
open(os.path.join(D, 'TABELLEN_V2.md'), 'w').write('\n'.join(L) + '\n')
print('\n'.join(L)[:4000])
