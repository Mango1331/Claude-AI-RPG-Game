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
