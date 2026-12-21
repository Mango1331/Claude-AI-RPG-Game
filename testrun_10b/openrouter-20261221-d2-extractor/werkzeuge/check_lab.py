#!/usr/bin/env python3
"""Offline-Prüfung des abgeschlossenen Extractor-Labors vom 21.12.2026."""
import argparse
import csv
import gzip
import hashlib
import json
import sys
from decimal import Decimal as D
from pathlib import Path
from statistics import median

CASES = """Bach20 Cliff24 Cliff54 Cliff56 Cliff86 Ford8 Ford26 Grove8 Grove30
Hazel32 Hazel44 Hazel62 Heath6 Heath32 Sedge16 Sedge50""".split()
RETRIES = dict(L4=6, L8=1, MIN=6, X=2, Y=1, Z=0, H=1)
FINAL = {v: v + '+' + v + 'R' if n else v for v, n in RETRIES.items()}
MODEL = 'z-ai/glm-5.3-flash'
ROUTE = dict(model=MODEL, usage=dict(include=True), provider=dict(
    order=['wafer/us'], only=['wafer/us'], allow_fallbacks=False,
    max_price=dict(prompt=D('.042'), completion=D('.184'), request=0)))
HOLD = D('.034')
SOURCE = 'openrouter-20261221-narrator-lore'
# Festgehaltener Bestand inkl. Antworttexten, Diffs und der nicht aus
# Momentaufnahmen berechenbaren Zustandshashes. Verfahren siehe PRUEFUNG.md.
LAB_HASH = '48ff17f0a3fe4eba814ee285e45d212f42eef6c287dbe33202a7990ab3bf479f'
SCORE_HASH = '8268962fcf75ba56d2c47a2fb02b759e2ee5066d06df9a666ed8da07b02b6d46'


def check(ok, where):
    if not ok:
        raise ValueError(str(where))


def read(path):
    try:
        return json.loads(path.read_bytes(), parse_float=D)
    except ValueError as exc:
        raise ValueError(f'{path} / {exc}') from exc


def file_hash(path):
    return hashlib.sha256(path.read_bytes().replace(b'\r\n', b'\n')).hexdigest()


def digest(value):
    # Nachrichten enthalten ausschließlich Zeichenketten.
    data = json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
    return hashlib.sha256(data.encode('utf-8')).hexdigest()


def table(path, *keys):
    rows = {}
    with path.open(encoding='utf-8', newline='') as stream:
        for i, row in enumerate(csv.DictReader(stream, delimiter='\t'), 2):
            key = tuple(row[k] for k in keys)
            check(key not in rows and None not in row and None not in row.values(), f'{path} Zeile {i}')
            rows[key] = row
    return rows


def match(row, want, where):
    """CSV-Texte vergleichen, Dezimalwerte ohne Rundung prüfen."""
    for k, v in want.items():
        cell = row[k]
        if isinstance(v, (D, float)):
            ok = D(cell) == D(str(v))
        else:
            ok = cell == ('' if v is None else str(v))
        check(ok, f'{where} / {k}')


def originals(lab, src):
    """Verknüpfe M und S mit den exakten, einsbasierten Belegzeilen."""
    old = {}
    ids = set()
    if src:
        lookup = table(src / 'auswertung/extraction.tsv', 'segment', 'M')
    for case in CASES:
        path = lab / 'old' / (case + '.json')
        row = old[case] = read(path)
        run, m, s = row['run'], row['M'], row['S']
        receipts, lines = row['original'], row['lines']
        check(run + str(m) == case and 1 <= len(receipts) == len(lines) <= 2, path)
        check(lines == sorted(set(lines)) and min(lines) > 0, path)
        first = receipts[0]['request']
        check(first == read(lab / 'requests/D' / path.name) and first['max_tokens'] == 4000, path)
        for receipt in receipts:
            r, q = receipt['response'], receipt['request']
            check(receipt['role'] == 'extract' and receipt['id'].split('/')[-2] == str(s), path)
            check(receipt['model'] == r['model'] == MODEL and r['servedBy'] == 'Wafer', path)
            check(q['reasoning_effort'] == 'low' and q['temperature'] == D('.1'), path)
            check(r['generation'] and r['generation'] not in ids, path)
            ids.add(r['generation'])
        if src:
            idx = lookup[run, str(m)]
            check(int(idx['S']) == s and json.loads(idx['receiptLines']) == lines, path)
            folder = src / 'kampagnen' / run
            with gzip.open(folder / 'tape.jsonl.gz.raw.jsonl.receipts.gz') as stream:
                selected = [json.loads(x, parse_float=D) for i, x in enumerate(stream, 1) if i in lines]
            check(receipts == selected, f'{case} Originalbelege')
            with gzip.open(folder / 'tape.jsonl.gz.raw.jsonl.gz') as stream:
                msg = next(json.loads(x, parse_float=D) for i, x in enumerate(stream) if i == m + 1)
            rec = msg['extra']['avereth']
            fold = read(lab / 'fold/old' / path.name)
            check(msg['mes'] == fold['reply'], f'{case} Originaltext')
            for k in ['events', 'extraction', 'corrections', 'rejected', 'system', 'end']:
                check(fold.get(k) == rec.get(k, [] if k == 'rejected' else None), f'{case} Original / {k}')
    check(len(ids) == 23, 'Historische Generationen')
    print('16 historische Fälle, 23 Belege. Originalarchiv', 'abgeglichen.' if src else 'nicht vorgelegt.')
    return old, ids


def billing(lab, old, historical):
    ledger = table(lab / 'ledger.tsv', 'mode', 'case')
    bills, ids = {}, set()
    held = D(0)
    for charge in sorted(lab.glob('*/*.charge')):
        mode, c = charge.parent.name, charge.stem
        path = charge.with_suffix('.json')
        doc = read(path)
        check(doc['case'] == c and doc['mode'] == mode, path)
        amount = D(charge.read_text(encoding='utf-8'))
        q = dict(old[c]['original'][0]['request'])
        if mode == 'L8':
            q['max_tokens'] = 8000
        elif mode == 'OFF':
            q['reasoning_effort'] = 'none'
        elif mode == 'MIN':
            q['reasoning_effort'] = 'minimal'
            check(q == read(lab / 'requests/MIN' / path.name), path)
        elif mode != 'L4':
            q = read(lab / 'requests' / mode / path.name)
        check(set(q) == {'messages', 'temperature', 'max_tokens', 'reasoning_effort'}, path)
        check(doc['request'] == {**q, **ROUTE}, f'{path} gesendete Anfrage')
        if mode == 'OFF':
            error = json.loads(doc['error'])['error']
            check(c == 'Hazel44' and doc['http'] == error['code'] == 400 and 'response' not in doc, path)
            check('Reasoning is mandatory' in error['message'] and amount == HOLD, path)
            held += amount
            continue
        r = doc['response']
        u, g = r['usage'], r['id']
        check(r['model'] == MODEL and r['provider'] == 'Wafer' and len(r['choices']) == 1, path)
        check(g and g not in ids and g not in historical, f'{path} Generations-ID')
        ids.add(g)
        a = r['choices'][0]
        p, t = u['prompt_tokens'], u['completion_tokens']
        cached = u['prompt_tokens_details']['cached_tokens']
        reasoning = u['completion_tokens_details']['reasoning_tokens']
        check(0 <= cached <= p and 0 <= reasoning <= t <= q['max_tokens'], path)
        check(p + t == u['total_tokens'] <= 180000, path)
        details = u['cost_details']
        prompt = details['upstream_inference_prompt_cost']
        output = details['upstream_inference_completions_cost']
        check(0 < amount == u['cost'] == details['upstream_inference_cost'] == prompt + output <= HOLD, charge)
        # Empirische Sätze dieser Belege in Milliardstel USD, einschließlich Cache.
        check(prompt * 10**9 == 42 * p - cached and output * 10**9 == 184 * t, charge)
        row = dict(mode=mode, case=c, id=g, ms=doc['ms'], cap=q['max_tokens'], effort=q['reasoning_effort'],
                   input=p, output=t, reasoning=reasoning, chars=len(a['message']['content'] or ''),
                   finish=a['finish_reason'], usd=amount)
        match(ledger[mode, c], row, f'ledger.tsv {mode}/{c}')
        bills[mode, c] = dict(row, cached=cached, request=q)
    check(len(ids) == 129 and bills.keys() == ledger.keys(), '129 eindeutige Rechnungen / ledger.tsv')
    check(held == HOLD, 'OFF-Vorbehalt')
    total = sum(r['usd'] for r in bills.values())
    info = read(lab / 'billing.json')
    check(info['http400'] == ['labor/OFF/Hazel44.charge'], 'billing.json HTTP 400')
    check(info['generations'] == len(ids) and D(info['usd']) == total and D(info['heldUSD']) == held
          and D(info['upperUSD']) == total + held <= D(info['cap']) == D('.62'), 'billing.json')
    print(f'{len(ids)} eindeutige Rechnungen, {total} USD. OFF-Vorbehalt {held} USD. Obergrenze {total+held} USD.')
    return bills


def verify_calls(fold, receipts, records, where):
    historical = fold['mode'] == 'old'
    calls, extraction = fold['calls'], fold['extraction']
    check(len(calls) == len(receipts if historical else records), where)
    telemetry = []
    for i, call in enumerate(calls):
        purpose = 'extract_emergency' if i else 'extract'
        if historical:
            q = receipts[i]['request']
            r = receipts[i]['response']
            g, ms, finish = r['generation'], call['ms'], r['finish']
            fields = dict(prompt=r['input'], completion=r['output'])
            check(call['providerMs'] == r['ms'], where)
        else:
            r = records[i]
            q, g, ms, finish = r['request'], r['id'], r['ms'], r['finish']
            fields = dict(prompt=r['input'], completion=r['output'], cached=r['cached'], reasoning=r['reasoning'])
        messages = q['messages']
        check(any(fold['reply'] in m['content'] for m in messages), f'{where} Erzählertext')
        check(call['engine'] == call['sent'] == digest(messages), f'{where} Nachrichten-Hash')
        check(call['id'] == g and call['purpose'] == purpose and call['ms'] == ms and call['finish'] == finish, where)
        check(call['temperature'] == call['sentTemperature'] == q['temperature'] == D('.1'), where)
        check(call['sentMaxTokens'] == q['max_tokens'] and call['effort'] == q['reasoning_effort'], where)
        # L8 änderte nur das Limit des ersten gesendeten Auftrags.
        cap = 4000 if fold['mode'] == 'L8' and i == 0 else q['max_tokens']
        check(call['maxTokens'] == cap and (not i or call['sameRetryRequest'] is True), where)
        telemetry.append(dict(purpose=purpose, ms=ms, finish=finish, **fields))
    if fold['status'] != 'needs-retry':
        check(extraction['llm'] == telemetry and extraction['ms'] == sum(x['ms'] for x in calls), where)


def verify_state(fold, ref, index, where):
    status = fold['status']
    checks = dict(reload=True)
    if fold['mode'] == 'old':
        checks.update(exactOriginal=True)
    else:
        checks.update(samePrefix=True, sameArchivedFold=True)
    for k in ('before', 'actions', 'reply', 'player', 'expectedKeys'):
        check(fold[k] == ref[k], f'{where} / {k}')
    check(fold['recordedSha256'] == ref['after']['sha256'], f'{where} Originalzustand')
    before, after = fold['before'], fold['after']
    e = fold['extraction']
    check(e['version'] == fold['version'], where)
    if status == 'needs-retry':
        checks.update(uncommitted=True)
        check(e['status'] == 'pending' and not fold['events'] and not fold['diff'], where)
        check(all(value == before[k] for k, value in after.items()), where)
    else:
        checks.update(duplicateBlocked=True)
        if e.get('partial'):
            checks.update(rereadReplaces=True)
        check(e['status'] == 'applied' and status == ('partial' if e.get('partial') else 'applied'), where)
        check(sum(x['t'] in ('extract.applied', 'extract.failed') for x in fold['events']) == 1, where)
        check(after['pc']['hp'] == before['pc']['hp'] and after['pc']['gold'] == before['pc']['gold'], where)
        check(after['pendingCombat'] == [] and after['encounter'] is None, where)
    check(fold['checks'] == checks, f'{where} Prüfmerkmale')
    rejects = ','.join(r['rule'] for r in fold['rejected'])
    match(index, dict(calls=len(fold['calls']), finish=fold['calls'][0]['finish'], deltas=e.get('deltas'),
                      dropped=e.get('dropped', 0), rejected=rejects, events=len(fold['events']),
                      before=before['sha256'], after=after['sha256'], present=','.join(after['scene']['present']),
                      targets=','.join(after['attackTargetHere'])), where)


def folds(lab, old, bills):
    checked = {}
    seen = set()
    modes = ['old', 'OFF', *RETRIES, 'combined'] + [v for v in FINAL.values() if '+' in v]
    for tag in modes:
        folder = lab / 'fold' / tag
        index = table(folder / 'index.tsv', 'case')
        check(set(index) == {(c,) for c in CASES}, folder)
        mode, _, retry = tag.partition('+')
        if tag == 'combined':
            mode = 'Z'
        for c in CASES:
            path = folder / (c + '.json')
            f = checked[tag, c] = read(path)
            check(f['case'] == c and f['mode'] == mode and f.get('retryMode', '') == retry, path)
            check(all(f[k] == old[c][k] for k in ('run', 'M', 'S', 'lines')), path)
            row = index[(c,)]
            check(row['status'] == f['status'], path)
            if tag == 'OFF':
                check(f['status'] == ('HTTP 400' if c == 'Hazel44' else 'missing') and 'calls' not in f, path)
                continue
            records = [] if tag == 'old' else [bills[mode, c]]
            if retry:
                prev = checked[mode, c]
                if prev['status'] == 'needs-retry':
                    records.append(bills[retry, c])
                else:
                    check(f == dict(prev, retryMode=retry), f'{path} unerwartete Änderung ohne Folgeauftrag')
            elif mode in RETRIES:
                pending = records[0]['chars'] == 0
                check(pending == (f['status'] == 'needs-retry') == ((mode + 'R', c) in bills), path)
                if pending:
                    check(f['retry'] == dict(file='retry/' + path.name, purpose='extract_emergency',
                                              reason='not-supplied'), path)
                    check(read(folder / 'retry' / path.name) == bills[mode + 'R', c]['request'], path)
            verify_calls(f, old[c]['original'], records, path)
            verify_state(f, checked['old', c], row, path)
            if tag == 'combined':
                z = checked['Z', c]
                check(read(lab / 'requests/combined' / path.name) == records[0]['request'], path)
                check(f['calls'] == z['calls'] and f['extraction'] == z['extraction'], path)
                check((f['after'] == z['after']) == (f['events'] == z['events']) == (c != 'Ford8'), path)
            if tag in FINAL.values():
                for r in records:
                    check(r['id'] not in seen, path)
                    seen.add(r['id'])
    check(seen == {r['id'] for r in bills.values()}, 'Rechnungen und abschließende Anwendungen')
    print(f'{len(checked)} Fold-Einträge einschließlich 16 OFF-Statuszeilen. Z für combined wiederverwendet.')
    return checked


def summaries(lab, checked, bills):
    cases = table(lab / 'cases.tsv', 'mode', 'case')
    summary = table(lab / 'comparison.tsv', 'mode')
    check(len(cases) == 112 and len(summary) == 7, 'Vergleichstabellen')
    for v, tag in FINAL.items():
        first = [bills[v, c] for c in CASES]
        stats = []
        for c in CASES:
            f = checked[tag, c]
            rr = [bills[mode, c] for mode in tag.split('+') if (mode, c) in bills]
            row = dict(status=f['status'], attempts=len(rr), ms=sum(r['ms'] for r in rr),
                       usd=sum(r['usd'] for r in rr), events=len(f['events']),
                       dropped=f['extraction'].get('dropped', 0), rejected=','.join(r['rule'] for r in f['rejected']))
            match(cases[tag, c], row, f'cases.tsv {tag}/{c}')
            stats.append(row)
        retry = sum(r['attempts'] - 1 for r in stats)
        check(retry == RETRIES[v], f'{v} Folgeaufträge')
        expected = dict(first=len(first), length=sum(r['finish'] == 'length' for r in first),
                        empty=sum(not r['chars'] for r in first),
                        allReasoning=sum(r['reasoning'] == r['output'] for r in first), retry=retry,
                        partial=sum(r['status'] == 'partial' for r in stats),
                        applied=sum(r['status'] == 'applied' for r in stats),
                        withRejection=sum(bool(r['rejected']) for r in stats),
                        medianTotalMs=median(r['ms'] for r in stats), maxTotalMs=max(r['ms'] for r in stats),
                        usd=sum(r['usd'] for r in stats))
        for k in ['input', 'output', 'reasoning', 'chars', 'ms']:
            expected['median' + ('FirstMs' if k == 'ms' else k.title())] = median(r[k] for r in first)
        match(summary[(v,)], expected, f'comparison.tsv {v}')


def scores(path, checked):
    rows = table(path, 'Variante', 'Fall')
    check(len(rows) == 144, path)
    for v in ['old', *FINAL.values(), 'combined']:
        for c in CASES:
            f = checked[v, c]
            rules = ','.join(r['rule'] for r in f['rejected'])
            match(rows[v, c], dict(S=f['S'], Status=f['status'], Aufrufe=len(f['calls']),
                                   Ende_letzter_Aufruf=f['calls'][-1]['finish'], Ablehnungen=rules or '–',
                                   Zustand_SHA256=f['after']['sha256']), f'WERTUNG.tsv {v}/{c}')
    check(file_hash(path) == SCORE_HASH, f'{path} Prüfsumme')
    print('144 Einzelwertungen mit den abschließenden Zustands-Hashes abgeglichen.')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('labor', type=Path)
    parser.add_argument('--original', type=Path, help='Pfad zum ursprünglichen Narrator-Archiv')
    parser.add_argument('--wertung', type=Path, help='Pfad zu WERTUNG.tsv')
    args = parser.parse_args()
    lab = args.labor.resolve()
    check(lab.is_dir(), lab)
    src = args.original
    if src is None and (lab.parent.parent / SOURCE).exists():
        src = lab.parent.parent / SOURCE
    old, historical = originals(lab, src)
    bills = billing(lab, old, historical)
    checked = folds(lab, old, bills)
    summaries(lab, checked, bills)
    path = args.wertung
    if path is None:
        candidates = list(lab.parent.rglob('WERTUNG.tsv'))
        check(len(candidates) == 1, 'WERTUNG.tsv nicht eindeutig gefunden. Bitte --wertung PFAD angeben.')
        path = candidates[0]
    scores(path, checked)
    files = {p.relative_to(lab).as_posix(): file_hash(p) for p in lab.rglob('*')
             if p.is_file() and p.suffix in ('.json', '.tsv', '.charge')}
    check(digest(files) == LAB_HASH, f'Bestandsprüfsumme weicht ab ({len(files)} Labordateien)')
    print(f'OK. {len(files)} Labordateien und WERTUNG.tsv stimmen mit dem Prüfstand überein.')


if __name__ == '__main__':
    try:
        main()
    except (OSError, ValueError, KeyError, TypeError, IndexError, StopIteration, ArithmeticError, csv.Error) as exc:
        sys.exit(f'FEHLER ({type(exc).__name__}) {exc}')
