# Belege zur Abnahme .280

Gehört zu [Abnahme und Installation .280](../AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md).

| Datei | Inhalt |
|---|---|
| [`diff_279_280_produkt.diff`](diff_279_280_produkt.diff) | `git diff eddeb001 502b4c76` über das Produkt (`src`, `content`, `index.js`, `style.css`, `manifest.json`, `package.json`): 25 Dateien |
| [`diff_279_280_tests_werkzeuge.diff`](diff_279_280_tests_werkzeuge.diff) | `git diff eddeb001 502b4c76` über `tests` und `tools`: vier neue Prüfdateien `r280_*`, angepasste Tests, Replay-Liste `accepted_r280.json`, Hostprüfung `line279` mit vereinbarter Führung |
| [`proben_eddeb001/`](proben_eddeb001/) | Ausgaben der [Fable-Proben](../AVERETH_279_FABLE_CODE_REVIEW/README.md) am Ausgangsstand .279 (`eddeb001`) |
| [`proben_502b4c76/`](proben_502b4c76/) | dieselben Proben am Produkt .280 (`502b4c76`) |
| [`host_line279_notes.json`](host_line279_notes.json) | Prüfungen und Notizen der Hostprüfung `line279` (isolierte SillyTavern 1.19.1, Mockprovider), 49/49 |

Die Proben laufen ohne Netz und ohne Modell gegen einen Checkout (`AVERETH_ENGINE=<checkout>/avereth-engine node <probe>`). Pfade in den Ausgaben sind durch `<engine>` ersetzt. `probe_tactic.mjs` endet auf .280 mit einem Fehler der Probe selbst: Sie erwartet eine Anfrage an das Hilfsmodell, die bei vereinbarter Führung nicht mehr gestellt wird („Hilfsmodell gefragt: 0“).
