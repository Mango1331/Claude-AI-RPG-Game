# Belege zur Repository-Konsolidierung 02.12.2026

Gehört zu [Repository-Konsolidierung und Teststrategie](../AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md).

| Datei | Inhalt |
|---|---|
| [`branchen_inventur_20261202.json`](branchen_inventur_20261202.json) | Remote-HEADs aller 10 Branches, Vergleich mit `main` und dem Entwicklungsbranch (GitHub-Compare), letzter Commit, Anzahl Remote-Tags (0), offene Pull Requests (0) |
| [`branchen_dry_run_20261202.json`](branchen_dry_run_20261202.json) | Dry Run von `tools/maintenance/prune_remote_branches.mjs`: zu löschende Branches, Archiv-Tags mit Ziel-SHA |
| [`branch_cleanup.json`](branch_cleanup.json) | Unverändertes Nutzerprotokoll des erfolgreichen lokalen Apply-Laufs, 02.12.2026 03:38 MEZ: 7 Löschungen, 10 verifizierte Tags, 3 Branches. SHA-256 `747273ead94f2f3df9fa30ecec4081e0018bebe8891f453645f345d17a05aec6` |
| [`testinventar_20261202.tsv`](testinventar_20261202.tsv) | jede Testdatei: neue Klasse, Einzeltests und Laufzeit vor der Konsolidierung (einmalige Messung je Datei, 4 parallele Läufe), Bemerkung |
| [`aenderungen_entwicklungsbranch.tsv`](aenderungen_entwicklungsbranch.tsv) | `git diff --name-status -M 920d1d7b c1f140bb` (alle entfernten, verschobenen, geänderten und neuen Dateien; danach nur die Zählkorrekturen `869ae434`, `375a9c03`) |
| [`aenderungen_main.tsv`](aenderungen_main.tsv) | dieselbe Liste für `main` ab `d5707a88` |
| [`replay_klassifikation_126_zu_282.json`](replay_klassifikation_126_zu_282.json) | Probe der neuen Einordnung: alle 1.482 Abweichungen .126 → .282 mit Klasse und betroffenen Zustandsteilen |
| [`st_campaign_current_report.md`](st_campaign_current_report.md), [`st_campaign_current_notes.json`](st_campaign_current_notes.json) | isolierter SillyTavern-Lauf der Standardkampagne: OK 69/69, Prüfungen und Notizen |
| [`release_lauf_20261202.txt`](release_lauf_20261202.txt) | Auszug `npm run test:release` am Entwicklungsbranch `c1f140bb` |

Nicht eingecheckt: die vollständigen TAP-Ausgaben und die Sandbox-Logs (Arbeitsdateien der Sitzung). Die Zahlen daraus stehen im Bericht.
