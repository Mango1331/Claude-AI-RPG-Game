# World Explorer · A0 .334 · 20.12.2026

**[Abschlussbericht](ABSCHLUSSBERICHT.md) · [Befunde und Vorschläge](BEFUNDE.md) · [Durchführung und Replaygrenzen](METHODIK.md)**

Drei parallele SillyTavern-Kampagnen auf [af46ae90d](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/af46ae90d007f8c9f2d65d8cf49f69744f0efb4c). Codex spielte und wertete aus. OpenRouter übernahm ausschließlich Spielrollen. 441 Eingaben, 885 Chatnachrichten und 7.081 Events. Keine Gildenaktion. Die beiden kostenfreien Bühnenproben vor Live und die drei abschließenden Save/Reload-Prüfungen bestanden. Drei offene Extraktionen mussten beim Wiederöffnen nachgeholt werden. Die Läufe endeten nach knapp 2 h 51 min vor Erreichen der Eingabegrenze. Keine Produktänderung oder Freigabe.

| Spielerbericht | Originalchat inkl. ST-Metadaten | Events | Lesefassung | Runner | Auswertung |
|---|---|---|---|---|---|
| [Mara](kampagnen/Mara/Spielbericht.md) | [279 Nachrichten](kampagnen/Mara/b.chat.jsonl.gz) | [2.215](auswertung/Mara/events.json.gz) | [Verlauf](auswertung/Mara/history.tsv) | [A](kampagnen/Mara/r1.jsonl.gz) / [B](kampagnen/Mara/b.jsonl.gz) | [Züge](auswertung/Mara/steps.tsv) · [Bilanz](auswertung/Mara/stats.json) |
| [Ivo](kampagnen/Ivo/Spielbericht.md) | [295 Nachrichten](kampagnen/Ivo/b.chat.jsonl.gz) | [2.421](auswertung/Ivo/events.json.gz) | [Verlauf](auswertung/Ivo/history.tsv) | [A](kampagnen/Ivo/r2.jsonl.gz) / [B](kampagnen/Ivo/b.jsonl.gz) | [Züge](auswertung/Ivo/steps.tsv) · [Bilanz](auswertung/Ivo/stats.json) |
| [Linn](kampagnen/Linn/Spielbericht.md) | [311 Nachrichten](kampagnen/Linn/b.chat.jsonl.gz) | [2.445](auswertung/Linn/events.json.gz) | [Verlauf](auswertung/Linn/history.tsv) | [A](kampagnen/Linn/tape.jsonl.gz) / [B](kampagnen/Linn/b.jsonl.gz) | [Züge](auswertung/Linn/steps.tsv) · [Bilanz](auswertung/Linn/stats.json) |

## Abrechnung in USD

| Kampagne | Generationen mit ID | Tokens | Zugeordnet | Offene Reserve | Obergrenze |
|---|---:|---:|---:|---:|---:|
| Mara | 391 | 5.391.184 | 0,298233214 | 0,034 | 0,332233214 |
| Ivo | 337 | 4.625.459 | 0,248000936 | 0,034 | 0,282000936 |
| Linn | 379 | 5.234.459 | 0,287094378 | 0,034 | 0,321094378 |
| **Gesamt** | **1.107** | **15.251.102** | **0,833328528** | **0,102** | **0,935328528** |

[Kosten je Rolle](KOSTEN.json) · [Einzelbelege](auswertung/ledger.tsv) · [Schlüsselzähler vor und nach den Modellaufrufen](auswertung/schluessel.json) · [Offline-Budgettest](werkzeuge/budget.log)

Der Schlüsselzähler stieg um **0,836497894 USD**. Eine Kontrollabfrage um 23:12 UTC nach Abschluss aller Reloads lieferte denselben Stand. Die Differenz von 0,003169366 USD zu den identifizierten Generationen ist nicht einzelnen Aufrufen zuweisbar. Der Zähler umfasst den Schlüssel insgesamt. Wir rechnen vorsorglich alle drei offenen Extract-Aufrufe zum vollen Reservierungssatz und zählen die Zählerdifferenz nicht doppelt. Damit bleibt die Obergrenze unter dem gemeinsamen Hardcap von **2 USD**. Die tatsächliche Endabrechnung je unterbrochener Anfrage ist unbekannt.

432 Extract, 382 Narrator, 290 Plan, 2 Forge, 1 Comment. Für 1.102 Generationen stehen Wafer und z-ai/glm-5.3-flash in der Antwort. Bei fünf schon abgerechneten Aufrufen aus den drei unterbrochenen Schritten enthält das Journal ID, Rolle, Tokens und Kosten, aber keinen vollständigen Providerbeleg. Lokale Spieler- und Prüfentscheidungen kosteten kein OpenRouter-Budget.

## Im Archiv lesen

- `A169` ist Entscheidung 169 im ersten Segment, `B1` die erste nach Wiederaufnahme derselben Figur. Die Spielernotizen verwenden oft den nächsten Screen als S-Nummer. Die Zuordnung in `steps.tsv` zählt die ausgeführte Aktion. `M` beginnt nach der Metadatenzeile bei 0 und läuft durch beide Segmente. `*` markiert eine Eingabe aus dem gespeicherten Chat am offenen Ende. `R` im Ledger markiert die zugehörige Extraktion beim Wiederöffnen.
- [Kampagnen](kampagnen/) enthalten auch frühere Startversuche. Die [Segmentauswahl](segments.json) verhindert Doppelzählung. `*.jsonl.gz` ohne „chat“ sind Runner-Aufzeichnungen mit Header, sichtbaren Screens, Entscheidungen, Modellaufrufen und Chatänderungen. Dazu Start-/Endzeiten UTC, Logs, Offline-Konfigurationen ohne Freigabe, Preflights, etwaige Pending-Journale, Audit und schrittweiser Replay. `b.opened.*` belegt den Wiederanlauf. Die separaten B-Receipts enthalten die Aufrufe vor der Komprimierung der Anfragen im Tape. Keine zusätzlichen Rechnungen.
- [Auswertung](auswertung/) enthält je Figur eine weitere Kopie des vollständigen Rohchats, die Eventfolge aus `messageEvents` für die insgesamt 820 Nachrichten mit Events, Verlauf mit Zustandswerten, Reisen, Orte, Figuren, Warnungen und Rechnungen. `history.tsv` glättet Zeilenumbrüche. Für den Wortlaut gilt der Originalchat. `summary.json` enthält den Runnerbericht für B und den Endchat. `stats.json` fasst beide Segmente zusammen.
- [Proben](proben/) und [Testwerkzeuge](werkzeuge/) archivieren die tatsächlich verwendeten Fassungen. Die Overlays gelten jeweils einzeln auf der Produktbasis und betreffen nur Runner und Tests. Lokale Hilfsskripte enthalten Pfade der ursprünglichen Arbeitsumgebung. Die Testkonfigurationen sind keine neue Budgetfreigabe.

## Offline nachprüfen

Im Archivordner mit Python 3 und gzip. Diese Prüfung braucht weder ST noch Schlüssel.

```sh
sha256sum --quiet -c SHA256SUMS
python3 werkzeuge/check.py
gzip -dc kampagnen/Mara/b.chat.jsonl.gz | head -n 2
```

[Prüfergebnis](auswertung/pruefung.txt). Für den Engine-Vergleich zwei separate Checkouts von `af46ae90d007f8c9f2d65d8cf49f69744f0efb4c` verwenden. Jeweils vom Repository-Stamm aus mit `git apply` die Datei `werkzeuge/final.patch` für A bzw. `werkzeuge/continuation.patch` für B anwenden. Node 24, Abhängigkeiten wie in der [Vorbereitung](../vorbereitung-world-explorer/README.md). Beispiel für B mit dem absoluten Pfad zum dortigen Engine-Verzeichnis in `ENGINE`, ausgeführt aus diesem Archivordner.

```sh
unset OPENROUTER_API_KEY
export ENGINE
npm --prefix "$ENGINE" run --silent campaign -- verify "$PWD/kampagnen/Mara/b.jsonl.gz"
node werkzeuge/replay.mjs kampagnen/Mara/b.jsonl.gz kampagnen/Mara/b.chat.jsonl.gz /tmp/mara-replay.json
node werkzeuge/ownership.mjs
node werkzeuge/receipts.mjs
```

Für A entsprechend die Stämme aus `segments.json` und die A-Engine verwenden. `partial.mjs` prüft unvollständige Tapes in einer Arbeitskopie mit entpacktem Chat direkt daneben als `<Stamm>.jsonl.gz.raw.jsonl`. `export.mjs` erzeugt aus B und vollem Originalchat die Tabellen. `summarize.py` führt im Anschluss die Segmente zusammen. Beide schreiben Dateien und gehören für eine Neuberechnung in eine Kopie. Grenzen des Verfahrens und die eine strenge Abweichung sind in der [Methodik](METHODIK.md) dokumentiert.
