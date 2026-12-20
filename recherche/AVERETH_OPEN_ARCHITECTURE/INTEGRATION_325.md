# Avereth A0 .325 – Vertraute Wege in SillyTavern

20.12.2026 · [Produktstand .325](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/47d63d409a376eb1556a2ee390ffbe676bcb3f84/avereth-engine) · [Änderungen gegenüber .324](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/c3c9b12176365211140e4be44145059c14c23066...47d63d409a376eb1556a2ee390ffbe676bcb3f84)

Auf dem Weg von der abgeschlossenen Jagd zurück nach Glassmere kann die Engine jetzt selbst die Ankunft buchen. Im Test vergingen 45 Spielminuten. Die Figur stand um 10:56 Uhr wieder bei derselben Gildenperson und konnte den Auftrag für 30 Gold und 115 EP abgeben. Bei der nächsten Rückkehr öffnete PULSE eine Begegnung. Dieser Weg blieb erzählt.

**Bedienung.** In den Erweiterungseinstellungen ist unter „Travel narration“ die Option „Summarize familiar walks“ voreingestellt. Wer auf einem einzelnen Weg eine Szene möchte, setzt im Aktionsentwurf „Narrate journey“. „Narrate every journey“ stellt dauerhaft die bisherige Erzählweise ein. Eigene Formulierungen bleiben im normalen Erzählablauf.

[Ankunft auf der Bühne](325/walk-trip.jpg) · [Gildenperson und Abgabe nach Neuladen](325/walk-hall.jpg)

## Ausgangslage und Entscheidung

Geprüft wurden [Experimentbericht](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fd2484f031eab715f06935810325353c1afe1f2b/avereth-engine/docs/experiment_open_architecture/BERICHT.md), [GPT-Gegenreview](GPT_GEGENREVIEW.md), [.324-Abnahme](../../testrun_10b/user-20261219-170625-323/CODEX_INTEGRATION_324.md) und [GPT-324](../../testrun_10b/user-20261219-170625-323/GPT_GEGENREVIEW_324.md). Die gemeinsame Basis war .322. Auf A0 waren die neuen Figuren, Waffenbindungen und der robustere Gildenschalter bereits vorhanden. Daher erfolgte die Integration direkt auf .324 im Branch `experiment/211-openrouter-helper-single-runner`.

- [a5bd76c](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a5bd76cba6cea517c18881165e57625a0fff8307) enthält die Produktänderungen und Regressionstests.
- [d33ebff](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d33ebffa43baea7a9ffeffd62e294d91d58778c6) präzisiert ausschließlich die Tests für Minikarte, Kampfübersicht und ungültige Extractor-Antworten.
- [47d63d4](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/47d63d409a376eb1556a2ee390ffbe676bcb3f84) schließt zusätzlich klassifizierte Dungeons ohne Raumkarte, laufende Wege, unbestätigte Gildenziele und den Start einer Questreise aus. Die Gegenprobe mit `dungeon.real` war vor dieser Korrektur rot. A0 unterscheidet die Klassifikation von der Raumstruktur.
- Das Experiment blieb auf `fd2484f031eab715f06935810325353c1afe1f2b`. Keine Übernahme des separaten Clients oder seiner Session- und Speicherlogik. Balance, Zeitpreise, PULSE-Regeln, Belohnungen und Entwicklungsschwellen bleiben gleich.

## OA-GPT-01 und -02 · Reise und Gilde

**Wann lokal gebucht wird.** Nur ein unveränderter, automatisch formulierter einzelner HUD-Weg zum tatsächlich autorisierten Ziel kommt infrage. Die letzten 16 Ortswechsel müssen beide Endpunkte direkt nacheinander belegen, auch in umgekehrter Richtung. Ein besucht markiertes Ziel allein genügt nicht. Zugelassen sind gewöhnliche Stadtwege, ein direkter Rückweg aus dem gesicherten Umland in die zugehörige Siedlung oder eine bekannte Verbindung mit einem einzigen Landstraßen- oder Fernstraßenabschnitt. Fällt der frühere Weg aus dem Verlauf, wird wieder erzählt.

**Wann die Erzählung übernimmt.** Neue, unklare oder gefährliche Wege, Erkundung, Entdeckungen, Dungeons, Gebirgspässe, Unterbrechungen, Schleichen, Begleiter, Kampf, offene Bedrohungen, Kombinationen und eigene Worte bleiben im regulären Ablauf. Das gilt auch bei einem PULSE-Ereignis, einer Korrektur der Weltbuchung und unklarer Schalterbesetzung. Der abgelehnte Versuch fügt keine spekulativen Reiseereignisse hinzu.

**Systemverbindungen.** Die Entscheidung fällt nach der normalen Auflösung einschließlich PULSE. Die Route kommt aus der bestehenden Atlasplanung. Der lokale Abschluss verwendet dieselbe Weltfortschreibung wie die übrigen mechanischen Züge. Im geprüften Rückweg stehen genau ein Wurf, ein Ergebnis, ein Ortswechsel und eine Zeitbuchung. Die Bühne zeigt Weg und Ziel, schließt die Animation über die gebuchte Ankunft und verwirft veraltete Darstellungen bei Wechsel oder Abbruch. Die Buchung hängt nicht von der Animation ab. Atlas, aktueller Ort, Weltgedächtnis, Questziel und der nächste Erzählkontext folgen demselben Spielstand. „BOOKED SINCE“ nennt Weg und Dauer. Das alte Szenenende dient nach dem Ortswechsel nicht mehr als aktuelle Ortsangabe.

**Gildenpersonal.** Der einzige zuständige Mechanismus bleibt `staffGuildDesk` aus .324. Eine eindeutig verfügbare öffentliche Gildenperson erscheint auch für Mitglieder wieder. Die bisherige Registrierungshilfe für Nichtmitglieder und die Wiedererkennung von Rollennamen bleiben erhalten. Bei Tod, Abwesenheit, Verdeckung, Mehrdeutigkeit oder einer vakanten Stelle eines Mitglieds entsteht kein Ersatz-NPC. Die lokale Annahme, Abgabe oder Beförderung setzt genau eine verfügbare Schalterperson voraus. Das öffentliche Brett bleibt unabhängig lesbar. Die automatische Brettlesung der aktiven Bühne erfolgt erst bei bestätigter Ankunft, auch wenn keine Extractor-Nachricht folgt.

Die Prüfungen umfassen Registrierung, Aushang, Annahme, Jagd, Rückkehr, Abgabe, wiederholte Stadtwege, identische Personal-ID und einmalige Beförderung. Für die isolierte Beförderungsprobe wurden die erforderlichen Vorleistungen im Test vorbereitet. Nur für die Wiederholungsprobe wurden ruhige PULSE-Verläufe vorgegeben. Die Vergleichsstrecke nutzt die normalen Regeln.

## OA-GPT-03 · Engine, Erzähler und Extractor

| Befund | Umsetzung und Grenze |
|---|---|
| E1 · leere Antwort am Längenlimit | Der vorhandene einmalige Notversuch erhält bei leerem Text und `finish=length` 6.000 statt 4.000 Tokens und einen kurzen Hinweis zur direkten Ausgabe. Ein leerer normaler Stopp, nichtleerer ungültiger Text und Verhandlungen behalten ihren bisherigen Rahmen. Keine weitere Wiederholung. Abbruch und verweigerter Transport bleiben geschützt. ST-Reasoning bleibt unverändert. |
| E2 · fehlgeschlagene Weltlesung | Der Hinweis benennt die gescheiterte Lesung und den offenen Schritt. Ein späterer Jagdkontakt kann ihn nur bei passender Aktion, Beute, Ort und Questbezug mit tatsächlichem Szeneneintritt und Zeitbuchung verdrängen. Eine Autorisierung, andere Beute oder eine andere Zahlung belegen keinen Abschluss. Nach mehr als vier später gebuchten Zügen kann der Hinweis aus dem Prompt fallen. Die ursprüngliche Buchung und Korrektur bleiben erhalten. |
| E3 · HP nach Stufenaufstieg | Der abschließende Zustandsblock berechnet das Maximum aus dem aktuellen Charakterbogen. Der frühere Kampfschnappschuss bleibt erhalten. |
| E4 · Beschreibungen und Belege | Doppelte Artikel und abgebrochene Beschreibungen werden bei der Anzeige bereinigt. Gleich aussehende Kreaturen behalten unterscheidbare Szenennamen. Lange Quittungen bevorzugen vollständige Teilsätze, etwa mit der erhaltenen Gildenplatte. |
| E5 · Ausgang in die Stadt | Ein Ziel in der umgebenden Stadt wird beim Verlassen des Gebäudes als Weg auf die Straßen bezeichnet. Das gilt auch im Ortskontext, für die Zeitangabe und für Wege mit Folgeschritt. |
| E6 · Aushänge | Maßgeblich sind aktuelles Brett, Zweig und Tag. Beträge kommen bei heutiger Lesung in dieser Halle aus den Questdaten. Erneute Lesungen aktualisieren den Lesezeitpunkt. Geprüft mit fremdem Brett desselben Zweigs, Tageswechsel und engem Kontextbudget von 800 ohne Überlauf. Die Vorgaben verringern Widersprüche, garantieren aber keine Modelltreue. |

## GPT-324 · Kompatibilität alter Entwicklungen

Beide Befunde ließen sich auf einem separaten .324-Stand mit „Ascendant Razor Cut“ reproduzieren. Für die isolierte Namensprobe wurde die Entwicklung zunächst mit gültiger Bindung angenommen und anschließend nur im gespeicherten Testdatensatz die alte fehlende Angabe nachgebildet.

- **GPT-324-01** · ID und Name verwenden dieselbe Auflösung. Der Hinweis auf Dolch oder Schwert erscheint in beiden Ansichten, ohne den gespeicherten Rohdatensatz umzuschreiben.
- **GPT-324-02** · Bei einem alten offenen Entwicklungsangebot ergänzt die Annahme die fehlende Waffenfamilie aus der tatsächlich ersetzten Grundtechnik. Eine ausdrücklich falsche Bindung wie „heavy“ wird weiterhin abgewiesen. Die Prüfung umfasst P5, Ersetzung, Schließen der Entscheidung und Ablehnung einer zweiten Annahme.

## OA-GPT-04 bis -06 · Bedienung und zurückgestellte Arbeit

Die bestehenden Aktionsflächen bleiben maßgeblich. Bei passenden Stadtwegen hebt „Back“ den direkten Rückweg mit Ziel und Dauer hervor. Größere Beschriftungen, sichtbarer Tastaturfokus und besser lesbare Questhinweise und Zugkarten ergänzen die Bühne. Die aufklappbare Kampfübersicht gruppiert die vorhandenen Bewegungen, Treffer, HP-Verläufe und Ergebnisse nach Eröffnung und Runde. Kampfansichten berücksichtigen den Figurennamen. Die englische Einzahl und Mehrzahl offener Angebote ist korrigiert.

Eine zusätzliche Aktionspalette, globale Tastenkürzel, eine zweite Priorisierung aller Aktionen und die automatische Freitextzuordnung wurden zurückgestellt. Der Prototyp begrenzt Gegner und Aushänge, deckt Kombinationen nur teilweise ab und kann unbekannte Ziele oder verneinte Rastwünsche falsch ausführen. Die vollständige bestehende Auswahl bleibt erreichbar.

Das Offline-Material dient als reproduzierbarer Testfall. GameSession, eigenständiger Client, Offline-Spielmodus, NF-9 als hostübergreifendes Protokoll und eigener Save-Server bleiben dem Experiment vorbehalten. Der in der Gegenreview belegte Konflikt bei gleichzeitigen Schreibzugriffen auf dem experimentellen Save-Server bleibt offen und liegt außerhalb von SillyTavern.

## Performance bei aktiver Kampfbühne

[Messdaten pro Eingabe](325/perf.json) · [Vergleichsskript](325/perf.mjs) · [A0-Teststrecke](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/47d63d409a376eb1556a2ee390ffbe676bcb3f84/avereth-engine/tests/v4/walk_route.js)

Beide Durchläufe verwenden denselben Glassmere-Start, zwölf HUD-Eingaben, aktive Kampfbühne, adaptive Kampferzählung und lokale, festgelegte Antworten. Die Route führt über Registrierung, Brett und Auftrag ins Umland, über Suche und Kampf zurück zur Abgabe und anschließend noch einmal in die Stadt und in die Halle. Ab dem ersten Weg erzeugt A0 die Ereignisse. Zwischen den Varianten ändert sich nur `travelNarration`.

| Variante | Erzählte Züge | Modellaufrufe im Test | Modellierte Wartezeit | Lokaler Testlauf im Median |
|---|---:|---:|---:|---:|
| Alle Wege erzählen | 6 | 12 | 168,912 s | 267,5 ms |
| Vertraute Wege zusammenfassen | 5 | 10 | 140,760 s | 267,7 ms |

**Auf dieser Strecke entfallen zwei Aufrufe, entsprechend 16,7 % und geschätzt 28,152 Sekunden.** Die Einsparung entsteht durch einen entfallenen Erzähler- und Extractor-Durchlauf. Der erste Weg aus der Halle in die Stadt war noch unbekannt. Auf dem anschließenden Rückweg öffnete PULSE ein Treffen, das in beiden Varianten erzählt wurde.

Die Messung verwendet ein Aufwärmpaar und neun abwechselnd gestartete Paare. Die lokal gemessenen Zeiten enthalten Auflösung und erneutes Einlesen der Chatdaten, ohne Browserdarstellung, Netzwerk und Modellausführung. Der Unterschied von 0,2 ms liegt innerhalb der Streuung. Die modellierte Wartezeit beruht auf den historischen U38-Medianen von 17.747 ms für den Erzähler und 10.405 ms für den Extractor. Ein realer Anbieter kann erheblich abweichen.

In jedem Paar stimmen die als JSON gespeicherten Weltzustände einschließlich RNG, PULSE, Personal, Erinnerungsinhalt, Inventar und Queststatus überein. Ausgenommen sind nur Nachrichtenindex und davon abgeleitete ID der Rückreise-Episode, weil die lokale Quittung keine Erzählerantwort hat. Beide Varianten enden in der Gildenhalle um 11:06 Uhr an Tag 1 mit Stufe 2 und 60 Gold. Eine kreative Erzählerantwort könnte zusätzliche Ereignisse erzeugen.

Die [Gegenreview](GPT_GEGENREVIEW.md) kam auf der abweichenden Experimentstrecke mit aktiver Bühne auf 14 → 12 Aufrufe, also 14,3 %. Dort spielte der experimentelle Aktionskatalog mit eigenem Gateway. Die A0-Strecke verwendet die bestehenden ST-Aktionen und andere Such- und Kampfschritte. Die absolute Einsparung eines Aufrufpaars stimmt überein. Die Prozentwerte sind streckenabhängig.

## Technische Abnahme

| Prüfung | Ergebnis |
|---|---|
| [Release](325/release.json) | 1.271/1.271 auf `47d63d4` in 181 Dateien, 148,0 s. Kein Fehler, Abbruch, Skip oder TODO. |
| [Isolierte ST-Kampagne](325/ST.json) | 81/81 auf `d33ebff` vor der letzten Verschärfung der Reiseprüfung, 63 simulierte Aufrufe, keine Seitenfehler. |
| [Isolierter Reisevergleich](325/ST-Reise.json) und [Ereignisse](325/Reiseverlauf.json) | 10/10 auf `47d63d4`, zwei simulierte Aufrufe, keine Seitenfehler. |
| [Browserprüfung](325/rounds.mjs) und [Protokoll](325/rounds.jsonl) | Sechs Fälle bei 1.366 und 760 Pixeln Breite. Nahkampf, Feuerlanze und ein synthetischer Rundenwechsel mit zwei Aktionen in Runde 1 sowie einer in Runde 2. Kein horizontaler Überlauf der Übersicht, keine Seitenfehler. |

Die Vergleichsläufe nutzen Node 24.22.1, die isolierten Browserprüfungen SillyTavern 1.19.1 und Chromium mit lokalem Skriptanbieter. Die Rundenprobe nutzt das vorhandene Bühnenlabor. Auf .324 reproduzierten die vier gezielten Testdateien vor den Korrekturen 15 Fehler bei 43 Prüfungen. Nach der Korrektur bestanden alle 43. Die gesonderte Probe der alten Skills trennte die Namensauflösung von der zuvor blockierten Annahme.

Bei der ersten ST-Prüfung wurde die Minikarte zu früh abgefragt. Ein späterer Lauf zeigte zudem, dass das Ziel zwischen Sichtbarkeitsprüfung und Auslesen wieder verschwinden kann. Deshalb beobachtet der Test Ziel und Ankunft direkt im Browser. Die erneute Abnahme folgte auf die zunächst instabile Browserprüfung und anschließend auf die Gegenprobe für klassifizierte Dungeons. Nach dieser letzten Änderung wurden Release und gezielter ST-Reisevergleich wiederholt. Die übrige Standardkampagne wurde angerechnet. Der Reisevergleich prüft die lokale Rückkehr aus dem Umland, das Neuladen ohne erneute Fahrt, die einmalige Auszahlung und denselben Weg mit erzwungener Erzählung. Nur der erzählte Weg benötigt die beiden simulierten Aufrufe.

**Anschluss und Grenzen.** Reise, HUD, Kampf, Zeit, Weltgedächtnis, Gildenbrett, Abgabe, Save und Replay sind in einem Ablauf verbunden. Die Skillprüfung verwendet die bestehende Entwicklungsentscheidung und dieselben Waffenvoraussetzungen wie der Kampf. Startauswahl, Handel, Beuteregeln und Ausrüstungswerte wurden nicht geändert. Keine umfangreiche Balancesimulation, keine kostenpflichtigen Modellaufrufe und kein Eingriff in ein persönliches ST-Profil. Der persönliche Eindruck der verkürzten Wege und das Verhalten realer Modelle bleiben offen.

Die Skripte auf main lassen sich aus `avereth-engine` des verlinkten A0-Commits ausführen. Für die ST-Prüfungen ist die isolierte Testumgebung aus `docs/TESTS.md` erforderlich.

```sh
npm run test:release -- --json
npm run smoke:st:isolated
npm run smoke:st:isolated -- --mode local_travel
node --input-type=module < "$MAIN/recherche/AVERETH_OPEN_ARCHITECTURE/325/perf.mjs"
node --input-type=module < "$MAIN/recherche/AVERETH_OPEN_ARCHITECTURE/325/rounds.mjs"
```

## Installation ab .324

1. SillyTavern beenden und den bisherigen Erweiterungsordner separat sichern.
2. Den vollständigen Ordner `avereth-engine` aus `Avereth-Engine-325.zip` unter `SillyTavern/data/<user>/extensions/` einsetzen. Die Datei `manifest.json` liegt direkt in `avereth-engine`.
3. SillyTavern starten, Browserseite vollständig neu laden und Version `4.3.0-c.6.6.325` prüfen. Karte, Presets, Lorebook, Regex und Medienpaket können bleiben.

Das separat bereitgestellte Update-ZIP ([SHA-256](325/Avereth-Engine-325.sha256)) enthält 1.172 Dateien und ist 92.839.400 Byte groß. Archivintegrität, Commit im ZIP-Kommentar, Pfadliste und Dateiinhalt wurden gegen den sauberen Produktstand geprüft. Das [GitHub-Archiv](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/47d63d409a376eb1556a2ee390ffbe676bcb3f84.zip) enthält zusätzlich die übrigen Repository-Pfade und hat deshalb eine andere Prüfsumme.

```sh
git archive --format=zip -o Avereth-Engine-325.zip 47d63d409a376eb1556a2ee390ffbe676bcb3f84 avereth-engine
sha256sum Avereth-Engine-325.zip
```
