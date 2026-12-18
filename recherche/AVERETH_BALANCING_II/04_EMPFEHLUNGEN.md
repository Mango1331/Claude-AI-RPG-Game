# 04 · Empfehlungen, offene Entscheidungen, Reproduktion

[Zurück zur Übersicht](README.md)

Alle Empfehlungen sind Vorschläge. **Es gibt keine Balanceentscheidung ohne Nutzerfreigabe und keine Integration in A0.** Kritische Treffer und Trefferchancen sind in dieser Runde unverändert; sie sind Thema von Balancing III.

## Wie viel kleine Anpassungen bewegen

| Hebel | Aufwand | Wirkung im Einzelkampf | Wirkung in der Laufbahn | Nebenwirkung |
|---|---|---|---|---|
| `potion_minor` Trank als Nebenaktion | eine Slotregel | Verlust −1,5 bis −4 Punkte je Klasse, Elite auf E deutlich lösbarer | klein (−3 Paare) | fast keine neuen Tode |
| `guard_minor` Guard als Nebenaktion | eine Slotregel | Krieger: Verlust 57 → 48 %, 204 Siege mehr, Oger wird lösbar | Krieger 25 → 19 % | dauerhafte Verteidigungshaltung, wirkungslos gegen Magie |
| `sig_bandit` Signatur nach Art | ein Schwellenwert | 1 Bandit L5–9: Verlust 43–49 % → 3–9 % | Banditentode 30 → 24 | Wächter unverändert, gewollt |
| `road_region` Straßenbanditen regional | eine Tabelle | – | Banditentode 30 → 22 | – |
| `basic3` Grundangriff 3 STA | zwei Inhaltswerte | keine Ergebnisänderung | keine | keine |
| `potion_pct` relative Heilung | eine Heilformel | halb so wirksam wie `potion_minor` | – | vereinzelt neue Tode |
| `scale_q3` Levelskalierung | ein Term | E-Kämpfe deutlich schwerer (L16 Verlust 54 → 75 %) | +9/−5 Paare | trifft Elite und Boss mit |
| `groups_early` größere frühe Jagdgruppen | drei Inhaltswerte | – | 19 → 24 % (+11/−1 Paare) | Last fast nur bei Aquatisch |
| **Kombination A** | die ersten fünf | Krieger Tod 16 → 12 %, kein verlorener Sieg | **19 → 14 %**, +1/−12 Paare | – |
| Kombination B | A + `scale_q3` + `groups_early` | E schwerer, F unverändert | 19 % wie Produkt | Last wandert zu Magier und Schurke |

**Kurz:** Vier kleine Regeln (Trank und Guard als Nebenaktion, Signatur nach Art, regionale Banditen) senken das Laufbahnrisiko um etwa ein Viertel. Sie halbieren das Risiko des Kriegers und die Banditentode, ohne irgendwo einen Sieg zu kosten. *Präzisiert nach dem Gegenreview: Werte mit korrigierter Spielerpolitik und getrennt nach Auftragsquelle stehen in der [Stellungnahme zum Gegenreview](04_EMPFEHLUNGEN.md#stellungnahme-zum-gegenreview-bal-ii-01-bis-08).*

## Empfehlungen

1. **Trank als Nebenaktion übernehmen** (`potion_minor`).
   - Wirksamster Trankhebel, praktisch ohne Nebenwirkung.
   - Löst das Problem aus Runde I, dass ein Trank gegen Gruppen einen Zug kostet.
   - Einmal je Zug im bestehenden Budget aus Haupt- und Nebenaktion; es braucht keine Sonderregel.
   - Vorrang vor der relativen Heilung: `potion_pct` wirkt halb so stark und verlängert manchmal verlorene Kämpfe.
2. **Guard als Nebenaktion für den Krieger erproben** (`guard_minor`).
   - Stärkster Einzelhebel für den Krieger, gezielt gegen seine Schwäche im physischen Nahkampf.
   - Vorbehalt Spielgefühl: Angriff plus Guard in jedem Zug kann Guard zur Pflicht machen. Das muss im Spiel geprüft werden, nicht in der Simulation.
3. **Signatur nach Erfahrung und Art unterscheiden** (`sig_bandit`).
   - Der gewöhnliche Straßenbandit erhält seine Signatur erst ab L10. Trainierte Wächter, Soldaten und Abenteurer bleiben bei L5.
   - Entscheidet die Banditenfrage aus Runde I an der richtigen Stelle, ohne Banditen harmlos zu machen: Zwei Banditen bleiben mit 72–79 % Verlust gefährlich.
4. **Straßenbanditen regional staffeln** (`road_region`).
   - Kleine Tabelle nach PULSE-Land, nur wo ein Ort kein eigenes Fenster hat.
   - Wirkt nur in der Laufbahn, dort aber gezielt auf die häufigste Todesursache. *Präzisiert: Diese Ursache entsteht vor allem im Laborersatz (BAL-II-01); vor einer Empfehlung auf getrennten Pfaden prüfen.*
5. **Grundangriff 3 STA ist harmlos, aber kein Balancinghebel.** Übernehmen, wenn er sich besser anfühlt; messbar ändert er nichts.
6. **Levelskalierung nicht mit 0,003 übernehmen.**
   - Die Kurve bringt die Bedeutung des Levelabstands zurück, macht aber gleichstufige E-Kämpfe und Elite deutlich schwerer, während die PC-Seite linear bleibt.
   - Nächste Schritte, nicht gemessen: 0,0015, oder Krümmung erst ab der Ranggrenze (g ≥ 14).
   - Vor einer Entscheidung für C (L30+) neu rechnen: Bei g = 29 ergibt 0,003 schon +37 %.
7. **Herausforderung im frühen F über Gruppen, aber gezielter.**
   - `groups_early` wirkt wie gewollt (+11/−1 Paare), legt die Last aber fast nur auf Aquatische Gruppen.
   - Besser: Die Produktregel für Jagdgruppen ist bereits deutlich härter als frühere Labormessungen annahmen (Tode je Lauf +50 %). Erst nach einer Entscheidung zu 1–4 ein weiterer Gruppenhebel, dann breiter verteilt.

## Offene Entscheidungen

- **Krieger gegen Magie.** Guard gibt DEF, nicht MDEF. Gegen Geister und Heckenmagier hilft dem Krieger nur Reichweite (Charge). Das Review wollte keine MDEF-Erhöhung. Ist die Lücke gewollt („keine Gleichmacherei“), oder braucht der Krieger eine Antwort, etwa eine eigene Fähigkeit?
- **Ist der Bandit „trainiert“?** Die Vorlage ist im Inhalt so markiert. `sig_bandit` setzt eine Schwelle (L10), keine neue Kategorie. Alternativ könnte die Markierung selbst fallen.
- **Guard als Dauerhaltung.** Siehe Empfehlung 2.
- **Wie viel Risiko soll F tragen?** Mit Produktregeln liegt der dauerhafte Tod auf dem Weg nach E bei 12–23 % je Klasse, mit A bei 8–20 %. Fast alle Tode fallen vor L10. Das Ziel „Risiko einschätzen lernen“ ist erfüllt, wenn der Spieler die Gefahr sieht. Ob 1 von 5 Laufbahnen enden soll, ist eine Designentscheidung.
- **Zwei Banditen.** Bleiben unter allen Hebeln die härteste gleichstufige Situation (77–87 % Verlust). Ursache ist die Gruppengröße, nicht die Technik. Ob PULSE frühe Spieler vor Banditengruppen warnen soll, ist offen.
- **Schurke als sicherster Weg nach E.** Er ist es in allen Messungen von Runde II, vor allem durch Initiative und Distanz. Kein Hebel dieser Runde zielt darauf.

## Hinweise und Grenzen

- **Streuung der Laufbahnmessung.** Zwei Seedsätze desselben Aufbaus unterscheiden sich je Klasse um bis zu 10 Punkte (64 Läufe). Klassenvergleiche auf Laufbahnebene brauchen 128 oder mehr Läufe; Variantenvergleiche sind über diskordante Paare belastbar.
- **Stressannahmen.** Jede PULSE-Gefahr wird gekämpft, nur Gildenjagden, Strategie `sofortkaeufer`. Die Ketten in `d5_chain` erzwingen jeden Kampf. Echte Spieler meiden mehr.
- **Schadensstreuung.** Die Streuung 0,9–1,1 ist unverändert. Sie ist im Produkt an einer Stelle festgelegt (`src/rng.js`). Für eine spätere Änderung gäbe es also genau eine Quelle.
- **Laborregeln.** Alle Hebel sind im echten Mechanikpfad der Engine-Kopie geschaltet und ohne `lab_rules` exakt Produkt (geprüft, 0 abweichende Zeilen). Eine Übernahme ins Produkt ist dennoch eigene Arbeit mit eigenen Tests.
- **Laborfehler, Etappe 3 behoben.** Der Abbruch „skill defined twice“ aus Etappe 2 kam vom gesammelten Buchen beim Labor-Spawn, nicht aus dem Produkt; siehe [01](01_SIMULATIONSKORREKTUREN.md#nebenbefund-gleiche-vornamen-und-signaturtechniken).

## Reproduktion

Alles liegt auf dem Laborbranch `experiment/adventure-simulation-lab`:

| Commit | Inhalt |
|---|---|
| `0c414753` | Etappe 1: korrigierte Spielerpolitik `tactical`, Aufzeichnung, Configs c1–c4 |
| `51d43658` | Etappe 2: schaltbare Laborregeln, eigene Vornamen, Rohdaten c1–c4 |
| `00007be5` | Etappe 3: Configs d1–d8, Auswertehilfen, Einzelbuchung beim Spawn, Rohdaten d1–d8 |
| `6fb8ffb5`, `3326982f` | Gegenreview: Trankbewertung, Flächenschätzung, gültige eigene Eröffnung, getrennte Auswertung, Kontrollreihen r0–r8 (`tools/sim/results/balancing2/review/`) |

Configs erzeugen und laufen lassen, aus `avereth-engine/`:

```bash
python3 -I tools/sim/configs/balancing2/make.py
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/balancing2/d6_career.json --workers auto --out /tmp/d6
```

```bash
python3 -I tools/sim/balance2/levers.py /tmp/d6/results.jsonl cls
```

Gezielte Tests der geänderten Simulationsfunktionen (65 Tests, keine Produkttestsuite):

```bash
node tools/sim/cli.mjs test
```

Rohdaten: `tools/sim/results/balancing2/<serie>/` mit `results.jsonl.gz`, CSV-Projektionen und `SHA256SUMS`. Die README dort erklärt Felder, Nenner und Serien. Runde I liegt unter `tools/sim/results/balancing1/`.

Keine LLM-, OpenRouter- oder sonstigen kostenpflichtigen Aufrufe. Keine Änderung an A0.


---

## GPT-Gegenreview Balancing II — 18.12.2026

**Prüfstand:** Bericht [`bfc92bea`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/bfc92bea768a16f424080e54bc06b8294e234913/recherche/AVERETH_BALANCING_II), Labor [`7db39c3a`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7db39c3a098c8f2b6d96811cdc09c997e839b053/avereth-engine/tools/sim/results/balancing2), Produkt A0 .314 `10653b2d`. Beide Reviews beziehen sich auf diesen Stand. Claude meldet 65/65 Labortests; GPT hat keine neuen Engine-Läufe durchgeführt. Die Originaldaten wurden unabhängig gelesen und ausgewertet. Astra hat die Prüfsummen aller zwölf Reihen der Runde II und der herangezogenen Laufbahnen aus Runde I abgeglichen. Die Originalberichte oberhalb und in 01–03 bleiben unverändert. Keine Produktfreigabe, keine Kanonänderung.

### A. Technischer GPT-Gegenreview (Astra 6.3)

**Urteil:** Runde II ist ein erheblicher Fortschritt. Die Rohdaten, schaltbaren Regeln und überarbeitete Spielerpolitik sind eine wertvolle Grundlage. Die Unterschiede zwischen Sieg, Flucht und Tod sind entscheidend.

#### Nachgerechnete Hauptbefunde

| c1_bridge, jeweils 7.680 gleiche Fälle | Siege | Flucht | Tod |
|---|---:|---:|---:|
| Heuristik | 3.990 | 1.620 | 2.070 |
| tactical | 4.047 | 2.734 | 899 |

Die KI vermeidet 1.171 Tode, flieht 1.114-mal häufiger und gewinnt 57 zusätzliche Kämpfe. Der Großteil der Verbesserung ist also Gefahrenerkennung. Für alle künftigen Auswertungen Sieg, Rückzug und Tod separat führen.

| d1_levers, je 6.480 Kämpfe | Sieg | Flucht | Tod |
|---|---:|---:|---:|
| Produkt | 3.412 (52,7 %) | 2.357 | 711 |
| A | 3.863 (59,6 %) | 2.052 | 565 |
| B | 3.116 (48,1 %) | 2.684 | 680 |

A gewinnt 451 zusätzliche Fälle. Kein alter Sieg geht verloren; 17 bisherige Fluchten enden allerdings tödlich. Dauerhafter Tod in d6 bei jeweils 192 gepaarten Laufbahnen: 37/192 (19,3 %) im Produkt, 26/192 (13,5 %) unter A, 37/192 unter B. A spart zwölf bisherige Tode und verursacht einen neuen. B verschiebt die Gefahr und verliert viele bisherige Siege. Noch kein endgültiges Balancepaket empfehlen.

#### BAL-II-01 (hoch) — Laboraufträge verzerren die Laufbahnen

Quelle: d6_career, `contract_log`, `source`, `death.where`, `fallback`; Code `tools/sim/adventure/loop.mjs`.

| Produkt, Rücksprung | Echte Gilde | Laborersatz |
|---|---:|---:|
| Versuche | 1.004 | 511 |
| Tode am Jagdort | 18 | 6 |
| Straßentode | 9 | 21 |
| Tode gesamt | 27 | 27 |

179 von 192 Laufbahnen verwenden Ersatzaufträge. 34 % der Versuche sind künstlich. Bei dauerhaftem Tod entfallen 25 der 37 Todesfälle auf Ersatzaufträge. Die PULSE-Begegnungen selbst sind echt; der Auftrag und damit die Reiseauswahl beeinflussen, wohin der Spieler gerät. Der Satz „Straßenbanditen sind die häufigste Todesursache“ gilt für die gemischte Simulation; unter echten Gildenjagden überwiegt der Jagdort (18 gegen 9 Tode). Regionale Banditen daher vor einer Empfehlung anhand getrennt ausgewiesener Pfade bewerten. Bestehende Daten behalten; Ersatzbetrieb und echtes Brett transparent abgrenzen.

#### BAL-II-02 (hoch) — Trankentscheidung nutzt falsche Annahmen

Code: `tools/sim/tactics/policies.mjs` (`tactical`, `heal`, `potionGain`, `wins`, `lost`, `clearly`), `tactics/view.mjs` (`potionHeal`), `src/combat.js` (Restorative, Slotregel).

- Die erste Heilwirkung wird mit 30 % der maximalen HP geschätzt, obwohl der normale Trank einen festen Heilbetrag hat. Die bisherige Erinnerung aus `restore.of` eignet sich außerdem nicht ungeprüft für prozentuale Heilung.
- Die Rennrechnung zieht dem Trank weiter einen ganzen gegnerischen Zug ab, obwohl die Laborvariante ihn als Nebenaktion mit Angriff kombinieren darf. Die Fluchtentscheidung kann früher fallen als die Prüfung dieses legalen Paars.
- Die Heilwirkung und der reale Aktionsslot müssen aus der verfügbaren Spielinformation stammen, und die KI muss legal kombinierbare Aktionen vor einer verlorenen Rennentscheidung berücksichtigen. Keine verborgenen Würfel oder Gegnerwerte. Die Höhe der Auswirkung ist offen; eine bessere Entscheidung kann insbesondere die Nebenaktion aufwerten, aber auch Flucht-/Todesanteile verschieben.

#### BAL-II-03 (mittel–hoch) — Eröffnungsfehler in Attribut- und E-Reihen

| Reihe | Fälle mit genau einer Ersatzaktion |
|---|---:|
| c3_attr | 5.040 / 11.760 (alle 3.920 Krieger, 1.120 Schurken) |
| c4_erank | 3.600 / 7.200 (alle 2.400 Krieger, 1.200 Schurken) |
| d1_levers | 0 / 58.320 |

In c3/c4 fehlt `opening: 'foe'` aus den anderen Vergleichsreihen. Bei der Eröffnung sieht die Politik vor der Buchung des Kampfes eine Bewegung als möglich, die Produktbuchung lehnt sie ab. Beispieltrace c4: `move: narrative`, dreimal `hold: narrative`, anschließend automatischer Grundangriff bzw. Annäherung; drei Gegner handeln. Die Klasse/Initiative beeinflusst die Belastung durch diese Ersatzaktion. `fight.mjs` und `view.mjs` sowie `situation.mjs` sind die relevanten Wege. Eine gültige Eröffnung modellieren und betroffene Reihen gezielt kontrollieren; c3/c4 bis dahin nur vorläufig interpretieren. Die Hauptmatrix d1 bleibt von diesem konkreten Fehler unberührt.

#### BAL-II-04 (niedrig) — Bericht präzisieren

- Die Kurzfassung verwendet für den Produktwert bei F→E teilweise gepoolte d6+d8-Stichproben (128 je Klasse), für A d6 allein (64). Für den direkten A/B-Vergleich d6 verwenden, dort Produkt W/M/S 25/25/8 %, A 12,5/20,3/7,8 %.
- Elite-Todesquote 7 → 1 % gehört zu L12 (F); L18 (E) liegt bei 4,1 → 1,5 % unter A. Unterschied sauber ausweisen.
- Der Grundangriff mit 3 STA wurde in d6 nicht isoliert gemessen. In d1/d5 gab es keinen Outcome-Unterschied.
- Bei echten Gildenjagden mit Fensteruntergrenze +4…+6 in d6 (Rücksprung) sind im Produkt 71/107 gelungen, 26/107 Rückzüge, 10/107 Tode. Unter A 75/99 gelungen, 19/99 Rückzüge, 5/99 Tode. Somit 34 % gescheiterte Versuche im Produkt, 24 % unter A. Die 9 % Todesquote allein unterschätzt das praktische Auftragsrisiko. Es sind Versuche aus unterschiedlichen Laufbahnen, keine identischen einzelnen Aufträge.
- „Ein Drittel“ der Angebote mit Obergrenze +6 oder höher in c2 entspricht 220/796 = 27,6 %. Angebote beim ersten Sehen und Auswahl beim späteren Level sind verschiedene Grundgesamtheiten; daraus keine direkte Annahmequote bilden.

**Technische Empfehlung:** Trank als Nebenaktion und artabhängige Banditensignaturen als stärkste Kandidaten behalten. Guard weiter erproben, ohne ihn zur obligatorischen Zweitaktion zu machen. Regionale Banditen nach BAL-II-01 prüfen. Grundangriff 3 STA und relative Heilung sind derzeit nachrangig. Quadratische Skalierung 0,003 und pauschal größere frühe Jagdgruppen nicht als Balancepaket übernehmen. Produkt und A als getrennte Vergleichsstände behalten. Nach gezielten Korrekturen Balancing III (Krit) beginnen. Keine vollständige Wiederholung von Runde II.

### B. Eigenständiges GPT-6.2-Gegenreview — Spielgefühl und nächste Balancingentscheidungen

Die folgenden Punkte beruhen auf einer eigenen Auswertung der Rohdaten und den betreffenden Simulationspfaden. Ich bestätige die zentralen technischen Befunde aus A. Aus Spielersicht ist die entscheidende Frage, welches Spiel wir mit diesen Zahlen gestalten wollen. F soll zügig absolviert werden können, E soll Spielraum bieten und die spätere Entwicklung zu D/C vorbereiten. Unterschiedliche Klassen dürfen unterschiedliche Gegner fürchten. Ein sinnvoller Rückzug ist ein Spielzug; zahllose notwendige Rückzüge bei einem normalen Auftrag können dennoch frustrieren.

#### BAL-II-05 — Klassenbalance und Begegnungsart getrennt messen

Eigene d1-Auswertung, jeweilige 240 Produktkämpfe pro Klasse und Situation (vier Level, zwei Starterkits, 30 Seeds). Angegeben sind Siege:

| Situation | Krieger | Magier | Schurke |
|---|---:|---:|---:|
| 4 Wölfe | 62,5 % | 100 % | 62,5 % |
| 2 Goblins | 94,6 % | 100 % | 64,6 % |
| 3 Goblins | 23,8 % | 36,3 % | 12,5 % |
| Geist +5 | 39,2 % | 100 % | 62,1 % |
| 2 Geister | 0,4 % | 37,5 % | 59,2 % |
| 1 Bandit | 81,7 % | 100 % | 45,8 % |
| 2 Banditen | 5,4 % | 33,3 % | 0 % |
| 1 Wächter | 40,8 % | 100 % | 12,1 % |
| 1 Oger | 35 % | 100 % | 12,5 % |

Alle 6.480 Produktfälle aus d1 beginnen auf MEDIUM, mit Gegnereröffnung, einem Heiltrank, ohne Gefährten und mit synthetischen Starterkits (keine E-Evolution/Ausrüstung wie in c4). Jede der neun Situationen hat das gleiche Gewicht. Die gepoolte Siegesquote ist deshalb ein Vergleich der gewählten Herausforderungen, keine repräsentative Quote aller realen Begegnungen.

- Der Magier gewinnt in sechs dieser neun Situationen sämtliche Kämpfe. Gleichzeitig sterben 109/240 gegen drei Goblins und 136/240 gegen zwei Banditen. Das erklärt den Eindruck häufiger leichter Einzelkämpfe bei gleichzeitig sehr gefährlichen Gruppen.
- Der Schurke entkommt vielen Kämpfen, kann zwei Geister aber deutlich besser schlagen als die anderen Klassen. Nicht pauschal alle Werte angleichen. Kritische Treffer auf passende Waffen und Fähigkeiten sind ein sinnvoller nächster Offensivhebel. Ob sie insbesondere gegen einzelne Gegner helfen, ohne Gruppen zu trivialisieren, ist zu messen.
- Der Krieger hat mit physischer Verteidigung einen eindeutigen Schwerpunkt. Guard als Nebenaktion hilft; ein ständiger Pflichtklick wäre auf Dauer unbefriedigend. Schutz gegen Magie kann später situativ über Bewegung, Annäherung, passende Fähigkeiten oder Ausrüstung entstehen. Kein automatischer MDEF-Ausgleich.
- Zusätzliche kleine Kontrollfälle zur üblichen Eröffnungsdistanz, PC-Eröffnung/Ambush und einem realistisch entwickelten E-Build genügen in der kommenden Runde. Diese Unterschiede weder als universelle Klassenrangliste noch als Begründung für pauschal stärkere Monster verwenden. Angriffsgeschwindigkeit, verursachte/erlittene Treffer, Flucht und Sieg je Begegnung offen ausweisen.

#### BAL-II-06 — Fortschritt und Ökonomie hängen am künstlichen Auftragsangebot

Weiterführung von BAL-II-01 aus eigener Auswertung der 192 d6-Produktlaufbahnen mit Rücksprung:

| Auftragsabschluss | Gilde | Laborersatz |
|---|---:|---:|
| Erledigt | 922 | 460 |
| Auftrags-XP | 746.430 | 412.785 |
| Auftragsgold | 185.335 | 82.215 |

36 % der Auftrags-XP und 31 % des Auftragsgoldes stammen aus Ersatzaufträgen (die 412.785 XP entsprechen auch 17,6 % aller Kampf- und Auftrags-XP zusammen). Die typischen sieben Erledigungen bis E enthalten zwei bis drei Ersatzaufträge im Median der Klassen. Eine Laufbahn von ca. sechs Spieltagen und ca. 100–115 Spielaktionen kann vorläufig als Stress-/Jagdprofil dienen. Sie trägt noch keine Entscheidung darüber, ob E zu schnell erreicht wird oder Preise angepasst werden müssen. Die Aktionenzahl ist keine gemessene reale Spielzeit.

Für spätere XP-/Goldsimulationen echte Aufträge, Ersatzaufträge, Wartezeit und erreichbaren Rang getrennt ausweisen. Ein kleiner Lauf mit `fallback: 'wait'` und realen spielbaren Gildenfamilien soll zusätzlich zeigen, ob die tatsächliche Auswahl und Wartezeit einen zügigen F-Aufstieg ermöglichen. Nicht für jede einzelne andere Questfamilie einen neuen Adapter im Rahmen von Balancing III erzwingen. Falls gerade nichts Spielbares vorliegt, ist das ein Ergebnis des Angebots-/Simulationsumfangs. Für PULSE gilt: `judge` reagiert derzeit nur auf höheren Rang, der auf F in c2 nie auftrat. Realistische Risikowahl nach sichtbarer Menge/Bedrohung später als eigener kleiner Profilarm; weiter erzwungene Kämpfe als Stresstest kennzeichnen.

#### BAL-II-07 — Einzelkampfverbesserung ist noch kein Dungeonbalancing

Eigene d5-Auswertung: Jede Variante hat 540 Ketten aus fünf Kämpfen ohne Rast und mit einem Trank. Je Klasse 90 Goblin- und 90 Wolfsketten.

- Alle Varianten beenden genau 240/540 Ketten erfolgreich. Keine der 270 Goblinketten pro Variante wird vollständig abgeschlossen.
- Magier und Schurke beenden alle 90 Wolfsketten. Der Krieger beendet 60/90.
- Magier vs. Goblins: 73/90 Tode im Produkt, 77/90 mit Trank als Nebenaktion (fünf bisherige Rückzüge werden Tode, ein bisheriger Tod wird Rückzug). Kein Beweis einer generellen Verschlechterung, aber ein konkretes Beispiel, dass der Trankhebel nicht überall hilft.
- Grundangriff 3 STA ändert das Ergebnis keiner Kette. Häufig binden Lebenspunkte zuerst. Daraus folgt noch nicht, dass STA/MP-Preise bei längerem Spiel, anderer Ausrüstung, neuen Effekten oder E/D/C sinnlos sind.

Die Kettenmessung ist als Belastungsprobe wertvoll. Für die spätere Regenerationsrunde einen variierenden Dungeonweg mit optionaler Rast/Abbruch, Ressourcenvorrat, Trankverbrauch, gemischten Gegnern und Elite/Boss untersuchen. Nicht schon jetzt alle Dungeons verlängern oder stärker machen. Keine große neue Kettenmatrix vor der Trankkorrektur.

#### BAL-II-08 — Banditensignatur nach Erfahrung und Rolle gestalten

Eigene d7-Auswertung einzelner Banditen auf L5/8/9, je 120 Kämpfe pro Klasse gepoolt. Krieger gewinnt 61/120 im Produkt, ohne Signatur 120/120; Schurke 15/120 → 99/120; Magier beide Male 120/120. Die gemeinsame Verlustquote sinkt vor allem durch diese beiden Nahkämpfer. Ein einzelner gewöhnlicher Räuber muss also nicht die gleiche Ausbildung wie eine Stadtwache haben. Der harte Cutoff bei L10 ist ein sinnvoller experimenteller Hebel, kann aber später erneut eine plötzliche Schwierigkeitsschwelle erzeugen. Eine natürliche Trennung gewöhnlicher Räuber und erfahrener Anführer/Wachen wäre für den späteren Kreativauftrag besonders interessant. Zwei Banditen sollen weiterhin eine ernsthafte Gefahr für einen einzelnen F-Abenteurer sein.

### Gemeinsame Schlussfolgerung und Empfehlung für Balancing III

- **Jetzt gezielt korrigieren:** BAL-II-02 (Heilwert und Nebenaktionen), BAL-II-03 (Kampferöffnung), BAL-II-01/04 (Quellen-/Ergebnis-Auswertung und klare Nenner). BAL-II-06 kann schon anhand der vorhandenen Zeilen ausgewiesen werden. Kein erneuter kompletter Rund-II-Lauf.
- **Runde III bleibt die Krit-Runde.** Produkt .314 getrennt von A führen. Kleine gepaarte Varianten auf dem echten Mechanikpfad für bestimmte krit-fähige Waffen und Skills, unterschiedliche Chancen und Multiplikatoren, mit der bisherigen Ambush-Regel als unveränderter Ausgangspunkt. Nutzer hatte über flache Chancen, prozentuale Boni und mögliche Ambush-Interaktion diskutiert; Details sind noch keine beschlossenen Regeln. Keine zusätzliche Trefferchance in dieser Runde erforderlich. Neben Sieg/Flucht/Tod auch tatsächliche Kritrate, Treffer bis Kill, Schadens- und Burst-Spitzen sowie unerwartete Niederlagen ausweisen. Referenz ohne Krit und Seed-Paare beibehalten; wenige gezielt gewählte Konstellationen vor größerer Matrix.
- Trank als Nebenaktion und Signatur nach Banditenart sind Favoriten für spätere Übernahme. Guard, regionale Begegnungen und weitere F-Herausforderung sind weiter zu untersuchen. Noch keine endgültige Entscheidung, ohne Nutzerfreigabe kein Merge. Insbesondere keine generelle Monsterskalierung übernehmen, nur weil der Magier bestimmte Gruppen gut bewältigt.
- Weitere getrennte Runden zu XP/Gold, Ressourcen, Regeneration, Gruppen, Attributen und Dungeons können auf den vorhandenen Daten aufbauen. Der spätere freie Codex-Balancingversuch soll mehrere kreative Regeln vergleichen, kleine und große Änderungen transparent dokumentieren und alle Basisdaten/Configs erhalten. Die Wertigkeit der jeweils nächsten Simulation ist wichtiger als absolute Menge von Läufen.

**Gesamturteil beider Reviews:** Der Aufwand der zweiten Runde war für die Grundlage sinnvoll. Jetzt fokussierte Korrekturen und neue Erkenntnisse statt einer erneuten großen Generalüberholung. Komplexe Optimierung bleibt im Labor. Aktuelle persönliche Installation unbekannt, Produkt unverändert.

---

## Stellungnahme zum Gegenreview BAL-II-01 bis 08

**Stand:** Laborbranch `experiment/adventure-simulation-lab`, Korrekturen in `6fb8ffb5` und `3326982f`; Produkt A0 .314 unverändert. Alle Befunde wurden eigenständig an den Rohdaten und im Code geprüft. Neu gerechnet wurden nur kleine Kontrollreihen für die tatsächlich korrigierten Mechaniken (r0–r8, zusammen 89 040 Kämpfe und Ketten sowie 1 536 Laufbahnen). Es gab keine vollständige Wiederholung von Runde II, keine LLM- oder OpenRouter-Aufrufe, keine Krit-Implementierung und keine Produktintegration. Geprüft wurden nur die geänderten Simulationsfunktionen (`node tools/sim/cli.mjs test`, 68 von 68).

### Prüfung der Befunde

| Befund | Eigene Prüfung | Urteil | Maßnahme |
|---|---|---|---|
| **BAL-II-01** Laborersatz verzerrt Laufbahnen | Alle Zahlen exakt nachgerechnet (1 004/511 Versuche, Jagdort 18/6, Straße 9/21, 25 von 37 laufbahnbeendenden Toden im Ersatz). Zusätzlich die Ursache: Auf Wegen zu Ersatzaufträgen sind 54 % der Straßenkämpfe Banditen, auf Gildenwegen 7 %. Ein Straßenkampf endet dort in 14,9 % tödlich, auf Gildenwegen in 1,9 %. Der Laborersatz wählt Orte zufällig aus den Entfernungsringen. | **bestätigt** | Auswertung getrennt nach Quelle (`sources.py`); Kontrolllauf ohne Laborersatz (`r8_wait`); Aussagen präzisiert |
| **BAL-II-02** Trankentscheidung | Bestätigt an drei Stellen. (1) Vor dem ersten Trank schätzte `tactical` 30 % der maximalen HP; der F-Trank heilt fest 30 HP, beim Krieger auf L15 (295 HP) wurden so 89 HP angenommen. (2) Die Erinnerung speicherte den Nennwert, unter `potion_pct` also falsch. (3) Ein Trank als Nebenaktion zählte in der Rennrechnung und vor der Fluchtentscheidung als ganzer verlorener Zug. | **bestätigt** | Heilwert und Slot aus der Engine (`restoreOf`/`restoreEffect`, `combatSlot`); Test |
| Folgebefund zu 02 | Nach der Trankkorrektur floh der Krieger aus gewinnbaren Kämpfen gegen drei Goblins. Ursache: Die Produktvorschau lässt Flächenangriffe aus, `tactical` schätzte Cleave pauschal auf 75 % des Grundangriffs. Laut Fähigkeitstext ist Cleave stärker als der Grundangriff. Die alte Trank-Überschätzung hatte das verdeckt. | **eigener Befund** | Flächenschaden aus Einzelvorschau plus Differenz der angegebenen Stärke; Test |
| **BAL-II-03** Eröffnungsfehler c3/c4 | Exakt bestätigt (5 040 und 3 600 Kämpfe mit genau einer Ersatzaktion, d1 ohne). Zwei Ursachen: Den Configs c3/c4 fehlte `opening: 'foe'`; und bei eigener Eröffnung erklärte `tactical` einen Schritt, den das Produkt außerhalb eines Kampfes ablehnt. Laufbahnen und alle d-Reihen nutzen die Gegnereröffnung und sind nicht betroffen. | **bestätigt** | Gültige eigene Eröffnung (Angriff mit Annäherung, Charge bei zwei Bändern); c3/c4 mit Gegnereröffnung neu (`r5`, `r6`) und mit eigener Eröffnung (`r7`) |
| **BAL-II-04** Präzisierungen | Alle fünf Punkte nachgerechnet und zutreffend: d6 allein für A/B (Produkt 25/25/8 %, A 12,5/20,3/7,8 %); Elite 7 → 1 % gilt für L12 (F), L18 (E) 4,1 → 1,5 %; Grundangriff 3 STA in d6 nicht isoliert; Fenster +4…+6 Produkt 71/26/10 von 107, A 75/19/5 von 99; „ein Drittel“ ist 27,6 %. | **bestätigt** | Im Bericht an Ort und Stelle präzisiert (markiert) |
| **BAL-II-05** Klassen und Begegnungsart | Tabelle exakt nachgerechnet. Ergänzung: Der Schurke flieht in d1 auffällig oft aus Kämpfen, die andere Klassen gewinnen (Wächter 211 von 240, Oger 210 von 240). Ob das an der Rennschätzung oder an einer echten Schwäche liegt, ist offen. | **bestätigt** | Als Grundlage festgehalten, siehe unten |
| **BAL-II-06** Fortschritt und Ökonomie am Ersatz | Exakt nachgerechnet (922/460 erledigt, 746 430/412 785 Auftrags-XP, 185 335/82 215 Gold). | **bestätigt** | `r8_wait`, siehe Kontrollergebnisse |
| **BAL-II-07** Ketten sind kein Dungeonbalancing | Nachgerechnet (240/540 abgeschlossen, Magier gegen Goblins 73 → 77 Tode). Nach den Korrekturen zeigt sich ein deutlicheres Beispiel, siehe Ketten. | **bestätigt** | Als Grundlage für die Regenerationsrunde festgehalten |
| **BAL-II-08** Banditensignatur nach Erfahrung und Rolle | Nachgerechnet (Krieger 61 → 120 von 120, Schurke 15 → 99 von 120, Magier 120/120). | **bestätigt** | Als Grundlage festgehalten |

### Korrekturen im Labor

Alle Korrekturen sitzen in der Spielerpolitik `tactical` und ihrer Sicht. Die Engine und das Produkt sind unverändert, die alte Heuristik bleibt als Brücke zeilengleich (7 680 von 7 680).

- **Heilwert (BAL-II-02):** Die Sicht liest die Wirkung des Heiltranks mit den Engine-Funktionen des Produkts auf dem eigenen Maximum. Das ist Spielerwissen aus dem Tranktext (L0), ohne verdeckte Würfel oder Gegnerwerte.
- **Aktionskosten (BAL-II-02):** Die Sicht liest den Slot des Tranks über `combatSlot`. Als Nebenaktion kostet der Trank in Rennrechnung, Trankwert und Fluchtentscheidung keinen Zug. Die bestehende Paarung „Trank + Angriff“ prüft weiter die Engine-Legalität.
- **Flächenschaden (Folgebefund):** Bis zum ersten eigenen Flächentreffer gilt: Einzelvorschau derselben Schadensart + (Stärke Fläche − Stärke Einzelangriff), beides aus den Fähigkeitstexten mit den eigenen Werten. Danach gilt wie bisher der gesehene Flächentreffer.
- **Eröffnung (BAL-II-03):** Nur wenn er den Kampf selbst eröffnet, erklärt er einen Angriff auf den nächsten Gegner mit Annäherung. Bei Gegnereröffnung ist ein Schritt vor der ersten Runde legal und bleibt wie bisher. Eine erste Fassung hatte auch diesen Fall verändert und wurde zurückgenommen, bevor Ergebnisse entstanden.
- **Auswertung:** `levers.py` führt Sieg, Flucht und Tod getrennt; neu sind `compare.py` (vorher/nachher je Zeile gepaart) und `sources.py` (Gilde gegen Laborersatz). Rohdaten der Kontrollreihen: `tools/sim/results/balancing2/review/`, Configs: `tools/sim/configs/balancing2/review/`.

### Kontrollergebnisse

**Brücke (`r0_bridge`, 7 680 `tactical`-Kämpfe):** Sieg/Flucht/Tod 52,7/35,6/11,7 % → 53,2/35,1/11,6 %. Getrunkene Tränke 434 → 154: Mit dem richtigen Wert ist ein Trank als Hauptaktion selten ein Gewinn. Das Produkt wird durch die Korrektur kaum verschoben.

**Kampfmatrix (`r1_levers`, je 6 480 Kämpfe, Sieg/Flucht/Tod %):**

| Variante | Runde II | korrigiert | Siege gewonnen / verloren gegenüber Runde II | Tränke |
|---|---|---|---|---|
| Produkt | 52,7/36,4/11,0 | 52,8/36,2/11,0 | 61 / 50 | 367 → 126 |
| `potion_minor` | 55,7/34,4/9,9 | **64,2/27,9/7,9** | 553 / 2 | 665 → 1 482 |
| `potion_pct` | 54,1/35,2/10,7 | 56,2/33,4/10,4 | 181 / 44 | 367 → 412 |
| Kombination A | 59,6/31,7/8,7 | **68,8/24,8/6,5** | 599 / 4 | 631 → 1 443 |

Je Klasse, korrigiert, Produkt → A: Krieger 44,1/39,8/16,1 → 65,2/25,6/9,1; Magier 78,1/9,9/12,0 → 88,4/5,3/6,3; Schurke 36,2/59,0/4,8 → 52,8/43,3/3,9.

**Gelesen:** Der Fehler hat nicht das Produkt verzerrt, sondern den Trank als Nebenaktion stark unterschätzt. Korrigiert ist er mit +11 Punkten Siegquote der mit Abstand stärkste Einzelhebel. A wandelt gegenüber dem Produkt knapp ein Drittel der Fluchten in Siege.

**Elite und Boss (`r2_elite`, gleichstufig, je 270 Kämpfe, Sieg/Flucht/Tod %):**

| Gegner · Level | Produkt | `potion_minor` | A |
|---|---|---|---|
| Elite · L12 (F) | 57,0/37,8/5,2 | 73,3/24,8/1,9 | 73,3/24,4/2,2 |
| Elite · L18 (E) | 47,0/48,9/4,1 | 66,7/31,1/2,2 | 66,7/31,1/2,2 |
| Boss · L12 | 13,0/81,9/5,2 | 33,7/61,1/5,2 | 33,7/61,1/5,2 |
| Boss · L18 | 11,1/87,0/1,9 | 24,8/73,0/2,2 | 29,6/68,1/2,2 |

Der Trank als Nebenaktion macht Elite auf F und E zu einem überwiegend gewinnbaren Duell. Bosse bleiben Gegner, denen man meist ausweicht.

**Ketten (`r3_chain`):** Krieger gegen Goblinketten mit Trank als Nebenaktion: Tod 25,6 % → 53,3 %, 27 frühere Fluchten enden tödlich. Der Trace zeigt die Ursache: Er gewinnt den zweiten Kampf korrekt berechnet, aber knapp (12 HP Rest). Die Kette zwingt ihn ohne Rast in den dritten, in dem die Gegner vor ihm handeln. Die Einzelentscheidung ist richtig; `tactical` plant keine Reserve für Folgekämpfe. Das bestätigt BAL-II-07: Ketten mit erzwungener Folge sind eine Belastungsprobe, kein Dungeonmodell. Es ist kein Beleg gegen den Trankhebel.

**Laufbahnen (`r4_career`, d6-Seeds, Laborersatz wie d6):**

| | Produkt | Kombination A |
|---|---|---|
| Dauerhafter Tod gepoolt | 35/192 (18,2 %) | 22/192 (11,5 %), Paare +3/−16 |
| Krieger / Magier / Schurke | 14 / 16 / 5 von 64 | 6 / 9 / 7 von 64 |
| Tode je Lauf mit Rücksprung W/M/S | 0,31 / 0,31 / 0,09 | 0,12 / 0,17 / 0,12 |
| Laufbahnbeendende Tode: Gildenauftrag / Laborersatz | 10 / 25 | 6 / 16 |
| Mit Rücksprung: Tode Gilde Ort/Straße · Ersatz Ort/Straße | 10/8 · 6/22 | 6/2 · 3/16 |

Gegenüber Runde II (37 → 26, +1/−12) wird der Abstand von A zum Produkt größer. Der Schurke verliert unter A leicht (5 → 7). Bei 64 Läufen ist das im Rauschen, aber zu beobachten.

**Echtes Gildenbrett allein (`r8_wait`, Produkt, Rücksprung, je 192 Laufbahnen):**

| Aufträge · Ersatz | Rang E | Tage (Median) | Wartetage (Median) | Gildenversuche / erledigt je Lauf | Tode je Lauf | Tode Ort / Straße |
|---|---|---|---|---|---|---|
| Jagd · Laborersatz | 100 % | 6,2 | 4 | 5,2 / 4,8 | 0,24 | 16 / 30 |
| Jagd · warten | 99 % | 13,2 | 11 | 8,4 / 7,8 | 0,30 | 42 / 16 |
| Jagd+Fang+Treiben · Laborersatz | 100 % | 5,7 | 3 | 5,9 / 5,5 | 0,17 | 13 / 20 |
| Jagd+Fang+Treiben · warten | 100 % | 13,2 | 11 | 8,5 / 8,0 | 0,24 | 35 / 11 |

**Gelesen:**
- Auch ohne Ersatz erreicht praktisch jede Laufbahn E. Sie braucht aber gut doppelt so viele Tage, die meisten davon Warten auf spielbare Gildenarbeit.
- Das Risiko liegt dann am Jagdort, nicht auf der Straße. Gildenfenster +1…+3 kosten 6 % der Versuche tödlich (27/428), +4…+6 15 % (19/131).
- Die Feldfamilien senken Risiko und Wartezeit kaum.
- Ob 13 Spieltage für F zu lang sind und ob das Brett mehr spielbare F-Arbeit anbieten soll, ist eine Angebots- und Designfrage. Sie ist nicht Gegenstand dieser Runde.

**Attribute und E-Kontrollen (`r5`–`r7`):**
- Die Attributaussagen von BAL-I-05 halten mit gültiger Eröffnung: Fremdattribute wirken wie reiner VIT-Verlust, Hauptattribut und VIT zählen. Neu: Für den Krieger ist die ausgeglichene Basis besser als jede getestete Verschiebung (auch STR+ und VIT+).
- Die E-Aussage „zwei Banditen für den Krieger 65–74 % Tod“ war vom Eröffnungsfehler überzeichnet. Mit Gegnereröffnung sind es 39–40 % mit Evolution und Ausrüstung, 58–66 % ohne. Drei Goblins mit Evolution und Laufbahnausrüstung: 100 % statt 62 % Sieg.
- Mit eigener, jetzt gültiger Eröffnung (`r7`) bleiben Magier und Schurke praktisch unverändert. Der Krieger gewinnt 88 Kämpfe mehr, 87 davon gegen drei Goblins nach der Flächenkorrektur.
- Die Eröffnung entscheidet viel: Der Schurke gewinnt gegen zwei Banditen aus eigener Eröffnung auf Distanz rund die Hälfte. Eröffnet der Gegner, flieht er überwiegend (70–98 %).

### Vergleichsgrundlagen für Balancing III

Produkt .314 und Kombination A bleiben getrennte Vergleichsstände, beide mit der korrigierten Politik `tactical` ab `3326982f`:

| Kennzahl | Produkt .314 | Kombination A |
|---|---|---|
| Kampfmatrix d1, Sieg/Flucht/Tod | 52,8/36,2/11,0 % | 68,8/24,8/6,5 % |
| Elite gleichstufig L12 / L18, Sieg | 57 / 47 % | 73 / 67 % |
| F→E dauerhafter Tod (d6-Aufbau, mit Laborersatz) | 18,2 % | 11,5 % |
| Tode je Lauf mit Rücksprung | 0,24 | 0,14 |

Für Laufbahnzahlen gilt ab jetzt: Gildenaufträge und Laborersatz werden getrennt ausgewiesen, der Lauf ohne Ersatz (`fallback: wait`) gehört als Kontrolle dazu.

### Sols Designempfehlungen als Grundlage kommender Runden

Festgehalten als Arbeitsgrundlage, nicht als Entscheidung:

1. **Spielziel:** F zügig absolvierbar, E mit Spielraum und Vorbereitung auf D/C. Klassen dürfen verschiedene Gegner fürchten. Rückzug ist ein Spielzug, aber zahllose notwendige Rückzüge bei normalen Aufträgen frustrieren.
2. **Messung (BAL-II-05):** Sieg, Flucht und Tod je Begegnung getrennt. Dazu Angriffsgeschwindigkeit sowie verursachte und erlittene Treffer. Gepoolte Siegquoten sind ein Vergleich gewählter Herausforderungen, keine Quote realer Begegnungen. Kleine Kontrollfälle zu Eröffnungsdistanz, PC-Eröffnung/Hinterhalt und einem realistisch entwickelten E-Build genügen. Keine universelle Klassenrangliste, keine pauschal stärkeren Monster, weil der Magier bestimmte Gruppen gut bewältigt.
3. **Klassen:** nicht pauschal angleichen. Krit auf passende Waffen und Fähigkeiten als nächster Offensivhebel; zu messen, ob er gegen Einzelgegner hilft, ohne Gruppen zu trivialisieren. Für den Krieger kein automatischer MDEF-Ausgleich; Schutz gegen Magie später situativ über Bewegung, Annäherung, Fähigkeiten oder Ausrüstung. Guard nicht zur Pflicht-Zweitaktion machen.
4. **Fortschritt und Ökonomie (BAL-II-06):** echte Aufträge, Ersatzaufträge, Wartezeit und erreichbaren Rang getrennt ausweisen. Kein neuer Adapter für jede Questfamilie im Rahmen von Balancing III. Die PULSE-Wahl nach sichtbarer Menge und Bedrohung später als eigener kleiner Profilarm; erzwungene Kämpfe als Stresstest kennzeichnen.
5. **Ressourcen und Dungeons (BAL-II-07):** Für die Regenerationsrunde ein variierender Dungeonweg mit optionaler Rast oder Abbruch, Ressourcenvorrat, Trankverbrauch, gemischten Gegnern und Elite/Boss. Dazu gehört ein Spieler, der Reserven für Folgekämpfe einplant (siehe Ketten oben). Keine große Kettenmatrix und keine pauschal längeren oder stärkeren Dungeons.
6. **Banditen (BAL-II-08):** gewöhnliche Räuber und erfahrene Anführer oder Wachen natürlich trennen statt einer harten Schwelle (L10), die später eine Sprungstelle erzeugen kann. Zwei Banditen bleiben eine ernsthafte Gefahr für einen einzelnen F-Abenteurer.
7. **Balancing III bleibt die Krit-Runde:** kleine gepaarte Varianten auf dem echten Mechanikpfad. Bestimmte krit-fähige Waffen und Fähigkeiten, verschiedene Chancen und Multiplikatoren, die bisherige Hinterhaltregel als unveränderter Ausgangspunkt. Ausweisen: tatsächliche Kritrate, Treffer bis Kill, Schadens- und Burst-Spitzen, unerwartete Niederlagen. Referenz ohne Krit, Seed-Paare, wenige gezielte Konstellationen vor einer größeren Matrix.

### Verbleibende Einschränkungen

- **Spielerpolitik:** `tactical` plant innerhalb eines Kampfes, nicht über Kämpfe hinweg. Die Rennrechnung nutzt gesehene Mittelwerte und bleibt grob, etwa bei Flächenangriffen bis zum ersten Treffer oder bei mehreren Tränken (es zählt höchstens einer). Die hohe Fluchtrate des Schurken ist nicht geklärt.
- **Laborersatz:** Er bleibt eine Laborannahme. Seine Orte aus Entfernungsringen führen häufiger über Banditenwege als Gildenjagden. Laufbahnaussagen gelten nur mit getrennter Quellenangabe; die Ersatzlogik selbst wurde nicht geändert.
- **Seeds:** 64 Läufe je Klasse streuen je Klasse um bis zu 10 Punkte. Laufbahnvergleiche sind über diskordante Paare belastbar, Klassenvergleiche brauchen beide Seedsätze.
- **Nicht neu gerechnet:** Die Hebel `scale_q3`, `sig_bandit`, `road_region`, `guard_minor`, `groups_early`, `basic3` und Kombination B wurden nicht mit der korrigierten Politik wiederholt. Ihre Kampfzahlen hängen wenig am Trank. Ihre Laufbahnzahlen sind nach Quelle getrennt zu lesen: Unter echten Gildenjagden senken `road_region` und A die Straßentode von 9 auf 4, am Jagdort wirkt A von 18 auf 13.
- **Keine Entscheidungen:** Kombination A ist eine Vergleichsgrundlage, kein Balancepaket. Trank als Nebenaktion und Signatur nach Art bleiben Favoriten. Guard, regionale Begegnungen und mehr Herausforderung im frühen F sind weiter offen.
