# Avereth · Testkonsolidierung und Replay-Grundlage

**A0 .298** · [Technische Vorbereitung II-B](11_VORBEREITUNG_II_B.md) · [Kampagnen und Budget](12_PILOTPLAN_II_B.md) · [Gildenbrett](../AVERETH_QUESTFORSCHUNG/14_REVIEW_298.md)

**A0 .297** · [Phase II-A und Messergebnisse](10_PHASE_II_A.md) · [Questtests I-B](09_PHASE_I_B.md) · [GPT-Nachkorrekturen und Integrationscheckliste](08_ABSCHLUSS_PHASE_I.md) · [Phase I und Nachweise](07_UMSETZUNG_PHASE_I.md) · [GPT-Feedback und Regeltext](06_GPT_FEEDBACK_PHASE_I.md) · [18 Gegenproben](phase1_gegenproben.csv)

Forschungsbericht vom 15.12.2026 · Pre-Beta · Basis .293 mit Nachproben .294 und .295

Der folgende Bestand ist der historische Forschungsstand. Die Lücken M6 und M12 wurden in Phase I geschlossen. Die [damalige Checkliste](08_ABSCHLUSS_PHASE_I.md) beschreibt den Stand vor der Integration.

**Zuerst doppelte Ausführungen vermeiden und Lücken schließen.** Der Bestand umfasst 640 Node-Testdateien mit 5.501 ausgeführten Tests. Es gibt viel Überschneidung im Aufbau, aber nur zwei wortgleiche Testtitel über Dateigrenzen hinweg. Die größten sicheren Hebel liegen bei der Auswahl der Profile, den Browserstarts und der Auswertung historischer Aufzeichnungen. Eine pauschale Löschquote ist fachlich unbegründet.

| Entscheidung für den Folgeauftrag | Befund |
|---|---|
| Pro Abschlussstand jede Prüfung einmal planen | `npm test` vor `test:release` wiederholt alle 581 Dateien. Die separat gemessenen Klassen entsprechen zusammen 329 s. Die vier kurzen Batch-Läufe werden im Release zusätzlich zum Vollvergleich gerechnet. |
| Mechanik über Klassengrenzen schützen | Eine teilweise gebuchte Ausrüstung fiel unter den ausgewählten Tests nur im UI-Test auf. Zusätzlicher Schaden wird von konkreten Rechenfällen bemerkt, die Kampfsimulation blieb grün. |
| Erst zwei Lücken absichern | Bei 18 gezielten Gegenproben übersah die ausgewählte Testmenge zwei Fehler. Ein alter Ausrüstungsplan ließ sich noch buchen und die Suche akzeptierte eine falsche Population. Die unveränderte Engine verhielt sich in den direkten Proben korrekt. |
| Altbestand selektiv entkoppeln | Der V2-Test fordert eine abgelöste Initiativeformel. Die alte Formel macht ihn grün und drei aktuelle Tests rot. Ein weiterer nachgewiesener Doppelfall betrifft zwei leere Extractor-Antworten. Die übrigen Assertions beider Dateien bleiben wertvoll. |
| Alte Referenzen konservieren | Batch 2.235 und Modern 298 ohne offene Differenz zur aktiven .292-Referenz. Modern übersah eine absichtlich zerstörte `#item`-Anzeige. Neun unvollständige Aufrufpfade und zwei bekannte Problemfälle bleiben sichtbar. |
| Neue Grundlage nach den Produktarbeiten | Fünf frische Kampagnen, geplant 320 Spielerentscheidungen, echte Desktop-Bedienung und ein offline wiederholbarer Beleg je Schritt. Aufnahme und Freigabe erfordern getrennte Entscheidungen. |

**Aktualisierung auf .295.** Seit Untersuchungsbeginn kamen drei Testdateien hinzu. Auf dem zusammengeführten Produktstand bestanden in der eigenen Nachprobe 335 Tests in 37 Dateien und beide vollständigen Korpusvergleiche. Der [Nachtrag](05_NACHPROBE_295.md) belegt die beiden weiterhin vorhandenen Prüflücken, 258 gesondert angenommene Promptänderungen und den Wartungsaufwand verteilter Versionsprüfungen. Der [Quick-Pilot](pilot.csv) auf .293 brauchte mit 151 Tests 10,915 s und erkannte 16 der 18 gezielt eingebauten Fehler.

**Zuerst den Profilstarter absichern.** Ein simulierter Prozessabbruch mit fehlendem Exitstatus führte bei Quick und Release fälschlich zu „OK“. Die eigenen Klassenmessungen wurden direkt über die Testergebnisse überprüft.

**Kein Abnahmeurteil.** Auf .293 bestanden von 5.501 Node-Tests in den einzeln gemessenen Klassen 5.500. Zusätzlich scheiterte der alte Browser-Smoke. Das isolierte SillyTavern zeigte einmal einen HTTP-/JSON-Fehler, beim Diagnoselauf waren Bühne und aktuelle Kampagne grün. Details und Grenzen stehen bei den [Messungen](01_BESTAND_UND_PROFILE.md). Keine Produktionsänderung, Bereinigung, Umschreibung von Erwartungen, externe Modellanfrage oder Freigabe. Die Gegenproben liefen in einer wegwerfbaren Kopie.

## Untersuchter Stand

- Vor Beginn, 15.12.2026 um 13:06:04 UTC, Remote-Abfrage von HEAD und allen [16 Branchspitzen](remote.tsv). HEAD zeigte auf `main` bei `fbdb2063f6e4c2acd9ef51b15248d23b386942bc`. Der reguläre Branch `experiment/211-openrouter-helper-single-runner` stand auf [c6940e92d779ca91fb9ed93b2af1813688634d8e](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c6940e92d779ca91fb9ed93b2af1813688634d8e/avereth-engine) (.293). Das entspricht dem angegebenen abgenommenen Stand.
- Getrennte lokale Klone mit eigenen Forschungsbranches `lokal/testforschung` (fest auf .293) und `lokal/bericht` (nur dieser Ordner). Die Archivzählung auf main stammt vom ersten Abruf `ea2a51741ef35a50d0b5141cb1817e3c4feb4e92`. Vor der Veröffentlichung wurde main einschließlich `20253ab6a5359b5d446084734b70131036a677cf` übernommen. Die parallel erarbeiteten Inhalte blieben unverändert.
- Während der Forschung rückte der Produktbranch auf [3c8da461065d90bd7e0ddae98e71af212a1d96ba](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/c6940e92...3c8da461) (.294). Unter `src`, `tests` und `tools` änderten sich 29 Dateien, davon sechs UI-Testdateien. In einer gesonderten Kopie bestanden `e7_inventory`, `stage_guild`, `stage_look_panel`, `stage_look_rig`, `stage_polish` (neu) und `stage_scenery` zusammen mit 31/31 in 79,34 s Node-Zeit. Das betrifft u. a. Teilstapel, Sichtbarkeit im Dungeon und Kartenkamera. Die vollständige Messreihe bezieht sich auf .293. Keine eigene vollständige .294-Abnahme.
- Pfade im Produkt sind relativ zu `avereth-engine/`. Kurzformen wie `v4/n10_per#61` stehen für `tests/v4/n10_per.test.js`, Zeile 61. Bei Aufzeichnungen bezeichnet `#` die ursprüngliche Nachrichten- oder Fallnummer. Familienkennungen wie H1 und M1 stehen in der Familientabelle. Gegenproben haben einen eigenen Namensraum und werden als „Probe M1“ usw. bezeichnet.
- Nach der Zusammenführung auf .295 wurden Produkt `c7958ede8960a07794b1c5d13a6504baf937d4d3` und main `cdd179bc46073e391318dfbc38039e542c7573ba` abgerufen. Der Forschungsordner baut auf dem neueren main auf.

## Lesepfade und Daten

1. [Bestand, Messergebnisse, Ausführungsprofile und Entwicklungsaufwand](01_BESTAND_UND_PROFILE.md)
2. [Entscheidungen, kritische Schutzfälle, Fehlerexperimente und Pre-Beta](02_SCHUTZ_UND_ENTSCHEIDUNGEN.md)
3. [Replay-Korpora, Einzelfälle und Aufteilung](03_REPLAYS.md)
4. [OpenRouter-Vorbereitung, Desktop-Testspieler, Aufzeichnung und Abdeckungsmatrix](04_NEUE_KAMPAGNEN.md)
5. [Aktualisierung .295 und zweiter Quick-Pilot](05_NACHPROBE_295.md) · [37 Dateien](nachprobe295.csv) · [19 Pilotläufe](pilot.csv)

| Einstieg für die spätere Umsetzung | Daten |
|---|---|
| Welche Tests schützen eine Datei? | [auswahl.csv](auswahl.csv) → [bestand.csv](bestand.csv) → [familien.csv](familien.csv). 178 direkt erwähnte Module, 640 Testdateien, 43 Familien. Primärzuständigkeit je Datei, zusätzliche Pflichten im Schutzkapitel. |
| Welche Gegenprobe muss rot werden? | [gegenproben.csv](gegenproben.csv) mit Quelle, exakter Veränderung, ausgewählten Dateien und erkennenden Zeilen |
| Was läuft wie oft? | [npm.csv](npm.csv), [st_modi.csv](st_modi.csv), [messungen.json](messungen.json) |
| Welche Daten und Werkzeuge gehören dazu? | [ressourcen.csv](ressourcen.csv) für 541 weitere Dateien, [archivgruppen.csv](archivgruppen.csv) für historische main-Bestände |
| Welche Aufzeichnung wird wo gebraucht? | [replaylaeufe.csv](replaylaeufe.csv) für 43 Laufnamen, [naturdaten.csv](naturdaten.csv) für 51 zusätzliche Aufzeichnungen |

CSV in UTF-8 mit Komma, Textfeldern in Anführungszeichen bei Bedarf. Listen von Pfaden und Familien sind meist mit `|` getrennt, Fallnummern mit Leerzeichen. Historische SHA, Testnamen und Zeilen sind Navigationshilfen. Bei Verschiebungen zuerst die Datei am untersuchten Commit öffnen. Die Tabellen sind eine Momentaufnahme. Sie sollen keine zweite ständig zu pflegende Testdefinition werden.

## Priorisierter Folgeplan

| Reihenfolge | Arbeitspaket nach gesondertem Auftrag | Fertig, wenn … |
|---|---|---|
| 0 | Nach Abschluss der parallelen Arbeiten HEADs, Version, Testinventar, Entscheidungen und Referenzmanifest erneut ermitteln. Differenz seit .293 nach Datei und Verbraucher prüfen. | Neue und entfallene Fälle erklärt, Ausgangsläufe inkl. Fehlern reproduziert, keine parallele Änderung verdrängt. |
| 1 | Ausrüstungsrevision, falsche Population, fehlender und doppelter Abschluss, Ergebnis je Ziel und sichtbare Befehlsausgabe als kurze Gegenproben absichern. ST-HTTP-Fehler diagnostizieren. | Jeder eingeführte relevante Fehler reproduzierbar rot und unveränderte Fassung grün. Fehlerursache oder offene Einschränkung je Lauf dokumentiert. |
| 2 | Abbrucherkennung im Profilstarter, Selektor und Kurzbericht, exakte Dateipfade, saubere Browserauflösung, Prüfung der Referenzherkunft, einmalige Profilausführung. | Alt- und Neuauswahl maschinell gegeneinander geprüft. Unklassifizierte Dateien, Auslassungen, Abbrüche und veraltete Ausnahmen fallen auf. Keine Ergebnisänderung. |
| 3 | Pilot für Extraktionspaar, V2, V3-Pfad, mobile Teilprüfungen, Browser-Smoke und gemeinsame Fixtures. Je Familie eigener kleiner Review. | Schutzregel, Originalbeleg, aktueller Ersatz und rote Gegenprobe verknüpft. Neu gestartete Kampagne mit Revision und Kampagnenwechsel intakt. |
| 4 | Nach stabilem Bühnen- und Weltvertrag offline Bühnentreiber und Wiedergabe mit Stubs. Parallel kritische Altfälle in kleine fachliche Tests übertragen. | Zwei unabhängige Offline-Durchläufe stimmen bis zum Fold überein. Negativkontrollen brechen am richtigen Schritt ab. Alle offenen Schutzfälle bleiben aktiv. |
| 5 | Erst mit gesondertem Kosten- und Datenauftrag Pilot, dann gezielte Kampagnen. Menschliche Prüfung jeder neuen Referenz. | Deckungsmatrix belegt, Originale gesichert, Abweichungen entschieden. Alte und neue Prüfungen auf demselben Stand verglichen. |
| 6 | Erst dann Entscheidung über Release/Deep, Altcode und Archivierung. Vorgaben, Register und Befehlsdokumentation synchronisieren. | Gezielt injizierte Fehler werden mindestens gleich gut erkannt. Wiederholte Zeitmessungen, Fehlermeldungen, ST und Langzeitstabilität sind dokumentiert. |

**Erneut prüfen** bedeutet bei UI die Bühne einschließlich .294 und weiterer Änderungen, bei Welt die Populationen, PULSE, Orts- und Dungeonentwicklung, bei Modell die Welt-/Narrator-Anbindung und Aufrufreihenfolge, bei Quest die künftigen Ziele, Nachweise und Auszahlungen. Hinzu kommen Host, Protokoll, Kampf, Medien und Referenzen bei passendem Diff. Das Feld `erneut_pruefen` grenzt die Arbeit pro Familie ein. Insbesondere sind [Weltfachplan](../AVERETH_LEBENDIGE_WELT/05_FACHPLAN.md) und [Questforschung](../AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md) mit dem dann implementierten Code abzugleichen. Ein Plan allein begründet keine neue Soll-Erwartung.

## Offene Nutzerentscheidungen

- Zeitpunkt und Umfang eines Umsetzungsauftrags. Empfehlung zuerst 0–2, anschließend kleine einzeln prüfbare Umbauten.
- Wann darf der vollständige historische Vergleich in Deep wechseln? Empfehlung erst nach Ersatznachweis und ausdrücklicher Änderung der Abnahmeregeln. Bis dahin bleibt die aktuelle Regel in [01](../../01_ARBEITSWEISE_GPT_CODEX.md) bestehen.
- Modellwahl pro Rolle, Kostenobergrenze, erlaubte Provider, private Rohdatenablage und Veröffentlichungsumfang. Fünf Kampagnen sind ein Planungswert. Naturtest, Nachläufe und Übernahme neuer Referenzen sind jeweils offen.
- Desktop und Verzicht auf buildübergreifende Migration sind für die Pre-Beta entschieden. Erst eine ausdrückliche Beta-Entscheidung eröffnet die Neubewertung.
