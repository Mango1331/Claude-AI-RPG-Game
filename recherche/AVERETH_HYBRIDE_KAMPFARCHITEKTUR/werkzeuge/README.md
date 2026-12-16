# Werkzeuge

[← Übersicht](../README.md)

Alle Skripte sind reines Node (ESM, keine Abhängigkeiten) und laufen **offline**: keine Modellaufrufe, kein Netz, keine Änderung an den Repos. Die Pfade am Dateianfang zeigen auf die Arbeitskopien dieser Forschung und müssen für einen Nachlauf angepasst werden:

| Platzhalter im Code | Bedeutung |
|---|---|
| `/home/user/hc/avereth-engine` | Checkout von `experiment/hybrid-combat-architecture` |
| `/home/user/a0/avereth-engine` | Checkout von .302 (`8a79798b`) |
| `…/scratchpad/analysis/p298/avereth-engine` | `git archive 8ba56b4e` (.298), mit dem die II-B-Aufnahmen reproduzierbar sind |
| `…/scratchpad/analysis/measure/` | Ordner `messung/` und die erzeugten `turns.<quelle>.json` |
| `…/scratchpad/hc/cue_rows3.json`, `cue_results3.json` | Ausgaben von `cue_replay3.mjs` (= die beiden Replay-Dateien in `daten/`) |

| Skript | Zweck | Ausgabe |
|---|---|---|
| `messung/lib.mjs` | Quellen (II-B, Fixtures), Laden, Aufruf-Sammler (`ENGINE=` wählt den Produktcode) | – |
| `messung/steps.mjs` | Prüfung „ein bezahlter Aufruf ↔ genau eine Eingabe“ in den II-B-Aufnahmen | Konsole |
| `messung/turns.mjs` | Kampfzug-Tabelle je Quelle inkl. X-Kontrafaktum (aufgezeichnete Antwort vs. `nothing` durch die Produkt-Extraktion) | `turns.<quelle>.json` |
| `messung/aggregate.mjs` | R7-Auswertung (Aufrufe, Zeiten, X-Ausbeute, Varianten A1–B3) | `results.json` = [`daten/r7_kampfzuege_ergebnis.json`](../daten/r7_kampfzuege_ergebnis.json) |
| `messung/engineside.mjs`, `messung/perf.mjs` | Engine-eigene Buchungen; Engine-Zeiten | [`daten/r7_engine_buchungen.json`](../daten/r7_engine_buchungen.json), [`daten/r7_perf.json`](../daten/r7_perf.json) |
| `cue_replay3.mjs` | wendet den **echten** `combatCue` des Experiments (`796b7155`) auf jede archivierte Kampfeingabe an, je Modus (`narrated`, `hybrid`, `hybrid_strict`, `mechanical`), mit Inhalt für `minds`; verbindet mit `turns.*.json`; misst `combat_since`-Blöcke wie der Host (nur an Zügen mit erzählender Antwort); zählt Eröffnungen und aufgeschobene Gildensiegel; ohne `pilot.gz` | [`daten/kampfregie_replay_zeilen.json`](../daten/kampfregie_replay_zeilen.json), [`daten/kampfregie_replay_ergebnis.json`](../daten/kampfregie_replay_ergebnis.json) |
| `drive.mjs` | treibt einen echten Fixture-Kampf (`s07_kampf:75`, `s09_party:31` …) mit HUD-Eingaben durch den Produktpfad, je Modus, Mock-LLM | Konsole |

**Stufe 2** ([09](../09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md)), Ordner `stufe2/`, gleiche Platzhalter:

| Skript | Zweck |
|---|---|
| `stufe2/narrated_vergleich.mjs` | `narrated` auf .302 gegen den Kandidaten (s07, s09, mit und ohne Einstellung): Kontext, Records, Kampferinnerung je Runde |
| `stufe2/quittung_zeilen.mjs` | Zeilen der lokalen Quittung mit und ohne Bühne, `end_ms`, Kampfzeit |
| `stufe2/since_kappe.mjs` | Tokens von `combat_since` bei 1–12 lokal beendeten Kämpfen |
| `stufe2/strict_lagen.mjs` | Suche nach einer Fixture-Lage, die `hybrid_strict` lokal ließe |

Die SillyTavern-Probe liegt im Experimentierbranch: `avereth-engine/tools/st_live/kampfregie_probe.mjs`. Aufruf nur in der markierten Sandbox:

```bash
node tools/st_live/isolated.mjs --mode base
```

```bash
AVERETH_ST_DIR=/tmp/avereth-st-sandbox/SillyTavern node tools/st_live/kampfregie_probe.mjs
```

Die Probe schreibt in den Sandbox-Ordner (`SillyTavern/avereth_live_smoke_c/`: `result.json`, `world_timings.json`, Screenshots). Ergebnis dieses Laufs: [`daten/sandbox_probe_ergebnis.json`](../daten/sandbox_probe_ergebnis.json), [`daten/sandbox_probe_zeiten.json`](../daten/sandbox_probe_zeiten.json); Bilder in [`bilder/`](../bilder/).

**Kampfforschung III** ([10](../10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md)), Ordner `stufe3/`. `/home/user/hc/avereth-engine` ist hier ein Checkout von `experiment/combat-commentary` (`27c9fdc6`):

| Skript | Zweck | Ausgabe |
|---|---|---|
| `stufe3/kommentar_replay.mjs` | wendet den echten `combatCue` des Kandidaten in fünf Varianten auf jede archivierte Kampfeingabe an und baut für jede Eingabe den echten Kommentarauftrag (`commentRequest`); braucht `messung/` und `turns.*.json` | `kommentar_rows.json` (Zeilen), `kommentar_replay.json` = [`daten/stufe3_kommentar_replay.json`](../daten/stufe3_kommentar_replay.json) |
| `stufe3/kommentar_zeit.py` | geschätzte Modellzeit je Variante aus den Zeilen (C aufgezeichnet, B aus dem Geschwindigkeitsmodell) | [`daten/stufe3_kommentar_zeit.json`](../daten/stufe3_kommentar_zeit.json) |
| `stufe3/kommentar_ende.py` | Anteil der Kampfenden an der Ersparnis, gerechnete Variante „`adaptive` mit erzählten Enden“, verlorene Weltbeiträge ohne C | [`daten/stufe3_kommentar_ende.json`](../daten/stufe3_kommentar_ende.json) |
| `stufe3/kommentar_groesse.mjs` | Größe des Kommentarauftrags auf den Kampfrunden der Fixtures s01, s07, s08, s10 | Konsole |

Die SillyTavern-Probe dieser Stufe liegt im Kandidaten: `avereth-engine/tools/st_live/kommentar_probe.mjs`. Aufruf nur in der markierten Sandbox:

```bash
AVERETH_ST_DIR=/tmp/avereth-st-sandbox/SillyTavern AVERETH_ST_OUT=/tmp/avereth-st-sandbox/out/kommentar timeout 1200 node tools/st_live/kommentar_probe.mjs
```

Ergebnis: [`daten/stufe3_sandbox_probe.json`](../daten/stufe3_sandbox_probe.json); Bilder `bilder/k3-*`.
