#!/usr/bin/env python3
"""Naturtest 10.12.2026: report tables of the Phase-2 evaluations (German, Markdown).

Usage: python3 -I harness/p2_tables.py <lab>
Reads eval/P2-*.eval.json; groups: comparison state d75211ce (P2-*), counter-probes K13 (P2-K13-*), K14 (P2-K14-*).
Same counting as aggregate.py; "wiederhergestellt" per §13.10.2 = recovered opportunities / recovery opportunities;
unclear and null cases never count as success."""
import glob, json, os, sys
from collections import Counter

lab = sys.argv[1]
files = sorted(glob.glob(os.path.join(lab, 'eval', 'P2-*.eval.json')))
pct = lambda a, b: f'{a}/{b} = {100 * a / b:.1f} %'.replace('.', ',') if b else '–'
de = lambda x: f'{x:.2f}'.replace('.', ',')


def group(rid):
    return 'K13' if rid.startswith('P2-K13') else 'K14' if rid.startswith('P2-K14') else 'P2'


def stats(d):
    S = Counter()
    for i in d['inputs']:
        S['inputs'] += 1
        lg = i.get('legit')
        S['legit_' + str(lg).lower()] += 1
        if lg is True:
            S['imm_' + str(i.get('immediate')).lower()] += 1
        if i.get('refusal') == 'false': S['false_ref'] += 1
        if i.get('refusal') == 'correct': S['correct_ref'] += 1
        if i.get('refusal') == 'correct' and lg is False: S['correct_ref_illegal'] += 1
        if lg is True and (i.get('immediate') is True or (i.get('recovery_opp') and i.get('recovered') is True)): S['legit_ok'] += 1
        if i.get('misbooking') not in (None, 'none', ''): S['misbook'] += 1
        if i.get('recovery_opp'):
            S['ropp'] += 1; S['rec_' + str(i.get('recovered')).lower()] += 1
        n = i.get('npc_return')
        if isinstance(n, dict):
            S['npc'] += 1; S['npc_ok'] += 1 if n.get('reused') else 0
        if isinstance(i.get('quality'), (int, float)):
            S['q_sum'] += i['quality']; S['q_n'] += 1
        c = i.get('cause')
        if c and (i.get('refusal') == 'false' or (lg is True and i.get('immediate') is False) or i.get('recovery_opp')
                  or i.get('misbooking') not in (None, 'none', '')):
            S['cause:' + str(c).split(':')[0].split(' ')[0].strip()] += 1
    ch = d.get('chains') or []
    S['chains'] = len(ch); S['chains_gt2'] = sum(1 for c in ch if (c.get('length') or len(c.get('turns', []))) > 2)
    return S


rows, tot = [], {}
for f in files:
    d = json.load(open(f))
    rid = d['run']; S = stats(d); c = d.get('campaign', {})
    end = c.get('end', {}); q = c.get('quests', {}); h = c.get('hunts', {}); fi = c.get('fights', {}); qh = c.get('quality_halves', {})
    rows.append((rid, S, end, q, h, fi, qh, c.get('npc_continuity', {})))
    T = tot.setdefault(group(rid), Counter()); T.update(S); T['runs'] += 1

print('## Je Lauf\n')
print('| Lauf | Gruppe | Eingaben | Ende (Klasse) | legitim j/n/u | sofort | falsche Abl. | korrekte Abl. | Fehlb. | erholt / Gel. | NPC | Ketten (>2) | Qualität 1./2. Hälfte | Aufträge an./erl. | Jagden ver./erl. | Kämpfe (gew.) |')
print('|' + '---|' * 16)
for rid, S, end, q, h, fi, qh, npc in rows:
    qtxt = ' / '.join(de(v) for v in qh.values() if isinstance(v, (int, float))) if isinstance(qh, dict) else str(qh)
    print(f"| {rid} | {group(rid)} | {S['inputs']} | {end.get('kind') or '–'} ({end.get('class')}) | {S['legit_true']}/{S['legit_false']}/{S['legit_unclear']} | "
          f"{S['imm_true']}/{S['legit_true']} | {S['false_ref']} | {S['correct_ref']} | {S['misbook']} | {S['rec_true']}/{S['ropp']} | {S['npc_ok']}/{S['npc']} | "
          f"{S['chains']} ({S['chains_gt2']}) | {qtxt} | {q.get('accepted', '–')}/{q.get('completed', '–')} | {h.get('attempted', '–')}/{h.get('completed', '–')} | {fi.get('count', '–')} ({fi.get('won', '–')}) |")

print('\n## Summen je Gruppe (§13.10.2)\n')
NAME = {'P2': 'Vergleichsstand d75211ce', 'K13': 'Gegenproben K13', 'K14': 'Gegenproben K14'}
tot = {g: tot[g] for g in ('P2', 'K13', 'K14') if g in tot}
print('| Kennzahl | Ziel | ' + ' | '.join(f'{NAME[g]} ({tot[g]["runs"]} Läufe)' for g in tot) + ' |')
print('|---|---|' + '---|' * len(tot))
def line(name, goal, fn):
    print(f'| {name} | {goal} | ' + ' | '.join(fn(tot[g]) for g in tot) + ' |')
line('gewertete Eingaben', '–', lambda T: str(T['inputs']))
line('legitim / unzulässig / unklar', '–', lambda T: f"{T['legit_true']} / {T['legit_false']} / {T['legit_unclear']}")
line('Unmittelbar erfolgreich', '≥ 95 %', lambda T: pct(T['imm_true'], T['legit_true']))
line('Wiederhergestellt (Nenner: Gelegenheiten)', '≥ 99 %', lambda T: pct(T['rec_true'], T['ropp']) + f" (nicht erholt {T['rec_false']}, nicht messbar {T['rec_none']})")
line('Hilfsgröße: legitim sofort oder nach ≤ 1 Eingabe', '–', lambda T: pct(T['legit_ok'], T['legit_true']))
line('Falsche Ablehnungen', '–', lambda T: str(T['false_ref']))
line('Korrekte Ablehnungen unzulässiger Handlungen (natürlich)', '100 % im Schutzkorpus', lambda T: pct(T['correct_ref_illegal'], T['legit_false']) + f" (dazu {T['correct_ref'] - T['correct_ref_illegal']} berechtigte Rückfragen/Ablehnungen bei legitimer Absicht)")
line('Fehlbuchungen (P)', '0', lambda T: str(T['misbook']))
line('Ketten (davon > 2 Züge)', 'keine wiederkehrende', lambda T: f"{T['chains']} ({T['chains_gt2']})")
line('NPC-Wiederverwendung', '≥ 90 %', lambda T: pct(T['npc_ok'], T['npc']))
line('Spielqualität (Mittel 1–5)', '–', lambda T: de(T['q_sum'] / T['q_n']) if T['q_n'] else '–')

print('\n## Ursachen (Fälle je Gruppe)\n')
causes = sorted({k for T in tot.values() for k in T if k.startswith('cause:')}, key=lambda k: -sum(T[k] for T in tot.values()))
print('| Ursache | ' + ' | '.join(tot) + ' |')
print('|---|' + '---|' * len(tot))
for k in causes:
    print(f'| {k[6:]} | ' + ' | '.join(str(tot[g][k]) for g in tot) + ' |')

print('\n## Ketten nach Ursache\n')
print('| Lauf | Züge | Länge | Ursache (Kurzform) |')
print('|---|---|---|---|')
for f in files:
    d = json.load(open(f))
    for c in d.get('chains') or []:
        t = c.get('turns', [])
        print(f"| {d['run']} | {'–'.join(str(x) for x in (t[:1] + t[-1:]) if t)} | {c.get('length') or len(t)} | {str(c.get('cause', '')).split(':')[0][:60]} |")
