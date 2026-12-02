# User23 .283 – Performance aus den Originalen

**Offline-Auswertung, keine neuen Providerrequests.** Quellen: aktive Chatrecords, Eventexport und vollständiges redigiertes ST-Log. [Methode/Werkzeug](analysis/README.md), [Rohmesswerte](analysis/timings.json), [Requestübersicht](analysis/request-summary.json).

## 1. Was tatsächlich gemessen ist

19 narrative Antworten mit Archivtelemetrie. Pro Antwort Summe aus vorherigem `plan.ms`, `board.ms`, eigenem `narration.ms` und `extraction.ms`. Erstellungsdialog und sofortiges `#assign` separat, keine Spielerpausen addiert. Gegenprüfung: Zeit vom Zeitstempel der Eingabe bis `gen_finished`, plus die nachgelagerte Extraktionszeit; Abweichung zur Komponentensumme in allen 19 Fällen unter 1,5 s.

**Präzisierung nach aktualisierter Claude-Gegenreview und eigener Nachprüfung (02.12.2026):** Maßgeblich ist die Zeit bis zur nächsten möglichen Eingabe. Die Extraktion läuft nach der Erzählung, sperrt aber das Senden (`action_status.js`, über `action_composer.js` für Senden/Enter durchgesetzt). Lesen und Tippen sind schon möglich. Deshalb bleibt die ursprüngliche Komponentensumme der geeignete Näherungswert; 33,9 s beschreiben nur die fertige Erzählung. Fehlendes `perf.wait_ms` beweist keine Wartefreiheit, weil die Oberfläche zu frühes Senden verhindert.

| Kennzahl | Eingabe → `gen_finished` | Komponentensumme einschließlich Extraktion |
|---|---:|---:|
| Mittel | 33,92 s | **57,73 s** |
| Median | 23,50 s | **49,09 s** |
| Maximum | 189,22 s (M12) | **197,27 s** (M11/M12) |
| über 60 s | 1/19 | **7/19** |
| über 180 s | 1/19 | **1/19** |

Die Gegenrechnung aus Eingabezeit → `gen_finished` plus `extraction.ms` ergibt Mittel **58,01 s**, Median **49,40 s**, Maximum **197,47 s**. Die kleine Differenz zur Komponentensumme lag schon in der ursprünglichen Gegenrechnung unter 1,5 s je Zug. Die Extraktion macht 41,5 % dieser rekonstruierten Gesamtzeit aus (Mittel 24,10 s, Median 20,50 s, Maximum 77,50 s). Bei sechs der sieben Antworten über 60 s wurde die Grenze erst durch die Extraktion überschritten.

**Grenze:** Rekonstruierte Zeitwerte, keine unabhängige Browsermessung und kein Zeitstempel der tatsächlichen Eingabefreigabe. Zusätzliche Speicher-/Freigabezeit nach dem Extractor ist nicht separat gemessen; `world_jobs` wartet auch auf `applied`/Speicherung. Keine Zeit bis zum ersten sichtbaren Token und keine allgemeine Providergarantie. `created` einer Providerantwort wird ausdrücklich nicht als Endzeit behandelt. Alle 48 protokollierten Requests haben `stream: false`. Berichtete lokale `engine_ms`: 2–25 ms, Median 10 ms (22 Eingaben); `fold_ms` maximal 2 ms.

Der gewünschte Durchschnitt unter einer Minute wird in diesem kurzen Run **knapp eingehalten**. Der Startbrett-Ausreißer bleibt relevant; lange Extraktionen gehören zur gesperrten Zeit bis zum nächsten Zug, auch wenn dieser Nutzer jeweils erst danach gesendet hat. [Claude-Daten und eigene Nachprüfung](CODEX_GEGENREVIEW.md#gpt-abgleich).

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

Bis zum Ende der Erzählung liegen rund 189 s an; die restlichen etwa 8 s sind nachlaufende Zustandsauswertung. **Die zweite Anfrage war nicht zwingend nötig:** Die erste Originalantwort ergibt mit `parseInitialBoard(..., {intro:true})` und der vorhandenen Engine-Ersatzjagd bereits vier gültige Listings. Claudes Probe wurde von GPT identisch reproduziert. Der aktuelle Produktpfad repariert die verweigerte Antwort zuerst und probiert den Ersatz erst danach. Das ist der implementierte Ablauf, kein Verstoß gegen dessen Kommentar.

Empfehlung P3 zur Nutzerentscheidung: die bestehende, vollständig validierte Einstiegsjagd sofort nutzen, wenn nur die Einstiegsanforderung die erste Antwort scheitern lässt. Keine Lockerung der übrigen Brettprüfungen. Die frühere GPT-Einschätzung einer nötigen Reparatur wird damit korrigiert. Rund 135 s bis zur fertigen Erzählung und rund 143 s einschließlich Extraktion ohne deren 54,39 s sind rechnerische Gegenannahmen bei unveränderten übrigen Zeiten, keine neue Messung. Vorverlegung des Bretts beim Gildenbetreten (QUEST-06) bleibt davon getrennt.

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

Vorhandene Forschung F als Hintergrund verwenden. Für User23 die Zeit bis zur nächsten möglichen Eingabe einschließlich Extraktion bewerten; die Zeit bis zur fertigen Erzählung getrennt führen. Gezielt relevant sind das vermeidbare Startbrett-Repair und der sperrende Extractorpfad. Die Absicherung des Zustands vor dem nächsten Zug bleibt erforderlich; Entsperren oder Nebenläufigkeit ist daraus nicht beauftragt. Ähnliche Ausgabelängen bei unterschiedlichen Narratorzeiten beweisen keine eindeutige Providerursache.

Gezielter Abgleich mit den vorhandenen F-Befunden, kein neues Gesamtaudit aller Modellprodukte. Belege aus User22 wurden in dessen Korrekturhinweis methodisch berichtigt und sollen nicht blind als Vergleichszahlen weiterverwendet werden. F12/F6 sind bisher nicht pauschal implementiert. Keine neuen Providerrequests oder neues Budget durch diese Auswertung.
