# Belege zur Abnahme .282

Gehört zu [Abnahme und Installation .282](../AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md).

## Dateien in diesem Ordner

| Datei | Inhalt |
|---|---|
| [`diff_281_282_produkt.diff`](diff_281_282_produkt.diff) | `git diff 8d49ec3a c31c7847` über das Produkt (`src`, `content`, `lorebook`, `schemas`, `index.js`, `style.css`, `manifest.json`, `package.json`): 44 geänderte Dateien (keine neue), rund 0,3 MB; davon im Abschlusscommit `src/util.js`, `manifest.json`, `package.json` und die Revisionszeile des Narratorvertrags |
| [`diff_281_282_tests_werkzeuge.diff`](diff_281_282_tests_werkzeuge.diff) | `git diff 8d49ec3a c31c7847` über `tests` und `tools`: 66 Dateien (17 neu: 13 Paketdateien `r282_k*`, `r282_review`, `r282_campaign`, `accepted_r282.json`, `campaign282_smoke.mjs`), rund 0,37 MB; angepasste Tests mit Begründung im Paketprotokoll |
| [`host_campaign282_notes.json`](host_campaign282_notes.json) | Prüfungen und Notizen des abschließenden isolierten ST-Laufs `campaign282` auf Build 4.3.0-c.6.6.282 (SillyTavern 1.19.1, Mockprovider, neue Kampagne, Startbrett ohne Einstiegsjagd, Seed 11): OK 69/69, 0 Seitenfehler, kein Providerrequest |
| [`host_campaign282_board281_notes.json`](host_campaign282_board281_notes.json) | Prüfungen und Notizen des Gegenlaufs `campaign282` mit dem Brett von .281 (`AVERETH_CAMPAIGN282_BOARD=281`, dessen eigene Einstiegsjagd bleibt; vor der Versionsanhebung): OK 68/68 |

## Belege im Produktrepository (nicht kopiert)

Abschlusscommit [`c31c7847`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c31c78473a542deabe4ee7a60ae6d70b73dc3573).

| Beleg | Ort |
|---|---|
| Paketprotokoll (K1–K13, Gegenreview, Gesamtabnahme) | [`docs/BUILD_282_KORREKTUREN.md`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c31c78473a542deabe4ee7a60ae6d70b73dc3573/avereth-engine/docs/BUILD_282_KORREKTUREN.md) |
| Prüfdateien Rot/Grün | `tests/v4/r282_k1.test.js` … `r282_k13.test.js` (68 Tests), `r282_review.test.js` (12 Tests) |
| Node-Hostkampagne | `tests/v4/r282_campaign.test.js` |
| Replay-Abnahmeliste | `tests/replay/accepted_r282.json` (erbt `accepted_r281.json`; 115 Records, protocol 88, mechanical 26, semantic 1) |
| ST-Modus | `tools/st_live/campaign282_smoke.mjs` (Registrierung in `isolated.mjs`/`run_c.mjs`; Haken `inFight`, `opening`, `startCalls` in `campaign279_smoke.mjs`; Exporte in `campaign281_smoke.mjs`) |

Alle Prüfungen laufen offline, ohne Provider; SillyTavern nur in der isolierten Sandbox mit Mockprovider. Die Ablations- und Klassifikationsskripte des Replays sind Arbeitswerkzeuge der Abnahme und nicht eingecheckt; das Paketprotokoll nennt Verfahren und Ergebnis.
