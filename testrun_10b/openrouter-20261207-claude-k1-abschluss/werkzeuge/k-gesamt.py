#!/usr/bin/env python3
"""Claude-Abschlussvergleich, gruppenübergreifend: verbindet die entblindeten Gruppen (results-blind-*/runs.json) zu einer
Gesamtsicht. Zählweise unverändert aus k1-auswertung.py (F/P/L/O/C, primary = L/P ohne dep:/repeat:).
- kampagnen.tsv: alle Läufe mit Raten je spielbarer Eingabe
- praefixe.tsv: je Seed A0 gegen jeden K-Lauf, erste min(nA, nB) Eingaben
- kandidaten.tsv: Summen je Kandidat (vollständige 80er-Läufe getrennt von Abbrüchen)
- sensitivitaet.tsv: K3-Klasse herausgerechnet (Ketten, deren Wurzel ein Hund der Doppelpopulation ist; Wurzeln aus der
  Zweitlesung, siehe ROOTS), beide Arme gleich behandelt
Usage: python3 harness/k-gesamt.py"""
import csv, json, re
from collections import Counter
from pathlib import Path
lab = Path(__file__).resolve().parent.parent
dst = lab / 'analysis' / 'results-gesamt'; dst.mkdir(exist_ok=True)
runs = {}
for f in sorted((lab / 'analysis').glob('results-blind-*/runs.json')):
    for rid, v in json.loads(f.read_text()).items():
        v['group'] = f.parent.name.replace('results-', ''); runs[rid] = v
# K3-Klasse (Brett-Ortsidentität): nur dort, wo die Doppelpopulation nachweislich Kreaturen verwarf (population-Ablehnungen
# auf dem Variantenort, k23-gelegenheiten.py). Wurzeln = Primärursachen der Zweitlesung, deren Befund den verworfenen Hund nennt.
ROOTS = {'K1-24046': [23, 29, 42, 49, 66, 76]}
# Transportabbruch der Studie mitten in der letzten Eingabe: Die Antwort ist erzählt, ihre Weltänderungen wurden wegen einer
# Provider-429 nie übernommen (Runner: „Remote completion is unknown. No automatic retry was sent.“). Das ist kein Produktergebnis;
# die Eingabe zählt wie bei K1-24041 (keine Antwort) als offen. Die Lesung selbst bleibt unverändert festgeschrieben.
# Natürliche Extractorenden (A0-24041, K3-24049b: ungültiges JSON nach Reparatur) behalten ihre Lesung.
TRANSPORT_LAST = {'K3-24049': 16}
for rid, turn in TRANSPORT_LAST.items():
    for i in runs.get(rid, {}).get('items', []):
        if i['turn'] == turn: i['grade'] = 'O'; i['markers'] = ['transport:extraktor_429']
def has(i, p): return any(m.startswith(p) for m in i['markers'])
def tally(items):
    g = Counter(i['grade'] for i in items); play = [i for i in items if i['grade'] != 'C']; bad = [i for i in play if i['grade'] in 'LP']
    return dict(n=len(items), C=g['C'], F=g['F'], P=g['P'], L=g['L'], O=g['O'], play=len(play),
                primary=sum(1 for i in bad if not has(i, 'dep:') and not has(i, 'repeat:')), dep=sum(1 for i in play if has(i, 'dep:')),
                repeat=sum(1 for i in play if has(i, 'repeat:')), false=sum(1 for i in play if has(i, 'false:')),
                lost=sum(1 for i in play if has(i, 'lost:')), protection=sum(1 for i in play if has(i, 'protection:')))
def rate(t, k): return round(t[k] / t['play'], 3) if t['play'] else None
def write(name, cols, lines):
    with (dst / (name + '.tsv')).open('w') as f:
        w = csv.writer(f, delimiter='\t', lineterminator='\n'); w.writerow(cols); w.writerows(lines)
def cand(rid): return rid.split('-')[0]
COLS = ['n', 'C', 'F', 'P', 'L', 'O', 'play', 'primary', 'dep', 'repeat', 'false', 'lost', 'protection']
order = sorted(runs, key=lambda r: (runs[r]['seed'], cand(r), r))
lines = []
for rid in order:
    v = runs[rid]; t = tally(v['items']); s = v.get('sample') or {}
    lines.append([rid, v['group'], v['alias'], cand(rid), v['seed'], v['commit'][:8], (v['end'] or {}).get('kind'), *[t[c] for c in COLS],
                  rate(t, 'F'), rate(t, 'L'), rate(t, 'primary'), round(v['billed'] or 0, 4), round((v['billed'] or 0) / max(v['inputs'], 1), 5),
                  (s.get('visible') or {}).get('median'), (s.get('visible') or {}).get('p90')])
write('kampagnen', ['run', 'gruppe', 'alias', 'kandidat', 'seed', 'commit', 'ende', *COLS, 'F_rate', 'L_rate', 'primary_rate', 'usd', 'usd_je_eingabe',
                    'sichtbar_ms_median', 'sichtbar_ms_p90'], lines)
pl = []
for seed in sorted({v['seed'] for v in runs.values()}):
    a0 = [r for r in order if runs[r]['seed'] == seed and cand(r) == 'A0']
    for a in a0:
        for b in [r for r in order if runs[r]['seed'] == seed and cand(r) != 'A0']:
            m = min(runs[a]['inputs'], runs[b]['inputs']); ta, tb = tally(runs[a]['items'][:m]), tally(runs[b]['items'][:m])
            pl.append([seed, a, b, m, *[ta[c] for c in ('play', 'F', 'P', 'L', 'O', 'primary', 'dep', 'repeat', 'protection')],
                       *[tb[c] for c in ('play', 'F', 'P', 'L', 'O', 'primary', 'dep', 'repeat', 'protection')]])
pc = ('play', 'F', 'P', 'L', 'O', 'primary', 'dep', 'repeat', 'protection')
write('praefixe', ['seed', 'a0', 'k', 'min_n', *['a0_' + c for c in pc], *['k_' + c for c in pc]], pl)
kl = []
for c in sorted({cand(r) for r in runs}):
    for label, sel in (('alle', lambda r: True), ('80 Eingaben', lambda r: runs[r]['inputs'] == 80), ('vorzeitig', lambda r: runs[r]['inputs'] < 80)):
        ids = [r for r in order if cand(r) == c and sel(r)]
        if not ids: continue
        t = tally([i for r in ids for i in runs[r]['items']]); usd = sum(runs[r]['billed'] or 0 for r in ids)
        kl.append([c, label, len(ids), ' '.join(ids), *[t[k] for k in COLS], rate(t, 'F'), rate(t, 'L'), rate(t, 'primary'), round(usd, 4),
                   round(usd / max(t['n'], 1), 5)])
write('kandidaten', ['kandidat', 'auswahl', 'laeufe', 'ids', *COLS, 'F_rate', 'L_rate', 'primary_rate', 'usd', 'usd_je_eingabe'], kl)
def chain_root(items, t, seen=0):
    it = items.get(t)
    if not it or seen > 80: return t
    d = [m for m in it['markers'] if m.startswith('dep:')]
    return chain_root(items, int(re.findall(r'\d+', d[0])[0]), seen + 1) if d else t
sl = []
for rid in order:
    roots = set(ROOTS.get(rid, []))
    items = {i['turn']: i for i in runs[rid]['items']}
    keep = [i for i in runs[rid]['items'] if not (roots and i['grade'] in 'LP' and chain_root(items, i['turn']) in roots)]
    t0, t1 = tally(runs[rid]['items']), tally(keep)
    sl.append([rid, cand(rid), runs[rid]['seed'], ' '.join(map(str, sorted(roots))) or '-', t0['L'], t0['P'], t0['primary'], t1['L'], t1['P'], t1['primary'],
               t0['play'] - t1['play']])
write('sensitivitaet', ['run', 'kandidat', 'seed', 'k3_wurzeln', 'L', 'P', 'primary', 'L_ohne_k3', 'P_ohne_k3', 'primary_ohne_k3', 'herausgenommen'], sl)
# Modellaufwand, Latenz und Kosten je Lauf und je Kandidat (Aufrufe und Reparaturen aus den Rollenzählern des Laufberichts,
# Latenz als Laufmedian/p90 der sichtbaren und der nutzbaren Antwortzeit; Kandidat: Median und Spanne der Laufmediane)
ROLES = ('player', 'plan', 'board', 'narrator', 'extract')
def roles(v):
    r = v.get('roles') or {}
    return {k: r.get(k) or {} for k in ROLES}
al = []
for rid in order:
    v = runs[rid]; r = roles(v); s = v.get('sample') or {}; n = max(v['inputs'], 1)
    game = [k for k in ROLES if k != 'player']
    calls = sum(r[k].get('attempts', 0) for k in game); rep = sum(r[k].get('repair', 0) for k in game)
    al.append([rid, cand(rid), v['seed'], v['inputs'], calls, round(calls / n, 2), rep, round(rep / n, 3), r['extract'].get('repair', 0),
               round(sum(r[k].get('prompt', 0) for k in game) / n), round(sum(r[k].get('completion', 0) for k in game) / n),
               round(sum(r[k].get('cost', 0) for k in game), 4), round(r['player'].get('cost', 0), 4), round(v['billed'] or 0, 4), round((v['billed'] or 0) / n, 5),
               (s.get('visible') or {}).get('median'), (s.get('visible') or {}).get('p90'), (s.get('usable') or {}).get('median'), (s.get('usable') or {}).get('p90')])
write('aufwand', ['run', 'kandidat', 'seed', 'eingaben', 'spielaufrufe', 'aufrufe_je_eingabe', 'reparaturen', 'reparaturen_je_eingabe', 'extraktor_reparaturen',
                  'prompt_tok_je_eingabe', 'completion_tok_je_eingabe', 'usd_spiel', 'usd_testspieler', 'usd_gesamt', 'usd_je_eingabe',
                  'sichtbar_median', 'sichtbar_p90', 'nutzbar_median', 'nutzbar_p90'], al)
import statistics
ak = []
for c in sorted({cand(r) for r in runs}):
    rows = [a for a in al if a[1] == c]; full = [a for a in rows if a[3] == 80]
    med = lambda xs: statistics.median(xs) if xs else None
    ak.append([c, len(rows), sum(a[3] for a in rows), round(sum(a[4] for a in rows) / max(sum(a[3] for a in rows), 1), 2),
               round(sum(a[6] for a in rows) / max(sum(a[3] for a in rows), 1), 3), round(sum(a[13] for a in rows), 4),
               round(sum(a[13] for a in rows) / max(sum(a[3] for a in rows), 1), 5),
               med([a[15] for a in full if a[15]]), f"{min(a[15] for a in full)}–{max(a[15] for a in full)}" if full else '-',
               med([a[16] for a in full if a[16]]), med([a[17] for a in full if a[17]]), med([a[18] for a in full if a[18]])])
write('aufwand_kandidaten', ['kandidat', 'laeufe', 'eingaben', 'spielaufrufe_je_eingabe', 'reparaturen_je_eingabe', 'usd', 'usd_je_eingabe',
                             'sichtbar_median_80er', 'sichtbar_median_spanne_80er', 'sichtbar_p90_80er', 'nutzbar_median_80er', 'nutzbar_p90_80er'], ak)
for n in ('kandidaten', 'praefixe', 'sensitivitaet', 'aufwand_kandidaten'): print(f'== {n}'); print((dst / (n + '.tsv')).read_text())
