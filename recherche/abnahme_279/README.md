# Belege zur Abnahme .279

Gehört zu [Abnahme und Installation .279](../AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md).

| Datei | Inhalt |
|---|---|
| [`diff_278_279_produkt.diff`](diff_278_279_produkt.diff) | `git diff 208b9b1d fd1772a7` über das Produkt (`src`, `content`, `index.js`, `style.css`, `manifest.json`, `package.json`): .279 gegenüber dem abgenommenen .278 |
| [`diff_278_279_tests_werkzeuge.diff`](diff_278_279_tests_werkzeuge.diff) | `git diff d3887115 646f13ad` über `tests` und `tools`: neue und angepasste Tests, Fixtures User22 (binär, nur genannt), Replay-Liste `accepted_r279.json`, Hostprüfungen `line279` und `campaign279` |
| [`kontextmessung_278_279.json`](kontextmessung_278_279.json) | Zusammenfassung der Messung `tools/context_measure.mjs` (.278 gegen .279, Budget 1400, 1070 Züge) |
| [`sim/`](sim/README.md) | K3.4: Simulation der Zielwahl (23 Szenarien × 60, .278 gegen .279) und E-V2-Kandidatenetagen (`F_party`) |
| [`bilder/`](bilder/) | Kampflinie: im Host (isolierte SillyTavern 1.19.1, User22 M43 von .279 gespielt) breit mit markiertem Ziel und Reichweite sowie schmal; offline aus den User22-Originalständen M43 und M25 |

Der Commit `646f13ad` (Branch-Kopf) ändert gegenüber dem Produkt `fd1772a7` nur Prüfwerkzeuge. Die Hostprüfungen liefen in isolierten SillyTavern-1.19.1-Sandboxen mit Mockprovider.
