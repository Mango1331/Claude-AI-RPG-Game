# Avereth – Balancing III: Erweiterte Mechanikforschung und abschließende Datengrundlage

**Rahmen:**
- Stand 18.12.2026.
- Produktbasis A0 .314 (`10653b2d`) mit PULSE II, unverändert.
- Simulation auf `experiment/adventure-simulation-lab`. Etappen `44d2f723`, `d0ce8e57`, `4f1ba5d1`, Rohdaten `9762b0ab` (siehe [Reproduktion](#reproduktion)).
- Keine LLM-, OpenRouter- oder kostenpflichtigen Aufrufe. Keine Integration in A0.

**Zweck:**
- Letzte große Grundlagenforschung vor dem kreativen Balancingauftrag an Codex.
- Das ist **nicht** die endgültige Balance von Avereth. Alle Richtungen sind Vorschläge.
- Grundlage sind [Balancing I](../AVERETH_BALANCING_I_KAMPFGRUNDLAGEN/README.md), [Balancing II](../AVERETH_BALANCING_II/README.md), dessen GPT-Gegenreview und die [Stellungnahme](../AVERETH_BALANCING_II/04_EMPFEHLUNGEN.md#stellungnahme-zum-gegenreview-bal-ii-01-bis-08).

| Teil | Inhalt |
|---|---|
| [01 Krit und Hinterhalt](01_KRIT_UND_HINTERHALT.md) | Laborregel für kritische Treffer, Klassenidentität K1, Varianten, Gegnerkrits, neun Hinterhaltsmodi, normal/Elite/Boss |
| [02 Klassen und Guard](02_KLASSEN_UND_GUARD.md) | Magier: Paarung statt Reichweite, Abschwächungen und Schwellen; Krieger: Anti-Magie-Werkzeuge; Schurke; Guard als Haupt- und Nebenaktion |
| [03 Tränke und Wirtschaft](03_TRAENKE_UND_WIRTSCHAFT.md) | Trank im Kampf, in Ketten, in Laufbahnen; Preise, Stärken, Vorrat; Trinken zwischen Kämpfen; Gold in E |
| [04 Attribute, Skalierung, Ausblick](04_ATTRIBUTE_SKALIERUNG_AUSBLICK.md) | Grenznutzen der Attribute, Trefferarm, Levelkurven, neuer Hebel Levelabstand, Rechenmodell D/C |
| [05 Gruppen, Dungeons, Laufbahn](05_GRUPPEN_DUNGEONS_LAUFBAHN.md) | gemischte Gruppen, Eröffnungen, Begleiter, Dungeon-Läufe, Laufbahnen F→E, Risikostrategien, Zeit |
| [06 Katalog für Codex](06_CODEX_KATALOG.md) | Hebel einzeln, Wechselwirkungen, Schwellen, Gescheitertes und Vielversprechendes, sechs Richtungen, offene Fragen, Grenzen |
| [GPT-Gegenreview](06_CODEX_KATALOG.md#gpt-gegenreview-balancing-iii) | Rekonstruiertes Abschlussreview, technische Befunde und GO für den kreativen Codex-Balancingauftrag; keine Produktfreigabe |

**Umfang:**
- 551 910 Einzelkämpfe in 14 Reihen.
- 31 860 Ketten und Dungeon-Läufe in 5 Reihen.
- 21 312 Laufbahnen in 6 Reihen.

Alle Vergleiche laufen auf gepaarten Seeds. Sieg, Flucht und Tod sind getrennt ausgewiesen.

**Herkunft der Aussagen:**
- **E**: Engine-Ergebnis.
- **M**: Rechenmodell (nur D/C).
- **A**: vereinfachte Annahme.
- **H**: ungeprüfte Hypothese.

## Kurzfassung

**1. Ein einfaches Kritsystem trägt die Klassenidentität, ohne die Balance zu kippen.**
- **K1:**
  - Krieger 5 % ×2,25.
  - Schurke mit Dolch 20 % ×1,5, mit Präzisionsfertigkeiten 25 %.
  - Magier nur mit ausgewählten Zaubern (Feuerlanze 10 %).
  - Flächenangriffe kriten nicht.
- **Wirkung:** +2,3 Punkte Siege, fast ohne neue Tode. Krieger und Schurke gewinnen je 3–4 Punkte, der Magier kaum etwas. Am stärksten wirkt K1 in langen Kämpfen (Boss +4, Schurke mit Build +14).
- **Hinterhalt:** Die Produktgarantie ×1,5 bleibt, der reguläre Kritwurf kommt obendrauf (`product_roll`). Davon profitiert der Kritspezialist am meisten (Schurke +121 Siege), ohne Spitzen über ×2,25.
- **Gescheitert:**
  - Ein Hinterhalt ohne Garantie ist schlechter als das Produkt.
  - Ein eigener Kritmultiplikator im Hinterhalt belohnt den Krieger statt des Schurken.
- **Gegnerkrits** gehören zu Elite und Boss, nicht in die Grundregel.

**2. Der Magier dominiert über Paarungen, nicht über seine Werte.**
- Gegen einzelne schwere Gegner (Oger, Wächter) gewinnt er 99–100 %, selbst mit −30 % Schaden.
- Gegen Gruppen stirbt er häufiger als jede andere Klasse, ebenso in Dungeons.
- Jede pauschale Abschwächung trifft seine Schwäche statt seiner Stärke.
- MP- und Flächenkosten binden im Einzelkampf gar nicht.
- Zielgenau wirken Gegnerwerte: Schwere Gegner mit physischer Schwäche heben den Krieger gegen den Oger von 2 auf 33 % Siege.

**3. Der Krieger braucht eine eigene Anti-Magie-Antwort; Trank und Magierabschwächung reichen nicht.**
- Rüstungsresistenz, MDEF oder ein Passiv bringen je etwa 220 Siege, ohne physische Lagen zu berühren. Das Passiv erzeugt die wenigsten neuen Tode.
- Eine aktive Fertigkeit als Hauptaktion wird von der Spielerpolitik nie gewählt.
- **Guard:**
  - Als Hauptaktion ist er tot.
  - Als Nebenaktion fällt er in drei von vier bedrohten Nahkampfzügen. Das ist nahe an einer Pflicht.
  - Eine echte Wahl entsteht erst mit dem Trank als Nebenaktion.

**4. Der Trank ist im Produkt ein Lagerartikel; Rast ersetzt ihn.**
- **Im Kampf:**
  - Als Hauptaktion trinkt man ihn fast nie.
  - Als Nebenaktion ist er der stärkste Trankhebel (+505 Siege, relativ +757).
- **Laufbahn:**
  - Der Preis bewegt nur Gold (+200 %: Trankgold ×3), nicht das Risiko.
  - Der Vorrat wiegt schwerer als der Preis.
- **Mit Trinken zwischen den Kämpfen** (neue Laborregel) wird der Vorrat eine echte Ressource: Kettentode 31,5 → 19,6 % mit drei Tränken.
- **In Rang E sammelt sich Gold** (rund 2 200 bis L22): Es gibt kaum etwas zu kaufen.
- Keine Preisstufe führt in eine wirtschaftliche Sackgasse.

**5. Mehrere Attribute haben im Kampf keine Rolle, und der Wert eines Levelvorsprungs sinkt mit dem Rang.**
- Nur Hauptattribut und VIT zählen. WIL, PER, AGI für Nichtschurken und INT für Nichtmagier ändern nichts.
- Ein eigener Hebel „Schaden nach Levelabstand“ (±4 % je Level):
  - lässt gleichstufige Kämpfe exakt unverändert;
  - macht +6 wieder gefährlich und Überlevelung lohnend;
  - hält im Rechenmodell den Wert eines Abstands bis C konstant.
- Quadratische Kreaturenkurven retten den Abstand kaum und lassen die gleichstufige Bedrohung in C explodieren (M).

**6. Gefahr entsteht aus Lage und Zusammensetzung.**
- Ein Begleiter senkt die Tode in gemischten Gruppen von 26 auf 5 %.
- Sechs gleichstufige Wölfe sind leichter als ein Oger mit zwei Goblins.
- Der Hinterhalt der Gegner ist die tödlichste einzelne Lage.
- In Dungeons bindet die Rast, nicht der Trankvorrat.

**7. Laufbahn F→E.**
- **Dauerhafter Tod:**
  - Produkt 15–18 %.
  - Mit Kombination A 8–10 %; der Krieger fällt dabei von 20 auf 5 %.
  - K1-Krits ändern das Laufbahnrisiko nicht.
  - Die Magierabschwächung hebt nur den Tod des Magiers (13 → 16 %).
- **Die Auftragshöhe ist der größte Risikohebel des Spielers.** Der Draufgänger hat 23 % dauerhaften Tod, der Vorsichtige 8 %.
- **Zeit:**
  - F dauert gut zwei aktive Tage, auf dem echten Board 12–16 Welttage, fast nur Warten.
  - E bis L22 braucht 5,5 aktive Tage.
- **Trinken statt Rasten** spart keine Zeit und kostet etwas Sicherheit.

## Stand der Arbeit

| Etappe | Inhalt | Laborcommit |
|---|---|---|
| B-III.1 Mechaniken | Laborregeln Krit, Hinterhalt, Modifikatoren, Kosten, Trefferarm, Kreaturenkurve ab Level, Levelabstand; ohne Schlüssel exakt Produkt (6 480 Kämpfe ohne Abweichung) | `44d2f723`, `d0ce8e57` |
| B-III.2 Messgrößen | Schlagstatistik (Krit, Spitzen, Schläge pro Kill, One-Shots), Kauf- und Trankbuchung in Laufbahnen, Auswertehilfen `fights.py`, `careers.py`, Modell `outlook.mjs` | `44d2f723`, `d0ce8e57` |
| B-III.3 Reihen | x1–x11b, c1–c4m; Trinken zwischen Kämpfen; Korrektur des Passivfilters | `d0ce8e57`, `4f1ba5d1`, `9762b0ab` |
| B-III.4 Bericht | dieser Bericht | – |

**Tests:**
- Geprüft wurden nur die geänderten Simulationsfunktionen:
  - `node tools/sim/cli.mjs test`, 74 von 74;
  - `node --test tools/sim/balance3/lab3.test.mjs`, 7 von 7;
  - Abenteuer- und Taktiktests, 29 von 29.
- Keine Produkttestsuite, keine Release-Prüfung.

## Reproduktion

Alles liegt auf dem Laborbranch `experiment/adventure-simulation-lab` unter `avereth-engine/`:

| Pfad | Inhalt |
|---|---|
| `src/lab_combat.js` | Laborregeln im Schlagpfad (`rules.lab_rules`: `crit`, `mods`, `cost`, `hit`, `level_gap`) |
| `tools/sim/configs/balancing3/variants.py` | alle Varianten mit Beschreibung; `variants.json` daraus erzeugt |
| `tools/sim/configs/balancing3/make.py` | alle Reihen-Configs |
| `tools/sim/balance3/` | `fights.py`, `careers.py`, `outlook.mjs`, `lab3.test.mjs` |
| `tools/sim/results/balancing3/<reihe>/` | `results.jsonl.gz` (jede Zeile wie vom Runner geschrieben), CSV-Projektionen, `meta.json` mit effektiven Configs, Versionen und Seeds, `SHA256SUMS` |

Configs erzeugen, eine Reihe rechnen, auswerten:

```bash
python3 -I tools/sim/configs/balancing3/make.py
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/balancing3/x1_crit.json --workers auto --out /tmp/x1
```

```bash
python3 -I tools/sim/balance3/fights.py /tmp/x1/results.jsonl variant+cls ref=product cols=all
```

```bash
python3 -I tools/sim/balance3/careers.py tools/sim/results/balancing3/c3_risk/results.jsonl.gz variant+strategy cols=risk
```

```bash
node tools/sim/balance3/outlook.mjs
```

Rohdaten von Balancing I und II liegen unverändert unter `tools/sim/results/balancing1/` und `tools/sim/results/balancing2/`.
