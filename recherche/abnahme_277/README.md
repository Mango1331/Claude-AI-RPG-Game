# Belege zur Abnahme .277

Gehört zu [Abnahme und Installation .277](../AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md).

| Datei | Inhalt |
|---|---|
| [`diff_276_277_produkt.diff`](diff_276_277_produkt.diff) | `git diff d2a4ba58 cd5a9536` über das Produkt (`src`, `content`, `index.js`, `style.css`, `manifest.json`, `package.json`): .277 gegenüber dem abgenommenen .276 |
| [`diff_276_277_tests_werkzeuge.diff`](diff_276_277_tests_werkzeuge.diff) | `git diff d2a4ba58 27bd6846` über `tests` und `tools`: neue und angepasste Tests, Replay-Liste `accepted_r277.json`, Hostprüfung `campaign277`. Die Fixtures `user21_276*.jsonl.gz` sind binär und hier nicht ausgeschrieben. |

Die Commits `0227c5f0` und `27bd6846` (Branch-Kopf) ändern gegenüber dem Produkt `cd5a9536` nur Prüfwerkzeuge. Bilder enthält diese Abnahme nicht; die Hostprüfungen liefen in isolierten SillyTavern-1.19.1-Sandboxen mit Mockprovider, ohne private Bilder.
