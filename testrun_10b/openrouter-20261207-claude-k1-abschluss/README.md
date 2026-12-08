# Avereth .287 · Claude-Kandidaten K1–K3 und natürlicher Abschlussvergleich

**Zwischenstand 2 (08.12.2026, 00:25 UTC):** Die K3-Serie läuft, die Blindlesung der K2-Serie (Gruppe blind-k2) ebenfalls. Bericht und Urteil folgen erst mit dem Abschluss. Die folgenden Zahlen sind noch keine Bewertung.

| Stand | Commit | Status |
|---|---|---|
| K1 | `3eed710d039b9adddc82376a7119b63bbcebdf73` | technisch abgenommen; natürlicher Vergleich mit A0 `851f6278` auf vier Seedpaaren abgeschlossen; blind gelesen und entblindet (`auswertung/blind-k1`, `auswertung/results-blind-k1`) |
| K2 | `561deb9ab65e6032297bc26a31c1f6c6af36fb3b` | Gildenniederlassung über erzählt anwesendes Personal; Release 4.295/4.295; Serie K2-24041/42/46/49 abgeschlossen, Lesung blind-k2 läuft |
| K3 | `ac67d8aa3677483713edea3df1743ed9fc51f615` | Brett-Ortsidentität (Namensvariante eines bekannten Orts); Release 4.299/4.299 (beide Korpora wie K1), ST isoliert 72/72, Hostprüfung `guild_step` 42/42; Serie läuft |

Alle Stände liegen auf `experiment/287-codex-ab-control-optimisation`. Der reguläre Entwicklungsbranch ist unverändert. Dieser Ordner ist getrennt von den Codex-Archiven in `../openrouter-20261207-codex-konsolidierung/`.

| Verzeichnis | Inhalt |
|---|---|
| [kampagnen](kampagnen/) | Verlustfreie Originale: A0-24041/42/46/49, K1-24041/42/46/49, K1-24041b (getrennt bezeichnete Wiederholung nach dem Transportabbruch von K1-24041) und K2-24041/42/46/49. Jede Datei ist gegen ihr `manifest.json` geprüft. |
| [auswertung](auswertung/) | Vergleichsplan, Bewertungsregeln und Leseauftrag sowie die Vorabfestlegungen der Serien K2/K3 (SHA-256). Dazu die Blindgruppe blind-k1 mit Story, Lage, Erst- und Zweitlesung, Freezes und entblindetem Schlüssel, die Ergebnistabellen und die Reproduktionsskripte für K2/K3. |
| [technik](technik/) | K1: Release, ST isoliert, Hostprüfung. Unter `k2/` und `k3/` die Prüfungen der Kandidaten K2 und K3. |
| [messung](messung/) | Abrechnungsstart, Budgetgrenzen, Route, Ledger und Transport. |
| [werkzeuge](werkzeuge/) | Laborwerkzeuge: Runner-Starter, Wächter, Blindwerkzeuge und Auswertung (`k1-auswertung.py`, `k23-gelegenheiten.py`). |

`MANIFEST.sha256` deckt jede Datei dieses Ordners ab. Eine Blindgruppe wird erst nach ihrer Entblindung veröffentlicht.
