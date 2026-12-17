# Avereth .287 · Claude-Kandidaten K1–K3 und natürlicher Abschlussvergleich

**Abschluss (08.12.2026):** Alle Läufe sind beendet, archiviert und blind gelesen; jede Blindgruppe ist entblindet. Der Bericht steht im [Konsolidierungsbericht, Abschnitt „Claude-Fortsetzung“](../../recherche/AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md#claude-fortsetzung-k1k3-technische-abnahme-und-natürlicher-abschlussvergleich). Hier liegen die Originale und die Belege dazu.

| Stand | Commit | Status |
|---|---|---|
| A0 | `851f6278268222d7be73aa454c069f900884486c` | Vergleichsbasis, unverändert |
| K1 | [`3eed710d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3eed710d039b9adddc82376a7119b63bbcebdf73) | GPT-K-01–06 als allgemeine Klassen; Release 4.289/4.289; beide Replaykorpora unverändert; ST isoliert 72/72; Hostprüfungen |
| K2 | [`561deb9a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/561deb9ab65e6032297bc26a31c1f6c6af36fb3b) | Gildenniederlassung über erzählt anwesendes Personal; Release 4.295/4.295 |
| K3 | [`ac67d8aa`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ac67d8aa3677483713edea3df1743ed9fc51f615) | Brett-Ortsidentität (Namensvariante eines bekannten Orts); Release 4.299/4.299, Korpora unverändert, ST isoliert 72/72, `guild_step` 42/42 |

Alle Stände liegen auf `experiment/287-codex-ab-control-optimisation`; K0 `2d12cdd2` und B3 `e4215721` bleiben feste Referenzen. Der reguläre Entwicklungsbranch ist unverändert. Keine Produktübernahme, keine persönliche Spielfreigabe, keine neue reguläre Versionsnummer. Dieser Ordner ist getrennt von den Codex-Archiven in [`../openrouter-20261207-codex-konsolidierung/`](../openrouter-20261207-codex-konsolidierung/README.md).

## Läufe

22 Originale, alle gegen ihr `manifest.json` geprüft. Vorab festgelegt: Ein natürliches Ende (Niederlage, Extractorausfall, Testspieler „fertig“) zählt und wird nicht wiederholt. Ein Transportabbruch führt zu einer getrennt bezeichneten Wiederholung (Suffix b, c).

| Seed | A0 | K1 | K2 | K3 |
|---|---|---|---|---|
| 24041 | 16, Extractorausfall | 8 (Transport) · b: 80 | 80 | 17 (Transport) · b: 80 |
| 24042 | 80 | 80 | 80 | 28 (Transport) · b: 76 (Transport) · c: 3 (Transport) |
| 24046 | 80 | 80 | 26, Niederlage | 16 (Transport) · b: 79, Testspieler „fertig“ |
| 24049 | 80 | 80 | 80 | 16 (Transport) · b: 5, Extractorausfall |

Die Transportabbrüche der K3-Serie (429 und „terminated“) sind in [`auswertung/K3_SERIE_NACHTRAG.md`](auswertung/K3_SERIE_NACHTRAG.md) mit Zeitstempel und Hash vor jeder Wiederholung festgehalten. Dort steht auch eine Abweichung: Die JSON-Probe lief gleichzeitig mit K3-24042c, obwohl sie für danach vorgesehen war. Ein Beitrag zu dessen Abbruch nach drei Eingaben ist nicht auszuschließen.

## Verzeichnisse

| Verzeichnis | Inhalt |
|---|---|
| [kampagnen](kampagnen/) | Verlustfreie Originale aller 22 Läufe (Chat, Ereignisse, Runnerprotokoll, Bildschirmfotos, Manifest). |
| [auswertung](auswertung/) | Vergleichsplan, Bewertungsregeln, Leseauftrag, Vorabfestlegungen und Nachträge mit SHA-256. Blindgruppen `blind-k1`, `blind-k2`, `blind-k3`, `blind-k3b`, `blind-k3c` mit Story, Lage, Erst- und Zweitlesung, Freezes und entblindetem Schlüssel; Unter `berichte/` je Gruppe die wörtlichen Abschlussberichte der Leser, geschrieben vor der Entblindung. Ergebnisse je Gruppe (`results-blind-*`) und gesamt (`results-gesamt`). |
| [auswertung/results-gesamt](auswertung/results-gesamt/) | `kampagnen.tsv` (je Lauf), `praefixe.tsv` (gleichlange Präfixe gegen A0), `kandidaten.tsv` (Summen), `sensitivitaet.tsv`, `aufwand.tsv` und `aufwand_kandidaten.tsv` (Aufrufe, Reparaturen, Latenz, Kosten). |
| [auswertung/k2-repro](auswertung/k2-repro/) · [k3-repro](auswertung/k3-repro/) · [k4-repro](auswertung/k4-repro/) | Freie Reproduktionen: Gildenniederlassung, Brett-Ortsidentität mit Archivscan, Präsenz nach Trennung (K3-24049b auf A0, K1, K3). |
| [auswertung/klassen](auswertung/klassen/) | Klassenscan über alle Originale (verworfene Ankünfte geplanter Reisen, verworfene Dungeongegner) und Providerdurchsatz je Serie und Rolle. |
| [auswertung/json-repro](auswertung/json-repro/) | Scan aller Extractorantworten auf Strukturfehler und die Reparaturprobe (allgemeine gegen verortete Reparaturnachricht). |
| `auswertung/k1-gelegenheiten*.jsonl` | Ereignismarken der natürlichen Gelegenheiten je Lauf. |
| [auswertung/schlussabrechnung.json](auswertung/schlussabrechnung.json) | Abgleich Schlüsselverbrauch gegen Ledger. |
| [technik](technik/) | K1: Release, ST isoliert, Hostprüfung; unter `k2/` und `k3/` die Prüfungen der Kandidaten. |
| [messung](messung/) | Abrechnungsstart, Budgetgrenzen, Route, Ledger und Transport. |
| [werkzeuge](werkzeuge/) | Laborwerkzeuge: Runner-Starter, Budgetwächter, Blindwerkzeuge, Auswertung (`k1-auswertung.py`, `k-gesamt.py`), Abrechnung (`billing-close.mjs`). |

## Budget

Eigene Abrechnung ab neuem Start, getrennt von der früheren A/B-Untersuchung. Grenze 2,95 USD, Schlussreserve 0,03 USD. Route `z-ai/glm-5.3-flash` über `wafer/us`, Reasoning niedrig, kein Fallback.

| Posten | USD |
|---|---|
| Schlüsselverbrauch seit Start | 2,4466 |
| Ledger abgerechnet | 2,4452 |
| Differenz (zwei Aufrufe mit unbekanntem Abschluss, 0,0071 reserviert) | 0,0013 |
| Vor der Generierung abgelehnt (24 Aufrufe, nicht abgerechnet) | 0,0581 reserviert |
| Rest bis zur Grenze | 0,5034 |
| Rest über der Reserve | 0,4734 |

`MANIFEST.sha256` deckt jede Datei dieses Ordners ab.

> **Rohdaten aus dem Dateibaum entfernt (Dokumentationskonsolidierung, 17.12.2026).** 419 Dateien (34.9 MiB; `*.jsonl.xz`, `*.log.xz`, `*.png`, `*.log`) liegen nur noch in der Git-Historie. Letzter vollständiger Stand: Commit `cedc7aef`; Originalpfade, Größen und Blob-SHA stehen in [entfernt.tsv](../../recherche/AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/entfernt.tsv). Wiederherstellen: `git checkout cedc7aef -- <pfad>`. Auswertungen, Manifeste und Prüfsummen bleiben hier.
