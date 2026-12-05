# Avereth – aktuelle Testbasis

**User24 auf .283 · Glassmere, Seed 777704589.** Der neue persönliche Run umfasst 31 Eingaben, 497 Events und zwei abgeschlossene Gildenaufträge. Die Prüfung reproduziert den verlorenen Ausgang bei offener Händlersuche und den irreführenden Kaufhinweis für Badangebote. Eine NPC-Gruppe hatte das erste Käferpaar vor Alarics Eintritt erledigt. Exakter Installationscommit unbekannt, [Claude-Gegenreview und GPT-Abgleich](user-20261202-204327-283/CODEX_GEGENREVIEW.md#gpt-abgleich) abgeschlossen. Die Patchentscheidung steht aus. [Originale und Manifest](user-20261202-204327-283/README.md) · [GPT-Review und Wartezeiten](user-20261202-204327-283/REVIEW.md) · [Spielerfeedback und Reisekartenidee](user-20261202-204327-283/USER_FEEDBACK_REVIEW.md)

**User23 auf .283 ist archiviert und unabhängig von GPT ausgewertet:** [Originale/Manifest](user-20261202-141141-283/README.md), [Runreview](user-20261202-141141-283/REVIEW.md), [Feedback/Ideen](user-20261202-141141-283/USER_FEEDBACK_REVIEW.md), [Performance](user-20261202-141141-283/PERFORMANCE.md). M0–M44, 22 Eingaben, 41 Eventrecords/335 Events, Seed 1729107970; Snapshot endet mit PC-Tod. Exakter installierter Commit unbekannt, angeleitete Referenz `8e94fc35`. Ein bestätigter READY-Anzeigefehler; kein Produktpatch. [Claude-Gegenreview](user-20261202-141141-283/CODEX_GEGENREVIEW.md) abgeschlossen (R1 bestätigt und erweitert; bis zur nächsten möglichen Eingabe Mittel 58 s, 7/19 über 60 s, Extraktion 42 %; vermeidbare zweite Startbrettanfrage). Korrekturen R1/S14 umgesetzt in `63c3aaf9` ([Bericht](user-20261202-141141-283/KORREKTUR_R1_S14.md)); [GPT-Restabnahme auf `606540fb`](user-20261202-141141-283/KORREKTUR_R1_S14.md#gpt-restabnahme) abgeschlossen, technisches GO.

User22 auf .277 und User21 auf .276 bleiben als frühere persönliche Tests vollständig erhalten. Die OpenRouter-Serie ist eine eigene KI-geführte Quelle.

| Quelle | Zweck |
|---|---|
| [Optimierung der offenen Reisearchitektur OPT, OpenRouter 05.12.2026](openrouter-20261205-opt-reise/README.md) · [Bericht](../recherche/AVERETH_OPT_REISEKONTINUITAET.md) | explorative Läufe K1 (Seeds 287/288) und Abschlussvergleich K2 gegen C-offen2 (zwei frische Seeds × 160 Eingaben), Gegenproben auf identischen Modellantworten; Grundlage der Konsolidierung [.286](../recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md) |
| [A / C-offen / C-modified, OpenRouter-Langläufe 04.12.2026](openrouter-20261204-abc2-langlauf/README.md) · [Bericht](../recherche/AVERETH_ABC2_OPENROUTER_LANGLAUF.md) | sechs KI-geführte Langläufe mit je 160 Eingaben (A2, C-offen2, C-modified; Seeds 285/286) plus ein technisch abgebrochener Lauf; gemeinsamer Promptpatch; Gegenprobe unter drei Politiken |
| [A/B/C-Reisearchitektur, OpenRouter 04.12.2026](openrouter-20261204-abc-reisearchitektur/README.md) · [Bericht](../recherche/AVERETH_ABC_OPENROUTER_REISEARCHITEKTUR.md) | sechs KI-geführte Läufe (A `.285`, B `.284`, C offen; je Seed 285/286, 40 Eingaben), Pilot zur Bewegungsautorität |
| [User23 – Installation und Änderungen](../recherche/AVERETH_283_USER23_INSTALLATION_UND_AENDERUNGEN.md) | neuer Chat, gepinnter Build, Karte/Lorebook, Einstellungen, Medien und Rückgabedaten |
| [User22 Originale/Manifest](user-20261130-195255-277/README.md) · [GPT](user-20261130-195255-277/REVIEW.md) · [Claude](user-20261130-195255-277/CODEX_GEGENREVIEW.md) · [Performance](user-20261130-195255-277/PERFORMANCE.md) | tatsächliche persönliche Basis .277; kein späterer Build hineininterpretiert |
| [OpenRouter-Serie A–C auf .282](openrouter-20261202-282-naturserie/README.md) · [gemeinsamer Bericht/Gegenreviews](../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md) | drei KI-geführte Kampagnen, 594 neue Eingaben; kein menschlicher .283-Test; Fortsetzungsexporte nicht addieren |
| [IMM-Prüfungen A1–A12](../recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md#6-offene-manuelle-prüfungen-a1a12-nutzer-echte-medien-neue-kampagne) | technische Vorprüfung vorhanden, tatsächliche Medien-/Windows-/Browsererfahrung offen |
| [Historische Installation .276](../recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#7-installation-für-eine-neue-persönliche-kampagne-auf-276) | Vorgeschichte von User21; aktuelle Installation über User23-Anleitung |
| [Vergleichsmessungen](durchschnittsmessungen/README.md) | historische und aktuelle Vergleichsmessungen |

Neue Originale (Chat-JSONL, Eventexport, ST-Log, Feedback, ggf. Screenshots) im jeweiligen eigenen Runordner gemäß [Usertest-Ablauf](../01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf) sichern. Tatsächlichen Build und Commit notieren. Weitere Zwischenstände desselben Runs kumulativ behandeln. Neue Kampagne je Build; keine automatische Save-Migration vor Beta.

## Historische Tests

Alle bisherigen Usertests 01–20, Modellserien und Batches sind im [Archivregister](archiv/README.md) zusammengeführt. Originalpfade, Prüfsummen und Elternpräfixe bleiben unverändert.

[Vorheriger Runindex](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/37c3cefbfe6528ecbd04af2c41e5068149e68556/testrun_10b/README.md) · [Projektstand](../03_AKTUELLER_PROJEKTSTAND.md).
