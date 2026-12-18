# Avereth Economy Simulation Lab (Forschungsprototyp)

Stand 18.12.2026 · Grundlage A0 .311 `5beeb9e7` (Engine `4.3.0-c.6.6.311`) · Branch `experiment/economy-simulation-lab`.

Forschungswerkzeug, kein Produktcode:
- keine Änderung an `avereth-engine/`;
- kein Release;
- keine Modellaufrufe.

Bericht und Fachplan stehen auf `main` unter `recherche/AVERETH_WIRTSCHAFTSSIMULATION/`.

## Zweck

Wirtschaft, Kaufkraft und Progression **aus der Sicht des Abenteurers** reproduzierbar untersuchen. Die Fragen sind:
- Wann ist Ausrüstung leistbar?
- Was lohnt sich zu kaufen?
- Wie entwickeln sich Einnahmen, Ausgaben und Vermögen?
- Wo entstehen Goldüberhang und Engpässe?
- Wann lohnen Reise, Auftrag oder Auktion?
- Welchen Einfluss haben Klasse und Strategie?
- Wie lassen sich Effekte bepreisen?

Es ist keine zweite Handelsengine und keine Volkswirtschaft. Preise, Questlohn, XP, Ränge, Beutefaktoren und Effektpool kommen **aus dem Produkt**.

## Aufbau

| Datei | Inhalt |
|---|---|
| `extract/runs.py` | Liest alle Aufnahmen in `testrun_10b`: `avereth-stage-2`, Events-Export (`.json`, `.gz`, `.xz`), ST-jsonl und rawchat. Wertet nur echte Engine-Buchungen aus (`coin.changed`, `xp.changed`, `level.up`, `transaction.completed`, `quest.*`, `encounter.ended`, `object.created`, `item.equipped`). Fortgesetzte Präfixe werden über Start-Hash und Blocksignatur eliminiert. Ausgabe: `out/runs.json`. |
| `extract/report.py` | Verdichtet zu Bandbreiten nach Kohorte (Build), Quelle (Mensch, KI-Naturtest, KI-Nutzersimulation, wissender Tester) und Klasse. Ausgabe: `out/calibration.json` und `out/CALIBRATION.md`. |
| `sim/product.mjs` | **Einziger Zugriff auf die Engine:**<br>– `loadContentPack`, `priceOf`, `gearOfferProfile`, `contractReward`, `questXp`, `defeatXp`, `rankOf`;<br>– `prices.json`, Beutefaktor, Effektpool, Uniques, Handbuch- und Steinwerte.<br>Ein anderer A0-Stand wird über `AVERETH_ENGINE=/pfad` gewählt. |
| `sim/power.mjs` | **Vorläufiges** Kampfkraftmodell. Rechnet mit den Produktformeln für HP/DEF, Skills der Klasse, Monsterskalierung und Schadensuntergrenze. Ausrüstung und Effekte werden in **Level-Äquivalente (LE)** umgerechnet. Ersetzbar durch das Tactical Lab. |
| `sim/combat_interface.mjs` | Die Naht zum Tactical Simulation Lab, `outcome(activity, ctx, rng)`, **je Begegnung** (korrigiert nach WIRT-GPT-01):<br>– jede Begegnung hat eigene Gegner; Wächter und Boss sind eigene Begegnungen;<br>– eine **Begegnungszeile** (Typ, Klasse, Level, Abstand, Gegnerzahl, Profil, LE, Begleiter) entscheidet nur ihre Begegnung, sonst gilt das vorläufige Risiko je Begegnung;<br>– gebuchte Werte der Zeile (`xp`, `loot_gold`, `coins`, `items_used`) haben Vorrang, fehlende Felder sind als synthetisch markiert;<br>– die erste nicht gewonnene Begegnung beendet die Aktivität; Beute und XP nur aus gewonnenen Begegnungen;<br>– der Abdeckungsanteil gemessener Begegnungen wird je Lauf ausgewiesen. |
| `sim/market.mjs` | Sortiment als Daten: Stufen, Regionalbörsen, Reisehändler, Auftrag, Auktion. Lager je **Kampagne, Ort, Händler und Periode**, unabhängig von Klasse und Rang des PC (WIRT-GPT-05). Die Klasse wählt Nutzbares, das Rangschloss regelt den Zugang. Gekaufte Stücke bleiben gekauft. Regionalbörsen sind feste Orte je Reich, keine Klassenheimat. Preise kommen immer aus `priceOf`. |
| `sim/effects.mjs` | Effektbepreisung: LE eines Effekts × Gold je LE der Qualitätsleiter derselben Grundart. Dazu Seltenheit und Kaufkraftanteil. |
| `sim/adventurer.mjs` | Ein Abenteurer über die Kampagne:<br>– Auftragsbrett mit den Questfamilien der Engine auf der **Gefahr des Gebiets**; der PC wählt nur unter den Angeboten (WIRT-GPT-04);<br>– Tod: Standard **Rücksprung** auf den Stand vor der Aktivität (ENT-470), verlorene Eingaben werden gezählt; Politik `end` beendet den Lauf (WIRT-GPT-02);<br>– lebender Rückzug behält XP, Beute und Münzen bereits besiegter Gegner, kein Lohn;<br>– Gruppe: Lohn, Quest-XP, Kampf-XP und Münzen gleich geteilt wie `splitPool` (WIRT-GPT-07);<br>– Buchungen nur über `book()`, Gold nie unter 0; freiwillige Kosten nur, wenn bezahlbar;<br>– Auftrag: Anzahlung (`gear:deposit`), Restzahlung bei Abholung nur mit genug Gold (`gear:balance`), Übergabe erst danach (WIRT-GPT-03). |
| `sim/strategies.mjs` | Strategien als Parametersätze: `beobachtet`, `sofortkaeufer`, `zielsparer`, `vorsichtig`, `auftraggeber`, `auktionsjaeger`, `gruppe1`, `gruppe2`, `draufgaenger`. |
| `sim/run.mjs` | Experimente E1–E7, Ausgabe nach `out/sim/` (JSON und `RESULTS.md`). |
| `sim/checks.mjs` | Gezielte Gegenproben G1–G7 zu den Korrekturen nach dem GPT-Review, optional gegen den alten Prototyp (`--old`). Ausgabe nach `out/checks/`. |
| `data/checks/*.json` | Prüfdaten für G1/G2 (Teilimport, gebuchte Werte, tödlicher Import). **Keine Messungen.** |
| `data/combat_provisional.json` | Vorläufige Kampf- und Aktivitätsbänder mit Quellenangabe, dazu `work_board`: die Questfamilien der Engine (Gewichte, Kampf oder nicht, qtype, scope, Schutzperson). |
| `data/market_variants.json` | Sortimentsvarianten:<br>– V0 Ist .311;<br>– V1 Stufen;<br>– V2 regional;<br>– V3 Reisehändler;<br>– V4 Auftrag;<br>– V5 Auktion;<br>– V6 alles;<br>– V6_kalender. |
| `data/example_tactical_lab_import.json` | Formatbeispiel für die Übergabe aus dem Tactical Lab. **Keine Messung.** |

## Ausführen

Voraussetzungen: Node ≥ 20 und Python 3, nur Standardbibliotheken.

```bash
python3 extract/runs.py <main-Checkout>/testrun_10b out
```

```bash
python3 extract/report.py out/runs.json out
```

```bash
node sim/run.mjs all --seeds 20
```

```bash
node sim/run.mjs matrix --seeds 20 --combat data/example_tactical_lab_import.json
```

```bash
node sim/checks.mjs --seeds 20 --old <Checkout von c796d6cf>
```

> **Stand der Ergebnisse:** `out/sim/` stammt vom Prototyp vor der Korrektur (c796d6cf) und wurde im Korrekturauftrag bewusst nicht neu als Matrix erzeugt. Aktuell sind `out/checks/` (G1–G7 und eine kleine Teilmenge alt gegen neu). Eine neue Matrix folgt erst mit Tactical-Lab-Zeilen.

Laufzeit `all` mit 20 Seeds: etwa 70 s auf 4 vCPU. Jedes Ergebnis ist eine reine Funktion aus Engine-Stand, Datendateien und Seeds; alle drei stehen in jeder JSON-Ausgabe unter `meta`.

## Experimente

| Nr. | Frage | Ausgabe |
|---|---|---|
| E1 | Kalibrierung: Basislinie gegen Aufnahmen (Mensch, .307k) | `calibrate.json` |
| E2 | Strategien × Varianten × Klassen, F bis Ende E:<br>– Tempo;<br>– Gold am Rangende;<br>– Einnahmen und Ausgaben;<br>– LE;<br>– Käufe, Reisen, Auktionen, Aufträge. | `matrix.json` |
| E3 | Zeit bis zur Leistbarkeit für jede F/E-Ware:<br>– Eingaben, Realstunden;<br>– Level in der Zeit;<br>– Anteil am Rangeinkommen. | `afford.json` |
| E4 | Reisen, Auftrag, Auktion: Mehrgewinn gegen das beste lokale Angebot zum selben Budget | `trips.json` |
| E5 | Effektbepreisung:<br>– Gleichwert-Aufschlag je Effekt, Grundart und Rang;<br>– wirkungslose Kombinationen;<br>– Faktorkandidaten. | `effects.json` |
| E6 | Rangkurve F…S:<br>– XP-Bedarf, Quest-XP, Lohnband;<br>– Einkommen, Waffen- und Rüstungspreise;<br>– Beute- und Richtwertfaktor. | `rankcurve.json` |
| E7 | Sensitivität: Kampfbänder niedrig/mittel/hoch, Ausrüstungsgewicht, Reserve, Arbeitslevel | `sensitivity.json` |

## Erweitern

- **Neuer Rang D/C…:** Für die Produktseite ist kein Code nötig:
  - `rankOf`, `gearOfferProfile`, `contractReward` und `defeatXp` reichen bis S;
  - fehlende Lohnbänder wiederholen das letzte Band und werden in E6 markiert.
  - `effects.mjs` liest die Effektränge aus `gear.json`.
- **Neue Sortimentsvariante:** einen Eintrag in `data/market_variants.json` anlegen, mit `extends`.
- **Neue Strategie:** einen Parametersatz in `sim/strategies.mjs` anlegen.
- **Tactical-Lab-Messung:** eine Datei mit Schema `avereth-econ-combat-v1` und den Feldern `encounters`, `effect_condition_share` und `measured` über `--combat` übergeben. Format siehe `data/combat_provisional.json` (`encounters_schema`).
- **Gemeinsame Infrastruktur** (Tactical Lab D9): Seeds (`sim/rng.mjs`), Bandstatistik (`sim/stats.mjs`) und JSON+Markdown-Berichte sind bewusst schlicht und lassen sich in eine gemeinsame Runner-Schicht überführen.

## Grenzen (bewusst)

- **Kampf** ist vorläufig: Bänder aus Aufnahmen plus Kampfkraftmodell. Siegquoten je Ausrüstungsstufe kommen erst aus dem Tactical Lab.
- **Kein Skillmodell:** Handbücher und Steine wirken nur als Ausgabe. Ein Stein zählt in der Auktion pauschal 0,5 LE (Annahme).
- **Zeit:** Die Spielzeit je Eingabe ist aus den Aufnahmen gemittelt (≈ 22 Spielminuten). Rast, Herberge und Reise sind vereinfacht.
- **Gruppe:** 0, 1 oder 2 Begleiter mit Teilung wie in der Engine; der Kampfbeitrag der Begleiter ist pauschal, bis Begegnungszeilen mit Gruppengröße vorliegen. Verkaufserlöse und Sachbeute folgen einer angenommenen Gleichteilung.
- **Questfamilien:** Kampfzahl und Begegnungschance unterwegs je Familie sind Annahmen bis zur Questsimulation; die Zeit je Auftrag ist auf die Aufnahmen geeicht.
- **Prüfimporte** unter `data/checks/` tragen den Status `example` und werden nie als gemessen ausgewiesen.
- **Keine NPC-Ökonomie**, keine Nachfrage und keine Preisbildung außer der Auktion gegen feste, deterministische Obergrenzen.
