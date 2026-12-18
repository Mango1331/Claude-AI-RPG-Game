# Balancing III · 01 Kritische Treffer und Hinterhalt

[← Übersicht](README.md) · Reihen x1, x2, x3 · alle Zahlen sind Engine-Ergebnisse auf gepaarten Seeds, sofern nicht anders markiert

## Ausgangslage im Produkt

- Angriffe treffen immer. Der Schaden schwankt je Schlag zwischen 0,9 und 1,1.
- Einen kritischen Treffer gibt es nur in einer Lage: bei einem echten Hinterhalt (Core #24). Der Eröffnungsschlag gegen ahnungslose Gegner kritet dann sicher mit ×1,5 (`rules.crit.multiplier`). Das gilt für ihn und für Gegner gleich.
- Es gibt keine Kritchance aus Attributen, Waffen, Fertigkeiten oder Ausrüstung.

## Die Laborregel

`src/lab_combat.js` liest `rules.lab_rules.crit` und rechnet im echten Schlagpfad von `combat.js`. Ohne den Schlüssel verhält sich der Kampf exakt wie im Produkt. Geprüft ist das an 6 480 Kämpfen aus Balancing II: 0 abweichende Zeilen.

| Baustein | Bedeutung | Beispiel |
|---|---|---|
| `chance` | flache Grundchance; macht einen Schlag erst kritfähig | Dolch 10 %, Feuerlanze 10 % |
| `pp` | additive Prozentpunkte, nur auf einen kritfähigen Schlag | Schurken-Passiv +10 pp |
| `rel` | relativer Aufschlag auf die Summe | Präzisionsfertigkeiten +25 % |
| `mult_add` | addiert sich zum Multiplikator 1,5 | Kriegerpassiv +0,75 → ×2,25 |
| `enables` | macht kritfähig ohne eigene Chance | – |
| Filter `when` / `target` | Seite, Klasse, Vorlage, Art, Waffe, Fertigkeit, Schadensart, Fläche, Level, Ausrüstung, Passiv | nur Einzelziel, nur ab L8 |

**Formel:**
- Chance = (Σ`chance` + Σ`pp`) × (1 + Σ`rel`/100).
- Multiplikator = 1,5 + Σ`mult_add`.
- Ein Schlag ohne Quelle mit `chance` oder `enables` kritet nie. Ein Passiv mit +pp allein macht also nicht jeden Angriff kritfähig.

**Würfel:** Der Krit-Wurf nutzt die gleiche Zufallszahl wie der Schadensschlag, aber mit einem eigenen Salz. Die Würfelfolge des Kampfs verschiebt sich dadurch nicht. Varianten bleiben gepaart vergleichbar. Das ist eine Laborabkürzung; im Produkt wäre ein eigener Wurf nach Core #9 nötig.

**Vorschau:** Die Schadensvorschau des HUD und der Spielerpolitik zeigt den Erwartungswert (Chance × Multiplikator) und die Chance selbst.

## K1: Klassenidentität

| Klasse | Quelle | Wert | effektiv |
|---|---|---|---|
| Krieger | Nahkampfwaffe, nur Einzelziel | 5 % | selten, aber schwer |
| | Heavy Slash / Power Strike | +5 % | |
| | Passiv „brutal“ | Multiplikator +0,75 | ×2,25 |
| Schurke | Dolch (Präzisionswaffe), nur Einzelziel | 10 % | häufig, präzise |
| | Passiv „Präzision“ | +10 pp | |
| | Fertigkeiten mit Tag Precision | +25 % relativ | 20 % (Dolch), 25 % (Präzision) ×1,5 |
| Magier | Feuerlanze | 10 % | ausgewählte Zauber |
| | Arkanes Geschoss (steht für einen Blitz) | 20 % | (in keinem Laborkit) |
| alle | Flächenangriffe | nie | |
| Gegner | keine eigenen Krits | – | Hinterhalt wie Produkt |

## x1: Krit-Matrix (77 760 Kämpfe, d1-Aufbau, Flächenkit)

Pro Variante 6 480 Kämpfe. Spalten:
- **Sieg/Flucht/Tod:** Anteile in %.
- **+/−:** gepaarte Siege, gewonnen/verloren gegen das Produkt.
- **Tode neu/gerettet:** gepaarte Tode, die neu entstehen bzw. verschwinden.
- **Schläge/Kill:** seine Schläge pro getötetem Gegner.

| Variante | Sieg/Flucht/Tod | +/− | Tode neu/gerettet | Krit-% seiner Treffer | Schaden/Treffer Ø · p90 · max | Schläge/Kill |
|---|---|---|---|---|---|---|
| Produkt | 52,8/36,2/11,0 | – | – | 0 | 47,9 · 75 · 119 | 2,66 |
| flach 10 % (alle Einzelziel) | 53,7/35,4/11,0 | 59/3 | 18/19 | 5,8 | 49,3 · 79 · 179 | 2,63 |
| **K1 Klassenidentität** | 55,1/34,2/10,7 | 152/3 | 30/47 | 6,9 | 49,9 · 81 · 179 | 2,60 |
| K1 halbe Chancen | 53,7/35,4/11,0 | 56/0 | 13/14 | 3,3 | 48,9 · 78 · 179 | 2,64 |
| K1 doppelte Chancen | 58,3/31,5/10,2 | 359/3 | 61/110 | 14,1 | 52,2 · 88 · 179 | 2,54 |
| K1 + Flächenkrits | 55,5/34,0/10,5 | 177/3 | 27/58 | 12,5 | 51,3 · 84 · 179 | 2,56 |
| Schurken-Build (+15 pp, +0,25) | 56,3/32,6/11,2 | 223/0 | 33/21 | 6,0 | 49,6 · 81 · 125 | 2,64 |
| Krieger schwer (5/10 % ×3,0) | 54,3/35,1/10,6 | 97/0 | 16/40 | 1,4 | 49,2 · 79 · **231** | 2,63 |
| Gegnerkrits (Auswahl) | 51,3/36,9/11,8 | 0/98 | 57/5 | 0 | 48,1 · 76 · 119 | 2,63 |
| K1 + Gegnerkrits | 53,5/34,9/11,6 | 127/82 | 83/41 | 6,9 | 50,1 · 82 · 179 | 2,57 |
| Kombination A (B-II) | 68,8/24,8/6,5 | 1 037/2 | 45/338 | 0 | 48,0 · 75 · 119 | 2,89 |
| A + K1 | 70,8/23,1/6,1 | 1 167/2 | 59/376 | 7,3 | 50,1 · 81 · 179 | 2,83 |

**Je Klasse, Siege in %:**

| Klasse | Produkt | K1 | doppelt | Build/schwer | Krit-% seiner Treffer (K1) |
|---|---|---|---|---|---|
| Krieger | 44,1 | 47,2 (+66) | 50,9 | schwer: 48,6 (+97), Spitzenschlag 231 | 4,4 |
| Schurke | 36,2 | 39,7 (+75) | 44,7 | Build: 46,6 (+223) | 11,3 |
| Magier | 78,1 | 78,5 (+11/−3) | 79,4 | – | 5,9 |

**Befunde:**
- **K1 hilft dem Krieger und dem Schurken, kaum dem Magier.** Der Magier gewinnt die Lagen, in denen ein Krit etwas entscheiden könnte, schon ohne ihn.
- **Krits sind ein kleiner, sauberer Hebel.** K1 bringt +2,3 Punkte Siege und fast nur Gewinne (152 zu 3). Die Tode sinken leicht (30 neu, 47 gerettet).
- **Kombination mit A:** K1 legt etwa 130 Siege auf A drauf, nahezu additiv.
- **Flächenkits verdünnen die Krit-Rate.** Ohne Flächenkrits kritet der Schurke im Flächenkit nur auf 11 % seiner Treffer statt 25 %. Flächenkrits bringen zusätzlich 25 Siege und ein gleichmäßigeres Bild. Dafür verwischen sie die Identität „Einzelziel = Präzision“.
- **Die flache Variante ist schwächer und gleichförmig.** 10 % für alle Einzelzielangriffe bringt nur 59 Siege. Sie gibt keiner Klasse ein Profil.
- **Der schwere Krieger erzeugt die größten Spitzen.** Max 231, p95 der größten Aktion 173, bei nur 1,4 % Krit-Rate. Das trifft das Ziel „selten, aber heftig“. Die Spitze wirkt im Kampfverlauf kaum stärker als K1.
- **Gegnerkrits ohne Ausgleich sind reine Härte:** 98 Siege weniger, 57 neue Tode. Mit K1 heben sie sich ungefähr auf (127 zu 82). Die Tode verschieben sich aber nach oben (83 neu, 41 gerettet). Gegnerkrits erhöhen also die Streuung, nicht nur den Schwierigkeitsgrad.

**Schnelle Kills:**
- Schläge pro Kill sinken von 2,66 (Produkt) auf 2,60 (K1) und 2,54 (doppelt).
- Der Anteil der Kills mit einem einzigen Schlag aus vollen HP steigt von 12,6 auf 13,0 bzw. 14,1 %.
- Siege bis Ende Runde 2 steigen von 5,3 auf 6,7 bzw. 7,8 %.
- Krits machen Kämpfe also nicht kurz. Sie entscheiden knappe Kämpfe.

## x3: Normale Gegner, Elite und Boss (38 880 Kämpfe, Einzelzielkit, zwei Tränke)

Ein Gegner allein auf seinem Level und 3 darunter; L5/12/18; drei Klassen.

| Variante | normal | Elite | Boss | Krit-% | Gegner: größter Treffer Ø · p95 |
|---|---|---|---|---|---|
| Produkt | 89,0/10,9/0,1 | 72,7/25,7/1,6 | 41,5/54,2/4,3 | 0 | 44,0 · 82 (Elite) |
| K1 | 91,3 (+37) | 74,8 (+33) | 45,5 (+64) | 14,3 | |
| K1 doppelt | 93,4 (+71) | 76,6 (+63) | 50,1 (+138) | 28,1 | |
| Schurken-Build | 92,3 | 74,9 | 46,5 (+81) | 12,6 | |
| Krieger schwer | 89,8 | 73,5 | 43,9 | 2,5 | |
| Elite/Boss mit 15 % ×2 | 89,0 | **62,7 (−163)** | **32,4 (−148)** | 0 | 59,1 · **135** (Elite) |
| A | 96,3 | 80,9 | 55,6 | 0 | |
| A + K1 | 96,4 | 82,0 | 60,1 (+301) | 14,5 | |

**Befunde:**
- **Krits wirken am stärksten in langen Kämpfen.** Gegen den Boss bringt K1 die meisten Siege. Mit dem Einzelzielkit kritet der Schurke auf 25 % seiner Treffer und gewinnt gegen den Boss 30 → 35 %. Mit doppelten Chancen sind es 41 %, mit Build 44 %.
- **Elite- und Bosskrits sind der stärkste einzelne Gefahrenhebel dieser Reihe.**
  - Siege gegen Elite: 72,7 → 62,7 %. Tode: 1,6 → 3,8 %.
  - Der größte Treffer gegen ihn: p95 82 → 135.
  - Als Würze für besondere Gegner sind sie wirksam und klar spürbar. Als Grundregel für alle Gegner sind sie zu hart (x1).

## x2: Hinterhalt (161 280 Kämpfe, Start SHORT, eine Eröffnungsattacke)

- **Er eröffnet aus dem Hinterhalt:** Die Gegner sind ahnungslos, er ist verborgen.
- **Sie eröffnen aus dem Hinterhalt:** Er ist ahnungslos.
- **Varianten:** alle auf K1. „Seite pc“ heißt: Die Variante gilt nur für seinen Hinterhalt; der Hinterhalt der Gegner bleibt Produkt (sicher ×1,5). Referenz ist K1 mit Produkt-Hinterhalt.

| Modus (sein Hinterhalt) | Sieg/Flucht/Tod | +/− gegen K1 | Krieger · Schurke · Magier, Siege | Spitze max | größte Aktion p95 |
|---|---|---|---|---|---|
| Produkt ohne K1 | 78,0/17,4/4,6 | 0/161 | 71,7 · 69,1 · 93,3 | 179 | 240 |
| **K1, Produkt-Hinterhalt** (sicher ×1,5) | 80,8/14,9/4,3 | – | 73,7 · 74,4 · 94,3 | 179 | 240 |
| sicher, eigener Multiplikator | 83,7/13,3/3,1 | 164/0 | 82,2 · 74,4 · 94,3 | 179 | 272 |
| sicher, Multiplikator +0,5 | 87,6/10,9/1,5 | 389/0 | 86,5 · 79,2 · 97,0 | 239 | **344** (Krieger 456) |
| +50 pp auf den regulären Wurf, keine Garantie | 78,0/16,3/5,7 | 77/238 | 73,4 · 71,7 · 88,9 | 179 | 221 |
| eigener 50-%-Wurf, keine Garantie | 77,3/17,3/5,4 | 73/274 | 73,0 · 70,5 · 88,5 | 179 | 216 |
| sicher + regulärer Wurf, beide = M×M | 84,3/12,8/2,9 | 200/0 | 82,9 · 75,4 · 94,6 | **392** | 286 |
| sicher + regulärer Wurf, beide = M+(M−1) | 84,0/13,0/3,0 | 185/0 | 82,6 · 74,9 · 94,6 | 271 | 272 |
| **Produkt ×1,5 + regulärer Wurf (×1,5×M)** | 81,5/14,4/4,1 | 38/0 | 74,5 · 75,4 · 94,6 | 266 | 249 |
| dto. additiv (×(1,5+M−1)) | 81,2/14,5/4,2 | 25/0 | 74,2 · 74,9 · 94,6 | 237 | 240 |
| Produkt-Wurf + Schurken-Build | 83,5/12,3/4,3 | 153/0 | 74,5 · **81,4** · 94,6 | 266 | 249 |

**Hinterhalt der Gegner:**
- Im Produkt ist er die tödlichste einzelne Lage der Studie: 23,6/54,4/22,0.
- Gilt der Multiplikator +0,5 auch für Gegner, sind es 18,1/56,4/25,5. Das bedeutet 356 Siege weniger und 218 neue Tode.
- Verliert der Gegner-Hinterhalt seine Garantie (+50 pp statt sicher), sind es 29,8/49,5/20,7. Das bedeutet 322 Siege mehr und 115 gerettete Tode.

**Befunde:**
1. **Die Garantie ist der Kern des Hinterhalts.**
   - Beide Varianten ohne Garantie (+50 pp, eigener 50-%-Wurf) sind schlechter als das Produkt: 238 bzw. 274 Siege weniger als K1.
   - Der Magier verliert dabei sogar Leben: 6,4 statt 2,4 % Tod.
   - Nur der Schurke kommt mit 20 % Grundchance auf 70 % und bleibt nahe. Ein Hinterhalt, der nur „wahrscheinlicher“ kritet, fühlt sich nicht wie ein Hinterhalt an.
2. **„Sicher mit eigenem Multiplikator“ belohnt die falsche Klasse.**
   - Der Krieger trägt ×2,25 in den Eröffnungsschlag: 82,2 % Siege.
   - Der Schurke als eigentlicher Hinterhaltsspezialist bleibt bei 74,4 %.
   - Mit Multiplikator +0,5 wird es extrem: p95 der größten Aktion des Kriegers 456, ein Drittel der Kills mit einem Schlag.
3. **„Doppelkrit durch Multiplikation“ erzeugt die größten Spitzen der Studie** (max 392). Der additive Doppelkrit kappt sie auf 271 bei fast gleicher Wirkung.
4. **Produkt ×1,5 + regulärer Wurf trifft alle Vorgaben des Auftrags.**
   - Der Hinterhalt bleibt sicher (×1,5 wie heute).
   - Der Kritspezialist profitiert am meisten. Gegen das Produkt ohne K1: Schurke +121, Krieger +54, Magier +24 Siege.
   - Die typische größte Aktion bleibt auf Produktniveau (p95 249). Nur seltene Spitzen entstehen (max 266, additiv 237).
   - Mit Schurken-Build steigt der Schurke auf 81,4 % und überholt im Hinterhalt den Krieger.
   - Der Bonus gilt nur für den Überraschungsschlag; danach gelten die normalen Regeln.
5. **Symmetrie ist eine eigene Entscheidung.**
   - Jede Verstärkung des Hinterhalts trifft ihn umgekehrt, wenn sie auch für Gegner gilt.
   - Der Gegner-Hinterhalt ohne Garantie ist dagegen ein starker Sicherheitshebel. Er lässt den eigenen Hinterhalt unberührt, wenn die Regeln nach Seite getrennt sind.

## Zusammenfassung für die Gestaltung

- **K1 als Grundgerüst ist tragfähig:**
  - Krieger 5 % ×2,25 (Schwerschläge 10 %), Schurke 20–25 % ×1,5, Magier nur ausgewählte Zauber, Flächenangriffe ohne Krits.
  - Die Wirkung ist klein, klassenprägend und erzeugt kaum neue Tode.
  - Stellschrauben sind die Chancen (halb/doppelt messen ±200 Siege) und die Fläche.
- **Hinterhalt:** Produktgarantie behalten und den regulären Wurf obendrauf erlauben (Modus `product_roll`). Additiv, wenn Spitzen über ×2,25 vermieden werden sollen.
- **Gegnerkrits nur gezielt:** für Elite, Boss oder einzelne Arten als Würze, nicht als Grundregel. Ihr Effekt ist vor allem höhere Streuung und mehr Tode.
- **Offen bleibt:**
  - ob der Gegner-Hinterhalt seine Garantie verlieren soll (starker Sicherheitshebel);
  - ob Flächenangriffe krits bekommen;
  - ein echter Blitzzauber für den Magier (im Inhalt existiert keiner).
