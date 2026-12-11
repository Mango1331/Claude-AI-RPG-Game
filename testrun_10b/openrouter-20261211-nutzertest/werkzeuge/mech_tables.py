#!/usr/bin/env python3
"""Mechanik-Naturtest 10.12.2026: report tables of the evaluations (German, Markdown).

Usage: python3 -I harness/mech_tables.py <lab>
Reads eval/M1-*.eval.json (Phase 1, comparison state a989a370), eval/M3-*.eval.json (Phase 3 long campaigns, candidates
K1..K6 by logs/runs.txt) and eval/M4-*.eval.json (Phase 4 counter-probes, paired with the Phase-1 original of the same
guide and seed). Same counting as aggregate.py and p2_tables.py: "wiederhergestellt" per §13.10.2 = recovered
opportunities / recovery opportunities; unclear and null cases never count as success."""
import glob, json, os, re, sys
from collections import Counter, defaultdict

lab = sys.argv[1]
pct = lambda a, b: f'{a}/{b} = {100 * a / b:.1f} %'.replace('.', ',') if b else '–'
de = lambda x: f'{x:.2f}'.replace('.', ',')
CLS = {'W': 'Warrior', 'R': 'Rogue', 'M': 'Mage'}

cand = {}
for line in open(os.path.join(lab, 'logs', 'runs.txt'), encoding='utf-8'):
    m = re.search(r'id=(\S+)', line)
    if m and line.split()[1:2]:
        cand[m.group(1)] = line.split()[1]


def rid_of(d):
    return d['run']['id'] if isinstance(d['run'], dict) else d['run']


def load(pattern):
    out = []
    for f in sorted(glob.glob(os.path.join(lab, 'eval', pattern))):
        d = json.load(open(f, encoding='utf-8'))
        out.append((rid_of(d), d))
    return out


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
        v = i.get('via') or 'unknown'
        S['via:' + v] += 1
        if lg is True:
            S[f'via_legit:{v}'] += 1
            if i.get('immediate') is True: S[f'via_imm:{v}'] += 1
        if i.get('refusal') == 'false': S[f'via_false:{v}'] += 1
        h = i.get('hud') or {}
        if isinstance(h, dict) and h:
            S['hud_looks'] += h.get('looks') or 0
            if h.get('issue'): S['hud_issue'] += 1
        t = i.get('travel')
        if isinstance(t, dict) and t.get('verdict'):
            S['travel'] += 1; S['travel:' + str(t['verdict'])] += 1
            if t.get('lost_wish'): S['lost_wish'] += 1
        ce = i.get('combat_entry')
        if isinstance(ce, dict):
            S['ce'] += 1; S['ce_ok'] += 1 if ce.get('ok') else 0
            if isinstance(ce.get('extra_turns'), int): S['ce_extra'] += ce['extra_turns']
            S['ce_via:' + str(ce.get('via'))] += 1
        p = i.get('payment')
        if isinstance(p, dict):
            S['pay'] += 1
            if p.get('amount_ok') is True: S['pay_ok'] += 1
            cf = str(p.get('confirm') or 'none')
            S['pay_confirm:' + cf] += 1
        c = i.get('cause')
        if c and (i.get('refusal') == 'false' or (lg is True and i.get('immediate') is False) or i.get('recovery_opp')
                  or i.get('misbooking') not in (None, 'none', '')):
            S['cause:' + re.split(r'[ (:;,]', str(c).strip())[0].lower()] += 1
    ch = d.get('chains') or []
    S['chains'] = len(ch); S['chains_gt2'] = sum(1 for c in ch if (c.get('length') or len(c.get('turns', []))) > 2)
    S['product_abort'] = 1 if d.get('product_abort') else 0
    S['runs'] = 1
    return S


P1, P2, P3, P4 = load('M1-*.eval.json'), load('M2-*.eval.json'), load('M3-*.eval.json'), load('M4-*.eval.json')
# labels from the candidates actually evaluated (logs/runs.txt)
def span(runs):
    ks = sorted({cand.get(r, '?') for r, _ in runs}, key=lambda k: int(k[1:]) if k[1:].isdigit() else 0)
    return ks[0] if len(ks) == 1 else f'{ks[0]}–{ks[-1]}'
groups = {'Phase 1 (a989a370)': P1}
if P2: groups[f'Gezielte Prüfung ({span(P2)})'] = P2
groups[f'Phase 3 ({span(P3)})'] = P3
# Phase 4 apart by product: the counter-probes of K8–K15 against their Phase-1 original, and the new start situations
# on the final product (K17 3eb7dc23; K18 be606453 = K17 + runner fix HUD-12, the same product code)
FINAL = ('K17', 'K18')
P4a = [(r, d) for r, d in P4 if cand.get(r) not in FINAL]
P4b = [(r, d) for r, d in P4 if cand.get(r) in FINAL]
groups[f'Phase 4 ({span(P4a)})'] = P4a
if P4b: groups[f'Phase 4 ({span(P4b)})'] = P4b
# the final product on its own (a subset of the groups above): every evaluated run on K17 or K18
fin = [(r, d) for r, d in P2 + P3 + P4 if cand.get(r) in FINAL]
if fin: groups['davon Endstand K17/K18 (Produkt 3eb7dc23)'] = fin
tot = {g: sum((stats(d) for _, d in runs), Counter()) for g, runs in groups.items() if runs}


def table(tot, title):
    print(f'\n## {title}\n')
    print('| Kennzahl | Ziel §13.10.2 | ' + ' | '.join(f'{g} ({T["runs"]} Läufe)' for g, T in tot.items()) + ' |')
    print('|---|---|' + '---|' * len(tot))
    def line(name, goal, fn):
        print(f'| {name} | {goal} | ' + ' | '.join(fn(T) for T in tot.values()) + ' |')
    line('gewertete Eingaben', '–', lambda T: str(T['inputs']))
    line('legitim / unzulässig / unklar', '–', lambda T: f"{T['legit_true']} / {T['legit_false']} / {T['legit_unclear']}")
    line('Unmittelbar erfolgreich', '≥ 95 %', lambda T: pct(T['imm_true'], T['legit_true']))
    line('Wiederhergestellt (Nenner: Gelegenheiten)', '≥ 99 %', lambda T: pct(T['rec_true'], T['ropp']) + f" (nicht erholt {T['rec_false']}, nicht messbar {T['rec_none'] + T['rec_unclear']})")
    line('Hilfsgröße: legitim sofort oder nach ≤ 1 Eingabe', '–', lambda T: pct(T['legit_ok'], T['legit_true']))
    line('Falsche Ablehnungen', '–', lambda T: str(T['false_ref']))
    line('Korrekte Ablehnungen unzulässiger Handlungen', '100 % im Schutzkorpus', lambda T: pct(T['correct_ref_illegal'], T['legit_false']))
    line('Fehlbuchungen (P)', '0', lambda T: str(T['misbook']))
    line('Ketten (davon > 2 Züge)', 'keine wiederkehrende', lambda T: f"{T['chains']} ({T['chains_gt2']})")
    line('NPC-Wiederverwendung', '≥ 90 %', lambda T: pct(T['npc_ok'], T['npc']))
    line('Produktabbrüche', '0', lambda T: str(T['product_abort']))
    line('Spielqualität (Mittel 1–5)', '–', lambda T: de(T['q_sum'] / T['q_n']) if T['q_n'] else '–')


table(tot, 'Summen je Gruppe (§13.10.2)')

print('\n## Je Lauf\n')
print('| Lauf | Kandidat | Eingaben | legitim j/n/u | sofort | falsche Abl. | Fehlb. | erholt / Gel. | NPC | Ketten (>2) | Qualität | Ende |')
print('|' + '---|' * 12)
for g, runs in groups.items():
    if g.startswith('davon'): continue  # a subset: its runs are listed in their phase
    for rid, d in runs:
        S = stats(d); end = (d.get('campaign') or {}).get('end') or (d['run'].get('end') if isinstance(d['run'], dict) else None) or {}
        endtxt = f"{end.get('kind', '–')}" + (f" ({end.get('class')})" if end.get('class') else '')
        print(f"| {rid} | {cand.get(rid, 'a989a370' if rid.startswith('M1') else '?')} | {S['inputs']} | {S['legit_true']}/{S['legit_false']}/{S['legit_unclear']} | "
              f"{S['imm_true']}/{S['legit_true']} | {S['false_ref']} | {S['misbook']} | {S['rec_true']}/{S['ropp']} | {S['npc_ok']}/{S['npc']} | "
              f"{S['chains']} ({S['chains_gt2']}) | {de(S['q_sum'] / S['q_n']) if S['q_n'] else '–'} | {endtxt} |")

# Phase 3 by class
bycls = defaultdict(Counter)
for rid, d in P3:
    k = rid.split('-')[1]
    bycls[CLS.get(k, k)].update(stats(d))
print('\n## Phase 3 nach Klasse\n')
print('| Klasse | Läufe | Eingaben | sofort | falsche Abl. | Fehlb. | erholt / Gel. | Kampfeinstiege ok / gesamt | Zusatzeingaben bis Treffer | HUD/gemischt-Anteil | Qualität |')
print('|' + '---|' * 11)
for k in ('Warrior', 'Rogue', 'Mage'):
    T = bycls.get(k)
    if not T: continue
    hud = T['via:hud'] + T['via:mixed']
    print(f"| {k} | {T['runs']} | {T['inputs']} | {pct(T['imm_true'], T['legit_true'])} | {T['false_ref']} | {T['misbook']} | {T['rec_true']}/{T['ropp']} | "
          f"{T['ce_ok']}/{T['ce']} | {T['ce_extra']} | {pct(hud, T['inputs'])} | {de(T['q_sum'] / T['q_n']) if T['q_n'] else '–'} |")

# by input mode
print('\n## Bedienungsart (alle Phasen)\n')
print('| Gruppe | Bedienweg | Eingaben | legitim | sofort | falsche Abl. |')
print('|---|---|---|---|---|---|')
for g, T in tot.items():
    for v in ('hud', 'mixed', 'text'):
        if T['via:' + v]:
            print(f"| {g} | {v} | {T['via:' + v]} | {T['via_legit:' + v]} | {pct(T['via_imm:' + v], T['via_legit:' + v])} | {T['via_false:' + v]} |")

print('\n## Reisen, Kampfeinstiege, Zahlungen\n')
print('| Gruppe | Reiseurteile | verlorener Wunsch | Kampfeinstiege ok / gesamt (Zusatzeingaben) | Zahlungen (Betrag richtig) | Bestätigung |')
print('|---|---|---|---|---|---|')
for g, T in tot.items():
    tv = ', '.join(f"{k[7:]} {v}" for k, v in sorted(T.items()) if k.startswith('travel:'))
    cf = ', '.join(f"{k[12:]} {v}" for k, v in sorted(T.items()) if k.startswith('pay_confirm:'))
    print(f"| {g} | {tv or '–'} | {T['lost_wish']} | {T['ce_ok']}/{T['ce']} ({T['ce_extra']}) | {T['pay']} ({T['pay_ok']}) | {cf or '–'} |")

print('\n## Ursachen (Fälle je Gruppe)\n')
causes = sorted({k for T in tot.values() for k in T if k.startswith('cause:')}, key=lambda k: (-sum(T[k] for T in tot.values()), k))
print('| Ursache | ' + ' | '.join(tot) + ' |')
print('|---|' + '---|' * len(tot))
for k in causes:
    print(f'| {k[6:]} | ' + ' | '.join(str(T[k]) for T in tot.values()) + ' |')

# Phase 4 pairs
if P4:
    m1 = {}
    for rid, d in P1:
        key = '-'.join(rid.split('-')[1:3])
        m1.setdefault(key, []).append((rid, d))
    print('\n## Phase 4: Gegenprobe gegen das Phase-1-Original (gleicher Leitfaden, Seed, Startort)\n')
    print('| Paar | Original | Eingaben | sofort | falsche Abl. | Fehlb. | Qualität | Gegenprobe | Eingaben | sofort | falsche Abl. | Fehlb. | Qualität |')
    print('|' + '---|' * 13)
    for rid, d in P4a:  # the new start situations on the final product have no Phase-1 original
        key = '-'.join(rid.split('-')[1:3]); S = stats(d)
        for orid, od in m1.get(key, []) or [('–', None)]:
            O = stats(od) if od else Counter()
            print(f"| {key} | {orid} | {O['inputs']} | {O['imm_true']}/{O['legit_true']} | {O['false_ref']} | {O['misbook']} | {de(O['q_sum'] / O['q_n']) if O['q_n'] else '–'} | "
                  f"{rid} | {S['inputs']} | {S['imm_true']}/{S['legit_true']} | {S['false_ref']} | {S['misbook']} | {de(S['q_sum'] / S['q_n']) if S['q_n'] else '–'} |")

# Phase 3 campaigns
print('\n## Phase 3: Kampagnen\n')
print('| Lauf | Klasse | Eingaben | Ende | Aufträge an./erl. | Jagden ver./erl. | Kämpfe (gew./Flucht/verl.) | NPC wieder/Rückkehr (Doppel) | Qualität 1./2. Hälfte |')
print('|' + '---|' * 9)
for rid, d in P3:
    c = d.get('campaign') or {}
    q, h, fi, npc, qh = c.get('quests') or {}, c.get('hunts') or {}, c.get('fights') or {}, c.get('npc_continuity') or {}, c.get('quality_halves') or {}
    end = c.get('end') or {}
    qtxt = ' / '.join(de(v) for v in qh.values() if isinstance(v, (int, float))) if isinstance(qh, dict) else str(qh)
    print(f"| {rid} | {CLS.get(rid.split('-')[1])} | {c.get('inputs_played', '–')} | {end.get('kind', '–')} ({end.get('class', '–')}) | {q.get('accepted', '–')}/{q.get('completed', '–')} | "
          f"{h.get('attempted', '–')}/{h.get('completed', '–')} | {fi.get('count', '–')} ({fi.get('won', '–')}/{fi.get('fled', '–')}/{fi.get('lost', '–')}) | "
          f"{npc.get('reused', '–')}/{npc.get('returns', '–')} ({npc.get('duplicates', '–')}) | {qtxt} |")
