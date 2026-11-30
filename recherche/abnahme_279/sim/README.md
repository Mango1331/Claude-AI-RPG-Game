# .279 · K3.4 – Zielwahl nach Reichweite: Simulation

Gezielte Simulation über die echten Produktpfade (V2-Bibliothek der [E-Kalibrierung](../../AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/README.md): `playerTurn` → `combatTurn` → `runCombat`, Partylinie, Begleiter-KI). Kein Variantenkode: dieselben Szenarien und Seeds laufen gegen .278 (`d3887115`) und .279, je 60 Läufe. Auswertung im [Bericht §2.3](../../AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#k3).

| Datei | Inhalt |
|---|---|
| [`sim279_reach.mjs`](sim279_reach.mjs) | Skript: 23 Szenarien (Original-Chief, Mage mit Nahkampfbegleiter, Mage allein, Startbänder MEDIUM/LONG, Fernkämpfer, Personen als Gegner, mehrere erreichbare Gegner, Schutz/Fokus, Ressourcenmangel, andere Klassen); Initiative getrennt nach „Alaric direkt vor dem Gegner“ |
| [`zielwahl_r278.json`](zielwahl_r278.json), [`zielwahl_r279.json`](zielwahl_r279.json) | Ergebnisse je Szenario |
| [`ev2_F_party_r278.json`](ev2_F_party_r278.json), [`ev2_F_party_r279.json`](ev2_F_party_r279.json) | E-V2-Kandidatenetagen, Teil `F_party` (72 Zellen × 40), unverändertes [`run_calib.mjs`](../../AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim/run_calib.mjs); die Zeilen sind byte-gleich |

Reproduktion (isolierte Worktrees beider Stände, aus diesem Ordner):

```bash
node sim279_reach.mjs <engine .278> ../../AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim/simv2lib.mjs 60 > zielwahl_r278.json
```

```bash
node sim279_reach.mjs <engine .279> ../../AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim/simv2lib.mjs 60 > zielwahl_r279.json
```

```bash
cd ../../AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim && node run_calib.mjs <engine> <ausgabeordner> r279 F_party
```

Alle Zahlen sind Simulationsergebnisse, keine Produktwerte.
