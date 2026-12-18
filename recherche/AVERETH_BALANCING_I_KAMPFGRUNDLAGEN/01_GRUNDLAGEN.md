# 01 · Grundlagen, Formeln und Kurven

[Zurück zur Übersicht](README.md) · Werte aus A0 .314 (`src/derived.js`, `src/combat.js`, `src/npcgen.js`, `content/*.json`). Die analytischen Kurven stammen aus `tools/sim/balance1/curves.mjs` auf dem Laborbranch.

## Formeln des Produkts

| Größe | Formel |
|---|---|
| Max-HP PC und Person | 50 + 5·Level + 5·VIT |
| Max-MP | 8·INT + 4·WIL |
| STA | 100 fest (Menschen), keine Regeneration im Kampf |
| Initiative | floor(AGI + 0,5·PER), feste Reihenfolge, Gleichstand per Zufall |
| Basis-DEF / -MDEF | floor(VIT/4) / floor(WIL/4), dazu Rüstung |
| ATK / MATK | nur aus Waffe und Passiven |
| Rohschaden einer Fähigkeit | Basis + Σ Attribut·Koeffizient + ATK bzw. MATK |
| Treffer | immer. Schaden = max(Roh − DEF, 0,1·Roh) × Streuung 0,90–1,10, Hinterhalt ×1,5 |
| Kreatur auf Level L (g = L−1) | HP ×(1+0,20g), ATK ×(1+0,22g), DEF/MDEF (Basis+1)(1+0,2g)−1, Init ×(1+0,05g) |
| Elite / Boss | HP ×1,75/×2,5 · ATK ×1,15/×1,3 · DEF/MDEF ×1,1/×1,2 · Init +2/+3 |
| Fortschritt | 5 freie Punkte je Level, XP zum nächsten Level 100·Level, F = L1–14, E = L15–29 |

Die Streuung ist in `src/rng.js:87` fest verdrahtet (0,90–1,10). `rules.json` `damage.variance_min/max` liest nur die Vorschau (`combat.js:1064`). Eine Änderung im Content würde Vorschau und Wurf entkoppeln. Das ist ein kleiner Befund für die Engine-Pflege, kein Balancepunkt.

## Werte über das Level

PCs im Build `balanced` (Labor-Gewichte: Krieger STR 2 / VIT 2 / AGI 1, Magier INT 2 / WIL 1 / VIT 2, Schurke AGI 2 / PER 1 / VIT 2), Starterausrüstung, Kit `single`:

| Klasse | L | HP | MP | DEF | MDEF | Init | stärkster Einzelangriff (roh) |
|---|---|---|---|---|---|---|---|
| Krieger | 1 | 85 | 60 | 7 | 3 | 7 | Heavy Slash 29 |
| Krieger | 5 | 145 | 60 | 9 | 3 | 11 | Heavy Slash 41 |
| Krieger | 12 | 250 | 60 | 13 | 3 | 18 | Heavy Slash 62 |
| Krieger | 15 | 295 | 60 | 14 | 3 | 21 | Heavy Slash 71 |
| Krieger | 22 | 400 | 60 | 18 | 3 | 28 | Heavy Slash 92 |
| Magier | 1 | 80 | 72 | 3 | 4 | 7 | Flame Lance 40 |
| Magier | 12 | 245 | 292 | 8 | 7 | 7 | Flame Lance 93 |
| Magier | 22 | 395 | 492 | 13 | 9 | 7 | Flame Lance 140 |
| Schurke | 1 | 80 | 60 | 3 | 4 | 9 | Piercing Thrust 32 |
| Schurke | 12 | 245 | 60 | 8 | 4 | 36 | Piercing Thrust 59 |
| Schurke | 22 | 395 | 60 | 13 | 4 | 61 | Razor Cut 88 |

Gegner auf gleichem Level (HP / ATK / DEF / MDEF / Init):

| Gegner | L1 | L5 | L12 | L15 | L22 |
|---|---|---|---|---|---|
| Wolf | 23/9/0/0/12 | 41/17/1/1/14 | 74/31/2/2/19 | 87/37/3/3/20 | 120/51/4/4/25 |
| Goblin | 45/11/1/1/8 | 81/21/3/3/10 | 144/38/5/5/12 | 171/45/7/7/14 | 234/62/9/9/16 |
| Geist (magisch, MEDIUM) | 40/14/0/5/10 | 72/26/1/10/12 | 128/48/2/18/16 | 152/57/3/22/17 | 208/79/4/30/21 |
| Oger | 90/18/2/0/3 | 162/34/4/1/4 | 288/62/9/2/5 | 342/73/10/3/5 | 468/101/15/4/6 |
| Bandit (Person, Grundangriff) | 80/17/3/3/9 | 120/27/4/3/17 | 190/44/6/3/31 | 220/52/6/3/37 | 290/69/8/3/51 |

Ab L5 hat der Bandit zusätzlich eine Signaturtechnik (siehe [02 §Banditen](02_KAMPFSZENARIEN.md#banditen)).

**Gesichert:**
- Der Mensch wächst wie ein PC. Seine Initiative steigt mit AGI, die einer Kreatur nur um 5 % je Level. Ab Mitte F handelt der Bandit deshalb vor jedem Krieger und Magier.
- Die MDEF von Krieger und Schurke bleibt ohne WIL-Punkte über ganz F und E bei 3–4.
- Die MP des Magiers reichen auf L1 für 4 Flame Lances, auf L12 für 18, auf L22 für 30. Ab Mitte F sind MP in keiner Messung die bindende Ressource.

## Bedrohungsindex (Lanchester)

Vereinfachtes Modell: Er schlägt einmal je Runde mit seinem besten Einzelangriff. Jeder Gegner schlägt, bis er fällt. Keine Fläche, kein Trank, keine Flucht.

Der Anteil der verlorenen HP gegen n gleiche Gegner ist dann `Schaden je Treffer · nötige Treffer · n(n+1)/2 / Max-HP`. Über 1 stirbt er rechnerisch vor dem letzten Gegner. Zwei Gegner wiegen also dreimal, drei Gegner sechsmal so viel wie einer.

Ein gleichstufiger Gegner, Kit `single` (Anteil der HP):

| Klasse | Gegner | L1 | L3 | L5 | L8 | L11 | L15 | L22 | L29 |
|---|---|---|---|---|---|---|---|---|---|
| Krieger | Wolf | 0,02 | 0,04 | 0,11 | 0,13 | 0,14 | 0,16 | 0,17 | 0,17 |
| Krieger | Goblin | 0,09 | 0,14 | 0,25 | 0,27 | 0,29 | 0,32 | 0,33 | 0,34 |
| Krieger | Geist | 0,26 | 0,30 | 0,32 | 0,35 | 0,54 | 0,55 | 0,57 | 0,58 |
| Krieger | Oger | 0,52 | 0,63 | 0,86 | 0,92 | 1,17 | 1,20 | 1,45 | 1,50 |
| Magier | Goblin | 0,20 | 0,22 | 0,23 | 0,24 | 0,23 | 0,24 | 0,25 | 0,25 |
| Magier | Geist | 0,25 | 0,27 | 0,30 | 0,32 | 0,33 | 0,34 | 0,35 | 0,36 |
| Schurke | Goblin | 0,20 | 0,22 | 0,34 | 0,36 | 0,35 | 0,36 | 0,37 | 0,50 |
| Schurke | Geist | 0,25 | 0,29 | 0,31 | 0,35 | 0,53 | 0,55 | 0,56 | 0,58 |

**Gesichert:**
1. **F früh ist für Nahkämpfer leicht.**
   - Gegen gleichstufige Goblins steigt die Bedrohung für den Krieger von L1 bis L8 auf das Dreifache, danach bleibt sie nahezu flach.
   - Ursache: Die feste Starterrüstung (DEF 7) fängt auf L1 64 % des Goblinangriffs (11) ab, auf L15 nur noch 31 % (45 gegen 14).
   - Kreatur-ATK wächst um 22 % je Level, die PC-DEF nur über VIT/4 und Rüstung.
   - Beim Magier ist die Kurve flach (0,20 → 0,25). Der Eindruck „F zu leicht“ betrifft also vor allem Krieger und Schurke auf L1–4.
2. **Die Sprünge sind ganzzahlig.**
   - Beispiel: Der Geist springt für Krieger und Schurke zwischen L8 und L11 von 0,35 auf 0,54. Ab dort braucht ein Nahkampfangriff 3 statt 2 Treffer für den Geist.
   - Solche Stufen bestimmen die Kampfergebnisse viel stärker als glatte Werte (siehe [02 §Gruppengröße](02_KAMPFSZENARIEN.md#gruppengröße-und-klippen)).
3. **Körperplan ordnet die Gefahr:** Wolf < Goblin < Geist < Bandit < Oger. Der Oger ist für Krieger und Schurke ab L11 schon allein rechnerisch tödlich.

## Wie viel ein Level wert ist

Gegnerstärke als HP×ATK im Verhältnis zum gleichstufigen Gegner:

| PC-Level | Gegner +3 | Gegner +6 |
|---|---|---|
| 1 | 2,66 | 5,10 |
| 3 | 2,08 | 3,56 |
| 5 | 1,80 | 2,84 |
| 8 | 1,57 | 2,28 |
| 12 | 1,42 | 1,91 |
| 15 | 1,35 | 1,74 |
| 22 | 1,25 | 1,52 |
| 29 | 1,19 | 1,40 |

Ein zweiter gleichstufiger Gegner wiegt nach Lanchester 3,0.

**Gesichert:**
- Weil Kreaturen linear skalieren, schrumpft der relative Wert eines Levels mit steigendem Level.
- Ab L8 ist ein Gegner mit +6 Level schwächer als zwei gleichstufige Gegner. Ab L12 gilt das schon für +3 gegen ein Duo.
- „Überlegen“ heißt ab Mitte F vor allem „mehr“ oder „anderer Körperplan“, kaum noch „höheres Level“.
- Die historischen Daten passen dazu: 20,8 % Tode ab +3, fast alle auf niedrigen Leveln.

## Ausrüstung

Analytische Bedrohung gegen 1 und 2 gleichstufige Gegner mit fine und superior F/E-Ausrüstung (Kit `single`):
- Bessere Waffen (ATK +4 / +8 auf F, +10 / +15 auf E) wirken nur, wenn sie eine Ganzzahlschwelle überschreiten.
  - Beispiel Krieger L12 gegen einen Geist: Mit Starterwaffe Bedrohung 0,54, mit fine F 0,36, weil der Geist dann in 2 statt 3 Schlägen fällt.
  - Zwei Level später ist der Vorteil wieder weg.
- Rüstung (DEF +1 bis +2 auf F) bewegt die Bedrohung um 1–3 Prozentpunkte.

**Gesichert:** Ausrüstung wirkt an Schwellen, nicht stetig, wie schon die Analyse .195 zeigte. Den Grundverlauf über F ändert sie nicht.

**Plausibel:** Eine Rüstung, die mit dem Rang deutlich steigt (E-Rüstung DEF +6 bis +8), gleicht die Erosion der Starter-DEF bei Rangwechsel teilweise aus. Innerhalb von F gibt es dafür keinen Mechanismus.

## Tränke

| Trank | heilt | Anteil der Max-HP (Krieger balanced) |
|---|---|---|
| F, gewöhnlich | 30 | L1: 35 % · L5: 21 % · L12: 12 % |
| F, fine / superior | 38 / 45 | L12: 15 % / 18 % |
| E, gewöhnlich / fine | 53 / 66 | L15: 18 % / 22 % · L22: 13 % / 17 % |

Trinken kostet im Kampf die Hauptaktion (`gear.json` `item.healing_potion`).

**Gesichert:**
- Gegen drei gleichstufige Goblins auf L12 (etwa 75 Schaden je Runde) gleicht ein Trank weniger als eine halbe Runde aus und kostet einen ganzen Zug.
- In den Gruppenreihen erhöhen zwei Tränke deshalb oft die Todesrate gegenüber keinem: Das Profil trinkt, statt zu fliehen ([02](02_KAMPFSZENARIEN.md#gruppengröße-und-klippen)).
- Wirksam ist der Trank im Duell und zwischen Kämpfen.

## MP, STA und HP über mehrere Kämpfe

- **STA:** Menschen haben 100 STA. Grundangriff, Quick Slash und Razor Cut kosten 5, Heavy Slash 7, Cleave und Fan of Blades 10. Das reicht für 10–20 Aktionen.
  - In keiner Kette von vier Kämpfen war STA die Todesursache.
  - Die Variante Grundangriff 3 STA (U36-13) änderte in 2 880 gepaarten Kämpfen kein einziges Ergebnis.
- **MP:** Der Magier endet Ketten mit 200–300 MP Rest.
- **HP:** Ein „gewinnbarer“ gleichstufiger Kampf (zwei Goblins, ein Geist) kostet 30–45 % der HP. Ohne Rast reichen die HP für zwei bis drei solcher Kämpfe ([02 §Ketten](02_KAMPFSZENARIEN.md#teilverbrauchte-ressourcen)). Regeneration gibt es nur in Rast (10 % je Stunde) und durch Tränke.

**Gesichert:** HP sind die einzige bindende Ressource. Die Kosten von STA und MP sind für das Balancing derzeit fast gleichgültig, für Rhythmus und Gefühl aber nicht (U36-13).

## Initiative und Startdistanz

- **Initiative.** Der Schurke (Init 36 auf L12) handelt vor fast allem. Krieger und Magier (7–18) handeln nach fast jedem Menschen und nach schnellen Tieren.
- **Startdistanz.** Gegen Nahkämpfer bei MEDIUM gibt es eine Annäherungsrunde, die beiden Seiten gleich kostet. Gegen Fernkämpfer (Geist, Schamane) kostet sie nur den Nahkämpfer.
  - Das ist der Kern des Geisterbefunds.
  - Charge hebt ihn auf. Kampf und Annäherung kosten dann eine Aktion.
- **Eröffnung ohne Hinterhalt.** In 4 800 gepaarten Kämpfen ist das Ergebnis identisch, egal ob der PC oder der Gegner eröffnet.
