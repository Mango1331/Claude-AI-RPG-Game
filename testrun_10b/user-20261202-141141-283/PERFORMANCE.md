# User23 .283 – Performance aus den Originalen

**Offline-Auswertung, keine neuen Providerrequests.** Quellen: aktive Chatrecords, Eventexport und vollständiges redigiertes ST-Log. [Methode/Werkzeug](analysis/README.md), [Rohmesswerte](analysis/timings.json), [Requestübersicht](analysis/request-summary.json).

## 1. Was tatsächlich gemessen ist

19 narrative Antworten mit Archivtelemetrie. Pro Antwort Summe aus vorherigem `plan.ms`, `board.ms`, eigenem `narration.ms` und `extraction.ms`. Erstellungsdialog und sofortiges `#assign` separat, keine Spielerpausen addiert. Gegenprüfung: Zeit vom Zeitstempel der Eingabe bis `gen_finished`, plus die nachgelagerte Extraktionszeit; Abweichung zur Komponentensumme in allen 19 Fällen unter 1,5 s.

Die Berechnung ist eine rekonstruierte Zeit bis zur abgeschlossenen Narration/Zustandsübernahme. Keine unabhängige Browsermessung, keine Zeit bis zum ersten sichtbaren Token und keine allgemeine Providergarantie. `created` einer Providerantwort wird ausdrücklich nicht als Endzeit behandelt. Alle 48 protokollierten Requests haben `stream: false`.

| Kennzahl | User23 |
|---|---:|
| Mittel | **57,73 s** |
| Median | **49,09 s** |
| Maximum | **197,27 s** (M11/M12, erstes Brett) |
| über 60 s | **7/19** |
| über 180 s | **1/19** |
| berichtete lokale `engine_ms` (22 Eingaben) | 2–25 ms, Median 10 ms |
| berichtetes `fold_ms`, Maximum | 2 ms |

Der gewünschte Durchschnitt unter einer Minute wird in diesem kurzen Run knapp eingehalten; die deutlich längeren Spitzen bleiben spielerisch relevant. Das frühere Ziel 30–40 s ist damit kein belastbar erreichter Standard.

## 2. Drei-Minuten-Ausreißer konkret

M11 `i go look at the questboard`, M12 Antwort:

| Anteil | Zeit |
|---|---:|
| Planner | 3,67 s |
| Brett, erste Antwort | 58,39 s |
| Brett, Korrekturantwort | 54,39 s |
| Narrator | 72,57 s |
| Extractor | 8,25 s |
| Gesamt | **197,27 s** |

Die erste Brettantwort nennt einen L1-Eber mit Habitatfenster 1–3. Dieser erfüllt die vorhandene Garantie einer schwachen Einstiegsjagd nicht (Eberanker: HP 41, ATK 11 statt höchstens 35/10; Fenster nicht fest L1). Der tatsächliche Reparaturrequest benennt genau das und verlangt ein geeignetes L1-Ziel. Die zweite Antwort liefert eine Adder/Serpent-Jagd mit Fenster 1–1. Das kostet einen zweiten echten Generatorrequest. Kein erfundener Hintergrundtest und kein pauschal leerer Plan.

Bis zum Ende der Erzählung liegen rund 189 s an; die restlichen etwa 8 s sind Zustandsauswertung. Eine frühere Brettgenerierung könnte die Wartezeit anders verteilen, beseitigt aber weder den notwendigen Generator noch automatisch dessen Reparatur. Eine Abkürzung darf die Einstiegsjagdgarantie nicht einfach abschalten.

Weitere Spitzen liegen unter anderem bei der Extraktion: M32 77,50 s, M16 54,02 s, M8 51,90 s. Der gemeinsame Nenner ist nicht ein minutenlanges lokales Fold. Das beweist noch nicht, ob Providerwarteschlange, Modelllaufzeit, Promptinhalt oder Hostaufteilung jeweils ursächlich ist.

## 3. Tatsächliche Requestgrößen

48 Request-/Responsepaare ohne Parserfehler. Der Log enthält alle physischen Aufrufe, nicht nur den letzten je aktivem Record. Keine Gleichsetzung „19 Antworten = 19 Requests“.

| Rolle | Requests | Input-Tokens min–max | tatsächliche Ausgabe min–max | Ausgabekappe |
|---|---:|---:|---:|---:|
| Narrator | 19 | 11.729–13.497 | 217–516 | 4.096 |
| Extractor | 20 | 14.370–15.942 | 36–889 | 4.000 |
| Planner | 7 | 13.172–14.193 | 19–75 | 2.000 |
| Brett | 2 | 3.471–4.739 | 1.051–1.065 | 3.000 |

Modell GLM-5.3-Flash. In den protokollierten Usagefeldern Cache 0. Das beweist keinen falsch konfigurierten Cache und keine Kontextüberschreitung. Tatsächliches Konto-/Modellfenster wurde nicht abgefragt. Kappen sind Obergrenzen, nicht die tatsächliche Ausgabelänge oder eine gemessene Wartezeitreserve.

## 4. Sinnvoller nächster Untersuchungsumfang

Vorhandene Forschung F und ihre Fachplan-Reste mit User23 aktualisieren, insbesondere Kosten der tatsächlichen P/N/X-Kette, Brettkorrektur, Extraktor-Spitzen und bestehende Kontext-/History-Einstellungen. Belege aus User22 wurden in dessen Korrekturhinweis methodisch berichtigt und sollen nicht blind als Vergleichszahlen weiterverwendet werden. F12/F6 sind bisher nicht pauschal implementiert.

Gezielt prüfen, wo ein Aufruf vermieden oder vorgezogen werden kann und welcher Kontext seine Qualität trägt. Geschwindigkeit nicht über verlorene Zustands-/Autorisierungsangaben erkaufen. Keine erneute allgemeine Recherche aller LLM-Produkte, keine neue Hintergrundarchitektur oder neue Providerrequests durch diese Auswertung. Ein konkreter Forschungs-/Messauftrag und eventuelles Budget folgen gesondert.
