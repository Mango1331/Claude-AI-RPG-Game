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

**Kurz:** Vier kleine Regeln (Trank und Guard als Nebenaktion, Signatur nach Art, regionale Banditen) senken das Laufbahnrisiko um etwa ein Viertel. Sie halbieren das Risiko des Kriegers und die Banditentode, ohne irgendwo einen Sieg zu kosten.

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
   - Wirkt nur in der Laufbahn, dort aber gezielt auf die häufigste Todesursache.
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
