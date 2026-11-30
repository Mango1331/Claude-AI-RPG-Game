# Forschung H – Belegordner

Belege zum Bericht [Forschung H: historische Ideen und Entscheidungen](../AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md). Forschung, keine Implementierungsfreigabe.

| Datei | Inhalt |
|---|---|
| [01_ALTLISTEN_33_K20_141_GEGEN_276.md](01_ALTLISTEN_33_K20_141_GEGEN_276.md) | 33 Kandidaten, K01–K20, 141er-Index, .200-Ideen und Kataloge 05.–28.11. Zeile für Zeile gegen .276 und Kanon |
| [02_FACHPLAENE_RESTIDEEN.md](02_FACHPLAENE_RESTIDEEN.md) | Konsolidierung der Rohsichtungen, eigene Nachprüfung und Korrekturen, Zuordnung zum Register, Kennungskollisionen |
| [03_GEGENPROBEN_LINKS_AUFFINDBARKEIT_LEGACY.md](03_GEGENPROBEN_LINKS_AUFFINDBARKEIT_LEGACY.md) | Linkcheck, Auffindbarkeitsprobe, Umfang der Altformat-Pfade |
| [04_VORSCHLAG_IDEENKATALOG.md](04_VORSCHLAG_IDEENKATALOG.md) | Zielgliederung für 04, Überführung der heutigen Zeilen, Pflegeregel, redaktionelle Korrekturen (nicht angewendet) |
| [rohsichtung/](rohsichtung/) | Fünf Rohtabellen (808 Einträge) mit wörtlichen Belegzitaten; Status laut Quelle. Maßgeblich sind die Korrekturen in Beleg 02 §2 |
| [werkzeuge/linkcheck.py](werkzeuge/linkcheck.py) | Offline-Prüfung relativer und GitHub-Links dieses Repositorys auf Datei, Commit und Anker |
| [werkzeuge/findability.py](werkzeuge/findability.py) | Stichwortsuche offener historischer Ideen in 02/03/04/07 |

**Reproduktion:** vollständiger Klon (`git fetch --unshallow`), dann aus dem Repository-Wurzelverzeichnis `python3 recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/werkzeuge/linkcheck.py . <dateien>` bzw. `… /findability.py .`. Commits außerhalb von main meldet der Linkcheck als `COMMIT_FEHLT`; sie lassen sich mit `git fetch` des Entwicklungsbranches oder über die GitHub-API bestätigen.

**Basis:** main `f8a2047` (gelesen), Produkt .276 `d2a4ba58` (read-only Worktree), Entwicklungsbranch `572fc297` (unverändert). Keine Tests, kein SillyTavern, keine Providerrequests.
