#!/usr/bin/env python3
"""Forschung F: the two summary tables of report section 2.2 (core values per campaign length as a span over the
profiles, host time per narrated turn) from the measurement JSON files (langlauf_auswertung.sh) and the turn-cost lines
(zugkosten_reihe.sh). German number format.
usage: python3 -I kerntabelle.py <messdir> <zugkosten.jsonl>
Engine work per turn = median of the last three of four scripted turns (zugprofil.mjs); host time = engine work plus
three verified saves (code reading, report section 6.2).
"""
import glob, json, os, re, statistics as st, sys

LENGTHS = [100, 300, 500, 1000, 2500, 5000]


def de(x, nd):
    s = f"{x:,.{nd}f}"
    return s.replace(',', '§').replace('.', ',').replace('§', '.')


def span(vals, nd, unit=''):
    lo, hi = min(vals), max(vals)
    a, b = de(lo, nd), de(hi, nd)
    return (a if a == b else f"{a}–{b}") + (f" {unit}" if unit else '')


def load(d):
    out = {}
    for f in glob.glob(os.path.join(d, '*.json')):
        m = re.match(r'(.+?)_\d+_(\d+)_(messung|speicher|fold)\.json$', os.path.basename(f))
        if m:
            out.setdefault(int(m.group(2)), {}).setdefault(m.group(1), {})[m.group(3)] = json.load(open(f, encoding='utf-8'))
    return out


def engine(path):
    res = {}
    for line in open(path, encoding='utf-8'):
        if not line.strip():
            continue
        r = json.loads(line)
        m = re.match(r'(.+?)_\d+/chat_(\d+)\.jsonl$', r.get('chat', ''))
        if not m or r.get('error'):
            continue
        res.setdefault(int(m.group(2)), {})[m.group(1)] = st.median(x['total_ms'] for x in r['rows'][1:]) / 1000
        FOLDS.setdefault(int(m.group(2)), {})[m.group(1)] = st.median(x['fold_ms'] for x in r['rows'][1:]) / 1000
    return res


FOLDS = {}


def main(messdir, zk):
    data, eng = load(messdir), engine(zk)
    print('| Nachrichten | Profile | Chat | Ereignisse | Zustand | Fold | Engine-Arbeit je Zug | eine Speicherung | Laden | Swipe | Edit-Neufaltung | RSS |')
    print('|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|')
    host = []
    for n in LENGTHS:
        rows = {p: v for p, v in data.get(n, {}).items() if 'messung' in v and 'speicher' in v}
        if not rows:
            continue
        ms = [v['messung'] for v in rows.values()]
        sv = {p: v['speicher']['one_save_total_approx_ms'] / 1000 for p, v in rows.items()}
        state = [m['state_bytes'] / 1000 for m in ms]
        state_s = span([x / 1000 for x in state], 1, 'MB') if max(state) >= 1000 else span(state, 0, 'KB')
        load_ms = [m['load']['total_ms'] for m in ms]
        load_s = span([x / 1000 for x in load_ms], 2, 's') if max(load_ms) >= 500 else span(load_ms, 0, 'ms')
        e = eng.get(n, {})
        ev = list(e.values())
        e_s = (span(ev, 2 if min(ev) < 1 else 1, 's') if ev else '–')
        save_s = span(list(sv.values()), 2 if min(sv.values()) < 1 else 1, 's')
        swipe = [m['swipe']['ms'] for m in ms if m.get('swipe', {}).get('ms') is not None]
        print(f"| {de(n, 0)} | {len(rows)} | {span([m['file_bytes'] / 1e6 for m in ms], 1, 'MB')} | {span([m['events'] for m in ms], 0)} | {state_s} | "
              f"{span([m['fold']['ms'] for m in ms], 0, 'ms')} | {e_s} | {save_s} | {load_s} | {span(swipe, 0, 'ms') if swipe else '–'} | "
              f"{span([m['revision']['refold_prefix_ms'] for m in ms], 0, 'ms')} | {span([m['memory']['rss_mb'] for m in ms], 0, 'MB')} |")
        both = [p for p in rows if p in e]
        if both:
            host.append((n, [e[p] for p in both], [3 * sv[p] for p in both], [e[p] + 3 * sv[p] for p in both], len(both)))
        reload_bad = [p for p, v in rows.items() if not v['messung']['save']['reload_equal']]
        if reload_bad:
            print(f"<!-- reload not equal: {reload_bad} -->")
    print()
    print('| Nachrichten | Profile | Engine | 3 Speicherungen | Hostzeit je Zug |')
    print('|---:|---:|---:|---:|---:|')
    for n, ev, sv3, hv, k in host:
        f = lambda v: span(v, 2 if min(v) < 1 else 1, 's')
        print(f"| {de(n, 0)} | {k} | {f(ev)} | {f(sv3)} | **{f(hv)}** |")
    print()
    big = [n for n in LENGTHS if n >= 1000 and any('fold' in v for v in data.get(n, {}).values())]
    print('| Pfad | ' + ' | '.join(f'{de(n, 0)} Nachrichten' for n in big) + ' |')
    print('|---|' + '---:|' * len(big))
    def row(label, get, nd=0, unit='ms'):
        cells = []
        for n in big:
            vals = [x for x in (get(n, p, v) for p, v in data[n].items()) if x is not None]
            k = (2 if min(vals) < 1 else 1) if (vals and unit == 's') else nd
            cells.append(span(vals, k, unit) if vals else '–')
        print(f"| {label} | " + ' | '.join(cells) + ' |')
    row('Voll-Fold (Produkt, V0)', lambda n, p, v: v.get('fold', {}).get('ms', {}).get('V0_product'))
    row('Fold mit Optimistic Staging (V2)', lambda n, p, v: v.get('fold', {}).get('ms', {}).get('V2_memo_optimistic'))
    row('Fold ab Stützpunkt (V3)', lambda n, p, v: v.get('fold', {}).get('ms', {}).get('V3_resume_checkpoint'))
    for n in big:
        fs = [v['fold'] for v in data[n].values() if 'fold' in v]
        print(f"<!-- {n}: V0/V2/V3 compared at {sum(f['boundaries_checked'] for f in fs)} boundaries in {len(fs)} snapshots, mismatches {sum(f['mismatches'] for f in fs)} -->")
    row('Engine-Arbeit eines erzählten Zuges', lambda n, p, v: eng.get(n, {}).get(p), 2, 's')
    row('davon Folds', lambda n, p, v: FOLDS.get(n, {}).get(p), 2, 's')
    row('eine verifizierte Speicherung', lambda n, p, v: v['speicher']['one_save_total_approx_ms'] / 1000 if 'speicher' in v else None, 1, 's')
    row('actionPrefix', lambda n, p, v: v['messung']['passes']['actionPrefix'] if 'messung' in v else None)
    row('historyKey', lambda n, p, v: v['messung']['passes']['historyKey'] if 'messung' in v else None)


if __name__ == '__main__':
    main(*sys.argv[1:3])
