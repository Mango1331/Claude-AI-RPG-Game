"""Fachplan I · Probe P2 – Wegstufen gegen tatsächlich gebuchte natürliche Reisezeiten.

Aufruf: python3 -I i_p2_wegstufen.py <bewegungen_reisezeiten.txt aus Forschung I Beleg 10>

Eingabe ist der vorhandene Zensusauszug (scene.moved + time.advanced je Lauf, Forschung I Beleg 10), keine neue
Kampagnenauswertung. Gruppiert Bewegungen zwischen Wurzelorten (Stadt, Dungeon, Außenort) und prüft:
  Q1  Wie weit streuen gebuchte Minuten derselben Strecke (hin/zurück, über Läufe)?
  Q2  Welche Stufe ergäbe die Regel "erste gereiste Strecke setzt die Stufe" (Bucket aus Minuten)?
      Wie oft widerspricht sie der kanonischen Lageangabe?
  Q3  Wie oft läge eine gebuchte Dauer außerhalb einer tolerant gefassten Stufenspanne (Kandidat für eine
      Korrekturzeile), wenn die Stufe kanonisch feststeht?
  Q4  Wie viele Bewegungen sind reine Szenen-/Ortsbewegungen innerhalb desselben Wurzelorts (W0)?
"""
import re
import sys
from collections import defaultdict

# Stufen-Richtspannen zu Fuß (Forschung I Beleg 01 §4.1) und tolerante Prüfspanne (Vorschlag Fachplan I §7)
STAGE_BAND = {'W0': (5, 20), 'W1': (60, 150), 'W2': (180, 300), 'W3': (360, 540)}
TOLERANT = {'W0': (0, 45), 'W1': (45, 210), 'W2': (120, 420), 'W3': (300, 720)}
CANON = {  # kanonische Lageangaben (lore.json dungeons[].where) als Stufe
    frozenset({'loc.ashbridge', 'loc.mossback_warrens'}): 'W2',      # half a day's walk
    frozenset({'loc.glassmere', 'loc.glimmerdeep_grotto'}): 'W2',    # a morning's walk
    frozenset({'loc.alderwatch', 'loc.old_crown_catacombs'}): 'W1',  # an hour's ride (zu Fuß ≈ 2–2,5 h)
}


def bucket(minutes):
    if minutes <= 45:
        return 'W0'
    if minutes < 165:
        return 'W1'
    if minutes < 330:
        return 'W2'
    if minutes < 600:
        return 'W3'
    return 'W4+'


def root(place):
    place = place.strip()
    if not place:
        return None
    parts = place.split('.')
    return '.'.join(parts[:2]) if parts[0] == 'loc' else place


def main(path):
    run = None
    moves = []
    line_re = re.compile(r'M\s*(\d+) from=([^|]*)\|([^|]*)\| t=([^|]*)\|')
    for raw in open(path, encoding='utf-8'):
        if raw.startswith('====='):
            run = raw.strip('= \n')
            continue
        m = line_re.search(raw)
        if not m:
            continue
        msg, src, dst, tpart = m.groups()
        dst = dst.strip()
        if not dst:
            continue  # Rast/Warten ohne Ortswechsel
        final = dst.split('->')[-1].strip()
        minutes = sum(int(x) for x in re.findall(r'(\d+)\((?:narration|travel)\)', tpart))
        if not minutes:
            continue
        moves.append((run, int(msg), root(src), root(final), minutes))

    same_root = [mv for mv in moves if mv[2] == mv[3]]
    cross = [mv for mv in moves if mv[2] != mv[3]]
    w0 = [mv[4] for mv in same_root]

    by_pair = defaultdict(list)
    for run, msg, a, b, minutes in cross:
        by_pair[frozenset({a, b})].append((run, msg, a, b, minutes))

    print('Q4 Szenenbewegungen innerhalb desselben Wurzelorts:', len(same_root), 'von', len(moves),
          '| Minuten min/median/max:', min(w0), sorted(w0)[len(w0) // 2], max(w0))
    print('    davon > 45 min (würde W0 sprengen):', sum(1 for x in w0 if x > 45))
    print()
    print('Q1–Q3 Strecken zwischen Wurzelorten (nur Paare mit ≥ 2 Buchungen):')
    first_contradictions = 0
    first_checked = 0
    tolerant_out = 0
    tolerant_total = 0
    for pair, items in sorted(by_pair.items(), key=lambda kv: -len(kv[1])):
        if len(items) < 2:
            continue
        mins = [it[4] for it in items]
        canon = CANON.get(pair)
        firsts = {}
        for it in sorted(items, key=lambda t: (t[0], t[1])):
            firsts.setdefault(it[0], it)
        first_stages = [bucket(it[4]) for it in firsts.values()]
        line = f"  {' ↔ '.join(sorted(pair))}: n={len(items)} Läufe={len(firsts)} Minuten={sorted(mins)}"
        if canon:
            wrong = sum(1 for s in first_stages if s != canon)
            first_contradictions += wrong
            first_checked += len(first_stages)
            lo, hi = TOLERANT[canon]
            out = [m for m in mins if not lo <= m <= hi]
            tolerant_out += len(out)
            tolerant_total += len(mins)
            line += (f"\n      kanonisch {canon}; Erstreise-Bucket je Lauf {first_stages} → {wrong} abweichend;"
                     f" außerhalb toleranter Spanne {lo}–{hi}: {out}")
        else:
            line += f"\n      Erstreise-Bucket je Lauf {first_stages}; Spannweite {max(mins) / max(1, min(mins)):.1f}×"
        print(line)
    print()
    if first_checked:
        print(f'Q2 Erstreise setzt Stufe: {first_contradictions}/{first_checked} Läufe widersprächen der kanonischen Stufe')
    if tolerant_total:
        print(f'Q3 Korrekturzeile bei toleranter Spanne: {tolerant_out}/{tolerant_total} Buchungen außerhalb')


if __name__ == '__main__':
    main(sys.argv[1])
