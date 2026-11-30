# User22 · Skripte und Daten zum Claude-Gegenreview

Zum [Gegenreview](../CODEX_GEGENREVIEW.md).

Alle Skripte lesen nur, senden keine Providerrequests und ändern kein Produkt. `<engine-root>` ist ein Checkout von `avereth-engine`, im Review `27bd6846` (.277) und `d3887115` (.278-Lesestand). Die Befehle laufen aus diesem Ordner.

## Originalauswertung

| Skript | Ausgabe | Inhalt |
|---|---|---|
| `zeitleiste.py ../originals` | `daten/zeitleiste.txt` | Alle Nachrichten mit Text, HUD-Eingabe, Route, IR und allen Events |
| `kaempfe.py ../originals` | `daten/kaempfe.txt` | Die drei Kämpfe aus den Encounter-Snapshots: Reihenfolge, Linie, Logeinträge, Werte |
| `perf_stlog.py ../originals/st_log_01.txt` | `daten/perf_stlog.json` | Requests je Rolle, Usage, `created` (Startzeit), Abbruch |
| `zeiten.py ../originals` | `daten/zeiten.json` | Planner-/Extractor-ms, sichtbare Wartezeit, Eingabe vor Weltende |
| `extractor_antworten.py ../originals/st_log_01.txt ../originals/chat.jsonl` | `daten/extractor_antworten.json` | Die 24 rohen Extractor-Antworten, den Narrator-Nachrichten zugeordnet |
| `pulse_runs.py ../..` | `daten/pulse_runs.json` | PULSE-Würfe, offene Fenster und erste Partyannäherung über alle archivierten Runs |

## Gegenproben (Node, Originalstand gefaltet)

| Skript | Ausgabe .277 / .278 | Frage |
|---|---|---|
| `replay_extractor.mjs <root> ../originals/chat.jsonl daten/extractor_antworten.json` | `daten/replay_extractor_277.json` / `_278.json` | Entscheidet der Build die echten Extractor-Antworten wie im Original? 22/24 gleich, M8/M10 sind Schemaprüfungen der Laufzeit; .278 = .277 |
| `probe_r2_namensquellen.mjs <root>` | `daten/probe_r2_277.json` / `_278.json` | Namensquellen A–G (synthetisch) |
| `probe_r2_user22.mjs <root> ../originals/chat.jsonl` | `daten/probe_r2_user22_277.json` / `_278.json` | M24 im Original: Subjekt, `from` = Plakette, Hüterin → Dole, Leck |
| `probe_r3_partyangebot.mjs <root> ../originals/chat.jsonl` | `daten/probe_r3_277.json` / `_278.json` | M16–M18, 60:40 mit Sprecher, Annahme und Auszahlung, PC-Gegenangebot |
| `probe_r4_taktik.mjs <root> ../originals/chat.jsonl` | `daten/probe_r4_277.json` | Taktikoptionen des Party-Tabs vor und in den Kämpfen |
| `probe_kleinbefunde.mjs <root> ../originals/chat.jsonl daten/extractor_antworten.json` | `daten/probe_kleinbefunde_277.json` / `_278.json` | M54 Reihenfolge leave/Thread, M36 Erinnerung |

In den Proben ist die Ownership-Assertion wie im Produkt ausgeschaltet. `tests/helpers.js` schaltet sie für die Testsuite ein.

## Kampfsimulation

`sim_zielwahl_kiting.mjs <root> <n> [szenario,…]` nutzt die V2-Bibliothek der E-Kalibrierung (`recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim/simv2lib.mjs`) auf den echten Produktpfaden. Varianten gibt es nur in einer **isolierten Kopie** des Engine-Ordners:

1. `src/party_line.js` durch `daten/variantenkopie_party_line.js` ersetzen (Umgebungsvariable `U22_TARGET` = `product` | `reach` | `reach_threat` | `sapient_reach`).
2. `daten/variantenkopie_combat.diff` auf `src/combat.js` anwenden (`U22_DASH=1` aktiviert den Sprint).
3. Ohne Variablen verhält sich die Kopie wie das Produkt.

Ergebnisse: [`daten/sim_zusammenfassung.md`](daten/sim_zusammenfassung.md). Rohdaten liegen in `daten/sim_*.json`, n = 60 je Zeile.

## Kampflinien-Prototypen

`node kampflinie/frames.mjs <root> ../originals/chat.jsonl > kampflinie/frames.json` berechnet alle Bänder mit der Produktfunktion `lineBand`. Danach baut `python3 -I kampflinie/baue.py` aus `vorlage.html` die Datei `prototypen.html`, die offline per Doppelklick läuft. Die Screenshots (`*.png`) zeigen den Chief-Kampf (M43, M45 schmal/dunkel) und die Lookouts (M25).
