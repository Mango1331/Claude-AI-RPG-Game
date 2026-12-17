# Avereth · Architektur-Naturtest über OpenRouter (10.12.2026)

Natürliche Spielabnahme der vereinfachten Architektur auf `experiment/287-architecture-simplification`: Phase 1 (kurze Startlagen), Korrekturrunde 2 mit Gegenproben, Phase 2 (lange freie Kampagnen), Endabnahme. Die Berichte stehen auf `main`:

- [Phase 1 (Zwischenbericht)](../../recherche/AVERETH_ARCHITEKTUR_NATURTEST_PHASE_1.md)
- [Abschlussbericht mit GO/NO-GO](../../recherche/AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md)
- [Kumulativer Änderungsindex](../../recherche/AVERETH_ARCHITEKTUR_NATURTEST_AENDERUNGSINDEX.md)

Hier liegen die Originale und die Belege. Modell `z-ai/glm-5.3-flash`, Reasoning low, Route `wafer/us`, kein Fallback. Featherless wurde nicht verwendet, das persönliche SillyTavern-Profil nicht berührt. Keine Produktübernahme, keine Versionsanhebung.

| Stand | Commit | Rolle |
|---|---|---|
| Referenz | `0b51b0e1522992cfb4c5b0c2b0764892ab312fab` | feste Vergleichsreferenz (Korrekturrunde 1) |
| Runner | `875d765e`, `90c59755` | Phase 1 |
| Gegenproben X | `0158f8ef` | KR2-01–10 |
| Kandidat | `7682d321e7809b75322e6599a86afb618ccffc87` | KR2-01–11 |
| Phase-2-Vergleichsstand | `d75211cebfd54e9418b899cf8e3d59a1e5a52ace` | Produkt `7682d321` + Leitfäden der freien Kampagnen |
| K13 | `2d7332eae05dd99ade52d6e18edb55cd594abaab` | + KR2-13 |
| K14, empfohlen | `11d7ab1b51db4a93e6a4a2c125f46c8a2840fb0b` | + KR2-14; Endabnahme |

## Läufe

| Gruppe | Läufe | Ordner |
|---|---|---|
| Phase 1, acht Startlagen × 2 Seeds | 17 gewertet + D-31007 (Transport) | `kampagnen/phase1`, `kampagnen/abgebrochen` |
| Gegenproben X auf `0158f8ef` | 7 | `kampagnen/gegenproben/X-*` |
| Phase 2 auf `d75211ce` | 8 gewertet; P2-M-24051 (3 Eingaben), P2-R-24053 und P2-W-24057 (0 Eingaben) als Transportabbrüche mit technischer Wiederholung `-T1` | `kampagnen/phase2`, `kampagnen/abgebrochen` |
| Gegenprobe K13 | P2-K13-R-24061, P2-K13-W-24063 | `kampagnen/gegenproben` |
| Gegenprobe K14 | P2-K14-M-24069, P2-K14-R-24067 | `kampagnen/gegenproben` |

Endgründe und Bewertung je Lauf: Abschlussbericht Abschnitt 1 und `auswertung/P2_TABELLEN.md`.

**P2-K14-R-24067 endete durch einen Neustart der Laborumgebung** gegen 05:14 UTC in Eingabe 70. Der Runner schrieb kein `run.json`. Der Chat wurde byteidentisch aus der Lauf-Sandbox kopiert, und sein Digest wurde mit der K14-Engine erzeugt. Herkunft und SHA-256 stehen in `kampagnen/gegenproben/P2-K14-R-24067/salvage-20261210-0514Z/SALVAGE.md`.

## Verzeichnisse

| Verzeichnis | Inhalt |
|---|---|
| `kampagnen/` | Verlustfreie Originale je Lauf: Chat, Ereignisse, `run.json`, `calls.json`, Digest, Bildschirmfotos, Runnerprotokoll unter `runner/` |
| `technische_vorlaeufe/` | Stub-Läufe und Fehlerinjektion ohne Providerkosten (Prüfung von Runner, Wächter und Transportverhalten vor dem ersten bezahlten Lauf) |
| `messung/meter/` | Ledger des Budgetwächters (jede Anfrage mit Reservierung, Kosten und Tokens), Transportprotokoll, Budgetgruppen, Anfrage-Bodies je Lauf, Abrechnungsstart und -ende |
| `messung/protokolle/` | Wächter, Warteschlange, Startskripte, `runs.txt` (Zeitleiste aller Starts, Enden und Eingriffe) |
| `auswertung/` | Raster (`RUBRIC.md`, `WATCH.md`, `P2_EVAL_BRIEF.md`); Bewertung je Lauf (`*.eval.json`); Tabellen (`P2_TABELLEN.md`); Metriken (`metrics.json`, `metrics_p2.json`); Experimentregister `experiments.json` (15 Felder nach §18, zurückgestellte Befunde, Laborereignisse); Reproduktionen `kr2_13_repro/`, `kr2_14_repro/`; Abnahmen `abnahme/` (`7682d321`), `abnahme_k13/`, `abnahme_k14/`; Revisionsprobe; Schlussabrechnung `billing_final.json`; verworfene Fassungen unter `discarded/` |
| `werkzeuge/` | Laborwerkzeuge außerhalb des Repositorys: Budgetwächter, Transportwarteschlange, Startskripte, Digest, Metriken, Tabellen, Revisionsprobe, Archivskript |

## Format und Prüfung

- **Format:** Textdateien sind mit xz komprimiert (`*.xz`, verlustfrei). Markdown und Bilder liegen unverändert. Lesen mit `xz -dc <datei>.xz`.
- **Prüfung:** `MANIFEST.sha256` enthält die SHA-256 aller Dateien außer sich selbst. Prüfen im Archivordner mit `sha256sum -c MANIFEST.sha256`.
- **Keine Zugangsdaten:** Archiviert wurden keine Zugangsdaten, keine persönlichen Spielstände und keine kontofremden Daten. Der OpenRouter-Schlüssel wurde nur vom Netzwerkproxy eingesetzt und stand in keiner Laufdatei. Das Archivskript bricht ab, wenn eine Datei einen Schlüsselwert enthält.
- **Unveränderte Originale:** Originale wurden nach dem Lauf nicht verändert. Korrigierte Auswertungen stehen neben ihren verworfenen Fassungen.

## Budget

| Posten | USD |
|---|---|
| OpenRouter-Schlüsselzähler, Differenz über den Auftrag | 2,312033 |
| Ledger, abgerechnete Aufrufe (5.055) | 2,310252 |
| unklare Abschlüsse (4), weiter reserviert | 0,009615 |
| vor der Generierung abgewiesene Anfragen (212 × 429, 2 × 503), gehalten, nicht abgerechnet | 0,4524 |

Operative Grenze 2,95 USD, Gesamtgrenze 3,00 USD. Kein Teilbudget wurde zurückgesetzt. Einzelheiten in `auswertung/billing_final.json`.

> **Rohdaten aus dem Dateibaum entfernt (Dokumentationskonsolidierung, 17.12.2026).** 369 Dateien (38.9 MiB; `*.jsonl.xz`, `*.log.xz`, `*.png`) liegen nur noch in der Git-Historie. Letzter vollständiger Stand: Commit `cedc7aef`; Originalpfade, Größen und Blob-SHA stehen in [entfernt.tsv](../../recherche/AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/entfernt.tsv). Wiederherstellen: `git checkout cedc7aef -- <pfad>`. Auswertungen, Manifeste und Prüfsummen bleiben hier.
