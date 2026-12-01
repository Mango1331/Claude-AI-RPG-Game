# Belege zur Abnahme .281

Gehört zu [Abnahme und Installation .281](../AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md).

## Dateien in diesem Ordner

| Datei | Inhalt |
|---|---|
| [`diff_280_281_produkt.diff`](diff_280_281_produkt.diff) | `git diff 502b4c76 8d49ec3a` über das Produkt (`src`, `content`, `schemas`, `index.js`, `style.css`, `manifest.json`, `package.json`): 73 Dateien (6 neu), rund 1,2 MB. Stand Gegenreview 2 (`eb7bf81a`): 71 Dateien; Etappe 14 ergänzt `manifest.json` und `package.json` |
| [`diff_280_281_tests_werkzeuge.diff`](diff_280_281_tests_werkzeuge.diff) | `git diff 502b4c76 8d49ec3a` über `tests` und `tools`: 93 Dateien (44 neu), rund 1,35 MB. Stand Gegenreview 2: 87 Dateien, davon 41 neue Prüfdateien `r281_*`; angepasste Tests; Prüfer `tools/replay/mechanical_invariants.mjs`; Messwerkzeug `tools/context_measure.mjs`. Etappe 14: Replay-Liste `accepted_r281.json`, Node-Hostkampagne `r281_campaign`, Hostmodus `campaign281` (`tools/st_live/campaign281_smoke.mjs`, Registrierung in `isolated.mjs`/`run_c.mjs`, optionale Haken in `campaign279_smoke.mjs`) |
| [`host_campaign281_notes.json`](host_campaign281_notes.json) | Prüfungen und Notizen des einen isolierten ST-Laufs `campaign281` (SillyTavern 1.19.1, Mockprovider, neue Kampagne): OK 62/62 im zweiten Lauf, 0 Seitenfehler, kein Providerrequest (erster Lauf 61/62 wegen einer seit .280 veralteten Mock-Antwort im Smoke-Skript; kein Produktfehler, Mock korrigiert, Prüfung unverändert) |

Die drei Dateien stammen aus dem Abschluss von Etappe 14. Probenausgabeordner wie in .280 gibt es nicht: Die Fable-Proben wurden nach Auftrag A3 nicht pauschal wiederholt; wo eine Etappe sie nutzte, nennt das Etappenprotokoll Probe und Ergebnis.

## Belege im Produktrepository (nicht kopiert)

Stand Gegenreview 2 [`eb7bf81a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/eb7bf81ac45c2ece3670cd49a892ff23481d9ea1); Endfassung am Abschlusscommit [`8d49ec3a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8d49ec3a641b91af00cadb2067ab9e6faa7044df).

| Beleg | Ort |
|---|---|
| Etappenprotokoll (Etappen 0–14, Gegenreviews, Schalter, Vertragsversionen, Entscheidungsbedarf) | [`docs/BUILD_281_ETAPPEN.md`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8d49ec3a641b91af00cadb2067ab9e6faa7044df/avereth-engine/docs/BUILD_281_ETAPPEN.md) |
| Gemeinsamer GPT-Abgleich zu Gegenreview 1, Nutzerentscheidungen S1–S15 | [ebenda ab Zeile 1149](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/eb7bf81ac45c2ece3670cd49a892ff23481d9ea1/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1149) |
| Befund-/Ursachenmatrizen am Ausgangsstand (Etappe 0) | [`docs/build281/e0_matrix_*.json`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/eb7bf81ac45c2ece3670cd49a892ff23481d9ea1/avereth-engine/docs/build281) |
| F-M0-Rohdaten und Aufrufe (Etappe 0) | [`docs/build281/e0_fm0_rohdaten/`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/eb7bf81ac45c2ece3670cd49a892ff23481d9ea1/avereth-engine/docs/build281/e0_fm0_rohdaten) |
| Messblatt F5a, A/B-Rohwerte, M-Sem/M-P, M-L (Etappe 8) | [`docs/build281/e8_kontext/`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/eb7bf81ac45c2ece3670cd49a892ff23481d9ea1/avereth-engine/docs/build281/e8_kontext) |
| Messblatt F5b und Rohwerte (Etappe 9) | [`docs/build281/e9_verzeichnisse/`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/eb7bf81ac45c2ece3670cd49a892ff23481d9ea1/avereth-engine/docs/build281/e9_verzeichnisse) |
| Auflösungsproben User22 (Etappe 9) | [`docs/build281/e9_aufloesung/`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/eb7bf81ac45c2ece3670cd49a892ff23481d9ea1/avereth-engine/docs/build281/e9_aufloesung) |
| Messblatt Kontextkosten B Paket 2 (Etappe 10) | [`docs/build281/e10_b2/`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/eb7bf81ac45c2ece3670cd49a892ff23481d9ea1/avereth-engine/docs/build281/e10_b2) |
| Prüfdateien Rot/Grün | `tests/v4/r281_*.test.js` (41 Dateien, 205 Tests am Stand Gegenreview 2) |
| Node-Hostkampagne (Offline-Integration a) | `tests/v4/r281_campaign.test.js` 1/1 grün – eine neue Kampagne im Node-Hostpfad: Gilde, Brett mit Vertrag v2 (REACH, Anker), Reise mit PULSE-Halt und Fortsetzung, REACH und Abrechnung an der Theke, Teilkauf eines Loses, Swipe/Regenerate/Edit ohne Doppelbuchung, JSON-Speichern/Laden, Dungeoninstanz betreten und verlassen; je Schritt nur die erwarteten Modellaufrufe (16 plan, 18 extract, 1 board) |
| Replay-Abnahmeliste | `accepted_r281.json` 2235 Fälle, 1478 abweichend gegen die Baseline .126, alle mit exaktem Fingerabdruck abgenommen, 0 offen; `accepted_r281.json` (erbt von `accepted_r280.json`) nimmt 383 Records neu ab – 17 Ursachenklassen (protocol 233, semantic 93, mechanical 57), jeder Record einzeln nachgewiesen; `replay:check --categories` ohne `unexplained` |

Alle Messungen und Proben laufen offline, ohne Netz, Modell und Provider. Kurzproben der Etappen sind nicht eingecheckt; das Protokoll nennt sie. Statisch geprüfte Punkte sind im Bericht als statisch ausgewiesen, nicht als ausgeführt.
