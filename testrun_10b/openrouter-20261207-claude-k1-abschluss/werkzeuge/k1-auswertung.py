"""Claude-Abschlussvergleich: join the frozen blind readings of one group to the identified runs, only after both readings
of every alias are complete and pinned. Same judgement scheme as the Codex study (F/P/L/O/C, markers, opportunity letters);
the Codex summary/tabulate scripts are bound to their stopped four-run design, so this script counts the same quantities
for N runs and for seed pairs (first min(nA, nB) inputs).
Usage: python3 harness/k1-auswertung.py <group>"""
import csv, hashlib, json, re, sys
from collections import Counter
from pathlib import Path

lab = Path(__file__).resolve().parent.parent
group = lab / 'analysis' / sys.argv[1]
GRADES = 'FPLOC'
LETTERS = {'i': 'Objekt/Identität', 'p': 'Örtliche Präsenz', 'd': 'Dungeon', 't': 'Lebenszustand', 's': 'Suchabsicht',
           'h': 'Kauf/Zahlung/Dienst', 'g': 'Hilfe/Übergabe'}
UPPER = {'W': 'Bewegung', 'S': 'Suche', 'K': 'Interaktion', 'J': 'Jagd', 'H': 'Folgesuche'}


def js(p): return json.loads(Path(p).read_text())
def rows(p): return [json.loads(x) for x in Path(p).read_text().splitlines() if x.strip()]
def sha(p): return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def need(cond, msg):
    if not cond: raise SystemExit(msg)


def tsv(alias, phase):
    out = {}
    for f in sorted((group / phase).glob(alias + '-*.tsv')):
        for line in f.read_text().splitlines():
            if line.strip():
                fields = line.split('\t')
                out[int(fields[0])] = fields[1:]
    return out


# -- 1. completeness and pins (blind_check, for N aliases)
complete = {p.stem: js(p)['inputs'] for p in (group / 'complete').glob('*.json')}
key = js(group / 'key.private.json')
need(set(complete) == set(key), 'Nicht alle Kürzel sind abgeschlossen.')
for alias, n in complete.items():
    for phase, fields in (('lesung1', 2), ('lesung2', 3)):
        r = tsv(alias, phase)
        need(sorted(r) == list(range(1, n + 1)), f'{alias} {phase}: Lücken oder Zusatzzeilen.')
        need(all(len(v) == fields and all(x.strip() for x in v) for v in r.values()), f'{alias} {phase}: fehlende Felder.')
        pins = [js(p) for p in (group / 'freeze').glob(f'{alias}-{phase}-*.json')]
        need(any(p['through'] == n for p in pins), f'{alias} {phase}: nicht vollständig festgeschrieben.')
        files = {f.name: sha(f) for f in (group / phase).glob(alias + '-*.tsv')}
        need(all(files.get(k) == v for p in pins for k, v in p['review'].items()), f'{alias} {phase}: nach Festschreibung verändert.')
    need(all(v[0] in GRADES for v in tsv(alias, 'lesung2').values()), f'{alias}: ungültiges Urteil.')
# -- 2. group freezes (as in the Codex group: sha256 of every reading file), written once
for name, phase in (('story-freeze.sha256', 'lesung1'), ('state-freeze.sha256', 'lesung2')):
    text = ''.join(f'{sha(f)}  {f.relative_to(group).as_posix()}\n' for f in sorted((group / phase).glob('*.tsv')))
    ledger = group / name
    if ledger.exists(): need(ledger.read_text() == text, f'{name} weicht ab.')
    else: ledger.write_text(text)
# -- 3. reveal and join
(group / 'key.revealed.json').write_text(json.dumps(key, indent=2) + '\n')
runs = {}
for alias, rid in sorted(key.items()):
    man = js(lab / 'originals' / rid / 'manifest.json'); met = js(lab / 'originals' / rid / 'metrics.json')
    l1, l2 = tsv(alias, 'lesung1'), tsv(alias, 'lesung2')
    items = []
    for t in sorted(l2):
        grade, markers, finding = l2[t]
        code = l1[t][0]
        mk = [m.strip() for m in re.split(r'[,;]\s*', markers) if m.strip() and m.strip() != '-']
        items.append(dict(turn=t, code=code, grade=grade, markers=mk, finding=finding))
    runs[rid] = dict(alias=alias, variant=man['variant'], seed=man['seed'], commit=man['commit'], inputs=len(items),
                     end=met.get('end'), billed=man.get('billedUSD'), roles=met.get('roles'), sample=met.get('sample'), items=items)
dst = lab / 'analysis' / ('results-' + group.name); dst.mkdir(exist_ok=True)
(dst / 'runs.json').write_text(json.dumps(runs, ensure_ascii=False, indent=1) + '\n')


def tally(items):
    g = Counter(i['grade'] for i in items)
    play = [i for i in items if i['grade'] != 'C']
    has = lambda i, p: any(m.startswith(p) for m in i['markers'])
    bad = [i for i in play if i['grade'] in 'LP']
    return dict(n=len(items), C=g['C'], F=g['F'], P=g['P'], L=g['L'], O=g['O'], play=len(play),
                primary=sum(1 for i in bad if not has(i, 'dep:') and not has(i, 'repeat:')),
                dep=sum(1 for i in play if has(i, 'dep:')), repeat=sum(1 for i in play if has(i, 'repeat:')),
                false=sum(1 for i in play if has(i, 'false:')), lost=sum(1 for i in play if has(i, 'lost:')),
                protection=sum(1 for i in play if has(i, 'protection:')))


def write(name, cols, lines):
    with (dst / (name + '.tsv')).open('w') as f:
        w = csv.writer(f, delimiter='\t', lineterminator='\n'); w.writerow(cols); w.writerows(lines)


COLS = ['n', 'C', 'F', 'P', 'L', 'O', 'play', 'primary', 'dep', 'repeat', 'false', 'lost', 'protection']
order = sorted(runs, key=lambda r: (runs[r]['seed'], runs[r]['variant'], r))
lines = []
for rid in order:
    v = runs[rid]; t = tally(v['items']); roles = v['roles'] or {}; s = v['sample'] or {}
    att = sum(x.get('attempts', 0) for k, x in roles.items() if k != 'preflight')
    rep = sum(x.get('repair', 0) for k, x in roles.items() if k != 'preflight')
    lines.append([rid, v['alias'], v['variant'], v['seed'], (v['end'] or {}).get('kind'), *[t[c] for c in COLS],
                  round(v['billed'] or 0, 4), round((v['billed'] or 0) / max(v['inputs'], 1), 5), att, rep,
                  (s.get('visible') or {}).get('median'), (s.get('visible') or {}).get('p90')])
write('kampagnen', ['run', 'alias', 'arm', 'seed', 'end', *COLS, 'usd', 'usd_per_input', 'calls', 'repairs', 'visible_ms_median', 'visible_ms_p90'], lines)
# seed pairs and equal-length excerpts: every two runs of one seed, first min(nA, nB) inputs
pl = []
seeds = sorted({v['seed'] for v in runs.values()})
for seed in seeds:
    ids = [r for r in order if runs[r]['seed'] == seed]
    for a in range(len(ids)):
        for b in range(a + 1, len(ids)):
            x, y = ids[a], ids[b]; m = min(runs[x]['inputs'], runs[y]['inputs'])
            tx, ty = tally(runs[x]['items'][:m]), tally(runs[y]['items'][:m])
            pl.append([seed, x, y, m, *[tx[c] for c in COLS[1:]], *[ty[c] for c in COLS[1:]]])
write('paarpraefixe', ['seed', 'run_a', 'run_b', 'min_n', *['a_' + c for c in COLS[1:]], *['b_' + c for c in COLS[1:]]], pl)
# opportunity classes (lesung1 letters) with their lesung2 grades, per run and per arm
ol = []
for rid in order:
    v = runs[rid]
    for letter, name in {**LETTERS, **UPPER}.items():
        its = [i for i in v['items'] if letter in i['code'] and i['grade'] != 'C']
        g = Counter(i['grade'] for i in its)
        ol.append([rid, v['variant'], v['seed'], letter, name, len(its), g['F'], g['P'], g['L'], g['O'],
                   sum(any(m.startswith('repeat:') for m in i['markers']) for i in its),
                   sum(any(m.startswith('false:') for m in i['markers']) for i in its),
                   sum(any(m.startswith('protection:') for m in i['markers']) for i in its)])
write('gelegenheiten', ['run', 'arm', 'seed', 'code', 'klasse', 'n', 'F', 'P', 'L', 'O', 'repeat', 'false', 'protection'], ol)
# per arm totals
al = []
for arm in sorted({v['variant'] for v in runs.values()}):
    its = [i for r in order if runs[r]['variant'] == arm for i in runs[r]['items']]
    t = tally(its); usd = sum(runs[r]['billed'] or 0 for r in order if runs[r]['variant'] == arm)
    al.append([arm, sum(1 for r in runs.values() if r['variant'] == arm), *[t[c] for c in COLS], round(usd, 4)])
write('arme', ['arm', 'runs', *COLS, 'usd'], al)
print((dst / 'kampagnen.tsv').read_text()); print((dst / 'arme.tsv').read_text()); print((dst / 'paarpraefixe.tsv').read_text())
