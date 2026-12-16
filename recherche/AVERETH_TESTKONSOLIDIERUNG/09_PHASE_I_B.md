# Phase I-B · Welche Questtests bleiben?

Am 16.12.2026 zwischen [Produktintegration .297](../AVERETH_QUESTFORSCHUNG/13_QUESTFAMILIEN_F_E.md) und [Phase II-A](10_PHASE_II_A.md) durchgeführt. [Änderung a77d744c](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a77d744c938e24fbbebec977d9d7aabb7cb13127) umfasst ausschließlich Tests. 45 Dateien, 221 eingefügte und 448 entfernte Zeilen. Die Architektur aus .296 hatte bereits den Großteil der alten Generatorprüfungen entfernt.

## Zuständigkeiten nach dem Umbau

Pfade relativ zu `avereth-engine/tests/`, Testdateien mit Endung `.test.js`.

| Bestand | Entscheidung und geschützter Fehler |
|---|---|
| `v4/quest_families` aus .296 | Register, lokale Kandidaten, fehlende Bindung, Einstieg, Doppelbelegung, Zeitfenster und Architekturkorrekturen behalten. Neu prüfen, dass alle zehn Familien in F/E verfügbar und darüber ausgeschlossen sind. Ablauf und Nachbesetzung dürfen angenommene Arbeit nicht entziehen. Stichproben auf 12 bzw. 3 Seeds verkleinert. Die Verteilung ist separat mit [300 Seeds](../AVERETH_QUESTFORSCHUNG/13_BRETTMESSUNG.json) messbar. |
| `v4/quest_field` aus Phase 1 | Zehn konkrete Wege von der Buchung bis zur einmaligen Abrechnung plus sieben Gegenproben und Integrationsfälle erhalten. Ergänzt um zwei Fälle. Bei verpasster Frist einer Alternative muss die andere lieferbar bleiben. Nach Verbrauch der Ware darf ein zweiter Vertrag erst mit neuem Bestand auszahlen. |
| `ui/stage_guild` | Echter Klick im Desktop-Chromium auf das Geleitangebot. Nur eine Annahme auslösen und nächste Zielangabe nach dem Zustandswechsel prüfen. Die Fachlogik bleibt in V4. |
| `v4/r287_board`, `r281_contract_v2`, `r281_contract_settle`, `r281_d1a_acceptance`, `r282_k3`, `d4_recovery` | Erhalten. Veröffentlichung vor Kenntnis, Bindung, Halt, READY, Teilabschluss, Rücknahme, Identität und Verlust sind auch für lokale Angebote relevant. `quest_fixture.js` bleibt als Adapter für gezielt konstruierte alte Verträge. |
| `v4/n9_recover_paused`, `helpers.js` | Leere Pausendatei entfernt, globale Inhaltsmutation `offeringRecover` und ihre 14 Aufrufe entfernt. Neue Bergung ist am echten Brett aktiv. Der alte Pausenschalter ist kein Schutzfall mehr. |
| `replay/user18_266`, `naturtest_hunt` | Isolierte Formprüfungen für `parseInitialBoard` mit doppelten Ortsnamen bzw. die alte Sprachprüfung des Jagdorts entfernt. Die sechs weiteren User18-Fälle sowie Spezies, Gebiet und Bewegung behalten. Die Eindeutigkeit der realen Bindungen prüft jetzt die Brettsuite. |
| `replay/mechnt_hunt`, `movement_chain` | MECH-01 vor Annahme am realen Brett in der Architektursuite verankert. Erzähler, Katalog und Anzeige bleiben geschützt. Raumprüfungen isolieren unbelegte neue Orte und erlauben den realen Atlasbezug der Gilde ohne neue Innenräume. |
| Weitere geänderte V4-Dateien | Ungenutzte Generatorfunktionen, Importe und Antwortvorlagen beseitigt. Unabhängige Szenarien einschließlich Jagd, Party, Besitz und Kampagnen bleiben erhalten. Dateiliste über den Commit oben. |

## Gezielt geprüft

| Lauf | Erfolg | Dauer |
|---|---:|---:|
| 36 bearbeitete V4-Dateien | 328/328 | 11,78 s |
| `quest_field` und `quest_families` | 39/39 | 1,10 s |
| Vier Replay-Dateien aus der Tabelle | 84/84 | 16,14 s |
| Geleit in der Spielbühne | 1/1 | 2,47 s |

Die Läufe überlappen sich. Nach der Integration genügt zum Einstieg `npm run test:quick -- quest_families quest_field stage_guild`. Bei Änderungen an Abgabe oder Revision zusätzlich die betroffenen Vertrags- und Kampagnenfälle auswählen. Alte Eingabeformate und Referenzdaten wurden in dieser Phase nicht umgeschrieben.
