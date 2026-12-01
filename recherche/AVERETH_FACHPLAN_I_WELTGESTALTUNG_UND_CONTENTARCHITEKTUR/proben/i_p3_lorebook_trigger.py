"""Fachplan I · Probe P3 – Wie oft würden schlüsselwortgetriggerte Lorebook-Einträge in natürlichen Läufen feuern?

Aufruf: python3 -I i_p3_lorebook_trigger.py <scan_tiefe> <chat.jsonl> [<chat.jsonl> ...]

Bildet die SillyTavern-World-Info-Suche vereinfacht nach: Für jede Erzählerantwort (Narrator-Generierung) werden die
letzten <scan_tiefe> Chatnachrichten vor der Generierung (Spielertext und frühere Erzählerprosa, ohne Systemkarten
"Avereth System") auf Schlüsselwörter durchsucht, Groß-/Kleinschreibung egal, ganze Wörter.
Gemessen wird nur der Anteil der Erzählerzüge, in denen ein Eintrag feuern würde (≈ Kontextkosten je Zug), nicht
die Spielwirkung. Rekursive Suche und Engine-Kontextblöcke werden NICHT berücksichtigt (Untergrenze).
"""
import json
import re
import sys
from collections import defaultdict

ENTRIES = {
    # vorhandene Einträge (Lorebook v0.14), zum Vergleich
    'bestand #42 Valedorn (Valedorn|Crownheart|Alderwatch)': ['Valedorn', 'Valedorn Crown', 'Crownheart', 'Alderwatch'],
    'bestand #43 Caelreth (Caelreth|Asterhall|Glassmere)': ['Caelreth', 'Asterhall', 'Glassmere'],
    'bestand #44 Duskreach (Duskreach|Blackgate|Ashbridge)': ['Duskreach', 'Blackgate', 'Ashbridge'],
    'bestand #26 Gilde': ["Adventurers' Guild", 'Guild Rank', 'Guild member', 'Guild registration', 'Guild license', 'Guild hall'],
    'bestand #5 Religion (temple|shrine|priest…)': ['religion', 'faith', 'temple', 'priest', 'shrine', 'pilgrimage', 'holy order'],
    'bestand #4 Kultur (customs|tradition…)': ['local culture', 'regional culture', 'customs', 'festival', 'cuisine', 'clothing', 'naming custom', 'tradition'],
    # Kandidaten Fachplan I
    'kandidat Kultur nur Reichsname': ['Valedorn', 'Caelreth', 'Duskreach'],
    'kandidat Gildensymbol (badge|emblem|crest|plaque)': ['guild badge', 'guild emblem', 'guild crest', 'guild plaque', 'badge', 'emblem', 'crest', 'plaque'],
    'kandidat Wochentage (day names)': ['weekday', 'market day', 'marketday', 'restday', 'which day', 'tomorrow is'],
    'kandidat Untote (undead|ghoul|skeleton|grave…)': ['undead', 'ghoul', 'ghouls', 'skeleton', 'skeletons', 'corpse', 'barrow', 'crypt', 'grave', 'graves'],
    'kandidat Geister (ghost|spirit|wisp)': ['ghost', 'ghosts', 'spirit', 'spirits', 'wisp', 'wisps', 'will-o'],
    'kandidat Goblins (goblin|kobold)': ['goblin', 'goblins', 'kobold', 'kobolds'],
    'kandidat Oger (ogre|troll)': ['ogre', 'ogres', 'troll', 'trolls'],
    'kandidat Tempelwächter (temple warden|wardens)': ['temple warden', 'temple wardens', 'wardens'],
    'kandidat Akademie (academy|college|scholar)': ['academy', 'college', 'scholar', 'scholars'],
    'kandidat Legende Hohler König': ['Hollow King'],
    'kandidat Legende Grauer Furt': ['Grey Ford', 'Grey Ford Company'],
    'kandidat Legende Schule ohne Dach': ['roofless school', 'School Without a Roof', 'hill-masters'],
    'kandidat Legende Asche der Brücke (scorched beam|burned bridge)': ['scorched beam', 'burned bridge', 'burnt bridge'],
}


def norm(text):
    return re.sub(r'\s+', ' ', str(text or '')).lower()


def compile_keys(keys):
    return [re.compile(r'(?<![a-z])' + re.escape(k.lower()) + r'(?![a-z])') for k in keys]


def main(depth, paths):
    compiled = {name: compile_keys(keys) for name, keys in ENTRIES.items()}
    per_entry = defaultdict(int)
    per_run = defaultdict(lambda: defaultdict(int))
    turns_total = 0
    runs = {}
    for path in paths:
        lines = open(path, encoding='utf-8').read().splitlines()[1:]
        msgs = []
        for ln in lines:
            try:
                m = json.loads(ln)
            except json.JSONDecodeError:
                continue
            if m.get('is_system') or m.get('name') == 'Avereth System':
                continue
            msgs.append((bool(m.get('is_user')), norm(m.get('mes'))))
        run = path.split('/')[-3] if '/originals/' in path else path
        turns = 0
        for i, (is_user, _) in enumerate(msgs):
            if is_user:
                continue  # wir messen je Erzählerantwort i; Suchfenster = Nachrichten davor
            window = ' \n '.join(t for _, t in msgs[max(0, i - depth):i])
            if not window:
                continue
            turns += 1
            for name, regs in compiled.items():
                if any(r.search(window) for r in regs):
                    per_entry[name] += 1
                    per_run[run][name] += 1
        runs[run] = turns
        turns_total += turns
    print(f'Suchtiefe {depth} Nachrichten · {len(runs)} Läufe · {turns_total} Erzählerzüge')
    print()
    print('| Eintrag | feuert in % der Erzählerzüge | Läufe mit ≥ 50 % |')
    print('|---|---:|---:|')
    for name in ENTRIES:
        share = per_entry[name] / turns_total * 100 if turns_total else 0
        heavy = sum(1 for r, t in runs.items() if t and per_run[r][name] / t >= 0.5)
        print(f'| {name} | {share:.0f} % | {heavy}/{len(runs)} |')


if __name__ == '__main__':
    main(int(sys.argv[1]), sys.argv[2:])
