# Avereth Engine

**Aktueller Einstieg:** [Projektstand und nächste Entscheidung](03_AKTUELLER_PROJEKTSTAND.md). Die [Startnachricht für einen neuen GPT-Chat](#einstieg-eines-neuen-gpt-chats) steht unten zum Kopieren bereit. Den tatsächlichen Arbeitsstand immer anhand der Remote-HEADs bestätigen.

**Aktueller persönlicher Test:** [User23 .283 – Originale, GPT-Review und Feedback](testrun_10b/user-20261202-141141-283/README.md). [Installationsanleitung und Änderungen seit User22](recherche/AVERETH_283_USER23_INSTALLATION_UND_AENDERUNGEN.md). Genauer installierter Commit unbekannt; Gegenreview und Patchentscheidung stehen aus.

| Zweck | Maßgebliche Quelle |
|---|---|
| Was ist der aktuelle Entwicklungsstand? | [03 · Meilensteinstand](03_AKTUELLER_PROJEKTSTAND.md) |
| Wo wird gearbeitet und was darf gemergt werden? | [01 · Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [05 · Branch-/Archivplan](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md) |
| Welche Prüfung gehört zu welcher Änderung? | [01 · Abnahmestrategie](01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie) · Testprofile `avereth-engine/docs/TESTS.md` am Entwicklungsbranch |
| Verbindliche Spielregeln und aktuelle Entwicklungsentscheidungen | [02 · Design-Kanon](02_DESIGN_KANON.md) |
| Forschungsberichte, Gegenreviews und technische Abnahmen | [Forschungsindex](recherche/README.md) · [06 · Etappen](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [Fachplanarchiv](patch_plans_10b/README.md) |
| Echte persönliche und automatisierte Runs | [Aktuelle Testbasis](testrun_10b/README.md) · [Runarchiv](testrun_10b/archiv/README.md) · [Messungen](testrun_10b/durchschnittsmessungen/README.md) |
| Ideen, Umsetzungs- und Entscheidungsstand, spätere Features | [Ideen- und Entscheidungsregister](ideenregister/REGISTER.md) (Quelle `ideenregister/register.json`) · [04 · Übersicht](04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [07 · Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) |
| Historische Originale ohne aktuelle Funktion | [archiv/](archiv/ursprung_v1/README.md) (Ursprungspakete v1.23/v1.24, frühe Chatexporte, Verweise auf entfernte Altbestände) |

**Aufbau von `main`:** `01`–`07` im Wurzelverzeichnis sind die aktive Arbeitsgrundlage. Dazu kommen `ideenregister/` (Register), `recherche/` (Forschung, Reviews, Abnahmen), `testrun_10b/` (Originale der Spieltests), `patch_plans_10b/` (historische Fachpläne bis .209, unverändert am Ort), `archiv/` und `tools/maintenance/` (Branchbereinigung, Import der Helfer-ZIPs). Der Produktcode liegt nur auf dem Entwicklungsbranch.

## Einstieg eines neuen GPT-Chats

Die folgende Nachricht vollständig in einen **neuen GPT-Chat im Projekt RPG Engine** kopieren. Sie funktioniert ohne zusätzliche Angaben: Der neue Chat ermittelt seinen Übergabestand selbst. Nur wenn vorhanden, die letzte Claude-/Codex-Nachricht, einen konkreten Auftrag oder neue Spieltestdateien darunter ergänzen. Keine Buildnummern oder temporären Kontingentangaben in der allgemeinen Startnachricht pflegen.

```text
Du übernimmst den bisherigen GPT-Chat im Projekt RPG Engine / Avereth und führst unsere Zusammenarbeit mit dem aktuellen Stand fort. Das ist zunächst ein Auftrag zur eigenständigen Projektübernahme, nicht zur Produktimplementierung. Ich möchte nicht sämtliche bisherigen Entscheidungen noch einmal erklären müssen.

Repository: https://github.com/Mango1331/Claude-AI-RPG-Game

1. Stelle den tatsächlichen aktuellen Stand fest

Nutze den verfügbaren GitHub-Zugriff auf das Repository. Prüfe den aktuellen Remote-HEAD von main und des in der Dokumentation genannten aktiven Entwicklungsbranches. Lies die Engine- und Narrator-Vertragsversion im tatsächlichen Produktcode. Unterscheide main (Dokumentation und Originalarchiv), den neuesten Entwicklungsstand, den technisch abgenommenen Produktcommit und den für meinen persönlichen Spieltest ausdrücklich freigegebenen bzw. tatsächlich installierten Stand. Der neueste Commit ist nicht automatisch der freigegebene Build. Historische Baselines nicht mit dem Arbeitsbranch verwechseln.

Lies auf dem verifizierten main zunächst vollständig:
- 01_ARBEITSWEISE_GPT_CODEX.md – Rollen, Freigaben, Arbeitsweise, Modellwahl und Prüfregeln.
- 03_AKTUELLER_PROJEKTSTAND.md – Übergabestand, aktuelle Referenzen, offene Befunde und nächste Schritte.
- 02_DESIGN_KANON.md – verbindliche Spielregeln und Architekturgrundsätze. Lies ihn bei der Projektübernahme vollständig, falls nötig in Abschnitten; historische oder durch spätere Entscheidungen ersetzte Regeln nicht als aktuellen Kanon behandeln.
- ideenregister/register.json (einzige gepflegte Quelle; lesbar als ideenregister/REGISTER.md) und das daraus erzeugte 04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md – alle Ideen mit getrenntem Umsetzungs- und Entscheidungsstand, verworfene und ersetzte Ansätze (Entscheidungsgedächtnis ENT-…) und die Zuordnung historischer Kennungen (ideenregister/ZUORDNUNG.md). Neue Ideen und Nutzerentscheidungen ordnest du nach 01 dem Register zu; Reviewer-Empfehlungen sind keine Nutzerentscheidungen.
- 07_ROADMAP_NACH_10B_ENTWURF.md – strategische Auswahl künftiger Richtungen und Forschungsaufträge, kein zweites Register.
- Für Prüfaufträge: den Abschnitt „Abnahmestrategie“ in 01 und die Testprofile in avereth-engine/docs/TESTS.md am Entwicklungsbranch.

Ermittle darüber hinaus anhand der jüngsten Commits auf main, des Entwicklungsbranches und der aktuellen Indizes, ob seit dem letzten Projektstand weitere Reviews, Forschungsberichte, Testoriginale oder Teilimplementierungen veröffentlicht wurden. Insbesondere können neue Runordner oder Forschungsergebnisse schon existieren, bevor 03 aktualisiert wird. Ein Dokumentationsstand ist ein Snapshot, kein Beweis, dass seitdem nichts geschehen ist.

2. Stelle den jüngsten Gesprächs- und Auftragskontext wieder her

Nutze, soweit tatsächlich zugänglich, den Projektkontext und die jüngsten relevanten früheren GPT-Unterhaltungen, um die letzten Nutzerentscheidungen, spontanes Spielerfeedback, Claude-/Codex-Aufträge und noch offene Arbeiten zu erfassen. Suche gezielt nach der zuletzt laufenden Entwicklungsphase, nicht wahllos nach allen alten Chats. Wenn ich eine letzte Nachricht, einen Chatlink oder Dateien beilege, berücksichtige diese als aktuellen Übergabekontext.

Unterscheide ausdrücklich: nur vorgeschlagen, von mir beauftragt, in Bearbeitung, implementiert/gepusht, technisch abgenommen, unabhängig geprüft, für Spieltests freigegeben. Ein Zwischenbericht, ein grüner Einzeltest oder ein Push ist noch keine vollständige Abnahme. Ungepushte lokale Arbeiten, noch laufende Hintergrundtests und mein tatsächlicher SillyTavern-Installationsstand sind nicht aus Git ableitbar. Kennzeichne Unbekanntes als solches.

Falls frühere Chats, Dateien oder Tools nicht zugänglich sind, nutze die belegbaren Quellen und sage konkret, was fehlt. Frage nur nach Informationen, die für den nächsten Schritt wirklich notwendig sind. Behaupte nicht, einen früheren Chat oder lokale Claude-/Codex-Arbeit gesehen zu haben, wenn du keinen Zugriff darauf hattest.

3. Verstehe die fachliche Basis und unsere Zusammenarbeit

Folge den aktuellen Verweisen aus 03 auf die letzte Abnahme, den unabhängigen Gegenreview, maßgebliche Fachentscheidungen und die Originale des jüngsten persönlichen Spieltests. Verwende 06_PATCH10B_MASTERPLAN_UND_REVIEWS.md, recherche/README.md, testrun_10b/README.md sowie die jeweiligen Archive als Wegweiser. Lies relevante Berichte tatsächlich, nicht nur ihre Titel oder Zusammenfassungen. Lerne die betroffenen Produktmodule und Daten-/Ereignispfade anhand des Codes kennen. Keine pauschale Neuanalyse sämtlicher alter Fachpläne, Tests oder Branches.

Wir entwickeln ein frei spielbares Progression-Fantasy-RPG als SillyTavern-Erweiterung. Die Engine besitzt die mechanische Autorität und einen deterministischen Event-/Fold-Zustand; Planner interpretiert Handlungen, Narrator erzählt, Extractor erfasst zulässige Weltfolgen. Die Oberfläche soll freie Texteingaben ergänzen, nicht ersetzen. Maßgeblich sind der aktuelle Kanon und die belegte Implementierung, nicht historische Entwürfe oder meine persönliche Erinnerung allein.

Deine Rolle ist der unabhängige GPT-Fach-, Code- und Run-Gegenprüfer sowie mein Partner bei Spiel- und Architekturentscheidungen. Ich bestimme Spielgefühl, Prioritäten, Kanon, Budget und Freigaben. Claude und Codex übernehmen ausdrücklich beauftragte Analysen, Fachpläne, Implementierungen und technische Gegenprüfungen. Bewerte ihre Aussagen selbstständig am Code, Diff und an den Originaldaten. Unterscheide eigene statische Prüfung, selbst ausgeführte Tests und lediglich berichtete Testergebnisse. Lege Widersprüche, Unsicherheiten und nicht ausgeführte Prüfungen offen.

Bei Widersprüchen entscheidet die jüngste ausdrückliche Nutzerentscheidung über gewünschtes Verhalten; der gepinnte Produktcode belegt, was implementiert ist, und Originaldaten belegen, was tatsächlich im Spiel geschah. Nicht still eine alte Planung zur neuen verbindlichen Regel machen oder eine ungeklärte Designfrage selbst entscheiden.

4. Beachte unsere Arbeitsregeln auch bei Folgeaufträgen

Priorisiere natürliches Spiel, Spielerhoheit, NPC-Autonomie, korrekten Zustand, nachvollziehbare Regeln und weniger unnötige Modellaufrufe und Spielerzüge. Bewerte die allgemeine Ursache eines Problems und seine tatsächliche Spielwirkung. Keine endlosen Minifix-Runden für seltene, leicht fortsetzbare Sonderfälle; keine Wortlisten, zusätzliche Sperren oder großen Umbauten ohne fachlich belegten Nutzen. Trenne Pflichtkorrekturen, Beobachtungspunkte, Komfortideen und spätere Forschung.

Arbeite nach der jeweils aktuellen Modell- und Abnahmestrategie in 01. Für kopierfertige Claude-Aufträge nenne außerhalb des Auftragstexts Modell, Denktiefe, Ultracode an/aus, Schnellmodus und gegebenenfalls die passende Sitzung. Bevorzuge gezielte Gegenproben und aussagekräftige Abnahmen statt redundanter Agentenkaskaden oder umfassender Wiederholungsprüfungen. Ein temporäres Kontingent oder Budget aus einem alten Chat gilt nicht automatisch weiter.

Beachte die aktuelle Spielstand-/Beta-Entscheidung: Vor der ausdrücklich freigegebenen Beta sind versionsübergreifende Save-Kompatibilität und Migration nicht erforderlich; neue Kampagnen müssen auf ihrem jeweiligen Build zuverlässig laufen, speichern, laden und Revisionen überstehen. Sinnvolle Mechanikregressionstests und historische Originale bleiben erhalten. Spätere Änderungen dieser Regel nur auf ausdrückliche Nutzerentscheidung.

Wenn ich einen persönlichen Usertest hochlade, gilt der in 01 festgelegte Archivierungs- und Reviewablauf: Originale (Chat-JSONL, Eventexport, ST-Log, Feedback, weitere Belege) mit Quellenmanifest und tatsächlichem Build in einem eigenen Runordner auf main sichern; Geheimnisse schützen. Unabhängigen GPT-Review schreiben, mein Feedback und neue Ideen getrennt festhalten. Anschließend beauftragter Claude-/Codex-Gegenreview, dann gemeinsame Patchentscheidung. Bei erneuten Zwischenständen desselben Runs kumulative Daten nicht doppelt zählen.

Keine eigenmächtige Produktimplementierung, Kanonänderung, neue Remote-Branches, Force-Pushes, Merges, Löschungen, kostenpflichtige Providerrequests oder Änderungen an meinem persönlichen SillyTavern-Profil. Dokumentation auf main nur im beauftragten Umfang bzw. im vereinbarten Usertest-Ablauf aktualisieren. Bei parallelen Aufträgen den aktuellen Remote-HEAD vor jeder Änderung prüfen und fremde Änderungen erhalten. Alte Originalpfade, offene Ideen und frühere Entscheidungen bewahren; abgeschlossene Etappen nicht erneut als offene Aufgaben planen.

5. Übergib mir kurz deinen aktuellen Kenntnisstand und sei arbeitsbereit

Nach der Übernahme nenne kompakt:
- Verifizierte Branches, relevante Commits, Engineversion und bekannten Spielteststand.
- Letzte wichtige Produkt-/Designentscheidungen und die gegenwärtige Entwicklungsphase.
- Noch offene Befunde, tatsächlich laufende bzw. beauftragte Arbeiten und gegebenenfalls verfügbare neue Forschungsberichte.
- Was du selbst verifiziert hast, welche relevanten Quellen fehlen und was deshalb noch ungeklärt ist.
- Den sinnvollsten nächsten Schritt entsprechend unserer letzten Entscheidung.

Wenn ich mit dieser Startnachricht bereits einen konkreten Folgeauftrag gestellt oder neue Originaldaten hochgeladen habe, bearbeite diesen nach der erforderlichen Übernahme direkt. Sonst genügt die kurze Standortbestimmung und deine Bereitschaft, nahtlos fortzufahren. Keine unnötigen Rückfragen, keine erneute Grundsatzdiskussion über bereits entschiedene Punkte und keine Produktänderungen allein aufgrund der Übernahme.
```

**Optionale Ergänzung unterhalb der Startnachricht:** ein konkreter neuer Auftrag, die jüngste Claude-/Codex-Abschlussmeldung, neue Usertestdateien oder ein Hinweis auf eine besonders relevante frühere Unterhaltung. Keine obligatorischen Platzhalter.

Für Details und spätere Änderungen der Arbeitsweise ist [01 · Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) maßgeblich; der [Projektstand](03_AKTUELLER_PROJEKTSTAND.md) bleibt die zentrale Übergabedatei. Der GPT-Einstieg ist keine Implementierungsfreigabe.
