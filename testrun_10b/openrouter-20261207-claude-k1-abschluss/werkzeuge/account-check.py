"""Offline audit of campaign archives, per-request costs and the available final account reading."""
import argparse
from collections import Counter, defaultdict
from datetime import datetime
from decimal import Decimal
import json
import lzma
from pathlib import Path


LAB = Path(__file__).resolve().parents[1]
TOL = Decimal('1e-8')
KEY_TOL = Decimal('0.000002')
ZERO = Decimal(0)


def read(path):
    return json.loads(path.read_text(), parse_float=Decimal)


def rows(path):
    opener = lzma.open if path.suffix == '.xz' else open
    with opener(path, 'rt', encoding='utf-8') as stream:
        return [json.loads(line, parse_float=Decimal) for line in stream if line.strip()]


def require(test, explanation):
    if not test:
        raise ValueError(explanation)


def build(lab):
    meter = lab / 'meter'
    budget = read(meter / 'budget.json')
    cap = Decimal(budget['cap'])
    require(cap == 3, 'Unerwartetes Studienlimit.')
    hold = read(meter / 'halt.json')
    operator_at = datetime.fromisoformat((lab / 'analysis/abschluss/operator-stop').read_text().strip())
    require(datetime.fromisoformat(hold['at']) == operator_at, 'Abweichender Operator-Stopp.')
    ledger = rows(meter / 'ledger.jsonl')
    attempts, releases, refused, by_run = {}, {}, [], defaultdict(list)
    for row in ledger:
        by_run[row['run']].append(row)
        if row.get('releases'):
            ref = row['releases']
            require(ref in attempts and ref not in releases, 'Unbekannte oder doppelte Reservierungsfreigabe.')
            prior = attempts[ref]
            require(prior['run'] == row['run'] and prior.get('status') == 429 and not prior.get('id')
                    and prior.get('cost') is None and prior['hold'] > 0
                    and row['hold'] == -prior['hold'] and not row.get('cost'), 'Widersprüchliche Reservierungsfreigabe.')
            releases[ref] = row
        elif row.get('attempt'):
            ref = row['attempt']
            require(ref not in attempts, 'Doppelte Versuchs-ID.')
            require(row.get('cost') is None or row['cost'] >= 0, 'Negative Aufrufkosten.')
            attempts[ref] = row
        elif row.get('refused'):
            require(row.get('cost') == 0 and not row.get('hold'), 'Lokale Abweisung mit Buchung.')
            refused.append(row)
        else:
            raise ValueError('Unerkanntes Buchungsformat im Ledger.')

    def compare_archive(key, archive, cost, reservation):
        require(key in by_run and key not in claimed, 'Unbekannter oder doppelt abgerechneter Lauf.')
        entries = by_run[key]
        require(rows(archive) == entries, 'Einzelledger weicht vom Gesamtledger ab: ' + key)
        computed = sum((r.get('cost') or ZERO for r in entries), ZERO)
        require(abs(computed - cost) <= TOL, 'Manifestkosten weichen vom Ledger ab: ' + key)
        if key in budget['shares']:
            require(computed <= budget['shares'][key] + TOL, 'Anteiliges Laufbudget überschritten: ' + key)
        if reservation is not None:
            require(abs(sum((r.get('hold') or ZERO for r in entries), ZERO) - reservation) <= TOL,
                    'Manifestreserve weicht vom Ledger ab: ' + key)
        claimed.add(key)

    claimed = set()
    for file in (lab / 'originals').glob('*/manifest.json'):
        m = read(file)
        require(m['key'] == file.parent.name and m['key'] in budget['shares'], 'Ungeplanter Lauf im Originalarchiv.')
        compare_archive(m['key'], file.parent / 'budget-ledger.jsonl.xz', m['billedUSD'], m['openReservationUSD'])
    for file in (lab / 'analysis/vorlaeufe').glob('*/manifest.json'):
        m = read(file)
        require(m['id'] == file.parent.name, 'Vorlauf-ID in Archiv und Manifest widersprüchlich.')
        compare_archive(m['id'], file.parent / 'ledger.jsonl', m['costUSD'], None)
    require(set(by_run) == claimed, 'Buchungen ohne zugehöriges Archiv.')

    total = sum((r.get('cost') or ZERO for r in ledger), ZERO)
    reserved = sum((r.get('hold') or ZERO for r in ledger), ZERO)
    inflight = read(meter / 'inflight.json')
    unknown = sum(r.get('cost') is None and ref not in releases for ref, r in attempts.items())
    require(reserved >= -TOL and total <= cap, 'Limit überschritten oder negative Reservierung.')
    after_stop = sum(r['refused'] == 'billing or route audit requires review' and datetime.fromisoformat(r['at']) >= operator_at for r in refused)
    status = Counter(str(r.get('status')) for r in attempts.values())
    bill_path = lab / 'analysis/schlussabrechnung.json'
    limitations = []
    account = None
    if bill_path.is_file():
        bill = read(bill_path)
        account = bill.get('keyUsageIncreaseUSD')
        require(abs(total - bill['requestCostsUSD']) <= TOL and bill['limitUSD'] == cap, 'Schlussbeleg und Ledger widersprechen sich.')
        require(bill['attempts'] == len(attempts) and bill['statusCounts'] == dict(status), 'Versuchszahlen widersprechen dem Schlussbeleg.')
        require(bill['inflight'] == len(inflight) and abs(bill['openReservationsUSD'] - reserved) <= TOL, 'Reservierungen widersprechen dem Schlussbeleg.')
        if account is not None:
            require(abs(account - total) <= KEY_TOL and max(account, total) <= cap, 'Offizieller Saldo weicht vom Ledger ab.')
            require(abs(bill['differenceUSD'] - (account - total)) <= TOL
                    and abs(bill['remainingUSD'] - (cap - max(account, total))) <= TOL, 'Differenz oder Restbudget widersprechen dem Schlussbeleg.')
    if account is None:
        limitations.append('Kein offizieller Endsaldo zum Abgleich verfügbar.')
    if inflight or abs(reserved) > TOL or unknown:
        limitations.append('Offene Versuche, Reservierungen oder unbepreiste Providerantworten.')
    return dict(vollstaendigAbgeglichen=not limitations, grenzen=limitations, belegteAnfragekostenUSD=float(total),
                schluesselnutzungUSD=float(account) if account is not None else None, limitUSD=float(cap),
                rechnerischerRestZuBelegtenKostenUSD=float(cap - total), providerVersuche=len(attempts),
                erfassteHttpStatus=dict(status), vorabpruefungen=sum(r['role'] == 'preflight' for r in attempts.values()),
                lokalAbgewiesen=len(refused), lokaleSperrenNachOperatorstopp=after_stop, operatorStopp=hold,
                unbepreisteOhneFreigabe=unknown, offeneReservierungUSD=float(reserved), laufendeAnfragen=len(inflight))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--lab', type=Path, default=LAB)
    args = parser.parse_args()
    if not (args.lab / 'analysis/blind-main/state-freeze.sha256').is_file():
        parser.exit(2, 'Blindbewertung noch offen; kein Schlussbericht ausgegeben.\n')
    result = build(args.lab)
    print(json.dumps(result, indent=2, ensure_ascii=False))
    if not result['vollstaendigAbgeglichen']:
        raise SystemExit(2)


if __name__ == '__main__':
    main()
