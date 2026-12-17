# Avereth · Mechanik-Naturtest über OpenRouter (10.12.2026)

Natürliche Fortsetzung der OpenRouter-Tests auf `experiment/287-architecture-simplification`, mit eigenständiger experimenteller Produktverbesserung. Ausgangscommit `a989a370` (Umsetzung N1–N10), Vergleichsreferenz A0 `851f6278`. Ablauf:
- Phase 1: kurze Vergleichsläufe auf `a989a370`.
- Phase 2: Ursachen und Experimente X-01 bis X-41, darunter GPT-MECH-01–05; gezielte natürliche Prüfung der letzten Korrekturen.
- Phase 3: freie Langkampagnen.
- Phase 4: Gegenproben, Endabnahme und Revisionsprobe.

Die Berichte stehen auf `main`:

- [Abschlussbericht](../../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md)
- [Kumulativer Änderungsindex](../../recherche/AVERETH_MECHANIK_NATURTEST_AENDERUNGSINDEX.md)
- [Phase 1 (Zwischenbericht)](../../recherche/AVERETH_MECHANIK_NATURTEST_PHASE_1.md)

Hier liegen die Originale und die Belege.

**Modell und Route:** `z-ai/glm-5.3-flash`, Reasoning low, Route `wafer/us`, kein Fallback, kein Modellwechsel.

**Keine persönlichen Daten:**
- Featherless wurde nicht aufgerufen.
- Das persönliche SillyTavern-Profil blieb unberührt. Jeder Lauf las seine Einstellungen aus der markierten Sandbox `/tmp/avereth-st-sandbox` und lief in einer eigenen isolierten Instanz (`/tmp/avereth-live-<Lauf>-…`).
- Jeder Runner meldete am Ende „profile unchanged: true“ und „secret scan: clean“.

**Endstand:**
- Empfohlener Produktstand ist K17 `3eb7dc23`.
- Der Kopf des Experimentbranches ist K18 `be606453` = K17 + Runnerkorrektur HUD-12; der Produktcode ist gleich.

## Kandidaten

| Stand | Commit | gegenüber dem Vorgänger | Läufe |
|---|---|---|---|
| M0 | `a989a370865fee6b9f0805834ef97769efd47ac9` | Ausgang | Phase 1: `M1-*` |
| K1 | `b2336ed7779e3748a7c61a5aaf693911ecaf6ce1` | X-01 bis X-09 (MECH-01–05, HUD-01/02, HAN-01/02, Runner HUD-03) | M3-W-32041 |
| K2 | `5bbdab5e1cc4eac6b5a5aad3d9b06f0c3901c700` | B-01, GELD-01, Runner HUD-04. Die Läufe starteten auf `60f0ae7c` mit gleichem Produktcode; `run.json` nennt den Stand am Ende. | M3-R-32043, M3-M-32045 |
| K3 | `46966799b8ba9da9c526762c438668c2e7d74ed0` | B-02 | M3-W-32047, M3-R-32049 (Containerneustart) |
| K4 | `407ccc8cd3b3ace09b3321acf2c49ca65fedfb6b` | EXT-01, HAN-04, HUD-05, BAND-01, EXT-02 | M3-M-32051, M3-W-32041-T1, M3-R-32049-T1 |
| K5 | `3974dbcf` | EXT-03, HUD-06, HUD-07 | M3-W-32047-T1 |
| K6 | `b2b3acb7` | Runner HUD-08, HUD-09 | M3-R-32053 |
| K8 | `62cbe0f2` | QAB-01 (K7 `bb07cb34`), EXT-04 | M3-W-32055, M4-A-31001, M4-A-31002 |
| K9 | `0c0dc4ad` | GELD-02, HAN-05, HUD-10 | M3-W-32057 |
| K12 | `6f94354d` | LOC-01 (K10 `d9ac3408`), GELD-03 (K11 `0d867543`), PAIR-01 | M3-M-32059, M3-R-32061, M4-C-31005 |
| K13 | `9cd94075` | PARTY-01, Runner HUD-11 | M3-M-32059-T1, M3-R-32061-T1 |
| K14 | `c023680d` | PRICE-01, PARTY-02 | M4-C-31006, M4-D-31007, M4-D-31009, M4-E-31008, M4-E-31011, M4-F-31010, M4-F-31013, M4-G-31012, M4-G-31015 (Abbruch), M4-H-31014 |
| K15 | `e061ed2e` | BOARD-01 | M3-W-32063, M4-H-31017, M4-G-31015-T1 |
| K17 | `3eb7dc23b8a699b11605e9e3c7b3d15fcb6c606c` | PRICE-02 (K16 `32524850`), BUY-01 | M2-F-31019, M2-F-31021, M4-D-31023, M4-E-31025 (Abbruch), M4-G-31027, M4-A-31029 |
| K18 | `be606453bc52fcd2f8530e3689abd52277789f5c` | Runner HUD-12, Produkt = K17 | M4-E-31025-T1 |

K7, K10, K11 und K16 sind Zwischenstände ohne eigene Läufe. Jeder Lauf nennt seinen Commit in `runner/<id>.log`, `run.json` und `messung/protokolle/runs.txt.xz`.

## Verzeichnisse

| Verzeichnis | Inhalt |
|---|---|
| `kampagnen/phase1` | gewertete Phase-1-Läufe (`M1-*`), auch Teilläufe mit gewerteten Eingaben |
| `kampagnen/phase2` | gezielte natürliche Prüfung der beiden letzten Korrekturen auf dem Endstand K17 (`M2-F-31019`, `M2-F-31021`, Handel). Die natürliche Gegenprüfung der übrigen Korrekturen liegt in den Langkampagnen des jeweiligen Kandidaten (`phase3`) und in den Gegenproben (`gegenproben`). Die bezahlten technischen Vorläufe liegen unter `technische_vorlaeufe/tv`. |
| `kampagnen/phase3` | freie Langkampagnen (`M3-*`) |
| `kampagnen/gegenproben` | Gegenproben der Phase 4 (`M4-*`): gleiche Startlage wie das Phase-1-Original (K8–K15) und neue Startlagen auf dem Endstand (K17/K18) |
| `kampagnen/abgebrochen` | technische Abbrüche, jeder mit technischer Wiederholung unter eigener ID (Übersicht unten) |
| `technische_vorlaeufe/` | `stub/`: Stub-Läufe ohne Providerkosten. `fehlerinjektion/`: Fehlerinjektion der Wächtertests. `tv/`: bezahlte kleine technische Vorläufe einzelner Kandidaten (`TV-*`). |
| `messung/meter/` | Ledger des Budgetwächters, Budget und Anteile mit jeder Änderung (`budget.json`, Feld `changes`), Anfrage-Bodies je Lauf, Abrechnungsstart |
| `messung/protokolle/` | Wächter, Warteschlangen, Verfügbarkeitstor, Digest-Protokoll und `runs.txt` (Zeitleiste aller Starts, Enden und Eingriffe) |
| `auswertung/` | Raster (`RUBRIC.md`, `WATCH.md`, `P2_EVAL_BRIEF.md`, `P4_EVAL_BRIEF.md`); Bewertung je Lauf (`*.eval.json`); Phase-1-Aggregat; Experimentregister `EXPERIMENTE.md` (Langform) und `experiments.json` (maschinenlesbar, Felder nach Auftrag); Tabellen des Abschlussberichts (`TABELLEN.md`); Messwerte je Lauf (`METRIKEN.json`: Aufrufe, Tokens, Wartezeiten, Endgrund); Abrechnungsschluss (`ABRECHNUNG.json`); Revisionsprobe (`REVISIONSPROBE_*.md/json`) |
| `werkzeuge/` | Laborwerkzeuge außerhalb des Repositorys: Budgetwächter, Transportwarteschlange, Start- und Planskripte, Digest, Aggregat, Tabellen, Revisionsprobe, Archiv- und Manifestskript. `sicherungen/`: die Sicherung jeder Labordatei vor ihrer Änderung (`*.before-HHMM.*`). Die Uhrzeit im Namen ist eine von Hand gesetzte Kennung; die tatsächliche Entstehungszeit steht in `sicherungen/ZEITEN.md`. |

**Technische Abbrüche** (`kampagnen/abgebrochen`):

| Lauf | Ursache | Wiederholung |
|---|---|---|
| M1-C-31005, M1-D-31009, M1-H-31014, M1-H-31017 | Überlast des Anbieters (429 vor der Generierung, Preflight-Timeout), 0 gewertete Eingaben | `-T1` / `-T2` |
| M1-F-31010, M1-F-31013 | Testspieler sendete eine ungültige HUD-Taste bei der Erschaffung (HUD-02), 0 Eingaben | `-T1` |
| M3-W-32047, M3-R-32049 | Containerneustart 17:25:54 UTC bei Zug 35 bzw. 34. Es gibt kein `run.json`. Gesichert sind Chat, Runnerprotokoll, Digest und das abgeleitete `via.json` unter `<stempel>/partial/`. Die Eingaben sind gewertet. | `-T1` (K4, K5) |
| M3-M-32059 | Antwort des Testspieleraufrufs ohne Abschluss: Ob die Gegenseite fertig wurde, ist unbekannt, daher keine Wiederholung des Aufrufs. 40 gewertete Eingaben. | `-T1` (K13) |
| M3-R-32061 | Runner sendete während eines laufenden Weltabgleichs (HUD-11), 43 gewertete Eingaben | `-T1` (K13) |
| M4-G-31015 | Blickgrenze in Zug 1: erfundene Bedienelemente bei der Erschaffung, 0 Eingaben | `-T1` (K15) |
| M4-E-31025 | Blickgrenze in Zug 10, weil der Runner das offene Kampfpanel zuklappte (HUD-12). Die Eingaben vor dem Abbruch sind gewertet. | `-T1` (K18) |

Ungünstige natürliche Ergebnisse wurden nie wiederholt.

Die Rot/Grün-Tests und Reproduktionsfixtures der Korrekturen liegen im Repository auf dem Experimentbranch: `avereth-engine/tests/replay/mechnt_*.test.js` mit `avereth-engine/tests/replay/fixtures/mechnt/` sowie `tests/ui/hud*.test.js` und `tests/live_runner/hud*.test.js`.

## Format und Prüfung

- **Format:** Textdateien sind mit xz komprimiert (`*.xz`, verlustfrei). Markdown, Bilder sowie Bewertungen und Auswertungen unter 2 MB liegen unverändert. Lesen mit `xz -dc <datei>.xz`.
- **Prüfung:** `MANIFEST.sha256` enthält die SHA-256 aller Dateien außer sich selbst. Prüfen im Archivordner mit `sha256sum -c MANIFEST.sha256`.
- **Keine Zugangsdaten:** Der OpenRouter-Schlüssel wurde nur vom Netzwerkproxy eingesetzt und stand in keiner Laufdatei (Platzhalter `sk-or-placeholder-proxy-injected`). Das Archivskript bricht ab, wenn eine Datei einen Schlüsselwert enthält. Vor der Veröffentlichung wurde das Archiv zusätzlich auf Schlüssel und E-Mail-Adressen durchsucht (Abschlussbericht, Abschnitt 14).
- **Unveränderte Originale:** Die Originale wurden nach dem Lauf nicht verändert. Das Archiv ersetzt das Zwischenarchiv vom Nachmittag vollständig.

> **Rohdaten aus dem Dateibaum entfernt (Dokumentationskonsolidierung, 17.12.2026).** 512 Dateien (49.8 MiB; `*.jsonl.xz`, `*.log.xz`, `*.png`) liegen nur noch in der Git-Historie. Letzter vollständiger Stand: Commit `cedc7aef`; Originalpfade, Größen und Blob-SHA stehen in [entfernt.tsv](../../recherche/AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/entfernt.tsv). Wiederherstellen: `git checkout cedc7aef -- <pfad>`. Auswertungen, Manifeste und Prüfsummen bleiben hier.
