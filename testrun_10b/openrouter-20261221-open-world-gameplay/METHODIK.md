# Spielweise und Nachprüfung

## Wie gespielt wurde

Die Grundlage sind [die frühere Vorbereitung](../vorbereitung-world-explorer/README.md) und der [World-Explorer-Runner](../openrouter-20261220-world-explorer-334/README.md). Neun unabhängig neu begonnene Abenteuer ab dem regulären Start, drei kurze Vorproben und vier längere Partien auf W2 sowie zwei auf W3. Die Spielenden waren Codex und eigenständig entscheidende Codex-Agenten. Ich spielte die Vergleichspartien Basalt und Scout selbst. Die Langläufe bekamen unterschiedliche Interessen wie Lager, Ruinen, Jagdertrag oder Mitstreiter. Es gab keine vorgegebenen Dialoge, Orte, Endstände oder Siegquoten. Im Team konnten Entwicklung und Spiele parallel laufen. Es war kein verblindeter Nutzertest.

- Echte Browserinstanzen mit SillyTavern 1.19.1, Commit `82b64a45c34facbc98ff4b9f33c067d3ccab6a17`, Avereth-Extension, Bühnenansicht und isoliertem Standardprofil. Die Spielenden sahen eine Textansicht der tatsächlich sichtbaren Bedienelemente, des Bühnenpanels und der letzten Chatzeilen und entschieden lokal über Klick, Auswahl oder eigenen englischen Text. Der Browser führte die Entscheidung im Host aus. Die Kontrollliste kann trotz sichtbarem Element eine Überdeckung durch ein anderes Fenster übersehen.
- Die Zuweisung eines Attributpunkts, das Rasten oder eine Rune können im Chat wie ein Befehl aussehen. Die Quelle lässt sich über `actions.tsv` und das originale Tape prüfen. Die Bedienhilfe erlaubt keine manuell eingegebenen #-Kommandos. Mehrere lokale Klicks können eine einzige Chataktion vorbereiten. Eine mit Text ergänzte UI-Auswahl zählt beim Absenden als Text, etwa Flints Jagd S24–26.
- Alle Profile tragen im Host denselben Standardnamen Alaric. Die Archivnamen unterscheiden die Spieler. Mara, Ivo und Linn in den Einstellungen bezeichnen geerbte Startprofile. Die Aufrufe der Rolle `player` sind lokale Bildschirm- und Entscheidungsprotokolle mit null Providertokens. Die im Tape mitgeführte Rollenbeschreibung ist kein Beleg für einen externen Modellaufruf. Auch Auswertung und Gegenproben liefen lokal.
- Keine installierte Nutzerinstanz, keine Gildenlaufbahn, keine Entwickler-Spawns oder geänderten Spielstände in der natürlichen Stichprobe. Eine Erwähnung der Gilde im Ortsbild oder eine zugängliche Menüschaltfläche zählt nicht als Interaktion. Die Tests unter `diagnostik` und die automatisierten Produkttests benutzen eigene Prüfzustände.

## Budget

Die vereinbarte Grenze betrug **3 USD zusammen**. Es waren 0,15 für Basalt, 0,18 für Lore, 0,22 für Scout und je 0,55 für Ember, Flint und Kite vorgesehen. Dazu kamen 0,40 für Reed, um unabhängig das Spiel mit anderen Jägern auszuprobieren. Nach dem Befund in Kites Kampf folgten je 0,18 für Ash und Briar auf W3. Damit lagen die ursprünglichen Limits selbst bei paralleler Ausschöpfung zusammen bei 2,96 USD. Laufabbrüche eröffnen keinen neuen Topf. Bereits abgerechnete Aufrufe und unklare Reservierungen werden vor einer Fortsetzung abgezogen.

Das Werkzeug prüft vor jeder Weiterleitung Rolle, Anzahl, konservative Tokenobergrenze und verbleibende Dollar. Pro Aufruf werden höchstens 180.000 Tokens und 0,034 USD vorgemerkt. Nur `z-ai/glm-5.3-flash` über `wafer/us`, keine Ausweichroute, maximale Gebühren je Million Tokens 0,042 USD für Eingabe und 0,184 für Ausgabe, keine Grundgebühr. Auch 180.000 reine Ausgabetokens lägen mit 0,03312 USD darunter. Die Laufdateien enthalten die tatsächlichen Modellrollen. Die beiden Abfragen der kumulierten Schlüsselnutzung grenzen die gesamte Untersuchung ein. Die Obergrenze des verwendeten Schlüssels ist kein Projektbudget.

## Originale und Zählung

| Beleg im jeweiligen Laufordner | Inhalt |
|---|---|
| `config.json`, `preflight.json`, `start`, `done`, `log` | Vorabkonfiguration mit ausgeschalteter Freigabe, Versionshashes, UTC-Grenzen, Prozesscode und Schrittprotokoll. Die Freigabe war nur in der Laufkopie aktiv. |
| `tape.jsonl.gz` | Start, Bildschirmansichten, Entscheidungen, Modellnachrichten und Antworten, Zustandsänderungen und bei regulärem Ende Abschluss samt Reload. |
| `tape.jsonl.gz.raw.jsonl.gz` | Bytegetreuer gespeicherter ST-Chat inklusive erster Metadatenzeile, zusätzlich gzip-komprimiert. Der doppelte Namensbestandteil erhält den Originalstamm. |
| `tape.jsonl.gz.raw.jsonl.receipts.gz` | Fortlaufendes Originaljournal der lokalen Entscheidungen und tatsächlichen Produktaufrufe, einschließlich möglicher letzter nicht abgeschlossener Schritte. |
| `tape.audit.json`, ggf. `verify.json` | Abgleich mit dem Save, Stand des Engine-Replays und gegebenenfalls reguläre Tape-Prüfung. |
| `auswertung/events.json.gz`, `history.tsv`, `route.tsv`, `places.tsv`, `actors.tsv`, `calls.tsv`, `steps.tsv`, `summary.json` | Eventexport, Verlauf und Register aus dem Chat sowie Bedienungs- und Kostenbelege des einzelnen Segments. |

**M** ist der Nachrichtenindex nach der ST-Kopfzeile, beginnend bei 0. **S** ist die Bedienentscheidung ab 1. Für ein fortgesetztes Spiel bleibt M erhalten. Ein neuer Runner beginnt lokal wieder mit S1. Die gemeinsame [Auswertung](auswertung/README.md) nummeriert die vollständigen Schritte fortlaufend und bewahrt Segment und lokalen Index. Das zweite Save enthält den bisherigen Verlauf. Die einzelnen Exporte daher nicht addieren. Die Dauer misst die echte Uhr einschließlich der Entscheidungszeit, bei Fortsetzung auch die Unterbrechung. Parallel laufende Zeiten sind keine Gesamtdauer.

Die Analyse ordnet Gegner über die tatsächliche Identität und den ersten Erzeugungszeitpunkt zu. Sie unterscheidet den PULSE derselben Nachricht, des zugehörigen Spielzugs und der späteren Kampferöffnung. `closed` bedeutet gewürfelt und geschlossen, `not rolled` keinen Wurf und `absent` kein entsprechendes Ereignis. Ein offener PULSE zur gleichen Zeit beweist allein keine Ursache. Ein Kampf gegen eine gemischte Gruppe zählt bei der vorsichtigen Auswertung bereits dann zur Kategorie „mit offenem Ereignis“, wenn eine der beteiligten Figuren bei einem offenen Ereignis entstand. Ein Rudel im Text oder eine gesichtete Wache zählen erst als Kampf, wenn die Engine einen eröffnet. Eine Verfolgung über mehrere Züge zählt nicht als mehrere Jagderfolge. Helfer, Partymitglieder, Kills, persönlich angerechnete Siege und XP sind getrennte Größen.

## Archiv offline prüfen

Python 3 und Node 24, keine Modellzugriffe. Nach dem Entpacken oder Klonen vom Ordner dieser Datei aus. Die Variablen A, P, W1, W2 und W3 zeigen jeweils auf den Unterordner `avereth-engine` eines Checkouts der fünf [genauen Produktstände](EXPERIMENTE.md). Bei anderen Ordnern können die Pfade frei angepasst werden.

```bash
sha256sum --quiet -c SHA256SUMS
python3 werkzeuge/check.py
gzip -dc kampagnen/Scout/tape.jsonl.gz.raw.jsonl.gz | head -n 2
python3 werkzeuge/analyze.py --root kampagnen --out /tmp/ow-audit \
  --engine "$A" --engine "$P" --engine "$W1" --engine "$W2" --engine "$W3"
python3 werkzeuge/compare.py /tmp/ow-audit > /tmp/ow-audit/vergleich.json
python3 werkzeuge/settle.py /tmp/ow-audit kosten kampagnen
python3 werkzeuge/brief.py kampagnen > /tmp/ow-audit/erzaehlhilfe.tsv
python3 werkzeuge/hud_issues.py kampagnen > /tmp/ow-audit/hud-hinweise.tsv
python3 werkzeuge/orte.py /tmp/ow-audit > /tmp/ow-audit/orte.tsv
```

Der [Auswerter](werkzeuge/analyze.py) prüft den Quellhash, liest die tatsächlichen Host-Ereignisse und faltet die gespeicherten Zustände schrittweise und vollständig. Das ist von der erneuten Verarbeitung der aufgezeichneten Modellantworten und vom realen ST-Reload zu unterscheiden. Für die Runner-Prüfung in separaten Kopien am jeweiligen Repository-Stamm zuerst `git apply /pfad/werkzeuge/continuation.patch` anwenden, außer bei Basalt anschließend auch `git apply /pfad/werkzeuge/replayfix.diff`. Produkt und Inhalt bleiben dabei gleich. Dann etwa für Scout

```bash
export ENGINE="$W1"
npm --prefix "$ENGINE" run --silent campaign -- verify "$PWD/kampagnen/Scout/tape.jsonl.gz"
npm --prefix "$ENGINE" run --silent campaign -- engine "$PWD/kampagnen/Scout/tape.jsonl.gz"
```

Die übrigen Laufhilfen dokumentieren die benutzten Arbeitsverzeichnisse, Sandboxpfade und Portzuweisungen. `setup.py` las die drei Startprofile der vorherigen Vorbereitung. Flint verwendete wegen des parallelen Lore-Laufs die eigene Pilot-Sandbox. Reed konnte die inzwischen freie Sandbox von Lore mit neuem temporären Profil nutzen. Die ursprünglichen Pfade in einer Fortsetzung verweisen auf den Save zum Startzeitpunkt. Für die Offline-Auswertung genügen die daneben archivierten Dateien. `run` ist ein historischer Live-Starter und gehört **nicht** zur Nachprüfung. Kein erneuter kostenpflichtiger Lauf ist freigegeben.

### Was am Testwerkzeug geändert wurde

Der [Runner-Diff](werkzeuge/replayfix.diff) übergibt den tatsächlichen Abschlussgrund, berücksichtigt Kampfkommentare und adaptive Kampferzählung, die Reiserichtlinie, den Sonderfall einer leeren Antwort und die vollständige Vorgeschichte für die Prüfung gebundener UI-Aktionen nach Wiederaufnahme. Die ST-Daten gehen als JSON-String über die Browsergrenze. Save-Vergleich und Prüfung des Zielchats bleiben aktiv. Die Bedienhilfen prüfen Auswahlindizes vor dem Versand.

- Beim ersten Vergleich auf Basalt wich das alte Engine-Replay ab. Die [erneute Verarbeitung mit der Werkzeugänderung](kampagnen/Basalt/recheck.json) erreichte denselben Endzustand für alle neun Eingaben. Das fehlende reguläre Prozessende wird dadurch nicht nachträglich hergestellt.
- Als zusätzliche Kontrolle wurden [sechs ältere .334-Segmente](diagnostik/replay_334.jsonl) erneut verarbeitet. 438 aufgezeichnete Eingaben, drei nicht vollständig aufgezeichnete Endzüge bleiben außerhalb dieser Probe. Fünf Segmente bestanden strikt. Bei Mara B bleibt die bekannte Zuständigkeitsverletzung von `place.reported` beim Schreiben von `scene.entered` (T1). Die Prüfung mit Hostverhalten ist separat ausgewiesen. Diese früheren Partien zählen weder zur neuen Spielstatistik noch zum neuen Budget.
- Ember endete beim Klick S61 mit einem Playwright-Timeout. Die letzte vollständige Entscheidung war das Öffnen des Jagdmenüs S60. Die Siegesübersicht war noch sichtbar. Eine Überdeckung ist plausibel. Das Protokoll beweist die Ursache nicht. Der letzte gespeicherte Stand enthielt 25 Nachrichten und zwölf Eingaben. Die [Fortsetzung](diagnostik/restart-ember.log) prüfte die gesamte Projektion und den Endzustand und bekam nur 0,546 USD des ursprünglichen Limits nach 0,003896196 USD Verbrauch. Es gab keinen offenen Provideraufruf und keine Wiederholung der Jagd für das Laden.

- Ash S59 konnte den Pfeil über die Siegesübersicht nicht bergen. Die angezeigte Nachricht bat um eine neue Auswahl. Beim Versuch über die Bühne brach der Runner S60 wegen einer geänderten Ansicht ab (`stale screen`). 27 Nachrichten und 13 Eingaben waren gespeichert. Die [Fortsetzung](diagnostik/restart-ash.log) startete mit 0,168 USD Restlimit nach 0,011345176 USD Verbrauch. Die erneute Auswahl nach dem Laden gelang. Der Fehler und der zweite Versuch bleiben getrennt sichtbar.
- Reed endete technisch nach S176 plus einer weiteren im Originalchat vorhandenen Eingabe. S177 war ein letzter Einkaufsversuch. Die erste Narration und das automatische erneute Generieren erreichten das Längenlimit mit leerem Inhalt. Beim Save-Abgleich änderte sich der Chat. 107 Nachrichten und 53 Eingaben sind durch das Tape samt Engine-Replay abgedeckt. Im Original stehen auch die Eingabe M107 mit offener Preisentscheidung und eine leere M108. Die komplette Faltung aller 109 Nachrichten ist gültig. Kein bestätigter Kauf, kein regulärer Schluss-Reload. Die drei abgerechneten Aufrufe von S177 samt IDs stehen im Belegjournal. Der `.pending`-Eintrag verweist auf den letzten bereits quittierten Aufruf. Er wird kein zweites Mal gezählt.

## Bühnenbilder aus den Saves

Die [Bildprobe](werkzeuge/stage.mjs) öffnete in einer getrennten SillyTavern-Instanz zwei unveränderte Abschnitte des Originalchats und wiederholte ausschließlich die aufgezeichneten Menüklicks. Die Chatprojektion wurde vor und nach jedem Klick verglichen. Kein Absenden und kein Modellaufruf. [Protokoll](bilder/stage.log), Chromium 156, 1400 × 1000. Das ist eine nachträgliche Desktop-Stichprobe. Die Bildschirmprotokolle der eigentlichen Entscheidungen stehen in den Originalaufnahmen.

[Atlas](bilder/Ember/M4-S12.png) · [Jagdgebiete](bilder/Ember/M4-S13.png) · [Rauch](bilder/Ember/M4-S14.png) · [Reiseplanung](bilder/Ember/M4-S15.png) · [Jagdmenü](bilder/Ember/M6-S25.png) · [Entwurf](bilder/Ember/M6-S26.png)

![Duskreach mit sechs Rauchmeldungen. Eel Runs ist mit geschätzter Stufe und Gefahr auswählbar.](bilder/Ember/M4-S14.png)

Auf diesem W2-Bild steht die Spielzeit für den Weg erst auf der Detailkarte. Bei den Eel Runs sind das 425 Minuten. Der Spieler entschied sich zunächst für Plover Reach in 70 Minuten Entfernung.

![Die Bühne zeigt nach der Ankunft drei Eber. Das Menü lässt den Krieger zwischen Einzelspur und zeitaufwendiger Gruppensuche wählen.](bilder/Ember/M6-S25.png)

Hier waren die Eber bereits durch die Erzählung aufgetaucht. Für die konkrete Jagd konnte der Spieler stattdessen die schwächeren Schleime wählen. Das Menü nennt Zeit und bestandsspezifische Spanne. Es überdeckt einen Teil der Figuren, bis die Auswahl getroffen ist.

![W3 zeigt in Ashs Atlas die Reisezeiten direkt an den Treffern.](bilder/Ash/M4-S14.png)

Im [zweiten Durchgang](bilder/stage-w3.log) wurden mit dem W3-Save von Ash die Menüs S11–15 erneut geöffnet. Der Filter „Hunters“ zeigt 26 Reviere in Caelreth. Die 145 Minuten nach Readers’ Bend stehen bereits in der Liste und stimmen mit der [Detailplanung](bilder/Ash/M4-S15.png) überein. Das ist bei einer Entscheidung zwischen diesem Ort und Loom Bends mit 385 Minuten ein Unterschied von vier Stunden. Auch diese fünf Bilder stammen aus einer nachträglichen Sichtprüfung ohne Spielaktion oder Provider.

## Vier wichtige Momente nach dem Laden

Für diese Aufnahmen wurde der jeweilige Originalchat bis zur genannten Nachricht in die korrekte Version geladen. Der [Bildlauf](werkzeuge/screens-final) gleicht die Chatprojektion vor und nach der Darstellung ab. Die Perspektive ist die neu geöffnete Bühne. Menüposition, Scrollstand und Grafik müssen nicht exakt dem ursprünglichen Augenblick entsprechen. Keine neue Spieleingabe, keine Anbieteraufrufe.

### Flint · [M96, W2](bilder/still-Flint.log)

![Im fünften Abschnitt der Blackroot Press entdecken Alaric und Osric Old Bristle. Der Meister hat den Spieler bemerkt.](bilder/Flint/M96.png)

Die Heimlichkeit ist gescheitert. Osric und der Meister sind vor Beginn des Kampfs sichtbar. Die Schaltflächen für den Rückweg und den Ausgang helfen bei der Orientierung. Das abstrakte Symbol für Old Bristle vermittelt wenig von der Masse und dem Panzer aus der Szene.

### Kite · [M100, W2](bilder/still-Kite.log)

![Kite und Melusine bei der Rückkehr zum Scree Sentinel am dritten Tag um 7.45 Uhr.](bilder/Kite/M100.png)

Der feine Dolch, die gestiegenen Lebenspunkte und Melusine sind sofort zu sehen. Die Erzählung lässt offen, ob es derselbe Gegner ist. Der erneute Kontakt mit derselben ID lässt sich im [Kampfverlauf](auswertung/foes.tsv) nachprüfen.

### Ash · [M88, W3](bilder/still-AshB.log)

![An den Messkanälen sehen Anstice und Alaric einen Reiher und zwei ungestörte Biber.](bilder/AshB/M88.png)

Bei beiden Bibern stimmt „Unaware“ mit der heimlichen Beobachtung überein. Das allgemeine Motiv einer Wiese und das Symbol für einen Reiher vermitteln wenig vom Leben am Wasser. Mit den Beschriftungen A und B lassen sich die beiden Tiere eindeutig auswählen.

### Briar · [M84, W3](bilder/still-Briar.log)

![Der Bericht spricht von neun Goblins. Vier sind auf der Bühne im Bild. Die Anwesenheitsliste meldet elf Personen und Kreaturen.](bilder/Briar/M84.png)

Die rechte Spalte zeigt zugleich neue Position, vergangene Zeit, erfolgreiche Schleichprobe und unvollständige Übernahme. „Nine to two“ passt zum gespeicherten Zustand. In dieser Ansicht sind nur vier der neun Goblins gleichzeitig zu sehen. Der Hintergrund zeigt ein offenes Flussufer, obwohl der Text in einer unterirdischen Kammer spielt. In der freien Erkundung würde mir ein grob passender Innenraum und ein sichtbarer Hinweis auf weitere Gegner mehr helfen als ein zusätzlicher Absatz zur Höhle.

![Remy mit dem Merkmal „captive“ und alle neun feindlichen Goblins in der Anwesenheitsliste.](bilder/Briar/M84-S175.png)

Die [beiden wiederholten Klicks](bilder/briar-present.log) öffnen erst [Maels gemeinsame Geschichte](bilder/Briar/M84-S174.png) und dann Remys Eintrag. Der erste nennt die beiden gemeinsamen Kämpfe. Der zweite bietet „Talk“, „Trade“, „Give item“, „Invite“ und „Mark as target“ an. Ein eigener Befreiungsversuch ist hier nicht sichtbar. Keine dieser Aktionen wurde ausprobiert. Ob der Gefangene tatsächlich handeln könnte und wie die Bewacher reagieren würden, bleibt offen.
