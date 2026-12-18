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
| `sim/combat_interface.mjs` | Die Naht zum Tactical Simulation Lab, `outcome(activity, ctx, rng)`. Zwei Ebenen:<br>– vorläufige Bänder je Aktivität;<br>– gemessene **Begegnungszeilen** je Typ, Klasse, Level, Abstand, Gruppengröße, Profil und LE: `p_win`, `p_death`, `p_flee`, Runden, Tränke, MP/STA. |
| `sim/market.mjs` | Sortiment als Daten: Stufen, Regionalbörsen, Reisehändler, Auftrag, Auktion. Rotation ist deterministisch je Ort und Periode, ohne Reroll. Preise kommen immer aus `priceOf`. |
| `sim/effects.mjs` | Effektbepreisung: LE eines Effekts × Gold je LE der Qualitätsleiter derselben Grundart. Dazu Seltenheit und Kaufkraftanteil. |
| `sim/adventurer.mjs` | Ein Abenteurer über die Kampagne:<br>– Gildenarbeit (G1: Level aus der Gefahrenlage), Kämpfe, Buchungen (`book(Kategorie, Betrag)`);<br>– Levelaufstieg, Einkauf, Verkauf, Reise;<br>– Warten als Rast, Auftrag, Auktion, Gruppenanteil. |
| `sim/strategies.mjs` | Strategien als Parametersätze: `beobachtet`, `sofortkaeufer`, `zielsparer`, `vorsichtig`, `auftraggeber`, `auktionsjaeger`, `gruppe`, `draufgaenger`. |
| `sim/run.mjs` | Experimente E1–E7, Ausgabe nach `out/sim/` (JSON und `RESULTS.md`). |
| `data/combat_provisional.json` | Vorläufige Kampf- und Aktivitätsbänder mit Quellenangabe. |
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
- **Gruppe:** ein Begleiter mit Lohnanteil und pauschalem Kampfbeitrag.
- **Keine NPC-Ökonomie**, keine Nachfrage und keine Preisbildung außer der Auktion gegen feste, deterministische Obergrenzen.
