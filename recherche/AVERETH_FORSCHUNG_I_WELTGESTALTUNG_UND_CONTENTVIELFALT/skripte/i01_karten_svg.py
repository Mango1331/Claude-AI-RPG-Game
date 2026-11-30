#!/usr/bin/env python3
"""Forschung I · schematische Kartenentwürfe als SVG (deterministisch, ohne Abhängigkeiten).

Erzeugt die Entwurfskarten in ../karten/. Alle Lagen außer den kanonischen Grundrichtungen
(Valedorn zentral, Caelreth westlich, Verdant Fang Court alte Westwälder, Duskreach südöstliche
Marken, Ashen Scale Dominion vulkanisches Osthochland, Küsten nur an fernen Rändern, drei
relative Dungeonlagen) sind VORSCHLÄGE mit Arbeitsnamen und kein Kanon.

Aufruf (aus dem Repository-Wurzelverzeichnis):
    python3 -I recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/skripte/i01_karten_svg.py
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, '..', 'karten'))

INK = '#2b2b2b'
CANON = '#1d4e89'      # kanonische Grundrichtung
PROPOSAL = '#b5542b'   # Vorschlag
OPEN = '#8a8a8a'       # offen / nicht etabliert
FILL = {
    'fang': '#cfe3c8', 'cael': '#dcd6ef', 'vale': '#f1e3c2', 'dusk': '#e6d2c6', 'ash': '#e9c9bd',
    'open': '#f2f2f2',
}


def esc(t):
    return str(t).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


class Svg:
    def __init__(self, w, h, title):
        self.w, self.h, self.parts = w, h, []
        self.parts.append(f'<rect x="0" y="0" width="{w}" height="{h}" fill="#ffffff"/>')
        self.text(w / 2, 28, title, size=18, weight='bold', anchor='middle')

    def poly(self, pts, fill, stroke=INK, dash=None, width=1.5, opacity=1.0):
        d = ' '.join(f'{x},{y}' for x, y in pts)
        da = f' stroke-dasharray="{dash}"' if dash else ''
        self.parts.append(f'<polygon points="{d}" fill="{fill}" fill-opacity="{opacity}" stroke="{stroke}" stroke-width="{width}"{da}/>')

    def line(self, pts, stroke=INK, dash=None, width=2.0):
        d = ' '.join(f'{x},{y}' for x, y in pts)
        da = f' stroke-dasharray="{dash}"' if dash else ''
        self.parts.append(f'<polyline points="{d}" fill="none" stroke="{stroke}" stroke-width="{width}"{da} stroke-linejoin="round" stroke-linecap="round"/>')

    def dot(self, x, y, r=5, fill=INK, stroke='#ffffff'):
        self.parts.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="1.5"/>')

    def square(self, x, y, s=9, fill=INK):
        self.parts.append(f'<rect x="{x - s / 2}" y="{y - s / 2}" width="{s}" height="{s}" fill="{fill}" stroke="#ffffff" stroke-width="1.2"/>')

    def tri(self, x, y, s=10, fill=INK):
        self.parts.append(f'<polygon points="{x},{y - s / 2} {x - s / 2},{y + s / 2} {x + s / 2},{y + s / 2}" fill="{fill}" stroke="#ffffff" stroke-width="1"/>')

    def text(self, x, y, t, size=12, fill=INK, weight='normal', anchor='start', italic=False):
        st = ' font-style="italic"' if italic else ''
        self.parts.append(f'<text x="{x}" y="{y}" font-family="Helvetica, Arial, sans-serif" font-size="{size}" fill="{fill}" font-weight="{weight}" text-anchor="{anchor}"{st}>{esc(t)}</text>')

    def save(self, name):
        os.makedirs(OUT, exist_ok=True)
        body = '\n  '.join(self.parts)
        svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" '
               f'viewBox="0 0 {self.w} {self.h}" role="img">\n  {body}\n</svg>\n')
        with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
            f.write(svg)
        return name


def legend(s, x, y, rows):
    s.parts.append(f'<rect x="{x - 8}" y="{y - 18}" width="300" height="{len(rows) * 18 + 14}" fill="#ffffff" stroke="{INK}" stroke-width="1"/>')
    for i, (kind, color, label) in enumerate(rows):
        yy = y + i * 18
        if kind == 'line':
            s.line([(x, yy - 4), (x + 26, yy - 4)], stroke=color, width=2.5)
        elif kind == 'dash':
            s.line([(x, yy - 4), (x + 26, yy - 4)], stroke=color, dash='6,4', width=2.5)
        elif kind == 'dot':
            s.dot(x + 13, yy - 4, r=5, fill=color)
        elif kind == 'square':
            s.square(x + 13, yy - 4, fill=color)
        elif kind == 'tri':
            s.tri(x + 13, yy - 4, fill=color)
        s.text(x + 34, yy, label, size=11)


def continent():
    s = Svg(1000, 760, 'Avereth – schematischer Lageplan (Entwurf Forschung I, kein Kanon außer Grundrichtungen)')
    # ferne Ränder: Küsten nur an den Rändern, Lage nicht etabliert
    s.poly([(30, 60), (970, 60), (970, 700), (30, 700)], 'none', stroke=OPEN, dash='4,6', width=1.5)
    s.text(40, 78, 'ferne Ränder / Küsten: Lage nicht etabliert [K: nur an den fernen Rändern]', size=11, fill=OPEN, italic=True)
    # offene Zonen
    s.poly([(60, 95), (940, 95), (940, 165), (60, 165)], FILL['open'], stroke=OPEN, dash='3,5', width=1)
    s.text(500, 135, 'Norden: offen – kleinere Herrschaften, freie Städte möglich, nichts etabliert [O]', size=12, fill=OPEN, anchor='middle', italic=True)
    s.poly([(60, 610), (540, 610), (540, 680), (60, 680)], FILL['open'], stroke=OPEN, dash='3,5', width=1)
    s.text(300, 650, 'Süden/Südwesten: offen [O]', size=12, fill=OPEN, anchor='middle', italic=True)
    # Reiche (kanonische Grundrichtung, Umrisse schematisch)
    s.poly([(60, 180), (250, 180), (270, 300), (240, 420), (260, 590), (60, 590)], FILL['fang'], stroke=CANON)
    s.text(150, 205, 'Verdant Fang Court', size=14, weight='bold', anchor='middle')
    s.text(150, 222, 'alte Westwälder [K]', size=11, anchor='middle')
    s.poly([(250, 180), (430, 185), (445, 330), (430, 470), (260, 480), (240, 420), (270, 300)], FILL['cael'], stroke=CANON)
    s.text(345, 440, 'Caelreth', size=14, weight='bold', anchor='middle')
    s.text(345, 457, 'Westen [K]', size=11, anchor='middle')
    s.poly([(430, 185), (660, 180), (690, 300), (650, 420), (560, 450), (430, 470), (445, 330)], FILL['vale'], stroke=CANON)
    s.text(555, 205, 'Valedorn Crown', size=14, weight='bold', anchor='middle')
    s.text(555, 222, 'zentral [K]', size=11, anchor='middle')
    s.poly([(560, 450), (650, 420), (760, 430), (800, 520), (780, 600), (560, 600)], FILL['dusk'], stroke=CANON)
    s.text(690, 585, 'Duskreach', size=14, weight='bold', anchor='middle')
    s.text(690, 600, 'südöstliche Marken [K]', size=11, anchor='middle')
    s.poly([(690, 300), (930, 230), (950, 560), (800, 520), (760, 430), (650, 420)], FILL['ash'], stroke=CANON)
    s.text(840, 270, 'Ashen Scale Dominion', size=14, weight='bold', anchor='middle')
    s.text(840, 287, 'vulkanisches Osthochland [K]', size=11, anchor='middle')
    # Vulkane (Symbol)
    for x, y in [(860, 330), (895, 400), (840, 455)]:
        s.tri(x, y, s=16, fill='#7a2e1d')
    # Vorschlag: Hauptstrom von Ost nach West (Arbeitsname offen)
    s.line([(880, 360), (790, 420), (700, 455), (612, 470), (560, 420), (520, 330), (470, 300), (420, 360), (380, 470), (330, 560), (300, 690)], stroke='#3a7bbf', dash='7,5', width=3)
    s.text(392, 548, 'Hauptstrom (Vorschlag, Lauf offen)', size=10, fill='#3a7bbf', italic=True)
    # Vorschlag: Königsstraßen
    roads = [
        [(525, 300), (470, 380)],            # Crownheart – Alderwatch
        [(525, 300), (330, 300)],            # Crownheart – Asterhall
        [(330, 300), (300, 235)],            # Asterhall – Glassmere
        [(525, 300), (612, 470), (690, 535)],  # Crownheart – Ashbridge – Blackgate
        [(690, 535), (780, 480)],            # Blackgate – Grenzmark
        [(300, 235), (230, 300)],            # Glassmere – Waldsaum
    ]
    for r in roads:
        s.line(r, stroke=PROPOSAL, dash='6,4', width=2)
    # Hauptstädte/Sitze (Reichszugehörigkeit Kanon, Punktlage Vorschlag)
    caps = [(525, 300, 'Crownheart'), (330, 300, 'Asterhall'), (690, 535, 'Blackgate'), (860, 380, 'Cinder Throne'), (150, 330, 'Thornheart')]
    for x, y, n in caps:
        s.square(x, y, s=11, fill=CANON)
        if n == 'Cinder Throne':
            s.text(x - 10, y - 8, n, size=12, weight='bold', anchor='end')
        else:
            s.text(x + 9, y - 8, n, size=12, weight='bold')
    # Startstädte
    starts = [(470, 380, 'Alderwatch'), (300, 235, 'Glassmere'), (612, 470, 'Ashbridge')]
    for x, y, n in starts:
        s.dot(x, y, r=6, fill=CANON)
        if n == 'Ashbridge':
            s.text(x - 10, y + 4, n, size=12, anchor='end')
        else:
            s.text(x + 9, y + 4, n, size=12)
    # Einstiegsdungeons: relative Richtung kanonisch
    dungeons = [(438, 382, 'Old Crown Catacombs (W, 1 Reitstunde) [K]', 446, 400, 'start'),
                (300, 207, 'Glimmerdeep (N, Morgenmarsch) [K]', 310, 203, 'start'),
                (650, 470, 'Mossback Warrens (O, Halbtag) [K]', 640, 490, 'start')]
    for x, y, n, tx, ty, anc in dungeons:
        s.tri(x, y, s=11, fill='#5a3d8a')
        s.text(tx, ty, n, size=10, fill='#5a3d8a', anchor=anc)
    # Grenzzonen (Vorschlag)
    s.text(700, 438, 'Glutmark (R4) [V]', size=10, fill=PROPOSAL, italic=True)
    s.text(205, 280, 'Waldsaum (R5) [V]', size=10, fill=PROPOSAL, italic=True)
    legend(s, 640, 640, [
        ('line', CANON, 'Reich/Grundrichtung: Kanon (Umriss schematisch)'),
        ('square', CANON, 'Hauptstadt/Sitz: Reich Kanon, Lage Vorschlag'),
        ('dot', CANON, 'Startstadt: Reich Kanon, Lage Vorschlag'),
        ('tri', '#5a3d8a', 'Einstiegsdungeon: relative Richtung Kanon'),
        ('dash', PROPOSAL, 'Straße: Vorschlag'),
        ('dash', '#3a7bbf', 'Fluss: Vorschlag'),
    ])
    return s.save('avereth_lageplan_entwurf.svg')


def region(name, title, nodes, edges, notes, fname):
    s = Svg(900, 620, title)
    for a, b, label, kind in edges:
        (x1, y1), (x2, y2) = nodes[a][:2], nodes[b][:2]
        color = CANON if kind == 'K' else PROPOSAL
        s.line([(x1, y1), (x2, y2)], stroke=color, dash=None if kind == 'K' else '6,4', width=2.5)
        mx, my = x1 + (x2 - x1) * 0.55, y1 + (y2 - y1) * 0.55
        w = len(label) * 6.2 + 10
        s.parts.append(f'<rect x="{mx - w / 2}" y="{my - 13}" width="{w}" height="17" fill="#ffffff" fill-opacity="0.9"/>')
        s.text(mx, my, label, size=11, fill=color, anchor='middle')
    for key, node in nodes.items():
        x, y, label, kind, shape = node[:5]
        dx, dy, anc = node[5] if len(node) > 5 else (11, -9, 'start')
        color = CANON if kind == 'K' else (PROPOSAL if kind == 'V' else '#6b6b6b')
        if shape == 'city':
            s.dot(x, y, r=8, fill=color)
        elif shape == 'dungeon':
            s.tri(x, y, s=14, fill='#5a3d8a')
        elif shape == 'cap':
            s.square(x, y, s=13, fill=color)
        else:
            s.dot(x, y, r=5, fill=color)
        s.text(x + dx, y + dy, label, size=12, weight='bold' if shape in ('city', 'cap') else 'normal', anchor=anc)
    for i, n in enumerate(notes):
        s.text(30, 560 + i * 17, n, size=11, italic=True, fill=INK)
    legend(s, 598, 70, [
        ('line', CANON, 'kanonische Lage/Verbindung'),
        ('dash', PROPOSAL, 'Vorschlag (Arbeitsname)'),
        ('tri', '#5a3d8a', 'echter Dungeon (unverändert)'),
        ('dot', '#6b6b6b', 'B-Beispiel aus Forschung/Fachplan G'),
    ])
    return s.save(fname)


def regions():
    out = []
    out.append(region('R1', 'R1 · Aschbrückenmark (Duskreach) – Wegnetz-Entwurf [V]', {
        'ash': (330, 300, 'Ashbridge [K]', 'K', 'city', (-12, -12, 'end')),
        'moss': (640, 300, 'Mossback Warrens [K]', 'K', 'dungeon', (12, -10, 'start')),
        'quarry': (480, 340, 'alter Steinbruch [V]', 'V', 'site', (0, 22, 'middle')),
        'thorn': (430, 170, 'Thornfell Woods [B]', 'B', 'site'),
        'cairn': (400, 80, 'Cairn Hollow (Steinkreise) [B]', 'B', 'site'),
        'orch': (300, 410, 'Ashen Orchards [B]', 'B', 'site', (12, 16, 'start')),
        'river': (150, 360, 'Steinbrücke über den Fluss [V]', 'V', 'site', (0, 22, 'middle')),
        'black': (500, 520, 'nach Blackgate [K: Hauptstadt]', 'K', 'cap', (12, 5, 'start')),
    }, [
        ('ash', 'quarry', 'W1 Steinbruchstraße', 'V'), ('quarry', 'moss', 'W1 (zusammen W2 = Halbtag [K])', 'K'),
        ('ash', 'thorn', 'W2 Pfad', 'V'), ('thorn', 'cairn', 'W2 Heidepfad', 'V'),
        ('ash', 'orch', 'W1 Feldweg', 'V'), ('ash', 'river', 'W0 Stadtbrücke', 'V'),
        ('ash', 'black', 'W4 Königsstraße', 'V'),
    ], [
        'Kanonisch: Ashbridge (Duskreach); Mossback einen halben Tagesmarsch östlich an der alten Steinbruchstraße.',
        'Alles andere: Vorschlag oder Beispiel; Namen sind Arbeitsnamen. Keine Mechanikänderung an Mossback.',
    ], 'region_R1_aschbrueckenmark.svg'))
    out.append(region('R2', 'R2 · Erlenwachtal (Valedorn) – Wegnetz-Entwurf [V]', {
        'ald': (450, 300, 'Alderwatch [K]', 'K', 'city', (12, -12, 'start')),
        'chap': (200, 300, 'Kapellenruine / Old Crown Catacombs [K]', 'K', 'dungeon', (0, 26, 'middle')),
        'mill': (330, 190, 'Mühlendorf [V]', 'V', 'site'),
        'ford': (560, 190, 'Furt mit Fährhaus [V]', 'V', 'site'),
        'crown': (700, 380, 'nach Crownheart [K: Hauptstadt]', 'K', 'cap', (0, 26, 'middle')),
        'alder': (330, 420, 'Erlenbruch (Auwald) [V]', 'V', 'site'),
    }, [
        ('ald', 'chap', 'W1 Old Crown Road [K: 1 Reitstunde]', 'K'), ('ald', 'mill', 'W1 Uferweg', 'V'),
        ('ald', 'ford', 'W2 Uferweg', 'V'), ('ald', 'crown', 'W4 Königsstraße', 'V'), ('ald', 'alder', 'W1 Pfad', 'V'),
    ], [
        'Kanonisch: Alderwatch (Valedorn), Old Crown Catacombs unter einer Kapellenruine eine Reitstunde westlich;',
        'Tempelwächter halten den Zugang. Alles andere Vorschlag; Old Crown bleibt mechanisch unverändert.',
    ], 'region_R2_erlenwachtal.svg'))
    out.append(region('R3', 'R3 · Glasseeland (Caelreth) – Wegnetz-Entwurf [V]', {
        'glass': (420, 360, 'Glassmere [K]', 'K', 'city', (12, -12, 'start')),
        'glim': (420, 140, 'Glimmerdeep Grotto [K]', 'K', 'dungeon'),
        'lake': (470, 450, 'See (Mere) mit Fischerweilern [V]', 'V', 'site', (12, 16, 'start')),
        'hills': (300, 200, 'Quellhügel mit Kristalladern [V]', 'V', 'site'),
        'fringe': (150, 360, 'Waldsaum zum Fang Court [V]', 'V', 'site', (0, 22, 'middle')),
        'aster': (700, 380, 'nach Asterhall [K: Hauptstadt]', 'K', 'cap', (0, 26, 'middle')),
    }, [
        ('glass', 'glim', 'W2 Bachpfad [K: Morgenmarsch]', 'K'), ('glass', 'lake', 'W0–W1 Uferweg', 'V'),
        ('glass', 'hills', 'W2 Hügelpfad', 'V'), ('glass', 'fringe', 'W4 Rodungsweg', 'V'), ('glass', 'aster', 'W4 Akademiestraße', 'V'),
    ], [
        'Kanonisch: Glassmere (Caelreth), Glimmerdeep einen Morgenmarsch nördlich, Spalt in den Hügeln,',
        'wo der Bach aus dem Fels tritt; eine Akademie aus Glassmere hält den Spalt. Rest Vorschlag.',
    ], 'region_R3_glasseeland.svg'))
    return out


def main():
    made = [continent()] + regions()
    for m in made:
        print(os.path.join(OUT, m))
    return 0


if __name__ == '__main__':
    sys.exit(main())
