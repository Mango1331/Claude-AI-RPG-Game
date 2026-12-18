"""Balancing I/II (BAL-I-07): export a runner output directory as reviewable raw data.

python3 -I tools/sim/balance1/export.py <run dir> <target dir> [series name]

Writes into <target dir>/<series>:
  results.jsonl.gz   every result row exactly as the runner wrote it (the source of truth)
  rows.csv.gz        one line per row: identity, setup and outcome columns (fights) or per run (careers)
  cells.csv          readable aggregate: one line per variant and setup cell with its denominator n and counts
  encounters.csv     careers only: one line per fight of a run (contract, where, foes, levels, outcome, gap, reverted)
  contracts.csv      careers only: one line per contract attempt (window, level at acceptance, at the attempt's start and
                     after it, outcome; round I rows have no start levels)
  offers.csv         careers with board offers (round II): every distinct offer seen (kind, window, his level then)
  meta.json, cases.json, summary.json, perf.json, REPORT.md   copied from the run when present
  SHA256SUMS         checksums of all files above
Nothing is recomputed or estimated: the CSVs are projections of the rows.
"""
import csv, gzip, hashlib, json, os, shutil, sys

FIGHT = ['case', 'pair', 'rep', 'variant', 'seed', 'status', 'profile', 'cls', 'level', 'foe', 'count', 'gap', 'type', 'band',
         'outcome', 'rounds', 'hp_share', 'hp_used', 'mp_used', 'sta_used', 'potions', 'killed', 'escaped_foes', 'xp_pc', 'foes_before_pc']
CAREER = ['case', 'pair', 'rep', 'variant', 'seed', 'status', 'label', 'strategy', 'profile', 'cls', 'death_policy', 'ended',
          'level', 'rank', 'days', 'deaths', 'reloads', 'lost_inputs', 'attempts', 'turned_in', 'guild_contracts', 'lab_contracts',
          'gold', 'gear_gold', 'fight_policy', 'kinds', 'gear_ranks']


def flat(v):
    return json.dumps(v, ensure_ascii=False, sort_keys=True) if isinstance(v, (dict, list)) else v


def main(src, dst, name=None):
    name = name or os.path.basename(os.path.normpath(src))
    out = os.path.join(dst, name)
    os.makedirs(out, exist_ok=True)
    rows = [json.loads(l) for l in open(os.path.join(src, 'results.jsonl'), encoding='utf-8')]
    with open(os.path.join(src, 'results.jsonl'), 'rb') as f, gzip.open(os.path.join(out, 'results.jsonl.gz'), 'wb', 9) as g:
        shutil.copyfileobj(f, g)
    career = any('encounters' in r for r in rows)
    spec_keys = sorted({k for r in rows for k in (r.get('spec') or {})})
    base = CAREER if career else FIGHT
    cols = base + ['spec.' + k for k in spec_keys if k not in base]
    with gzip.open(os.path.join(out, 'rows.csv.gz'), 'wt', newline='', encoding='utf-8') as f:
        w = csv.writer(f)
        w.writerow(cols)
        for r in rows:
            w.writerow([flat((r.get('spec') or {}).get(c[5:])) if c.startswith('spec.') else flat(r.get(c)) for c in cols])
    cells = {}
    for r in rows:
        k = (r.get('variant'), json.dumps(r.get('spec') or {}, ensure_ascii=False, sort_keys=True))
        c = cells.setdefault(k, {'n': 0, 'ok': 0, 'win': 0, 'death': 0, 'fled': 0, 'other': 0, 'reached_e': 0, 'deaths': 0, 'hp_share_sum': 0.0, 'rounds_sum': 0})
        c['n'] += 1
        if r.get('status') != 'ok':
            continue
        c['ok'] += 1
        if career:
            c['reached_e'] += (r.get('level') or 0) >= 15
            c['death'] += r.get('ended') == 'death'
            c['deaths'] += r.get('deaths') or 0
        else:
            o = r.get('outcome')
            c[o if o in ('win', 'death', 'fled') else 'other'] += 1
            c['hp_share_sum'] += r.get('hp_share') or 0
            c['rounds_sum'] += r.get('rounds') or 0
    with open(os.path.join(out, 'cells.csv'), 'w', newline='', encoding='utf-8') as f:
        w = csv.writer(f)
        head = ['variant', 'setup', 'n', 'ok'] + (['reached_e', 'ended_death', 'deaths_total'] if career else ['win', 'death', 'fled', 'other', 'hp_share_mean', 'rounds_mean'])
        w.writerow(head)
        for (v, setup), c in sorted(cells.items()):
            if career:
                w.writerow([v, setup, c['n'], c['ok'], c['reached_e'], c['death'], c['deaths']])
            else:
                w.writerow([v, setup, c['n'], c['ok'], c['win'], c['death'], c['fled'], c['other'], round(c['hp_share_sum'] / max(1, c['ok']), 3), round(c['rounds_sum'] / max(1, c['ok']), 2)])
    if career:
        with open(os.path.join(out, 'encounters.csv'), 'w', newline='', encoding='utf-8') as f:
            w = csv.writer(f)
            w.writerow(['case', 'rep', 'variant', 'cls', 'death_policy', 'contract', 'where', 'foes', 'outcome', 'pc_level', 'reverted', 'gap', 'non_normal'])
            for r in rows:
                for e in r.get('encounters') or []:
                    w.writerow([r['case'], r['rep'], r['variant'], r.get('cls'), r.get('death_policy'), *e])
        with open(os.path.join(out, 'contracts.csv'), 'w', newline='', encoding='utf-8') as f:
            keys = ['n', 'id', 'source', 'kind', 'species', 'window', 'lab_level', 'need', 'done', 'outcome', 'reached', 'home', 'pay', 'xp', 'retry', 'avoided', 'pc_level_accepted', 'pc_level_start', 'pc_level', 'minutes']
            w = csv.writer(f)
            w.writerow(['case', 'rep', 'variant', 'cls', 'death_policy'] + keys)
            for r in rows:
                for c in r.get('contract_log') or []:
                    w.writerow([r['case'], r['rep'], r['variant'], r.get('cls'), r.get('death_policy')] + [flat(c.get(k)) for k in keys])
        if any((r.get('board') or {}).get('offers') for r in rows):
            # BAL-I-04: every distinct offer a run saw (kind, level window, his level when first seen, listings)
            with open(os.path.join(out, 'offers.csv'), 'w', newline='', encoding='utf-8') as f:
                w = csv.writer(f)
                w.writerow(['case', 'rep', 'variant', 'cls', 'death_policy', 'kind', 'window_lo', 'window_hi', 'pc_level_seen', 'listings'])
                for r in rows:
                    for o in (r.get('board') or {}).get('offers') or []:
                        w.writerow([r['case'], r['rep'], r['variant'], r.get('cls'), r.get('death_policy'), *o])
    for fn in ['meta.json', 'cases.json', 'summary.json', 'perf.json', 'REPORT.md']:
        if os.path.exists(os.path.join(src, fn)):
            shutil.copy(os.path.join(src, fn), os.path.join(out, fn))
    sums = []
    for fn in sorted(os.listdir(out)):
        if fn == 'SHA256SUMS':
            continue
        h = hashlib.sha256(open(os.path.join(out, fn), 'rb').read()).hexdigest()
        sums.append(f'{h}  {fn}')
    open(os.path.join(out, 'SHA256SUMS'), 'w').write('\n'.join(sums) + '\n')
    print(f'{name}: {len(rows)} rows -> {out}')


if __name__ == '__main__':
    main(*sys.argv[1:4])
