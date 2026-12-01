# Belege zur Abnahme .279

Gehört zu [Abnahme und Installation .279](../AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md).

| Datei | Inhalt |
|---|---|
| [`diff_278_279_produkt.diff`](diff_278_279_produkt.diff) | `git diff 208b9b1d fd1772a7` über das Produkt (`src`, `content`, `index.js`, `style.css`, `manifest.json`, `package.json`): .279 gegenüber dem abgenommenen .278 |
| [`diff_278_279_tests_werkzeuge.diff`](diff_278_279_tests_werkzeuge.diff) | `git diff d3887115 646f13ad` über `tests` und `tools`: neue und angepasste Tests, Fixtures User22 (binär, nur genannt), Replay-Liste `accepted_r279.json`, Hostprüfungen `line279` und `campaign279` |
| [`diff_279_gpt279_produkt.diff`](diff_279_gpt279_produkt.diff) | `git diff fd1772a7 eddeb001` über das Produkt: abschließendes Korrekturpaket GPT-279-01–06 (Bericht §9) |
| [`diff_279_gpt279_tests_werkzeuge.diff`](diff_279_gpt279_tests_werkzeuge.diff) | `git diff 646f13ad eddeb001` über `tests` und `tools`: neue Prüfdatei `k279_gpt279`, angepasste `k279_line`, Hostprüfung `line279` für die passive Linie |
| [`kontextmessung_278_279.json`](kontextmessung_278_279.json) | Zusammenfassung der Messung `tools/context_measure.mjs` (.278 gegen .279, Budget 1400, 1070 Züge) |
| [`sim/`](sim/README.md) | K3.4: Simulation der Zielwahl (23 Szenarien × 60, .278 gegen .279) und E-V2-Kandidatenetagen (`F_party`) |
| [`bilder/`](bilder/) | Kampflinie im Host (isolierte SillyTavern 1.19.1, User22 M43 gespielt). **Aktuell (GPT-279-06, `eddeb001`):** [`line279_passiv_desktop.png`](bilder/line279_passiv_desktop.png) und [`line279_passiv_phone.png`](bilder/line279_passiv_phone.png), passive Übersicht mit gewähltem Ziel und Reichweite, doppelte Pixeldichte. **Ersetzte Variante (`fd1772a7`):** `line279_desktop.png`, `line279_phone.png` und die Offlinebilder `line_44_desktop.png`, `line_44_st.png`, `line_26_desktop.png` |

**Stände.** Finales Produkt .279 ist `eddeb001`, zugleich Branch-Kopf. Es enthält das Korrekturpaket GPT-279-01–06 mit seinen Tests und Prüfwerkzeugen. Der zuvor abgenommene und vom GPT-Diffreview geprüfte Stand war `fd1772a7` (Produkt) mit dem Branch-Kopf `646f13ad` (nur Prüfwerkzeuge). Die Hostprüfungen liefen in isolierten SillyTavern-1.19.1-Sandboxen mit Mockprovider.
