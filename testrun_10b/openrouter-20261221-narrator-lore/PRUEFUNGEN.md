# Technische Prüfungen am Experiment

D ist der **zuletzt untersuchte Stand**, keine freigegebene Produktversion. Die ursprüngliche Produktlinie ist unangetastet. Alle vier Entwicklungsstände wurden vor dem jeweiligen Commit mit den benannten Themen geprüft. Das Versionsbanner dieser Logs zeigt deshalb den Vorgänger und `+lokal`. Der jeweilige unveränderliche Stand für das Spiel ist in den Preflight-Dateien und der Auswertung verankert.

| Umfang | Befund | Original |
|---|---|---|
| `npm run test:quick -- vertraege welt spielerhoheit` | Je 249/249. Das Schnellprofil nennt im Banner auch die übrigen Themen des Katalogs. | [A](diagnostik/quick-A.log) · [B](diagnostik/quick-B.log) · [C](diagnostik/quick-C.log) · [D](diagnostik/quick-D.log) |
| `node --test tests/v4/wild_brief.test.js` | Vor Erweiterung 2/2. Mit Atlasfällen, Grenzen und Zustandsvergleich 3/3 je Stand. | [Vorprobe](diagnostik/probe-C.log) · [C](diagnostik/brief-C.log) · [D](diagnostik/brief-D.log) |
| Runnerkopie D, `campaign.test.js` und `world_explorer.test.js` | 16/16 einschließlich reserviertem Kostenrahmen und lokaler Eingabe | [Runner](diagnostik/runner-D.log) |
| **Ein vollständiger** `npm run test:release` in D, ohne Runner-Diff | **1.467/1.468**, keine abgebrochenen oder übersprungenen Tests. Ein Fehler im Browser. | [Erstlauf](diagnostik/release.log) |
| `node --test tests/ui/stage_living_browser.test.js` in derselben Kopie | 8/8, einschließlich des vorherigen Fehlers. Keine Änderung dazwischen. | [Nur betroffene Datei](diagnostik/release.focus.log) |
| `npm run --silent smoke:st:isolated`, ST 1.19.1, Chromium 156, Node 24.22.1, Skript `campaign_current` | Zunächst **81/82**. Getrennte Wiederholung am selben Commit **82/82**. | [Erstlauf](diagnostik/st-2026-12-21T06-41-49-086Z/report.md) · [Wiederholung](diagnostik/st-2026-12-21T06-51-04-314Z/report.md) |

## Was die beiden Fehler bedeuten

Der vollständige Lauf scheiterte beim Anklicken von Skip während der beschleunigten Kampfanimation. Playwright fand die Schaltfläche, ein anderes Element fing zunächst den Klick ab, anschließend war die Schaltfläche aus dem DOM verschwunden. Zeitlimit 10,5 Sekunden, [Test Z. 177](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8160e384630e703605bc9c7cef3ccafe6379b418/avereth-engine/tests/ui/stage_living_browser.test.js#L177). Im gesonderten Durchgang bestand derselbe Fall. Eine vollständig grüne Gesamtsuite wurde in diesem Auftrag nicht gemessen.

Bei der ersten ST-Abnahme trat einmal `Stale origin or records before write` beim Speichern nach `messageEditDone` auf. [Log samt Stack](diagnostik/st-2026-12-21T06-41-49-086Z/run.log) und [Browser](diagnostik/st-2026-12-21T06-41-49-086Z/browser.log) dokumentieren das abgewiesene Schreiben. Die Wiederholung lieferte null Seitenfehler. Beide Erstläufe überlappten einander und mehrere laufende Browser. Last als gemeinsame Erklärung ist plausibel, aber nicht bewiesen. Keine Schutzprüfung wurde deaktiviert. Der weitere Verlauf im separaten ST-Profil belegt keine allgemeine Freiheit von Speicherfehlern.

Die ST-Abnahme verwendet den mitgelieferten Mock und ein vorgegebenes Szenario. Dort vorkommende Gildenschritte, künstliche Gegner, Editier- oder Wiederholungsvorgänge gehören zu keinem Spielerbericht und zu keiner OpenRouter-Statistik. Die realen Kampagnen sind einzeln gespeichert und getrennt nachgeprüft.
