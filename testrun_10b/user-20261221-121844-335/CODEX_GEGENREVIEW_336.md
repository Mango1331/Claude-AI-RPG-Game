# U41 · Unabhängiger Gegenreview zu A0 .335

21.12.2026 · [Originale und Prüfsummen](originale/MANIFEST.json) · [Nutzerfeedback](originale/USERFEEDBACK.txt) · [GPT-Review](REVIEW.md) · [Auftrag](AUFTRAG_336.md) · [Korrekturen und Abnahme .336](KORREKTUR_336.md)

**Der Spielstand war mechanisch fortsetzbar. Die Sperre saß vor dem nächsten Bedienvorgang.** Die letzte Buchung endete mit genau einem lebenden Boss und einer gültigen Initiativevorbereitung. Die Erzählung hatte die Besetzung bereits vor dem Timeout verfälscht. Die falsche Wache entstand 23 Nachrichten früher. Diese drei Fehler benötigen getrennte Korrekturen.

## Prüfgrundlage und Beweisgrenzen

Ausgangsstand [567ebaa7](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/567ebaa757c7b4ed3328a907d30ec5c6dd287f80). Nur Kopien und isolierte Testprofile. Keine Anfragen an Modellanbieter.

- Die Prüfsummen von Archiv und entpacktem Inhalt stimmen. Alle 45 Ereignisblöcke sind samt Reihenfolge und Nachrichtennummer gleich den Chatrecords. 525 Events, 66 Nachrichten ohne Kopfzeile, 33 Spielereingaben, davon 32 gebucht, 23 mit strukturierter Aktionsauswahl und insgesamt 28 Zuganfänge. Ein Eintrag ohne Zuganfang kann eine legitime Zuweisung sein.
- [Jeder Nachrichtenstand](nachweise-336/zustand.jsonl) wurde aus dem jeweiligen Präfix aufgebaut, validiert, durch JSON gespeichert und erneut aufgebaut. M44 und M45 ergeben denselben Zustand. M65 ist valide. Das prüft die gespeicherte Kette einschließlich der fachlich falschen Anwesenheit.
- [Alle 26 Requests](nachweise-336/calls.tsv) aus dem redigierten UTF-16-Log rekonstruiert. Zeilenfortsetzungen und Konsolenkodierung wurden berücksichtigt. Zehn vollständige Narrator-Antworten stimmen nach Entfernung äußerer Leerzeichen mit dem Chat überein. Für die beiden Streams M6 und M10 steht als fertiger Text der Chat zur Verfügung. Elf gelieferte Extraktionen wurden aus der Konsole neu geparst und mit dem strukturierten Rohrecord verglichen. M65 hat keine auswertbare Modellantwort des Extractors. Getrennt geprüft sind die Hilfsantworten für einen Passivnamen und den Kampfkommentar.
- [Einzelreplay .335](nachweise-336/ref-replay.json) setzt jeweils direkt vor Verarbeitung der betreffenden Antwort an. Alle zwölf Endzustände sind gegenüber dem Archiv gleich, bei M65 mit simuliertem unbekanntem Transportabschluss. [Einzelreplay .336](nachweise-336/fix-replay.json) zeigt Änderungen bei M12 und M42. Spätere Einzelproben beginnen absichtlich wieder am Originalpräfix. Die [durchgehende Kette ab M40](nachweise-336/tor/run.json) prüft fortwirkende Änderungen separat.
- Die Originale belegen keine Klickfolge, die Wartezeit im Provider selbst oder den Zustand der damaligen Browser-Locks. Die nachgestellten zweiten Fehler, Gegenextraktionen, Kampferzählungen nach M65 und Rückkehr stammen aus dem Labor.

## U41-01 · Der blockierte Bossraum

M64 enthält eine autorisierte Schleichreise. Der Prompt bezeichnet den nächsten Gegner eindeutig. Nach 65,302 s liegt die Erzählung vor. Erst der nachfolgende Extractor endet nach 125,841 s mit HTTP 524. Der äußere Record klassifiziert den Providerfehler, das LLM-Protokoll vermerkt `remote_unknown`. Ein solcher Abbruch beweist keinen Abschluss der entfernten Berechnung.

Die Engine verarbeitet mit ihren Standardwerten die Reise von 22:05 bis 22:20 Uhr, 186 → 188 MP, einen Abschnitt, genau eine Queen und eine Tarnprobe. AGI 8 gegen PER 5, Chance 61,54 %, Wurf 76. Alaric hat 74 HP, die Queen bemerkt ihn, ihr Kopfgeld ist offen. Es gibt keinen zweiten Spawn und noch keinen begonnenen Bosskampf. Der Fehler liegt im Zusammenspiel von Transportstatus, Bedienung und vorgeschlagener Aktion.

**Präzisierung gegenüber dem Erstbefund.** In einem echten .335-Desktop war [Check or resume turn](nachweise-336/335/failure.png) beim ersten Ausfall sichtbar und anklickbar. Nach Bestätigung ließ sich die Übernahme wiederholen. Darauf ist im persönlichen Log kein zweiter physischer Versuch erkennbar. Das widersprüchliche Panel reicht bereits zur Erklärung der schlechten Bedienbarkeit. Der globale Status sperrte auch die lokale Zielwahl. In der kontrollierten zweiten 524-Probe blieb außerdem das Merkmal `retryUsed` stehen. [No further retries allowed](nachweise-336/335/loop.png) war reproduzierbar. Dieselbe Schaltfläche bot weiter Hilfe an, die sie nicht mehr leisten konnte. Ein Reload darf weder eine solche Sperre still aufheben noch eine bereits gebuchte Ankunft erneut ausführen.

## U41-02 und weitere Ortsfehler

M40 trifft die Wache vor der Grotte. M41 verbindet Eintritt mit dem Vorzeigen der Platte. M42 beschreibt erst den Eintrag ins Buch und die Rückkehr zur Hütte, dann den Gang in die erste Kammer. Der Extractor liefert `with:null`, `met:null` und trotzdem `person.here:true`. Beim Verarbeiten dieser einzelnen Zeile hatte die Standardankunft die Szene bereits gewechselt. Die erneute Aufnahme der bekannten Person überschrieb ihren Aufenthaltsort.

Die Folgewirkung reicht über die Besetzung hinaus. [Im alten Kampf](nachweise-336/ref-proben.txt) erwirbt die Wache durch Beobachtung Wissen über drei Todesfälle, wird in der Erinnerung als Zeuge geführt und bekommt `wary`. In späteren Einzelständen bleibt ihr letzter Ort die innere Kammer. [Nach der Korrektur](nachweise-336/fix-proben.txt) bleibt das Registrierungsgespräch als Erinnerung mit der Wache als Beteiligter erhalten. Sie erhält kein Wissen über den Kampf. Die außerhalb der erlaubten Facetten liegende Wertung `coolness` wird bereits in .335 verworfen. Daraus entsteht kein Anspruch auf eine zusätzliche Beziehungsbuchung.

**Zusatzfund M12.** Der Falkenhalt dauert 80 Minuten der 225-Minuten-Reise. `scene.at` ist der Transit im Reich. Die erst später erreichte Silver Balance stand im Objektbericht als Halter des Nests mit drei Eiern. .335 stellte das Fundstück tatsächlich am Ziel her. Die neue Regel setzt einen bestätigten lokalen Halt ein oder weist die unbelegte Platzierung zurück. Auf der bloßen Reichsebene bleibt das Nest ein erzählter Hinweis. Die Ankunft M16 nach weiteren 145 Minuten bleibt gültig.

## U41-03 · Was der Narrator wusste

| Stelle | Eigener Befund | Konsequenz |
|---|---|---|
| M0–M10 | Die alte Begrüßung nennt fünf Silber. Der Start verbucht 50 Gold. Mage und Waybinder, Anmeldung für 20 Gold und erster Auftrag funktionieren. Der doppelte Preisvorschlag und drei Kulissenmeldungen werden insgesamt in M6/M10 abgefangen. | Keine zweite Belastung. Neutrale Paketbegrüßung verwenden. |
| M11–M18 | „no thank you“ steht neben einer gebundenen Reise. Der Falke zielt erzählerisch zur Hecke. Gefahr ist kein Beweis für einen Angriff auf Alaric. Der Spieler greift M13 an. Dass der Falke vorher handelt, folgt der Initiative. M17 ist eine gezielte Suche. | Keine neue Angriffsquote. Das Ortsproblem bei M12 ist davon unabhängig. |
| M19–M32 | Zwei Schleimkämpfe mit je 60 XP. Der Erzähler schiebt M28 eine Perle ins Inventar. `pc_inventory` verweigert sie. Die automatische Beute nennt Gel. Das Verbot zusätzlicher Drops war im Prompt bereits enthalten. | Den erlaubten Übergang in die Tasche präzisiert. Keine zweite Inventarquelle. |
| M6 → M32 | Dieselbe Schalter-ID erscheint erst männlich und später weiblich. In M32 kam nur „clerk, gray-haired“ an. Der zweite bereits bekannte Hinweis „ink to his knuckles“ fehlte. | Konkret belegter Verlust bei der Kürzung. Ein weiterer kurzer bekannter Hinweis für namenlose Rückkehrer, keine abgeleiteten Geschlechtsmerkmale. |
| M33–M42 | Abgabe bringt 60 Gold und 150 XP. Kopfgeld angenommen, Eintritt mit Auftrag gebührenfrei. Die Käfer bewegen sich kaum. X meldet zunächst unbemerkt, die normale Ankunft setzt die Wahrnehmung auf aufmerksam. | Kein fehlgeschlagener Schleichwurf in M42. Aufmerksamkeit allein beginnt keinen Kampf. Die Dämmerungsansage der Wache ist kein gebuchtes zweites Torrecht. |
| M43–M50 | 28 Schaden vor der Welle, danach nochmals 13. A und B sterben, C bleibt mit 4 HP. Der Abschluss bringt einmal 600 XP. Erste Rast über 120 Minuten von 35 auf 54 HP. | Keine verschwundene Aktion innerhalb der Initiative. M45 ist ein eigener Hostbefund. |
| M52–M61 | Erfolgreiche Tarnung mit Wurf 5. Der Quartz Ooze stirbt in M56, 300 XP und zweimal Gel. M61 beschreibt ihn lebend. Im realen Prompt stehen Tod, abgeschlossene Kampfrunden und ein gegnerfreier Folgeabschnitt. Die letzte Prosa endet früher als der lokal gezeigte Kampf. | Der Kontext enthält die Wahrheit, die Fortsetzung folgt der älteren Prosa. Den Tod am Abgang direkt neben den nächsten Abschnitt gesetzt. M61 meldet keinen neuen lebenden Schleim. Linse und Brechstange sind Ortsfunde. |
| M62–M65 | Zweite Rast über 120 Minuten. Die letzte Anfrage nennt die Queen als allein vorgesehenes Treffen. Die Antwort entwirft Arbeiter und vier Soldaten und lässt den Boss unbenannt. | Ausdrücklicher Hinweis auf Einzelbesetzung. Der 524 erklärt keine bereits erzeugte Prosa. Ob der ausgefallene Extractor die Gruppe gemeldet hätte, ist unbekannt. |

**Zusatzfund aus Gegenproben.** Ein neuer Ref mit der tatsächlich besiegten Art und `threat:false` konnte in M61 eine neue angreifbare Kreatur anlegen. Derselbe Vorschlag als Gegner wurde abgelehnt. Im Bossraum konnte eine fremde Gruppe über die gemeinsame Körperform dem einzelnen Boss zugeordnet werden. Die alte Probe zeigte weiterhin nur eine Entität, keine vier zusätzlich gebuchten Soldaten. .336 sichert die Zuordnung vor der Übernahme ab. Eine friedliche Fledermaus bleibt als Gegenkontrolle möglich. Das Verfahren erkennt keine frei erfundenen Synonyme und korrigiert keinen bereits ausgegebenen Satz.

## U41-04 · Die zwei Eingaben gegen C

M45 und M46 haben denselben Text und liegen rund zwölf Sekunden auseinander. Nur M46 besitzt die gebundene Auswahl, den Kampfzug, Schaden und Auszahlung. M45 enthält lediglich die ST-Metadaten `isSmallSys:false`. Kein passender Modellversuch ist belegt. Ein lokaler Zug benötigt ohnehin keinen Narrator. Stop, eine unterbrochene Bindung oder ein fremder Eingriff lassen sich aus den Originalen nicht auseinanderhalten. Die alte Eingabe darf beim Wiederöffnen nicht automatisch abgespielt werden. [Die Bühnenprobe](nachweise-336/eingabe/run.json) überprüft die Meldung und eine neue bewusste Auswahl auf dem Originalpräfix einschließlich M45.

## U41-05 · Einordnung der Wartezeit

[Einzelmessungen](nachweise-336/profile.tsv) · [Hostmessungen](nachweise-336/host.tsv) · [Requestgrößen](nachweise-336/calls.tsv) · [U40-Quelle](../user-20261220-191349-333/originale/MANIFEST.json)

| Messgröße | .333 U40 | .335 U41 |
|---|---:|---:|
| Narrationen | 24 | 12 |
| Narrator Median / Maximum | 15,077 / 24,483 s | 23,872 / 199,398 s |
| Narrator Mittelwert | 16,281 s | 49,147 s |
| Extractor Median einschließlich Fehler | 9,925 s | 14,041 s |
| Extractor Median nur erfolgreiche | 9,925 s | 11,999 s |
| Erfolgreiche X-Prompttokens, Median | 12.644 | 8.041 |
| Story-Kontextschätzung, Median | 2.627,5 | 2.861,5 |
| Antwortlänge in UTF-16-Einheiten, Median | 1.780,5 | 1.508 |
| Enginezeit je erfasstem Input, Median / Maximum | 22 / 49 ms | 15 / 27 ms |
| Foldzeit, Median / Maximum | 4 / 8 ms | 2 / 5 ms |

Die 26 Requests verteilen sich auf zwölf Erzählungen, zwölf Extraktionen, die Benennung der passiven Technik und einen Kampfkommentar. Kein externer Planer, kein zweiter X-Versuch auf M65. Alle Requests mit `reasoning_effort: low`, 26 verschiedene Nachrichtenfolgen, kein exakt wiederholter langer Einzelblock innerhalb einer Anfrage. Inhaltliche Überschneidungen wie Tod im Kampfbericht und Dungeonstatus sind vorhanden. Diese Stichprobe belegt keine unnötige zweite Generierung.

Die vollständigen Nachrichteninhalte der Narrator-Anfragen umfassen 24.276–33.355 UTF-16-Einheiten, Median 29.703. Bei den zehn mit Usage gemessenen Narrationen ergeben sich 5.846–7.478 Eingabetokens, Median 6.719. X liegt bei 24.720–34.742 Einheiten. Die Konsole von U40 fehlt, daher ist ein gleichwertiger Vorhervergleich der gesamten N-Anfragen unmöglich. Die Engine-Schätzung umfasst nur einen Teil davon.

- M6 und M10 sind Streams. M10 verbringt 182,131 von 199,398 Sekunden bis zum ersten Token. Der Rest dauert rund 17,3 Sekunden. M6 erreicht das erste Token nach 12,390 Sekunden. Die Umschaltung ab M12 ist sichtbar, ihr Anlass unbekannt.
- M61 und M65 sind nicht gestreamt. 6.442/418 und 6.549/517 Eingabe-/Ausgabetokens dauern 135,615 und 65,302 Sekunden. M40 mit 7.478/325 dauert 16,827 Sekunden. Größe allein erklärt die Streuung nicht. Ohne die drei Ausreißer liegt der U41-Median bei 18,710 Sekunden.
- Der Timer beginnt bei Übergabe des Erzählkontexts an ST. Das gesamte ST-Generierungsfenster übersteigt den N-Wert bei M10/M61/M65 um 394/624/673 ms. M28 liegt bei 4,100 s Differenz im Umfeld der Zusatzbenennung. Diese Differenzen sind keine isolierten Render- oder Save-Messungen. Bei den drei Ausreißern dauern die vorherigen Engineberechnungen 13/22/25 ms. Der separate X-Timeout in M65 verlängert das Warten auf rund 191 Sekunden für N und X zusammen.
- Der [Vergleich der Statusabfragen](nachweise-336/read.jsonl) mit 32 Protokolleinträgen misst bei 100 gleichen Abfragen 100 → 1 JSON-Dekodierungen. Das geänderte Speichersignal wird sofort neu gelesen. Es handelt sich um lokale Arbeit im Bedienpfad. Die Messung liefert keine Prognose zum externen Durchsatz.

**Fazit.** Die langen Wartezeiten sind real. Für M10 dominiert die Zeit vor der ersten Ausgabe. Für die beiden anderen fehlen serverseitige Zeitstempel zur Aufteilung zwischen Queue, Modell, Netzwerk und Weiterleitung. Der Timeout betrifft die Extraktion. Ein neuer Planner oder mehr bezahlte Kontrollaufrufe wären aus den Daten nicht begründbar. Der Lauf erreicht Level 5, Rang F und 90 Gold mit fünf vom Spieler begonnenen Kämpfen. Er trägt keine ausgeglichene Bewertung der freien Welt.
