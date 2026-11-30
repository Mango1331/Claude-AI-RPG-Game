"""Forschung G · Experiment G01 – Fund-, Beute- und Entdeckungszensus der persönlichen Usertests.

Nur lesend, keine Netzwerkzugriffe, keine Produktänderung. Liest die archivierten Eventexporte der persönlichen Läufe
unter testrun_10b/ (user-*), entdoppelt je Lauf nach Nachrichtenindex i (kumulative Teilexporte zählen einmal) und zählt,
was ein Spieler an „Vielfalt“ tatsächlich erlebt hat: Herkunft gebuchter Gegenstände (Beute, Sonderbelohnung, Sammeln,
Kauf, Geschenk, Erzählung), Ränge/Qualitäten, Sonderbelohnungen nach Stufe, neu etablierte Dungeons, neu entstandene Orte
nach Art, gemeldete Orte, Ortsmerkmale (Hindernis/Gefahr, verborgen), Lern-/Wachstumsereignisse, Angebote und
Transaktionen, Threads nach Art, Taten (career.recorded), außergewöhnliche Kreaturen außerhalb von Dungeons.

Loader nach dem Vorbild von Forschung C (exp02_korpus_extraktion.py). Aufruf aus der Repository-Wurzel:
    python3 -I recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/skripte/g01_fundzensus.py > …/ausgaben/g01_fundzensus.json
"""
import collections
import glob
import json
import os
import sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else 'testrun_10b'


def records(path):
    d = json.load(open(path, encoding='utf8'))
    if isinstance(d, dict):
        for k in ('records', 'events', 'log'):
            if isinstance(d.get(k), list):
                d = d[k]
                break
    out = []
    if isinstance(d, list):
        for n, r in enumerate(d):
            if isinstance(r, dict) and isinstance(r.get('events'), list):
                out.append((r.get('i', n), r.get('build') or '', r['events']))
    return out


def run_of(path):
    parts = path.split(os.sep)
    for p in parts:
        if p.startswith('user-'):
            return p
    return os.path.dirname(path)


def main():
    files = sorted(f for f in glob.glob(os.path.join(ROOT, '**', '*.json'), recursive=True)
                   if 'user-' in f and 'event' in os.path.basename(f).lower())
    runs = collections.defaultdict(dict)  # run -> i -> (build, events)
    for f in files:
        for i, build, ev in records(f):
            have = runs[run_of(f)].get(i)
            if have is None or len(ev) > len(have[1]):
                runs[run_of(f)][i] = (build, ev)
    total = collections.Counter()
    per_run = {}
    obj_how = collections.Counter()
    obj_rank = collections.Counter()
    obj_quality = collections.Counter()
    special = collections.Counter()
    dungeons = collections.Counter()
    place_kind = collections.Counter()
    reported_how = collections.Counter()
    features = collections.Counter()
    threads = collections.Counter()
    feats = collections.Counter()
    offers = collections.Counter()
    growth = collections.Counter()
    creatures = collections.Counter()
    examples = collections.defaultdict(list)
    for run, msgs in sorted(runs.items()):
        c = collections.Counter()
        minutes = 0
        builds = sorted({b for b, _ in msgs.values() if b})
        for i in sorted(msgs, key=lambda x: (isinstance(x, str), x)):
            for e in msgs[i][1]:
                t, d = e.get('t'), e.get('d') or {}
                c[t] += 1
                if t == 'time.advanced' and isinstance(d.get('minutes'), int):
                    minutes += d['minutes']
                if t == 'object.created':
                    o = d.get('object') or {}
                    how = (o.get('source') or {}).get('how') or 'story/unknown'
                    obj_how[how] += 1
                    obj_rank[o.get('rank') or (o.get('profile') or {}).get('rank') or '-'] += 1
                    q = (o.get('profile') or {}).get('quality')
                    if q:
                        obj_quality[q] += 1
                    if how in ('special_reward', 'gathered') or 'stone' in str(o.get('name', '')).lower():
                        examples['objekte_besonders'].append(f"{run} M{i}: {o.get('name')} ({how})")
                    if how == 'story/unknown' and len(examples['objekte_erzaehlt']) < 40:
                        examples['objekte_erzaehlt'].append(f"{run} M{i}: {o.get('name')}")
                elif t == 'entity.updated' and isinstance((d.get('set') or {}).get('reward'), dict):
                    r = d['set']['reward']
                    special[f"{r.get('tier')}/{'first' if r.get('first') else 'repeat'}"] += 1
                if t == 'entity.updated' and isinstance((d.get('set') or {}).get('profile'), dict):
                    # Kreaturprofile werden beim Festlegen gebucht (nicht bei entity.created); Dungeon-Slots tragen _c<Zyklus>_l<Ebene>_e<Nr>
                    p = d['set']['profile']
                    where = 'dungeon' if '_c' in str(d.get('id')) and '_l' in str(d.get('id')) else 'aussen'
                    creatures[f"{where}/{p.get('type') or 'normal'}/{p.get('rank') or '-'}{'/variation' if p.get('variation') else ''}"] += 1
                elif t == 'dungeon.established':
                    x = d.get('dungeon') or {}
                    dungeons[x.get('id')] += 1
                elif t == 'place.created':
                    p = d.get('place') or d
                    place_kind[f"{p.get('kind')}/{p.get('sub') or '-'}"] += 1
                    if p.get('kind') in ('site', 'wilderness') and len(examples['orte']) < 60:
                        examples['orte'].append(f"{run} M{i}: {p.get('name')} [{p.get('kind')}]")
                elif t == 'place.updated' and (d.get('report') or {}).get('how'):
                    reported_how[d['report']['how']] += 1
                elif t == 'feature.set':
                    f = d.get('feature') or d
                    features[f"{f.get('kind')}{'/hidden' if f.get('hidden') else ''}"] += 1
                    examples['merkmale'].append(f"{run} M{i}: {f.get('name')} [{f.get('kind')}{', hidden' if f.get('hidden') else ''}]")
                elif t == 'thread.set':
                    th = d.get('thread') or d
                    threads[th.get('kind') or '-'] += 1
                elif t == 'career.recorded':
                    for k in (d.get('feats') or []):
                        feats[(k.get('kind') or k.get('id') or 'feat') if isinstance(k, dict) else str(k)] += 1
                    for k, v in (d.get('stats') or {}).items():
                        feats['stat:' + k] += v if isinstance(v, int) else 0
                elif t == 'offer.created':
                    o = d.get('offer') or d
                    offers[o.get('kind') or o.get('type') or '-'] += 1
                elif t.startswith('growth.') or t.startswith('skill.') or t.startswith('passive.'):
                    growth[t] += 1
        total.update(c)
        per_run[run] = {'builds': builds, 'nachrichten': len(msgs), 'spieltage': round(minutes / 1440, 2), 'object.created': c['object.created'],
                        'dungeon.established': c['dungeon.established'], 'place.created': c['place.created'],
                        'feature.set': c['feature.set'], 'transaction.completed': c['transaction.completed'],
                        'offer.created': c['offer.created'], 'encounter.started': c['encounter.started']}
    out = {
        'quelle': 'persönliche Usertests testrun_10b/user-* (Eventexporte), je Lauf nach Nachrichtenindex entdoppelt',
        'laeufe': len(runs), 'nachrichten': sum(len(m) for m in runs.values()),
        'spieltage_gesamt': round(sum(x['spieltage'] for x in per_run.values()), 2),
        'je_lauf': per_run,
        'objekte_nach_herkunft': obj_how.most_common(), 'objekte_nach_rang': obj_rank.most_common(),
        'ausruestung_nach_qualitaet': obj_quality.most_common(), 'sonderbelohnungen': special.most_common(),
        'dungeons_etabliert': dungeons.most_common(), 'orte_nach_art': place_kind.most_common(),
        'ortsmeldungen': reported_how.most_common(), 'ortsmerkmale': features.most_common(),
        'threads_nach_art': threads.most_common(), 'taten': feats.most_common(), 'angebote': offers.most_common(),
        'wachstum_ereignisse': growth.most_common(), 'kreaturen': creatures.most_common(),
        'beispiele': {k: v[:60] for k, v in examples.items()},
        'eventtypen_gesamt': total.most_common(),
    }
    json.dump(out, sys.stdout, ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
