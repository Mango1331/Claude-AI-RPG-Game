# GPT-Abschlussgegenreview .335 – 21.12.2026

**Ergebnis: GO für die Übernahme des verifizierten Kandidaten auf A0 nach Nutzerfreigabe und für den persönlichen Spieltest. Keine weitere allgemeine Forschungs-, Bereinigungs- oder Langtestetappe empfohlen.** Keine allgemeine Produktfreigabe für beliebige Profile oder Langzeitbalance.

## 1. Referenzen und Prüfgrenze

* main vor Veröffentlichung: `b12fa7f98948368989c7f78a5636eff0bc1731a3`.
* A0 (.334): `af46ae90d007f8c9f2d65d8cf49f69744f0efb4c`.
* Experiment `experiment/avereth-open-world-gameplay`: `567ebaa757c7b4ed3328a907d30ec5c6dd287f80` (.335).
* Seit D2 + H (`1e330921`): 19 Commits. Gegenüber A0: 48 Commits voraus, 0 zurück, 136 geänderte Dateien, gemeinsamer Vorfahr = A0. Fast-Forward bei unveränderten Referenzen möglich.
* Eigenständige Stichprobe: Abschlussbericht, Architekturentscheidungen, Teilberichte, relevante Produktdateien und Diff am exakten Endstand; 42 SHA256-verifizierte Archivdateien, darunter alle 17 Original-Request/Response-Belege, Ereignisse, Messdaten, ST-Einzelprüfungen und Bühnenbilder. Kein eigener kostenpflichtiger Lauf, keine erneute vollständige CI-/ST-Suite, kein persönlicher Profilimport und keine eigenständige Prüfung des ZIP-Binärinhalts. Originalproben auf Zwischencommits werden nicht als neue Live-Abnahme des Endcommits ausgegeben. Keine Produktänderung.

## 2. Mechaniken und Anschlüsse

| Bereich | Gegenreview und Einordnung |
|---|---|
| PULSE / lokale Initiative / Envelope | Die vorherige Kopplung an einen bereits gewürfelten, geschlossenen PULSE ist sinnvoll aufgelöst. Die Ortsgefahr wird nach dem aufgelösten Schritt einmal ermittelt; PULSE bleibt für Reisen, Unterbrechungen und zusätzliche Ereignisse zuständig. Gültiger Szenenschritt, offene konkurrierende Begegnungen, Tarnung, Präsenz und Gruppenlimits bleiben Begrenzungen. Das ist keine zweite Zufallsmechanik. |
| Angriff unterwegs | Die 9 Original-Narrator-Anfragen enthalten in 7 Fällen LOCAL INITIATIVE (einschließlich leerer/abgeschnittener Antworten). Das frühere Übergabeproblem ist damit gezielt adressiert. Im Dreierfall erkennt der Endstand im Nachspiel dieselbe Population, verwirft aber die mehrdeutige Angriffszuordnung mit attack_commitment. Die geänderte Kontrollantwort auf demselben Reiseweg bucht drei combat.pending und encounter.started; sichtbare Gegner mit 36/50/50 HP, Spieler 85 HP, echte erste Entscheidung, Reload. Die technische Kette ist belegt; spontane Angriffe durch das Modell sind in den kleinen Originalstichproben **nicht** nachgewiesen. Nicht auf bloße Bewegungsrichtung oder hostile-Markierung lockern. |
| Verhandlungen / Handel | Iris M44 ist ein tatsächlich verwendeter Bühnenbefehl Apply again: einmalige 50-Gold-Zahlung, einmalige Übertragung der zwei alten Hauer, encounter.ended negotiated bei 17 HP. Gemeinsame Angebote und Quittungen statt erzählter Parallelbuchungen sind die richtige Vereinfachung. |
| Tarnung / Sichtbarkeit | Wren: 96 gegen 77,27 %, Entdeckung von Plumb, andere Wachen misstrauisch. Bekannte Beobachter erhalten Vorschau desselben Würfels, keine zweite Probe; unbekannte erhalten keine vorgetäuschte Sicherheit. Sichtbarer Zustand und Übernahme schließen sinnvoll aneinander an. |
| Welt / Atlas / Jagd | Pre-Discovery-Grenzroute von der Zielkartenfreigabe getrennt, Annäherung von Querung getrennt, passende Populationen statt erster Art, tatsächliche Überlebende und Jagdbeute einschließlich gewöhnlichen Geflügels. Keine neue parallele Welt- oder Kochwirtschaft. |
| Figuren / Gefährten / Bühne | Die bekannte Lagerbelegung im Nachspiel bleibt bei den drei Wachen und Wynne, kein zusätzlicher Kämpfer. Individuelle Flucht-/Rettungsausgänge, echte Identitäten und getrenntes Wissen sind richtig. Kämpfe und öffentliche Artmerkmale erscheinen tatsächlich auf der Bühne. Die Rettungskontrolle ist nicht als natürlich eingetretener Spielausgang zu werten. |
| Aktive ältere Systeme | Entscheidungen zum Erhalt von Dungeon-Lebenszyklen, Gildenaufträgen, XP/Klassen/Skills, Ausrüstung, Rast und Weltzeit sind begründet. Es sind funktionale Mechaniken, keine allein altersbedingten Löschkandidaten. Kein neuer großer Umbau erforderlich. |

## 3. Technische Altlasten und Effizienz

* Planner plan-c2.4: kürzere, getrennte Aufträge für Story und Kampf, weniger doppelte Vorbereitung bei gebundenen HUD-Befehlen. Die 58 HUD-Fälle belegen nicht erstmalige Plannerfreiheit, sondern eine Bereinigung der bereits bestehenden direkten Route. Dokumentierter Median der Anfragelänge in 19 Fällen 55.527 → 28.683 UTF-16-Codeeinheiten (rund 48 %), nicht gemessene Tokens oder Gesamtlatenz. 17/18 abgeschlossene historische Freitextzüge mit gleicher Wirkung, einmal verschärfter Querungsbeleg; begrenzter Reparaturversuch, keine Buchung nach gescheiterter Interpretation.
* Extractor extract-H.1: reduzierter Notlauf und übereinstimmender Reader-Wortschatz, höchstens ein Ersatzversuch, enger Verhandlungsvertrag. Das schützt die Übernahme besser als weitere allgemeine Promptpflichten.
* Namens-/Wissensdurchgänge und Vorschau: 25.440 → 240 gelesene Erinnerungseinträge im dokumentierten synthetischen Beispiel bei gleicher Ausgabe, 26 → 7 vollständige Weltkopien in vier Vorschaufällen. Keine globale Performanceaussage.
* Die verbleibenden großen Module sind kein automatischer Mangel. Lokale Gefahr und Tarnberechnung sind herausgezogen; kein riskanter Komplettumbau der Ereignis-/Schreibreihenfolge und kein zusätzlicher dauerhafter Prognosezustand. Die interne Bezeichnung v3 bedeutet nicht einen weiteren aktiven Kampagnenmodus.

## 4. Abnahme und Modellproben

* Endstand laut Releaseprotokoll: 1545/1545 bei 210 Dateien, keine Auslassungen. Beide ST-Ergebnisdateien einzeln geprüft: parallel 81/82 (nur noPageErrors fehlgeschlagen), isoliert 82/82. Stale origin or records before write bei nativem Edit/Swipe ist ein echter beobachteter Konsolenbefund; Schutz gegen veraltete Schreibvorgänge funktionierte, alle Zustands- und Reload-Checks bestanden. Reproduzierbare Ursache nicht abschließend belegt. Kein Grund, die Sperre zu entfernen.
* Originalkosten unabhängig addiert: 0,009418678 USD aus 17 eindeutigen Antworten (9 Narrator, 7 Extractor, 1 Planner), deutlich unter 0,50 USD. Sieben gespeicherte Zweige; bei drei Narrator-Aufrufen ohne explizites reasoning_effort: low kein sichtbarer Text, einer abgeschnitten. Alle fünf Narrator-Belege mit low haben finish stop. Das gilt für das konkrete Profil, nicht generell für andere Modelle.
* Technische Korrekturen bleiben dort sichtbar, wo die ursprünglichen Antworten erst im Nachspiel auf dem Endstand neu ausgewertet werden. Der einzige neue Live-Freitextschritt direkt auf 567ebaa7 ist stand. Kein Beleg einer kompletten natürlich gespielten Kampagne auf .335; für den jetzt gewünschten persönlichen Test ist das ausreichend.

## 5. Offene Punkte – Beobachtung statt neuer Großauftrag

1. **Spielgefühl**: Wie oft eröffnet der Erzähler selbständig einen plausiblen Angriff statt nur Begegnungen zu beschreiben? Die vorsichtige Richtungsprüfung ist bis zu konkreten Nutzerfällen zu behalten. Keine neue pauschale Angriffswahrscheinlichkeit.
2. **Narrative Konsistenz**: Cloudfall erhält wiederholt Häuser trotz Wildnisziel; im Lager bleibt nach Korrektur der Besetzung der freie Fakt über vier Goblins. Mechanisch korrekt, aber mögliche Folgefehler durch Erzählgedächtnis. Bei Wiederholung gezielte Korrektur von Beleg-/Faktenübernahme, keine generelle Lore-Neufassung.
3. **Bedienung**: kurze Bezeichnung Border kann mehrdeutig sein. Detail/Atlas lösen auf. Schnelles Edit/Swipe und Reload bei echter Nutzung beobachten.
4. **Balance und Leistung**: längere Jagd, Klassen, F/E-Übergang, persönliches Profil und Hardware. Keine Aussage über Langzeitqualität aus Teilproben.

## 6. Übergabe

Nach ausdrücklicher Nutzerfreigabe Remote-Refs erneut prüfen und A0 exakt per Fast-Forward auf 567ebaa7 setzen, keine weiteren Produktkorrekturen auf Verdacht. Danach Versions-/Installationsidentität und Paketverfügbarkeit verifizieren. Das Installationsprotokoll nennt Avereth-4.3.0-c.6.6.335-567ebaa7.zip mit kompletter Erweiterung, Karte, Weltbuch, Preset; ich konnte das Paket selbst nicht öffnen. Persönliche Profilinstallation wurde laut Bericht nicht getestet. Externe optionale Audiodateien gehören nicht zum ZIP. Neuer V4-Chat, keine Überlagerung alter Erweiterungsdateien. Beim getesteten OpenRouter-Custom-Profil mit GLM 5.3 Flash reasoning_effort: low setzen.

**Fazit:** Die kumulierten Gegenreviews und gezielten technischen Abnahmen reichen für den Übergang in einen persönlichen Usertest. Weitere allgemeine Bereinigung würde aktuell eher neue Integrationsrisiken erzeugen als den nachgewiesenen Nutzen erhöhen. Die verbleibenden Fragen sind konkrete Beobachtungsaufgaben und keine Freigabesperren. A0 wurde durch dieses Review nicht verändert.
