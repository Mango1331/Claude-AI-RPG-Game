# Belege zum unabhängigen Gegenreview von .275

Dieser Ordner gehört zum Bericht [AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md](../AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md).

| Datei / Ordner | Inhalt |
|---|---|
| [`SOLL_IST_MATRIX.md`](SOLL_IST_MATRIX.md) | Soll-Ist-Matrix aller Planpunkte E0–E10, D1–D11, F1–F12, GPR1–GPR5, Fachplan E1 und Aktionskatalog (430 Anforderungen) mit Beleg je Zeile; aus den Matrixteilen, den Skeptikerkorrekturen und drei begründeten Angleichungen des Leitprüfers (D1, D3, F6) erzeugt |
| `BRIEFING.md`, `BRIEFING_R2.md` | Gemeinsames Briefing der Prüfagenten: Bezugsstände, Regeln, Entscheidungen in Kurzform, Einstufung R1–R4, Hinweis zur Unabhängigkeit in Runde 2 |
| `ergebnisse/find_*.json` | Ergebnisse der Finder der Runde 1 (je Prüfdimension) |
| `ergebnisse/host_views.json` | Hostansichten der Runde 1 (Browser, 910 vermessene Zustände) |
| `ergebnisse/sollist_*.json` | Matrixteile E0/E2–E5, E1 und E6–E10 |
| `ergebnisse/r2_*.json` | Runde 2: weitere Finder (`r2_find_*`), Gegenprüfungen (`r2_verify_*`, darunter der Browserlauf `r2_verify_r2-host-verify.json`), Skeptiker der Matrix (`r2_skeptic_*`) |
| `ergebnisse/endkontrolle.json` | Endkontrolle des fertigen Berichts: Datei:Zeile-Angaben gegen den Produktcode und Konsistenz der Zahlen und Verweise; die bestätigten Hinweise sind eingearbeitet |
| `proben/<agent>/` | Probeskripte und kleine Ausgaben (bis 100 KB) je Agent |
| `proben/lead/evidence/` | Die im Bericht genannten Proben des Leitprüfers und das experimentelle Diff zu B1 |
| `proben/lead/*.py`, `archive.sh` | Werkzeuge, mit denen Bericht, Matrix und dieser Ordner erzeugt wurden |
| `proben/host-views/harness/`, `proben/r2-host-verify/harness/` | Browser-Harness der Hostprüfer (nur Werkzeuge; Produktdateien unverändert) |
| `bilder/hv*.jpg` | Bildschirmfotos der Runde 1 (Browser, Mockprovider, 1180×900 sofern im Namen nicht anders angegeben) |
| `bilder/r2_*.jpg` | Bildschirmfotos der Gegenprüfung im Browser (Runde 2), darunter die Vergleichsläufe auf .270 (`r2_legacy270_*`) |

Die Ergebnisdateien sind englisch, weil die Prüfagenten englisch gearbeitet haben; der Bericht ist die deutsche Auswertung. `R/` in den Dateien ist das Arbeitsverzeichnis des Reviews: `R/agents/<agent>/` entspricht `proben/<agent>/`; `R/p275`, `R/p270` und `R/head` waren Checkouts von `d853050e`, `5ae062b9` und `588de253`. Nicht archiviert sind Produktkopien, gesicherte Produktdateien der Mutationsproben und Rohausgaben über 100 KB; sie lassen sich mit den Skripten erneut erzeugen.

> **Rohdaten aus dem Dateibaum entfernt (Dokumentationskonsolidierung, 17.12.2026).** 1559 Dateien (7.7 MiB; `*.mjs`, `*.txt`, `*.log`, `*.json`, `*.py`) liegen nur noch in der Git-Historie. Letzter vollständiger Stand: Commit `cedc7aef`; Originalpfade, Größen und Blob-SHA stehen in [entfernt.tsv](../AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/entfernt.tsv). Wiederherstellen: `git checkout cedc7aef -- <pfad>`. Auswertungen, Manifeste und Prüfsummen bleiben hier.
