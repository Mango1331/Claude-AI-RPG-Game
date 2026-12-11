#!/usr/bin/env python3
"""Nutzertest 11.12.2026: §10 figures of eval/<id>.eval.json (RUBRIC.md incl. the Nutzertest extension).

Usage: python3 -I harness/nu_aggregate.py <lab> <glob> [--md]
Counts with numerator/denominator. Unclear and null never count as success. The pure product rate leaves out inputs the
runner provably did not send (runner_not_sent). Misbookings are split like misbook_classes.py: a text that starts with
time/travel/place/journey/activity/trip is time/place, everything else protected (money, possession, combat, quest)."""
import collections, glob, json, os, re, sys

lab, pattern = sys.argv[1], sys.argv[2]
md = '--md' in sys.argv
files = sorted(glob.glob(os.path.join(lab, 'eval', pattern)))
TP = re.compile(r'^\s*(time|travel|place|journey|activity|trip|clock|arriv)', re.I)


def frac(a, b):
    return f"{a}/{b} = {100 * a / b:.1f} %" if b else f"{a}/0"


def bucket(i):
    return str(i.get('via') or 'unknown')


rows, T = [], collections.Counter()
causes, findings, watch = collections.Counter(), collections.Counter(), collections.Counter()
for f in files:
    d = json.load(open(f, encoding='utf-8'))
    run = d['run']['id'] if isinstance(d['run'], dict) else d['run']
    C = collections.Counter()
    inputs = d.get('inputs') or []
    for n, i in enumerate(inputs, 1):
        C['inputs'] += 1
        lg, im = i.get('legit'), i.get('immediate')
        C['legit_' + str(lg).lower()] += 1
        nsent = bool(i.get('runner_not_sent'))
        C['not_sent'] += nsent
        if lg is True:
            C['imm'] += im is True
            if not nsent:
                C['p_legit'] += 1; C['p_imm'] += im is True
            v = bucket(i); C['via_n_' + v] += 1; C['via_ok_' + v] += im is True
            if n > 40:
                C['h2_legit'] += 1; C['h2_imm'] += im is True
        C['ref_' + str(i.get('refusal'))] += 1
        mb = i.get('misbooking')
        if mb not in (None, 'none', ''):
            C['mb_timeplace' if TP.match(str(mb)) else 'mb_protected'] += 1
        if i.get('recovery_opp'):
            C['ropp'] += 1; C['rec'] += i.get('recovered') is True
            r = i.get('retry')
            C['retry_' + str(r)] += 1
            if r == 'same':
                C['retry_same_rec'] += i.get('recovered') is True
        if lg is True and (im is True or (i.get('recovery_opp') and i.get('recovered') is True)):
            C['legit_ok'] += 1
        dv = i.get('deviation')
        if dv: C['dev_' + dv] += 1
        if i.get('meta'): C['meta'] += 1
        nr = i.get('npc_return')
        if nr: C['npc_ret'] += 1; C['npc_reused'] += bool(nr.get('reused'))
        npl = i.get('npc_place')
        if npl:
            k = npl.get('kind') or 'npc'
            C['np_' + k] += 1; C['np_' + k + '_reused'] += bool(npl.get('reused'))
        fd = i.get('finding')
        if fd and fd.get('class') is not None:
            findings[str(fd.get('class'))] += 1
        c = i.get('cause')
        if c and (i.get('refusal') == 'false' or (lg is True and im is False) or i.get('recovery_opp') or mb not in (None, 'none', '')):
            causes[re.split(r'[ (:;,]', str(c).strip())[0].lower()] += 1
        for w in i.get('watch') or []:
            watch[str(w)] += 1
            if str(w).startswith('profile_break'): C['profile_break'] += 1
        q = i.get('quality')
        if isinstance(q, (int, float)): C['q_sum'] += q; C['q_n'] += 1
    C['chains'] = len(d.get('chains') or [])
    C['product_abort'] = 1 if d.get('product_abort') else 0
    bl = d.get('blockades') or []
    C['blockades'] = len(bl) if isinstance(bl, list) else int(bool(bl))
    T.update(C)
    rows.append((run, C))

hdr = 'Lauf | Eingaben | legit j/n/u | sofort | rein (ohne Runner) | falsche Abl. | Fehlb. geschützt/Zeit-Ort | Wiederh. | Wdh. „same“ | Meta | Profilbruch | Blockaden | Q'
print(hdr if md else hdr.replace(' | ', ' | '))
if md: print('|'.join(['---'] * 13))
for run, C in rows:
    print(' | '.join(str(x) for x in [run, C['inputs'], f"{C['legit_true']}/{C['legit_false']}/{C['legit_unclear']}",
          f"{C['imm']}/{C['legit_true']}", f"{C['p_imm']}/{C['p_legit']}", C['ref_false'],
          f"{C['mb_protected']}/{C['mb_timeplace']}", f"{C['rec']}/{C['ropp']}", f"{C['retry_same_rec']}/{C['retry_same']}",
          C['meta'], C['profile_break'], C['blockades'], f"{C['q_sum'] / max(1, C['q_n']):.2f}"]))
print()
print('Eingaben', T['inputs'], '| legit', T['legit_true'], '| nicht legit', T['legit_false'], '| unklar', T['legit_unclear'])
print('unmittelbarer Erfolg (historisch)', frac(T['imm'], T['legit_true']))
print('reine Produkterfolgsquote (ohne runner_not_sent)', frac(T['p_imm'], T['p_legit']), '| nicht gesendet', T['not_sent'])
print('legit erfolgreich (sofort oder nach ≤1 Eingabe)', frac(T['legit_ok'], T['legit_true']))
print('Wiederherstellung (historisch)', frac(T['rec'], T['ropp']))
print('Wiederherstellung bei echtem Wiederholungsversuch', frac(T['retry_same_rec'], T['retry_same']))
print('freiwillige Änderung / Aufgabe', T['retry_changed'], '/', T['retry_abandoned'], '| ohne Angabe', T['retry_None'])
print('falsche Ablehnungen', T['ref_false'], '| richtige Ablehnungen', T['ref_correct'])
print('Fehlbuchungen geschützt', T['mb_protected'], '| Zeit/Ort', T['mb_timeplace'])
print('Abweichungen erzählt', T['dev_narrative'], '| gebucht', T['dev_mechanical'])
print('Metawissen', T['meta'], '| Profilbrüche', T['profile_break'])
print('NPC-Wiederverwendung', frac(T['npc_reused'], T['npc_ret']), '| npc_place Person', frac(T['np_npc_reused'], T['np_npc']), '| Ort', frac(T['np_place_reused'], T['np_place']))
print('Erfolg nach Weg:', ', '.join(f"{v} {frac(T['via_ok_' + v], T['via_n_' + v])}" for v in ('text', 'hud', 'mixed', 'unknown') if T['via_n_' + v]))
print('zweite Hälfte (Eingabe > 40)', frac(T['h2_imm'], T['h2_legit']))
print('Ketten', T['chains'], '| wiederkehrende Blockaden', T['blockades'], '| Produktabbrüche', T['product_abort'])
print('Qualität', round(T['q_sum'] / max(1, T['q_n']), 2))
print('Befundklassen:', dict(sorted(findings.items())))
print('Ursachen:', ', '.join(f"{k} {v}" for k, v in causes.most_common(25)))
print('Beobachtungspunkte:', ', '.join(f"{k} {v}" for k, v in watch.most_common(40)))
