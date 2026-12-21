# Gefährten, Rückzug, Rettung und Besitz im Gedächtnis

Ausgangsstand `1e330921`, Änderung `26a24e80f1b657483516033955722cdacf505973`. Bezugsfälle sind GPT-D2-04 sowie W3 Flint. Die Archivdaten liegen unter `/workspace/explorer/testrun_10b/openrouter-20261221-*`. Die Wiederholung nutzt vorhandene Antworten und Engine-Ereignisse. Sie enthält keine Modellaufrufe und keinen neuen natürlichen Spielverlauf.

## Ursache und Eingriff

* Eine Sperre nur im Fluchtzug schützte weder Folgezugswissen noch einen Reisenden. Derselbe Zustandscheck bindet jetzt Anwesenheit, Mitreise, geteilte Erinnerungen, Gehörtes und direkte Beobachtung. Alaric darf sich selbst an die Trennung erinnern. Die Flucht bleibt im Kampfgedächtnis, ein vorzeitig verlassener Kampf zählt aber nicht als gemeinsam bis zum Ende bestanden.
* Wiedersehen nach Rückkehr oder nach dem letzten beseitigten Hindernis löst einmalig die Trennung auf. Der Gefährte bleibt im Wartemodus. Gruppenbuch, Kampfabschluss und Regie zeigen die Lage, die Aktion Follow ist ausdrücklich nötig. Ein späterer Ortswechsel wiederholt die Wiedersehens-Erinnerung nicht.
* Eine abgewiesene Übergabe ließ vorher einen zweiten Bericht über denselben Gegenstand zu. Die Engine verwendet jetzt die abgelehnte Bewegung, den aktuellen Halter, die konkrete Objekt-ID oder den aus dem Katalog abgeleiteten Gegenstandsbegriff mit beteiligter Person. Das gilt auch für Fakten, Wissen, Markierung und Notizen zum Verhältnis. Die Ausgabe nennt Ware, Bestand und soweit aufgelöst den Empfänger. Eine pauschale Aussage über alle anderen Geschäfte entfällt. Gold- und Preislogik gehört zur separaten Handelsänderung.

## Nachvollziehbare Fälle

| Archiv oder Kontrolle | Beobachtung |
|---|---|
| Ford M26, Originaltext und vier gespeicherte Extraktionen H/MIN/X/L8 | Das lange Messer verbleibt bei Alaric. H und MIN speicherten zuvor eine Übergabe, H und X auch den falschen Sachverhalt. Alle vier Prüfzweige bleiben jetzt frei davon. |
| Iris M28 und WrenRR M50 | Bei Iris bleiben Fell, zwei Hauer und Goldbestand gleich. Die ungebuchte Veräußerung verschwindet aus dem Gedächtnis. Bei Wren bleibt trotz verweigerter Federübergabe Wynnes eigenständige Erinnerung an den gemeinsamen Kampf bestehen. |
| Flint M103–118 | Echte Flucht ab M102 mit dokumentiertem Würfelwurf 65. Danach archivierte Spielerereignisse und erneute Anwendung der Originalextraktionen. Osric bleibt zurück. M108 erzeugt keine dauerhafte Abwesenheitsbehauptung, die nach einem Wiedersehen fortbestehen würde. Old Bristle hat bei Rückkehr 360 HP. |
| Gegenfall ab M118 | Eine zusätzlich vorgeschlagene gemeinsame Flucht und ein von Osric angeblich gehörtes Gerücht erzeugten zuvor eine Erinnerung und einen Wissenseintrag. Jetzt bleiben beide aus. Wiederholte Angriffe mit unveränderten Werten enden mit Alarics Tod. Erneute Flucht gelingt ohne Osric. |
| Künstliche Kontrolle ab M118 | Ausschließlich vor dem Angriff wurde Old Bristle auf 1 HP gesetzt. Sieg, Osric anwesend, wartet, 130 XP unverändert, nach Follow zieht er wieder mit. Kein Beleg für einen natürlichen Rettungserfolg. |

## Technik, Grenzen und Reproduktion

Der Ortskatalog teilt den Personenindex für Rangfolge, letztes gemeinsames Erlebnis, Treffen und Abmachung. Bei 240 synthetischen Erinnerungen und 1, 8 bzw. 24 Ortsfiguren wurden zuvor 1.200, 9.120 bzw. 25.440 Einträge gelesen. Jetzt jeweils 240 bei identischer Ausgabe. Gemessen wurden Arrayzugriffe mit Proxy, keine Laufzeit. Die Suche nach späteren gemeinsamen Erlebnissen benötigt einen Durchlauf statt einer Suche je Kandidat und einer Sortierung. Die Autoritätsprüfung baut Namens- und Kampfansichten erst bei Bedarf innerhalb des jeweiligen Schritts auf.

Die Zuordnung von Freitext zu verweigerten Übergaben bleibt begrenzt. Ohne Objektbezug lässt sich ein beliebiges Pronomen nicht sicher zuordnen. Mehrdeutige gleichartige Waren können umgekehrt eine echte Notiz kosten. Die Sperre gilt für neue Einträge. Vorhandene historische Speicherstände werden nicht umgeschrieben.

Im Verzeichnis `avereth-engine` des Änderungsstands mit Node 24.22.1 ausführen.

```bash
bash /workspace/fpass/beleg-party/fokus.sh
```

157 von 157 gezielten Tests in 21 vorhandenen Testdateien bestanden. `tests.log` enthält den finalen Lauf. `check.mjs` nutzt die echte Engine mit Zuständigkeitsprüfung, Zustandsvalidierung und erneutem Einspielen serialisierter Ereignisse. `vorher.jsonl` und `nachher.jsonl` enthalten die jeweiligen Fälle. Für die Ausgangsversion akzeptiert das Skript die Archivwurzel und `--base`. `zugriffe.mjs` lädt die frühere Katalog- und Wissensimplementierung aus dem lokalen Git-Stand, `zugriffe.log` enthält die Messwerte. `git diff --check` war sauber. Keine ST- oder Release-Suite in diesem Teilauftrag.

## Nachtrag zu T1 aus World Explorer .334

Folgecommit `d279c30a80fad0d864fc926bb719f513505af163` auf `26a24e80`. Mara B192, M235–236 aus `openrouter-20261220-world-explorer-334/kampagnen/Mara/b.chat.jsonl.gz`. Der bekannte Fehler war noch aktuell. Die Suche endet räumlich im bisherigen Raum. Die Engine verarbeitet die Begegnungen des erreichten Reiseziels an dieser Stelle noch im Kontext von `place.reported`. Dadurch wurde der Zustandswechsel für Norris als verbotener Schreibzugriff des Ortsberichts bewertet.

Alle fünf Verarbeitungswege für `expected.met` verwenden nun gemeinsam die bestehende Eintrittsregel. Die Begegnung wird mit eigenen, anfänglich leeren Freigaben geprüft. Der umschließende Schritt wird auch bei Fehlern wiederhergestellt. Weder die Tabelle der Zuständigkeiten noch die fachliche Zulassung von Personen wurde erweitert.

* M236 schlug auf dem Ausgangsstand in der strikten Prüfung fehl. Mit der Änderung tritt Norris genau einmal ein. Alle Ereignisse sind mit und ohne strikte Prüfung gleich. Dieselbe Ortsmeldung ohne Begegnung erzeugt keinen Eintritt. Eine isolierte Schreibprobe für `place.reported` bleibt verboten.
* 128 archivierte Extraktionen in Maras B-Chat liefen mit aktiver Zuständigkeitsprüfung auf ihrem jeweils ursprünglichen Vorzustand durch. Serialisierte Ereignisse ergaben dieselben Zustände wie die jeweilige Anwendung. Die Stichprobe vergleicht jeden Zug unabhängig. Sie liefert keine neue fortgeschriebene Kampagne.
* Das zusätzliche Beispiel mit Orla reproduzierte auf dem Vorgänger denselben Fehler. Es prüft auch den reinen Ortsbericht und eine verstorbene Figur. 102 von 102 fokussierten Tests bestanden. Keine Änderung der Version.

Aus dem Produktverzeichnis reproduzierbar mit `bash /workspace/fpass/beleg-party/norris.sh`. Protokolle liegen in `norris-vorher.log`, `norris-test-vorher.log`, `norris-nachher.log` und `norris-tests.log`.
