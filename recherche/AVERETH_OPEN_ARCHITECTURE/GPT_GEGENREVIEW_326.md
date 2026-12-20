# GPT-Gegenreview .326 – Mini-Korrektur
20.12.2026 · Keine Produktänderung

## Ergebnis: GO
A0 `experiment/211-openrouter-helper-single-runner` verifiziert auf `0f4fcb4c42590e5da72e155bc881ac9ca50f0f91`, .326. Main vor Review `ea4acce807649824372137dd7925c048945e31d1`. Ein Commit und neun geänderte Dateien gegenüber .325 `47d63d409a376eb1556a2ee390ffbe676bcb3f84`. Versionsnummer konsistent in manifest, package und util. Nur beauftragte Korrekturen und Regressionen; keine UI-, Balance- oder Narrator-Änderung.

| Befund aus [GPT-325](GPT_GEGENREVIEW_325.md) | Urteil |
|---|---|
| GPT-325-01 alte Kombinationen und Entwicklungsnachfolger | geschlossen |
| GPT-325-02 mechanischer Gildenabschluss bei verdeckter Person | geschlossen |

**GPT-325-01:** `acceptSkill` nutzt `resolvedSkill`, bei fehlender Bindung zusätzlich zugeordneten Entwicklungsnachweis, Parent/Root, vorhandene Skills und gültige Kombination bzw. Ersetzung. P5 bleibt beim Nachfolger erhalten. Explizit falsche Waffenfamilie, Nebenhand, Root, konkurrierende Ersetzung und Nachweis werden nicht als Migration umgedeutet; Tests prüfen die Ablehnung ohne Zustandsänderung. Die alte unabhängige Probe aus .322 (Guarded Razor Cut und Ascendant Guarded Razor Cut, reale Angebotsfunktionen mit synthetischen Kampfnachweisen) erneut gegen .326 ausgeführt: beide früheren Ablehnungen entfallen. Auch Codex' [Versionswechselbeleg](326/old-offers.json) bestätigt korrekte Familien, Save/Reload, einmalige Annahme und P1/P5. Keine Änderung der Erzeugung frischer Angebote.

**GPT-325-02:** Prüfung der Schalterverfügbarkeit jetzt vor Buchung im `commandSequence` mit `staffedDesk`, nicht erst beim lokalen Panel. Ein bloßer Narrator-Fallback hätte nicht genügt. Die neue Testsuite prüft Annahme, Abgabe, Beförderung und unabhängiges öffentliches Brett mit benannter verfügbarer Person, Verdeckung, Abwesenheit, Tod, fehlender Wahrnehmung, abweichendem Ort und Mehrdeutigkeit. Ältere anwesende öffentliche Rollen dürfen fehlende Ortsfelder ergänzen, nicht widersprechende.

Eigene zusätzliche Gegenprobe im tatsächlichen Glassmere-HUD-Ablauf:
- verdeckter Clerk: `context`, genau Narrator+Extractor (geskriptet), Quest weiterhin aktiv, Gold/XP unverändert, kein NPC erzeugt;
- benannter wirklich anwesender Clerk ohne at/home: `panels`, 0 Aufrufe, Quest abgeschlossen, +30 Gold, XP gebucht und Level-up, keine neue Person;
- Clerk mit widersprechendem home trotz Anwesenheit: `context`, Quest aktiv, kein Gold/XP, keine neue Person.

## Prüfnachweise
- [Codex-Release](326/release.json) 1278/1278 in 181 Dateien, 151265 ms; SHA letzter Produktcommit, dirty=false, keine Fehler/Skips/TODO.
- [Codex ST-Kampagne](326/ST.json) 81/81 auf demselben letzten Commit, 216 s, 63 geskriptete Aufrufe, keine Seitenfehler. Anders als bei .325 musste keine ältere ST-Abnahme angerechnet werden.
- **Unabhängig 145/145** in denselben 16 Testdateien wie GPT-325 (7 Tests zusätzlich), 3003 ms. Aufbau: vorhandener selektiver .325-Prüfbaum, alle neun .326-Dateien aktualisiert und per Git-Blob-Hash verifiziert. `tests/v4/{arch4_failsoft,local_travel,online_block,ap04_booked_since,u38_bow_growth,u38_chains,u38_start_styles,mv317_combat,stage_guild_routine}.test.js`; `tests/ui/{stage_presentation,stage_portraits,stage_portraits_cast,stage_rig,stage_rig_cast,stage_recipes,stage_resident}.test.js`. Zusätzlich die oben beschriebenen direkten Gegenproben.
- Produkt-ZIP laut [Integrationsbericht](INTEGRATION_326.md) gegen Commit geprüft; eigener Review hat keine ZIP-Vollprüfung, keine komplette Release-Suite, keine erneute echte Browserkampagne und keine Live-Modellanfragen durchgeführt.

**Keine weiteren blockierenden Befunde in diesem gezielten Review.** .326 für den persönlichen Spieltest technisch geeignet. Der neue GD1–GD4-Forschungsauftrag kann auf dem aktuellen Produktstand separat fortgesetzt werden; kein Grund für einen weiteren Mini-Korrekturpatch.
