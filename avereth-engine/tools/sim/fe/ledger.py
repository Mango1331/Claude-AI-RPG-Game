"""From tools/sim: python3 fe/ledger.py R1_path R2_path R2_invest [--classes]"""
import argparse
import gzip
import json
from collections import Counter, defaultdict
from hashlib import sha256
from pathlib import Path
from statistics import median, mean

def show(*items):
    print('|', ' | '.join(str(x).replace('|', r'\|') for x in items), '|')

def table(columns):
    print()
    labels = columns.split('|')
    show(*labels)
    show(*(['---'] * len(labels)))

def med(values):
    sample = list(values)
    return f'{median(sample):.1f}'.replace('.', ',') if sample else '–'

def avg(values):
    return f'{mean(values):.1f}'.replace('.', ',')

def top(counts, n=3):
    return ', '.join(f'{k} ({v})' for k, v in counts.most_common(n)) or '–'

def read(name, classes):
    root = Path('results/fe') / name
    checks = {}
    for line in (root / 'SHA256SUMS').read_text().splitlines():
        digest, member = line.split()
        if sha256((root / member).read_bytes()).hexdigest() != digest:
            raise ValueError(f'{name} {member} SHA256 mismatch')
        checks[member] = digest
    def load(filename):
        if filename not in checks:
            raise ValueError('Missing checksum for ' + filename)
        return gzip.open(root / filename, 'rt', encoding='utf-8')
    with load('plan.json.gz') as f:
        plan = json.load(f)
    with load('summary.json.gz') as f:
        summary = json.load(f)['runner']
    with load('results.jsonl.gz') as f:
        rows = [json.loads(line) for line in f]
    if plan['config']['task'] != 'adventure.run' or not summary['complete'] or len(rows) != summary['rows']:
        raise ValueError('Not a complete adventure.run series: ' + name)
    groups = defaultdict(list)
    for r in rows:
        if r['status'] != 'ok' or r['violation_count']:
            raise ValueError(f"{name} {r['case']} seed {r['seed']} invalid")
        group = r['variant'], r['case'].split('|')[0], r['cls'] if classes else ''
        groups[group].append(r)
    print(f"\n## {name} · {len(rows)} Laufbahnen · `{plan['commit'][:10]}` · Seed-Basis {plan['config'].get('seed_base',0)}")
    return {' · '.join(filter(None, keys)): rr for keys, rr in groups.items()}

def describe(groups):
    table('Variante · Fall|n|Ziel erreicht|Level|Aktiv / Warten / Welt in Tagen|Verworfen h|Eingaben / verloren|Aufträge bezahlt|Tode Σ|Endgold|Ende Σ')
    for key, rr in groups.items():
        days = [med(r['fe'][k]/1440 for r in rr) for k in ('active_minutes','idle_minutes')]
        days.append(med(r['minutes']/1440 for r in rr))
        goals = sum(r['level'] >= r['spec'].get('stop_level',29) for r in rr)
        show(key,len(rr),goals,med(r['level'] for r in rr),' / '.join(days),
             med(r['fe']['lost_minutes']/60 for r in rr),
             med(r['inputs'] for r in rr) + ' / ' + med(r['lost_inputs'] for r in rr),
             med(r['turned_in'] for r in rr),sum(r['deaths'] for r in rr),med(r['gold'] for r in rr),top(Counter(r['ended'] for r in rr),10))

    table('Variante · Fall|Phase|n|Aktiv h|Gold anfangs / zuletzt|Tiefstand|Auftragsgold netto|Verkauf / Kampfgold|Ausrüstung / Trank / Lernen|EP Arbeit / Kampf|Abgaben / Versuche Σ')
    for key, rr in groups.items():
        for phase in ('F1','F2','E1','E2'):
            pp = [r['fe']['phases'][phase] for r in rr if phase in r['fe']['phases']]
            pp = [p for p in pp if p['minutes'] or p['attempts'] or p['gold_by'] or p['xp_by']]
            if not pp:
                continue
            def gold(*fields, sign=1):
                return avg(sign * sum(p['gold_by'].get(f,0) for f in fields) for p in pp)
            show(key,phase,len(pp),med((p['minutes']-p['idle_minutes'])/60 for p in pp),
                 ' / '.join(med(p[k] for p in pp) for k in ('start_gold','end_gold')),med(p['min_gold'] for p in pp),
                 gold('quest','share_out'),gold('sale') + ' / ' + gold('combat'),
                 ' / '.join(gold(k, sign=-1) for k in ('gear','consumable','study')),
                 ' / '.join(avg(p['xp_by'].get(k,0) for p in pp) for k in ('quest','combat')),
                 f"{sum(p['guild']['done']+p['lab']['done'] for p in pp)} / {sum(p['attempts'] for p in pp)}")

    table('Variante · Fall|Brett einmalig / spielbar|Gilde gewählt|Wiederholt Σ|Gemieden Σ|Abbruch Σ|Reise h|Feldarbeit h|Lernen h')
    for key, rr in groups.items():
        def hours(reason):
            return med(r['fe']['minutes_by'].get(reason,0)/60 for r in rr if 'minutes_by' in r['fe'])
        show(key, med(r['board']['distinct'] for r in rr)+' / '+med(sum(r['board']['distinct_kinds'].get(k,0) for k in r['spec']['kinds']) for r in rr),
             med(r['quests'] for r in rr),sum(q['retry'] for r in rr for q in r['contract_log']),
             sum(r['avoided'] for r in rr),sum(r['abandoned'] for r in rr),hours('travel'),hours('field'),hours('study'))

    table('Variante · Fall|Arbeit|Bezahlt / behalten / versucht|Brutto / netto|EP persönlich|Goldspanne netto|Dauer h|Tode Σ')
    for key, rr in groups.items():
        tasks = defaultdict(list)
        for r in rr:
            for q in r['contract_log']:
                tasks[q['kind'] if q['source']=='guild' else 'Laborersatz'].append(q)
        for kind, qq in sorted(tasks.items()):
            kept = [q for q in qq if not q.get('reverted')]
            paid = [q for q in kept if q['outcome']=='done' and q.get('pay_gross',0)>0]
            net = [q['pay'] for q in paid]
            show(key,kind,f'{len(paid)} / {len(kept)} / {len(qq)}',
                 med(q['pay_gross'] for q in paid) + ' / ' + med(net),med(q['xp'] for q in paid),
                 f'{min(net)}–{max(net)}' if net else '–',
                 med(q['minutes']/60 for q in paid if q['minutes'] is not None),sum(q['outcome']=='death' for q in qq))

    table('Variante · Fall|Weg / Kampf / Handel Eingaben|PULSE Kämpfe Σ|Weg S/F/T Σ|Verkauf gesamt|davon Beute|Kaufakte je Art Σ|Erster Ausrüstungskauf L|Effekt angelegt Σ|Tranklücke Fälle')
    for key, rr in groups.items():
        buys = [p for r in rr for p in r['fe']['purchases']]
        road = Counter(e[3] for r in rr for e in r['encounters'] if e[1]=='road' and not e[5])
        loot = [sum(x['gold'] for x in r['fe']['sales'] if x['kind']=='loot') for r in rr if 'sales' in r['fe']]
        gear = [p for p in buys if p['kind']=='gear']
        first = [next(p['level'] for p in r['fe']['purchases'] if p['kind']=='gear') for r in rr if any(p['kind']=='gear' for p in r['fe']['purchases'])]
        show(key,' / '.join(med(r['inputs_by'].get(k,0) for r in rr) for k in ('travel','fight','trade')),
             sum(r['road_pulse']['fights'] for r in rr),' / '.join(str(road[k]) for k in ('win','fled','death')),
             avg(r['gold_by'].get('sale',0) for r in rr),avg(loot) if len(loot)==len(rr) else '–',
             top(Counter(p['kind'] for p in buys),10),med(first) + f' (n={len(first)})',
             sum(bool(p['effects']) and p['equipped'] for p in gear) if all('effects' in p and 'equipped' in p for p in gear) else '–',
             sum(bool(r['unmet'].get('potions')) for r in rr))

    table('Variante · Fall|Läufe mit Angebot / Wirkung|Ordinary / Rare / Legendary|Angenommen / abgelehnt / offen|Mit Folgekampf / aktiv|Tausch|Offene Belege|Wirkungsarten Σ')
    for key, rr in groups.items():
        pp = [p for r in rr for p in r['fe']['passives']]
        show(key,str(sum(bool(r['fe']['passives']) for r in rr))+' / '+str(sum(any(p['uses'] for p in r['fe']['passives']) for r in rr)),
             ' / '.join(str(sum(p['quality']==k for p in pp)) for k in ('ordinary','rare','legendary')),
             ' / '.join(str(sum(p['status']==k for p in pp)) for k in ('accepted','declined','open')),
             f"{sum(p['fights']>0 for p in pp)} / {sum(p['uses']>0 for p in pp)}",
             sum('lost_level' in p for p in pp),sum(len(r['fe']['pending']) for r in rr),
             top(sum((Counter(p['trigger']) for p in pp),Counter()),10))

    table('Variante · Fall|Erste Annahme L|Nachweisstatus Σ|Quellen der Angebote Σ|Gründe offener Belege Σ|Abgewiesene Antworten Σ')
    for key, rr in groups.items():
        first = [next(p['gained_level'] for p in r['fe']['passives'] if p['status']=='accepted') for r in rr if any(p['status']=='accepted' for p in r['fe']['passives'])]
        show(key,med(first) + f' (n={len(first)})',top(sum((Counter(r['fe']['evidence_by']) for r in rr),Counter()),10),
             top(Counter(p.get('origin') for r in rr for p in r['fe']['passives']),10),
             top(Counter(p['reason'] for r in rr for p in r['fe']['pending']),3),sum(len(r['fe']['refused']) for r in rr))

    table('Variante · Fall|Neue Techniken / eingesetzt|Quellen Σ|Häufigste Angriffe und Skills Σ|Eingesetzte neue Techniken Σ')
    for key, rr in groups.items():
        skills = [s for r in rr for s in r['fe']['skills']]
        used = [(s['id'],r['fe']['actions'][s['id']]) for r in rr for s in r['fe']['skills'] if r['fe']['actions'].get(s['id'])]
        counts = Counter()
        for skill,n in used:
            counts[skill] += n
        actions = Counter()
        for r in rr:
            actions.update({k:v for k,v in r['fe']['actions'].items() if '.' in k})
        show(key,f'{len(skills)} / {len(used)}',top(Counter(s.get('source') or '?' for s in skills),8),top(actions),top(counts))

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('series', nargs='+')
    parser.add_argument('--classes', action='store_true', help='split each group by class')
    args = parser.parse_args()
    print('# Laufbahnen nach Versuch und Fall')
    print("""
Je Gruppe gilt der Nenner n der ersten Tabelle. Ziel ist das konfigurierte Level. Mediane je Lauf, Σ und Zähler absolut. Aktive Weltzeit enthält normale Rast und Reisen. Die Eingaben schließen die separat ausgewiesenen verlorenen Eingaben ein. Die Tage je Kategorie werden vor der Aggregation berechnet. Mediane addieren sich nicht.

In F1 (L1–7), F2 (8–14), E1 (15–21) und E2 (ab 22) zählt ein Lauf bei Buchung, Zeit oder Versuch in dieser Phase. Bei den Geldbewegungen und EP stehen **Mittelwerte** einschließlich null, bei Kontoständen Mediane. Gold und EP gehören zum Buchungslevel, Versuche zum Level bei Abreise. Die Tabellen zeigen ausgewählte Buchungsgründe. Lernen enthält Käufe von Büchern und Steinen. Gebühren und Übernachtungen gehen ins Endgold ein.

Angebote am Brett werden einmal pro Lauf und Kennung gezählt. Spielbar meint hier die vom Runner unterstützten Auftragsarten, unabhängig von der Annahmeentscheidung. Gildenaufträge zählen ebenfalls per Kennung in der gültigen Zeitlinie. Wiederholungen und Meidungen sind Ereignisse. Eine Kennung kann mehrfach gemieden werden.

Je Auftragsart beziehen sich Lohn, EP und Dauer auf bezahlte Zyklen einschließlich Einkauf und Heimweg. Frühere Versuche stehen separat im Nenner. Wegkämpfe stammen aus der gültigen Zeitlinie mit Sieg, Flucht und Tod. Verkäufe sind mittlere Goldbeträge. Ein Strich bedeutet fehlenden Nachweis. Tranklücke zählt Läufe mit mindestens einem unerfüllten HP-Vorratswunsch.

Bei Passiven zählen nach der ersten Zahlenspalte Angebote und ihre Aktivierungen. Aktive Effekte belegen keinen kausalen Sieg. Neue Techniken und Entwicklungen werden pro Lauf und Technik gezählt, die Einsatzhäufigkeit nach protokollierter Aktion. Ausgewiesen werden die drei am häufigsten eingesetzten Techniken je Gruppe.
""")
    for series in args.series:
        describe(read(series, args.classes))
