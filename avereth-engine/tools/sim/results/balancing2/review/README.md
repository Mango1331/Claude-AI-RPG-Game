# Balancing II – Kontrollreihen zum Gegenreview (BAL-II-01 bis -08)

Kleine Kontrollläufe für die korrigierten Mechaniken des Spielers. Es ist keine Wiederholung von Runde II. Jede Reihe ist aus einer Runde-II-Config abgeleitet (gleiche Fälle, gleiches Raster, gleiche Wiederholungen und Seeds). Es laufen nur die betroffenen Varianten. Erzeugt mit:

```
python3 -I tools/sim/configs/balancing2/review/make.py
node tools/sim/cli.mjs run tools/sim/configs/balancing2/review/<serie>.json --workers auto --out <dir>
python3 -I tools/sim/balance1/export.py <dir> tools/sim/results/balancing2/review <serie>
```

`r0_bridge` ist `tools/sim/configs/balancing2/c1_bridge.json` unverändert, neu gerechnet.

Die Korrekturen (Laborbranch, `tools/sim/tactics/`):

- **Trankbewertung (BAL-II-02).** `tactical` rechnet mit der Heilwirkung, die der Trank angibt. Grundlage sind `restoreOf`/`restoreEffect` der Engine auf seinem Maximum, die Laborregel `potion_pct` eingeschlossen. Vorher waren es geschätzte 30 % der maximalen HP. Den Slot liest er aus `combatSlot`: Als Nebenaktion kostet der Trank keinen Zug der Rennrechnung, auch nicht vor der Fluchtentscheidung.
- **Flächenschaden vor dem ersten Treffer.** Die Produktvorschau lässt Flächenangriffe aus. `tactical` schätzt ihn deshalb aus der Vorschau eines Einzelangriffs derselben Art plus der Differenz der angegebenen Stärken (Basis + Attribut × Koeffizient). Vorher waren es 75 % des besten Einzeltreffers. Ohne diese Korrektur unterschätzte er Cleave nach der Trankkorrektur und floh aus gewinnbaren Kämpfen.
- **Eigene Eröffnung (BAL-II-03).** Eröffnet er den Kampf selbst, erklärt er einen Angriff mit seiner Annäherung (Charge bei zwei Bändern). Vorher war es ein Schritt, den das Produkt außerhalb eines Kampfes ablehnt; danach sprang eine Ersatzaktion ein. Bei Gegnereröffnung bleibt alles wie bisher.
- Die alte Heuristik ist unverändert: In `r0_bridge` sind alle 7 680 Heuristik-Zeilen gleich.

| Serie | Quelle | Inhalt | Zeilen |
|---|---|---|---|
| `r0_bridge` | `c1_bridge` | Brücke Heuristik gegen `tactical` | 15 360 |
| `r1_levers` | `d1_levers` | Kampfmatrix: Produkt, `potion_minor`, `potion_pct`, Kombination A | 25 920 |
| `r2_elite` | `d3_elite` | Elite und Boss: dieselben vier Varianten | 19 440 |
| `r3_chain` | `d5_chain` | Ketten: alle vier Kettenvarianten | 2 160 |
| `r4_career` | `d6_career` | F→E-Laufbahnen: Produkt gegen Kombination A | 768 |
| `r5_attr` | `c3_attr` | Attribute mit der Gegnereröffnung aller übrigen Reihen | 11 760 |
| `r6_erank` | `c4_erank` | E-Kontrollen mit Gegnereröffnung | 7 200 |
| `r7_erank_pc` | `c4_erank` | E-Kontrollen mit eigener, jetzt gültiger Eröffnung | 7 200 |
| `r8_wait` | `d6_career` | Laufbahnen nur auf dem echten Gildenbrett (`fallback: wait`) gegen Laborersatz, Jagd und Jagd+Fang+Treiben, Produkt, Rücksprung | 768 |

Auswertehilfen unter `tools/sim/balance2/`:

- `compare.py`: Vorher/nachher je Zeile gepaart. Zeigt Sieg/Flucht/Tod, Übergänge, Tränke und Ersatzaktionen.
- `sources.py`: Laufbahnen getrennt nach echtem Gildenauftrag und Laborersatz. Zeigt Versuche, Erledigungen, Kampfausgänge, Tode am Ort und auf der Straße, Auftrags-XP und -Gold sowie laufbahnbeendende Tode.
- `levers.py`: führt jetzt Sieg, Flucht und Tod getrennt.

Beispiel:

```
python3 -I tools/sim/balance2/compare.py tools/sim/results/balancing2/d1_levers/results.jsonl.gz tools/sim/results/balancing2/review/r1_levers/results.jsonl.gz variant
```
