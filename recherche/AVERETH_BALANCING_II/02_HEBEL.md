# 02 · Einzelne mechanische Hebel

[Zurück zur Übersicht](README.md)

## Rahmen

Jeder Hebel wird einzeln gegen die korrigierte Baseline gemessen:
- Produkt A0 .314 mit der Spielerpolitik `tactical`;
- dieselben Seeds, dieselbe Ausgangslage.

Die Hebel werden auf zwei Wegen geschaltet:

- **Inhaltswerte**, als Patch der Content-Dateien im Arbeitsspeicher.
- **Laborregeln**, als kleine Haken in der Engine-Kopie des Laborbranches.
  - Sie wirken nur, wenn eine Variante `rules.json:lab_rules` setzt.
  - Ohne den Schlüssel rechnet die Engine exakt wie das Produkt. Geprüft: Ein Neulauf der Etappe-1-Reihen nach Einbau der Haken ergab 0 abweichende Zeilen.
  - Die Haken sitzen im echten Mechanikpfad der Engine. Es gibt keine nachträgliche Ergebniskorrektur und keine parallele Formel.

Weitere Festlegungen:
- **Unverändert** bleiben kritische Treffer, Trefferchancen und die Schadensstreuung.
- Alle Definitionen stehen an einer Stelle: `tools/sim/configs/balancing2/make.py`.

| Hebel | Umsetzung | Wert |
|---|---|---|
| `basic3` Grundangriff 3 STA | Inhalt | Krieger und Schurke: 3 statt 5 STA |
| `potion_minor` Trank als Nebenaktion | Laborregel in `combatSlot` | einmal je Zug, im bestehenden Budget aus Haupt- und Nebenaktion |
| `potion_pct` relative Heilung | Laborregel in `restoreEffect` | 25 % der max. HP × Trankmenge/30 (F 25 %, fein 32 %, überlegen 38 %, E 44 %) |
| `scale_q3` Levelskalierung | Laborregel in `scaleCreature` | HP und ATK × (1 + 0,2g + 0,003g²) bzw. 0,22g; L1 unverändert, L8 +6 %, L15 +15 %, L18 +20 % |
| `sig_bandit` Signatur nach Art | Laborregel in `engine.js` | Bandit erst ab L10, alle anderen trainierten Personen wie bisher ab L5 |
| `road_region` Straßenbanditen regional | Laborregel in `roadHumanWindow` | Stufenfenster nach PULSE-Land, nur wo der Ort kein eigenes hat (cael 1–3, vale 2–4, nord/sued 2–5, dusk/fang 3–6, ash 4–6) |
| `guard_minor` Krieger-Guard | Laborregel in `combatSlot` | Guard als Nebenaktion |
| `groups_early` Herausforderung frühes F | Inhalt | Jagdgruppen Raptor 1–3, Arthropode 1–4, Aquatisch 1–3 (Produkt 1–2, 1–3, 1–2) |

Die Werte sind bewusst klein gewählt. Die Frage ist, wie viel sich schon durch kleine Anpassungen bewegt.

## Kampfmatrix (`d1_levers`)

Aufbau:
- drei Klassen, L3/8/12/16, Flächen- und Einzelkit;
- neun Situationen: 4 Wölfe, 2 und 3 Goblins, Geist +5, 2 Geister, 1 und 2 Banditen, ein trainierter Wächter als Signaturkontrolle, Oger;
- 30 gepaarte Seeds, 58 320 Kämpfe.

`Tod/Verlust %`. „Paare“ zählt Kämpfe, die nur in der Variante (+) bzw. nur im Produkt (−) mit Tod oder mit Sieg endeten.

| Klasse | Hebel | Tod/Verlust % | Tod: Paare +/− | Sieg: Paare +/− | Δ STA je Kampf |
|---|---|---|---|---|---|
| Krieger | Produkt | 16,3/57,4 | | | |
| | basic3 | 16,3/57,4 | +0/−0 | +0/−0 | −1,6 |
| | potion_minor | 14,6/54,0 | +1/−38 | +73/−0 | +0,6 |
| | potion_pct | 15,8/55,6 | +5/−16 | +38/−0 | +0,4 |
| | scale_q3 | 17,3/68,3 | +55/−33 | +0/−235 | −3,0 |
| | sig_bandit | 15,5/56,5 | +3/−21 | +20/−0 | +0,3 |
| | **guard_minor** | **14,6/48,0** | +19/−56 | **+204/−0** | +9,8 |
| Magier | Produkt | 11,6/21,4 | | | |
| | basic3, guard_minor | unverändert | +0/−0 | +0/−0 | |
| | potion_minor | 10,8/19,9 | +0/−17 | +34/−0 | |
| | potion_pct | 11,4/20,7 | +0/−5 | +17/−1 | |
| | scale_q3 | 14,1/28,6 | +76/−22 | +0/−154 | |
| | sig_bandit | 11,2/21,1 | +0/−10 | +7/−0 | |
| Schurke | Produkt | 5,0/63,2 | | | |
| | basic3 | 5,0/63,2 | +0/−0 | +0/−0 | −1,0 |
| | potion_minor | 4,2/59,0 | +0/−17 | +90/−0 | +0,8 |
| | potion_pct | 5,0/61,5 | +3/−4 | +37/−0 | +0,4 |
| | scale_q3 | 5,0/74,1 | +20/−19 | +0/−236 | −2,9 |
| | sig_bandit | 4,8/61,7 | +1/−6 | +33/−0 | +0,4 |

Nach Situation, alle Klassen und Level gepoolt:

| Situation | Produkt | basic3 | potion_minor | potion_pct | scale_q3 | sig_bandit | guard_minor |
|---|---|---|---|---|---|---|---|
| 1 Bandit | 6/24 | 6/24 | 3/18 | 5/22 | 6/24 | 5/18 | 3/20 |
| 2 Banditen | 45/87 | 45/87 | 45/87 | 45/87 | 45/87 | 42/85 | 44/83 |
| 2 Goblins | 0/14 | 0/14 | 0/9 | 0/10 | 2/33 | 0/14 | 0/12 |
| 3 Goblins | 20/76 | 20/76 | 18/73 | 19/75 | 24/80 | 20/76 | 19/75 |
| Wächter (Signatur) | 3/49 | 3/49 | 3/47 | 3/47 | 3/49 | 3/49 | 3/45 |
| Oger | 0/51 | 0/51 | 0/50 | 0/51 | 0/54 | 0/51 | 0/38 |
| Geist +5 | 6/33 | 6/33 | 3/26 | 6/31 | 7/73 | 6/33 | 6/33 |
| 2 Geister | 12/68 | 12/68 | 10/65 | 11/66 | 11/79 | 12/68 | 12/68 |
| 4 Wölfe | 6/25 | 6/25 | 6/25 | 6/25 | 11/33 | 6/25 | 6/24 |

### Grundangriff 3 STA

- In 58 320 Kämpfen ändert sich kein einziges Ergebnis. Es sinkt nur der STA-Verbrauch, um 1–1,6 je Kampf.
- In den Ketten (`d5_chain`) ändert sich ebenfalls nichts. Der Schurke endet nach fünf Kämpfen mit 22 STA, der Krieger mit 36–38.
- **Gesichert:** STA bindet weder im Einzelkampf noch in Ketten ohne Rast. HP bindet lange vorher. *Präzisiert nach dem Gegenreview: Das gilt für die gemessenen Fälle. Vereinzelt endet der Krieger auf L3 in Goblinketten mit 0 STA.*
- **Präzisierung zum Review:** Dass kein Engpass gemessen wird, ist kein Beweis, dass Ressourcen in langen Kämpfen irrelevant sind. In den gemessenen Einzelkämpfen und Ketten bis 5 Kämpfe entscheiden sie nur nichts.
- Der Hebel ist harmlos und nimmt einem Spieler die Sorge, mit dem Grundangriff „leerzulaufen“. Für das Balancing wirkt er nicht.

### Trank als Nebenaktion

- Der wirksamste Trankhebel. Er senkt den Tod je Klasse um 0,8–1,7 Punkte, wandelt 34–90 Niederlagen in Siege und schafft fast keinen neuen Tod (1 Paar). *Präzisiert nach dem Gegenreview (BAL-II-02): Die Spielerpolitik rechnete den Trank auch als Nebenaktion mit einem verlorenen Zug. Korrigiert steigt die Siegquote der Kampfmatrix unter diesem Hebel von 52,8 % (Produkt) auf 64,2 % statt auf 55,7 %.*
- Am stärksten wirkt er gegen den überlegenen Geist und gegen den einzelnen Banditen, also überall dort, wo ein Zug zählt.
- Gegen Elite (`d3_elite`, gleichstufig, zwei Tränke, L5/12/18 gepoolt) sinkt der Tod von 3,7 % auf 1,0 %, der Verlust von 39 % auf 29 %. Ein Elitegegner wird so ein lösbares Duell.
- Das Muster ist im Trace zu sehen: „Trank + Flammenlanze“ in einem Zug macht aus einem Tod einen Sieg mit 18 HP.

### Relative Heilung (25 % der max. HP)

- Etwa halb so wirksam wie der Trank als Nebenaktion: Tod 0 bis −0,5 Punkte, 17–38 Siege mehr.
- Sie erzeugt aber vereinzelt neue Tode (3–5 Paare). Ein größerer Trank verlängert manchmal einen verlorenen Kampf. Das ist derselbe Effekt wie beim „Trank 45“ aus Runde I.
- In Ketten sterben Krieger mit relativer Heilung häufiger (Tod +4/−1 Paare).
- Der Wert des Tranks wächst mit dem Level, wie gewünscht. Der Spieler trinkt in diesen Kämpfen aber selten (0,04–0,15 Tränke je Kampf), weil `tactical` vorher gewinnt oder flieht.

### Quadratische Levelskalierung

Nach Level, alle Klassen gepoolt:

| Level | Produkt | scale_q3 |
|---|---|---|
| 3 | 5,7/26,7 | 6,0/27,1 |
| 8 | 13,2/53,6 | 12,3/60,6 |
| 12 | 13,0/54,8 | 14,3/65,2 |
| 16 | 11,9/54,3 | 16,0/75,1 |

Levelabstände (`d2_gap`): einzelne Gegner von −3 bis +5 um L5/12/18, 30 gepaarte Seeds, 10 800 Kämpfe. `Tod/Verlust %`, alle Klassen gepoolt:

| Fall · Level | Produkt +0 | +3 | +5 | scale_q3 +0 | +3 | +5 |
|---|---|---|---|---|---|---|
| Goblin · L12 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 2/67 |
| Goblin · L18 | 0/0 | 0/0 | 0/0 | 0/0 | 6/47 | 0/67 |
| Geist · L18 | 0/0 | 0/0 | 0/4 | 0/0 | 6/67 | 9/94 |
| 3 Goblins · L18 | 29/100 | 26/100 | 26/100 | 26/100 | 41/100 | 47/100 |
| Wolf · alle | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 |

**Gesichert:**
- **Im Produkt ist ein einzelner Gegner mit +5 Level auf L12/18 bedeutungslos.** Das bestätigt den Befund aus Runde I mit korrigierter Politik.
- Die leichte quadratische Kurve macht +3 und +5 wieder spürbar: Ein Goblin oder Geist +5 auf L18 kostet 67–94 % Verlust.
- Bei Gruppen auf L18 trennt sie den Levelabstand wieder: 26 → 47 % Tod von +0 nach +5, im Produkt 26–29 % flach.
- Der Preis: Gleichstufige Kämpfe auf E werden spürbar schwerer. Verlust auf L16 steigt von 54 % auf 75 %, gegen gleichstufige Elite auf L18 von 52 % auf 75 %, gegen Bosse auf L18 Tod von 2 % auf 12 %.
- L3 bleibt unverändert, schwache Einzelgegner unter dem PC-Level ebenfalls (−3: überall 0 %).
- **Ganzzahlklippe:** Drei Goblins mit −3 auf L18, also Goblins L15, kippen von 1/12 auf 30/100. Die Mehr-HP verlangen dort einen Treffer mehr je Goblin. Jede Kurvenänderung verschiebt solche Klippen an andere Stellen.

**Hypothese:** Ein Koeffizient 0,003 ist für gleichstufige E-Kämpfe zu stark, wenn die PC-Seite linear bleibt, wie vorgegeben. Eine schwächere Krümmung (0,0015) oder eine Krümmung erst ab der Ranggrenze (g ≥ 14) wäre der nächste Schritt. Beides ist nicht gemessen. Für den Ausblick auf C (L30+) wächst die Krümmung weiter: g = 29 ergibt +2,5 auf 6,8, also +37 %. Das muss vor einer Entscheidung mit Blick auf C neu gerechnet werden.

### NPC-Signaturen nach Art (`d7_signature`)

Aufbau:
- Ein Bandit und ein trainierter Wächter, jeweils auf PC-Level, einzeln und zu zweit.
- L5/8/9/12, Produkt gegen „Bandit erst ab L10“.
- 40 gepaarte Seeds, 3 840 Kämpfe.

| Fall · Level | Produkt | sig_bandit |
|---|---|---|
| 1 Bandit · L5 | 16/49 | 2/9 |
| 1 Bandit · L8 | 12/44 | 2/5 |
| 1 Bandit · L9 | 13/43 | 1/3 |
| 1 Bandit · L12 | 8/36 | 8/36 |
| 2 Banditen · L5 | 41/80 | 31/73 |
| 2 Banditen · L8 | 42/82 | 32/72 |
| 1 Wächter · L5–12 | 3–8/63–66 | unverändert |
| 2 Wächter · L5–12 | 42–47/100 | unverändert |

**Gesichert:**
- Die Signatur macht den einzelnen gleichstufigen Banditen von „harmlos“ (2–9 % Verlust) zu „jeder Zweite verliert“.
- Der Hebel wirkt gezielt. Der trainierte Wächter bleibt die harte Kontrolle mit 63–66 % Verlust allein; der Bandit ab L10 bleibt wie im Produkt.
- Das deckt sich mit dem Review: nicht abschaffen, sondern nach Erfahrung und Art unterscheiden.
- Zwei Banditen bleiben auch ohne Signatur gefährlich (72–79 % Verlust). Das ist die Gruppengröße, nicht die Technik.

**Offen:** Die Schwelle 10 ist eine Setzung. Die Vorlage „bandit“ ist im Inhalt als `trained` markiert. Ob der gewöhnliche Straßenräuber erzählerisch trainiert ist, ist eine Designfrage.

### Regionale Straßenbanditen

- Im Einzelkampf wirkungslos: Dort wird das Level vorgegeben.
- Wirkung nur in der Laufbahn, siehe [03](03_KOMBINATION_UND_LAUFBAHN.md).

### Krieger: Guard als Nebenaktion (`d4_warrior`)

Aufbau:
- Vier Kits aus seinem eigenen Fähigkeitenpool, L5/12/18, mit und ohne Guard als Nebenaktion.
- Magier und Schurke als Referenz.
- 7 560 Kämpfe.

| Kit | Produkt | guard_minor |
|---|---|---|
| Cleave + Guard | 18/73 | 17/68 |
| Heavy Slash + Guard | 22/84 | 20/70 |
| Charge + Guard | 26/75 | 24/63 |
| Cleave + Charge (ohne Guard) | 22/60 | 22/60 |
| Magier-Referenz | 15/41 | 15/41 |
| Schurken-Referenz | 4/62 | 4/62 |

| Situation | Heavy+Guard Produkt | guard_minor | Charge+Guard Produkt | guard_minor |
|---|---|---|---|---|
| 3 Goblins | 14/100 | 2/77 | 13/100 | 8/79 |
| 4 Wölfe | 36/81 | 33/74 | 39/67 | 29/56 |
| 2 Banditen | 66/99 | 62/90 | 71/100 | 69/97 |
| Oger | 0/67 | 0/7 | 1/50 | 0/0 |
| Geist +5 | 4/40 | 4/40 | 17/31 | 17/31 |
| 2 Geister | 28/100 | 28/100 | 19/77 | 19/77 |
| 2 Heckenmagier | 8/100 | 8/100 | 24/100 | 24/100 |

**Gesichert:**
- Guard als Nebenaktion ist der stärkste Einzelhebel für den Krieger. In der Kampfmatrix: Verlust 57 → 48 %, 204 Siege mehr, keiner weniger.
- Gegen physische Gegner wird er spürbar besser:
  - Der Oger wird von „Flucht“ zu „Sieg“ (67 → 7 % bzw. 50 → 0 % Verlust).
  - Drei Goblins mit Heavy Slash: 100 → 77 % Verlust.
- **Gegen magische Gegner ändert sich nichts.** Guard gibt DEF, nicht MDEF. Gegen Geister und Heckenmagier hilft nur Reichweite: Charge senkt den Tod gegen zwei Geister von 28 auf 19 %.
- Das Review wollte ausdrücklich keine MDEF-Erhöhung. Diese Lücke bleibt deshalb sichtbar und ist eine Designentscheidung, siehe [04](04_EMPFEHLUNGEN.md).
- Der Krieger verbraucht damit mehr STA (+9,8 je Kampf), bleibt aber ohne Engpass.

**Grenze:** Mit Guard als Nebenaktion ist ein Angriff plus Guard in jedem Zug möglich. Das ist eine dauerhafte Verteidigungshaltung. Ob sich das gut anfühlt oder Guard zur Pflicht macht, ist eine Spielgefühlfrage, die die Simulation nicht beantwortet.

## Ressourcen über Ketten (`d5_chain`)

Fünf Kämpfe gegen zwei Goblins bzw. zwei Wölfe in Folge, ohne Rast, ein Trank. L3/8/14, 2 160 Ketten.

| Klasse · Kette | Produkt: Tod % / Kämpfe gewonnen | basic3 | potion_minor | potion_pct |
|---|---|---|---|---|
| Krieger · Goblins | 32/1,31 | 32/1,31 | 26/1,33 | 32/1,31 |
| Krieger · Wölfe | 17/4,26 | 17/4,26 | 14/4,39 | 20/4,34 |
| Magier · Goblins | 81/1,60 | 81/1,60 | 86/1,62 | 81/1,60 |
| Schurke · Goblins | 40/1,33 | 40/1,33 | 40/1,33 | 40/1,33 |
| Magier, Schurke · Wölfe | 0/5,0 | unverändert | | |

**Gesichert:**
- In einer Kette ohne Rast bindet HP. Gegen zwei gleichstufige Goblins schafft keine Klasse mehr als zwei Kämpfe.
- MP und STA enden deutlich über null. Der Magier endet mit etwa 110 MP, weil er vorher stirbt.
- Keiner der Ressourcenhebel ändert das wesentlich.
- **Grenze:** Die Kette erzwingt jeden Kampf. Ein Spieler würde nach dem ersten oder zweiten rasten. Das ist ein Stresstest der Ressourcen, kein Spielverlauf.

## Herausforderung im frühen F

- Die gleichstufigen Einzelgegner auf L1–3 bleiben sicher; das war gewünscht.
- Der Hebel `groups_early` vergrößert die Jagdgruppen der häufigsten frühen Körperpläne:
  - Raptor: die Schieferkrähe ist mit großem Abstand die häufigste frühe Jagdbeute;
  - Arthropode;
  - Aquatisch.
- Er wirkt nur in der Laufbahn, siehe [03](03_KOMBINATION_UND_LAUFBAHN.md).
- Ein Befund dort ist größer als dieser Hebel: Schon die **Gruppenregel des Produkts selbst** erhöht die Tode je Lauf gegenüber der Laborquote früherer Runden um rund die Hälfte. Den dauerhaften Tod ändert sie kaum ([03](03_KOMBINATION_UND_LAUFBAHN.md#jagdgruppen-nach-produktregel)).
