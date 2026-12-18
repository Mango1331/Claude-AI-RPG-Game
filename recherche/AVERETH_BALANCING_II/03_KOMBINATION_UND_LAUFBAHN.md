# 03 · Kombination und Laufbahn

[Zurück zur Übersicht](README.md)

## Rahmen

Zwei Kombinationen aus den Hebeln von [02](02_HEBEL.md):

| Kombination | Enthält | Gedanke |
|---|---|---|
| **A** (`combo_a`) | `basic3`, `potion_minor`, `guard_minor`, `sig_bandit`, `road_region` | nur Hebel, die einzeln keine Kampfzelle schwerer machen |
| **B** (`combo_b`) | A + `scale_q3` + `groups_early` | dazu die beiden Hebel, die Herausforderung zurückbringen sollen |

Weitere Festlegungen:
- Baseline ist das Produkt A0 .314 mit der korrigierten Spielerpolitik `tactical`.
- Alle Varianten einer Reihe laufen auf denselben Seeds. „Paare +/−“ zählt Läufe, die nur in der Variante (+) bzw. nur im Produkt (−) das Ereignis hatten.
- Kritische Treffer, Trefferchancen, Schadensstreuung, Elite- und Bosswerte und die PC-Seite bleiben unverändert.

## Kampfmatrix (`d1_levers`)

Gleicher Aufbau wie in [02](02_HEBEL.md), Abschnitt Kampfmatrix: drei Klassen, L3/8/12/16, Flächen- und Einzelkit, neun Situationen, 30 Seeds. `Tod/Verlust %`.

| Klasse | Produkt | A | Tod: Paare +/− | Sieg: Paare +/− | B | Tod: Paare +/− | Sieg: Paare +/− |
|---|---|---|---|---|---|---|---|
| Krieger | 16,3/57,4 | **11,9/44,1** | +17/−113 | +288/−0 | 13,9/57,4 | +71/−122 | +173/−172 |
| Magier | 11,6/21,4 | 10,4/19,5 | +0/−27 | +41/−0 | 13,1/27,3 | +64/−32 | +7/−133 |
| Schurke | 5,0/63,2 | 3,9/57,5 | +0/−23 | +122/−0 | 4,4/71,1 | +18/−30 | +61/−232 |

Nach Situation, alle Klassen und Level gepoolt:

| Situation | Produkt | A | B |
|---|---|---|---|
| 1 Bandit | 6/24 | **1/11** | 1/11 |
| 2 Banditen | 45/87 | 38/77 | 38/77 |
| 2 Goblins | 0/14 | 0/9 | 2/27 |
| 3 Goblins | 20/76 | 18/73 | 23/79 |
| Wächter (Signaturkontrolle) | 3/49 | 3/43 | 3/43 |
| Oger | 0/51 | **0/37** | 1/48 |
| Geist +5 | 6/33 | 3/26 | 6/71 |
| 2 Geister | 12/68 | 10/65 | 10/79 |
| 4 Wölfe | 6/25 | 6/24 | 11/33 |

**Gelesen:**
- **A wirkt fast nur in eine Richtung.** Je Klasse stehen höchstens 17 Tode, die nur unter A eintreten, gegen 23 bis 113, die nur im Produkt eintreten. Kein Kampf, den das Produkt gewinnt, geht unter A verloren (Sieg: Paare +x/−0).
- Die Wirkungen der Einzelhebel addieren sich weitgehend. Der Krieger gewinnt unter A 288 Kämpfe mehr; einzeln waren es 204 durch `guard_minor` und 73 durch `potion_minor`.
- **B macht E-Kämpfe schwerer, nicht frühe F-Kämpfe.** Die zusätzlichen Verluste stammen aus `scale_q3` (Geist +5: 26 % → 71 % Verlust, 2 Goblins 9 % → 27 %). `groups_early` wirkt nur in der Laufbahn.
- Zwei Banditen bleiben unter beiden Kombinationen die schwerste gleichstufige Situation (77 % Verlust).

## Elite und Boss (`d3_elite`)

Gleichstufig, Einzelkit, zwei Tränke, alle Klassen gepoolt, 270 Kämpfe je Zelle. Elite- und Bosswerte selbst sind unverändert. `Tod/Verlust %`.

| Gegner · Level | Produkt | `potion_minor` | A | B |
|---|---|---|---|---|
| Normal · L5 | 0,7/9,3 | 0,0/1,1 | 0,0/1,1 | 0,4/4,4 |
| Normal · L12 | 0,0/22,2 | 0,0/21,9 | 0,0/11,1 | 0,0/20,4 |
| Normal · L18 | 0,4/22,2 | 0,4/22,2 | 0,0/11,1 | 0,0/22,2 |
| Elite · L5 | 0,4/22,6 | 0,4/22,2 | 0,7/22,2 | 0,4/23,0 |
| Elite · L12 | 6,7/43,3 | 1,1/28,1 | **1,5/28,1** | 5,2/55,2 |
| Elite · L18 | 4,1/52,2 | 1,5/36,3 | **1,5/36,3** | 3,0/70,7 |
| Boss · L5 | 11,1/55,9 | 10,4/48,9 | 10,4/48,9 | 9,6/54,8 |
| Boss · L12 | 6,7/88,1 | 5,6/74,4 | 5,6/74,4 | 3,7/77,8 |
| Boss · L18 | 1,9/88,9 | 1,9/85,6 | 1,9/76,7 | 3,7/89,3 |

**Gelesen:**
- Unter A wird die gleichstufige Elite auf E ein lösbares Duell: Tod 4–7 % → 1,5 %, Verlust 43–52 % → 28–36 %. Den größten Teil trägt der Trank als Nebenaktion.
- Der Boss bleibt unter A ein Gegner, dem man ausweicht (Verlust 49–77 %). Das ist ohne Änderung an Bosswerten gewollt.
- Unter B ist die Elite auf L18 schwerer als im Produkt (Verlust 71 % statt 52 %). Die quadratische Kurve wirkt auf Elite und Boss mit, denn sie skalieren über dieselbe Kreaturformel.

## Laufbahnen F→E (`d6_career`)

Aufbau:
- Ab L1 in Glassmere, Strategie `sofortkaeufer`, nur Gildenjagden, bis Rang E oder höchstens 40 Aufträge.
- Jagdgruppen nach der Gruppenregel des Produkts (`quarry.js` huntGroupSize). Runde I und c2 nutzten die Laborquote, siehe [unten](#jagdgruppen-nach-produktregel).
- Jede PULSE-Gefahr wird gekämpft (Stressannahme wie in Runde I; „judge“ wich in c2 nie aus, siehe [01](01_SIMULATIONSKORREKTUREN.md#pulse-wahl-statt-erzwungener-kampf)).
- 64 Seeds je Klasse, je einmal mit dauerhaftem Tod (`end`) und mit Rücksprung (`reload`). 3 456 Laufbahnen.

| Variante | Dauerhafter Tod W/M/S | gepoolt | Paare +/− | Tode je Lauf mit Rücksprung W/M/S |
|---|---|---|---|---|
| Produkt | 25/25/8 % | 19 % | | 0,42/0,33/0,09 |
| `potion_minor` | 22/23/8 % | 18 % | +0/−3 | 0,36/0,31/0,09 |
| `scale_q3` | 27/28/9 % | 21 % | +9/−5 | 0,34/0,41/0,12 |
| `sig_bandit` | 20/22/8 % | 17 % | +0/−5 | 0,38/0,30/0,09 |
| `road_region` | 20/23/8 % | 17 % | +0/−4 | 0,36/0,33/0,09 |
| `guard_minor` | 19/25/8 % | 17 % | +2/−6 | 0,30/0,33/0,09 |
| `groups_early` | 30/30/14 % | 24 % | +11/−1 | 0,45/0,42/0,17 |
| **A** | **12/20/8 %** | **14 %** | **+1/−12** | **0,19/0,30/0,09** |
| B | 16/27/16 % | 19 % | +14/−14 | 0,25/0,42/0,22 |

Weitere Kennzahlen, mit Rücksprung:
- Alle Varianten erreichen im Mittel L15,5–15,7 nach im Median 6,2 Tagen. Kein Hebel verlangsamt die Laufbahn messbar.
- E erreicht mit dauerhaftem Tod: Produkt 81 %, A 87 %, B 82 %.

**Gelesen:**
- **Kein Einzelhebel ist allein belastbar.** Bei 192 Läufen sind −3 bis −6 Paare im Rauschen.
- **A ist es:** +1/−12 diskordante Paare (Vorzeichentest p ≈ 0,003). Der Krieger halbiert seinen dauerhaften Tod von 25 % auf 12 %, seine Tode je Lauf von 0,42 auf 0,19.
- Magier und Schurke ändern sich unter A kaum. Ihre Tode liegen an Gegnern, die A nicht berührt, siehe Todesursachen.
- **`groups_early` hebt den frühen Tod wie gewollt** (+11/−1 Paare). Die Zusatztode stammen aber fast nur von Aquatischen Gruppen am Jagdort, nicht von breiterem Druck.
- **B gleicht A wieder aus** (gepoolt 19 % wie das Produkt), verschiebt die Last aber: weniger Krieger, mehr Magier und Schurke.

### Todesursachen

Alle Tode mit Rücksprung, je Variante 192 Läufe:

| Variante | Tode | am Jagdort | auf der Straße | davon Banditen | Goblins | Aquatisch |
|---|---|---|---|---|---|---|
| Produkt | 54 | 24 | 30 | 30 | 10 | 2 |
| `sig_bandit` | 49 | 25 | 24 | 24 | 11 | 2 |
| `road_region` | 50 | 28 | 22 | 22 | 12 | 2 |
| `guard_minor` | 46 | 20 | 26 | 26 | 10 | 0 |
| `groups_early` | 67 | 34 | 33 | 33 | 10 | 12 |
| A | 37 | 20 | 17 | 17 | 12 | 0 |
| B | 57 | 38 | 19 | 18 | 15 | 13 |

Nach Stufe des PC beim Kampf, Tode/Kämpfe:

| Variante | L1–4 | L5–9 | L10+ |
|---|---|---|---|
| Produkt | 26/715 | 23/878 | 5/854 |
| `groups_early` | 32/717 | 30/865 | 5/854 |
| A | 20/710 | 13/853 | 4/853 |
| B | 32/730 | 20/879 | 5/851 |

**Gelesen:**
- **Banditen auf der Straße sind die größte Todesursache** im Produkt: 30 von 54. Jeder Straßentod ist ein Banditentod. *Präzisiert nach dem Gegenreview (BAL-II-01): 21 dieser 30 Tode fallen auf Wegen zu Laborersatzaufträgen; auf echten Gildenjagden sterben 18 am Jagdort und 9 auf der Straße.*
- `sig_bandit` und `road_region` greifen dieselbe Ursache von zwei Seiten an: die Signatur auf L5–9 und überlegene Banditen gegen frühe PCs. A halbiert die Banditentode (30 → 17).
- Am Jagdort ändert A wenig (24 → 20). Hier töten Goblingruppen, gegen die keiner der Hebel wirkt.
- Ab L10 ist die Laufbahn praktisch sicher (unter 1 % je Kampf). Das Risiko liegt in F.
- B verlagert Tode von der Straße an den Jagdort und nach vorn in L1–4. Das ist das Ziel von `groups_early`; die Verteilung (Aquatisch) ist es nicht.

### Auftragsrisiko nach Fenster

Gildenjagden mit Rücksprung, nach Untergrenze des Fensters minus Stufe bei Versuchsbeginn. Zum Vergleich Runde I und c2 aus [01](01_SIMULATIONSKORREKTUREN.md#bal-i-03-ausgangslevel-und-auftragsrisiko).

| Fenster − Level | Runde I wie berichtet | Runde I, Start | c2 `tactical` (Laborquote) | d6 Produkt (Gruppenregel) | d6 A | d6 B |
|---|---|---|---|---|---|---|
| ≤ 0 | 0 % | 0 % | 0 % (0/477) | 2 % (11/673) | 1 % (7/659) | 1 % (5/661) |
| +1 bis +3 | 23 % | 15 % | 1 % (2/194) | 3 % (6/224) | 2 % (5/215) | 6 % (14/236) |
| +4 bis +6 | 69 % | 36 % | 15 % (10/67) | 9 % (10/107) | 5 % (5/99) | 9 % (11/129) |

**Gelesen:**
- Der Gradient bleibt monoton, ist aber flach. Ein Fenster +4 bis +6 kostet etwa jeden zehnten Versuch, nicht sieben von zehn.
- Mit der Gruppenregel des Produkts tauchen erstmals Tode in Aufträgen auf dem eigenen Level auf (2 %). Ursache sind größere Gruppen; die Straße zählt hier mit.
- B macht vor allem Fenster +1 bis +3 gefährlicher (3 % → 6 %). Das ist die Herausforderung im frühen F, die das Mandat wollte, in kleiner Dosis.

## Jagdgruppen nach Produktregel

Runde I und c2 haben die Zahl der Jagdgegner mit einer Laborquote gezogen: 1 bis min(3, verbleibende Abschüsse). Das Produkt würfelt die Gruppe nach Körperplan (`monsters.hunt_groups`). `d8_groups_bridge` stellt beide Regeln auf denselben Seeds gegenüber (Aufbau wie d6, Produktinhalte, 64 Seeds je Klasse).

| Klasse | Dauerhafter Tod, Quote | Gruppenregel | Paare (nur Gruppe/nur Quote) | Tode je Lauf mit Rücksprung, Quote | Gruppenregel |
|---|---|---|---|---|---|
| Krieger | 22 % | 19 % | 4/6 | 0,34 | 0,38 |
| Magier | 14 % | 22 % | 5/0 | 0,17 | 0,36 |
| Schurke | 16 % | 16 % | 4/4 | 0,19 | 0,28 |
| gepoolt | 17 % | 19 % | 13/10 | 0,23 | 0,34 |

**Gelesen:**
- Die Gruppenregel erhöht die Tode je Lauf um rund die Hälfte (0,23 → 0,34). Die Gildentode je 100 Versuche steigen beim Magier von 1,8 auf 5,0, beim Schurken von 1,4 auf 3,8.
- Der dauerhafte Tod ändert sich gepoolt kaum (17 % → 19 %, 13/10 Paare).
- **Streuung zwischen Seedsätzen:** Der Gruppenarm von d8 und das Produkt von d6 haben denselben Aufbau auf verschiedenen Seeds. Sie ergeben Krieger 19 % gegen 25 %, Magier 22 % gegen 25 %, Schurke 16 % gegen 8 %. Bei 64 Läufen je Klasse sind Unterschiede um 10 Punkte also noch Rauschen. Klassenvergleiche brauchen beide Seedsätze zusammen (128 Läufe).
- Zusammen: dauerhafter Tod auf dem Weg nach E mit Produktregel und vernünftigem Spieler bei **Krieger 22 %, Magier 23 %, Schurke 12 %**.
- Die niedrigen c2-Werte (Magier 4 %) waren zum Teil Glück einer kleinen Stichprobe (24 Seeds), nicht die Laborquote.

## Vergleich mit Runde I

| Kennzahl | Runde I | Runde II, Produkt korrigiert gemessen | Runde II, Kombination A |
|---|---|---|---|
| Dauerhafter Tod F→E, Krieger / Magier / Schurke | 54 / 29 / 31 % | 22 / 23 / 12 % (128 Läufe je Klasse) | 12 / 20 / 8 % (64 Läufe) |
| Auftragsrisiko Fenster +4 bis +6 | 69 % | 9 % | 5 % |
| Auftragsrisiko Fenster +1 bis +3 | 23 % | 3 % | 2 % |
| Kampfmatrix, Tod Krieger / Magier / Schurke | 35 / 21 / 25 % (Heuristik, c1) | 16 / 13 / 6 % (c1) | 12 / 10 / 4 % (d1) |
| 1 Bandit gleichstufig L5–9, Verlust | 42 % (L6) | 43–49 % (d7) | 3–9 % (d7, `sig_bandit`) |
| Elite gleichstufig L12/L18, Tod/Verlust | – | 7/43 und 4/52 % | 1,5/28 und 1,5/36 % |

**Gelesen:**
- Der größte Teil der Härte aus Runde I war Messung: Spielweise (BAL-I-01/02) und Einsortierung nach dem Level danach (BAL-I-03).
- Der Abstand zwischen den Klassen hat sich gedreht. Der Schurke ist der sicherste Weg nach E; Krieger und Magier liegen gleichauf.
- Die kleinen Hebel von A bewegen danach noch einmal etwa ein Viertel des verbleibenden Risikos (19 % → 14 % gepoolt), konzentriert beim Krieger und bei Banditen.
