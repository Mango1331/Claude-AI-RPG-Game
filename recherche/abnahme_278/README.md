# Belege zur Abnahme .278

Gehört zu [Abnahme und Installation .278](../AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md).

| Datei | Inhalt |
|---|---|
| [`diff_277_278_produkt.diff`](diff_277_278_produkt.diff) | `git diff cd5a9536 208b9b1d` über das Produkt (`src`, `content`, `index.js`, `style.css`, `manifest.json`, `package.json`): .278 gegenüber dem abgenommenen .277 |
| [`diff_277_278_tests_werkzeuge.diff`](diff_277_278_tests_werkzeuge.diff) | `git diff 27bd6846 d3887115` über `tests` und `tools`: neue und angepasste Tests, Replay-Liste `accepted_r278.json`, Hostprüfung `campaign278`, Messwerkzeug `context_measure.mjs` |
| [`kontextmessung_277_278.json`](kontextmessung_277_278.json) | Zusammenfassung der Messung `tools/context_measure.mjs` (.277 gegen .278, Budget 1400, 1070 Züge) |

Der Commit `d3887115` (Branch-Kopf) ändert gegenüber dem Produkt `208b9b1d` nur Tests und Prüfwerkzeuge. Bilder enthält diese Abnahme nicht; die Hostprüfungen liefen in isolierten SillyTavern-1.19.1-Sandboxen mit Mockprovider.
