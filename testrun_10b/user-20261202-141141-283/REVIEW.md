# User23 .283 – unabhängiger GPT-Runreview

**02.12.2026 · Originalsnapshot M0–M44, Seed 1729107970.** [Originale/Manifest](README.md), [spontanes Feedback](originals/feedback.txt), [getrennte Feedback-/Ideenbewertung](USER_FEEDBACK_REVIEW.md), [Performance](PERFORMANCE.md), [eigene Gegenproben](analysis/README.md).

## 1. Ergebnis und Prüfgrenze

**Ein belegter Pflichtkorrekturbefund: eine falsche READY-Systemmeldung für den neuen Aufsuchen-Vertrag.** Der Aufträge-Tab und die Abgabesperre haben dagegen den korrekten formalen Zielstand gelesen. Die erneute Reise war Folge eines anderen tatsächlichen Zielorts und der irreführenden Fertigmeldung. Eine zusätzliche Untersuchung ist für diesen REACH-Vertrag **keine** erforderliche Spielregel.

Die Registrierung und die spätere Auszahlung wurden korrekt gebucht. Die Kampagne endet mit einem mechanisch nachvollziehbaren Tod im Mossback-Eingangsraum. Daraus folgt keine neue allgemeine Kampfneubalance. Bild und Musik funktionieren laut Nutzer; Klangmischung, dezente Chattransparenz und früheres Brettgenerieren sind getrennte Wünsche. Die Laufzeitdaten begründen eine gezielte Performance-Nachprüfung, keine unbeauftragte neue Gesamtarchitektur.

**Tatsächliche Quellen:** Chat und Eventexport vollständig gelesen/abgeglichen (41 Records, 335 Events), gesamte ausgewählte Erzählung und Nutzertexte geprüft, Feedback unverändert gelesen. ST-Log mit vorhandenem nicht ausführendem Parser in 48 Request-/Responsepaare zerlegt. Betroffene Quellpfade am festen Produkt `8e94fc3576ddb5663ca11d08c24c693ff00998d9` gelesen und eigene Offline-Gegenproben ausgeführt. Kein Providerrequest, keine Produktimplementierung, kein Browser-/ST-Test und keine Gesamtsuite.

**Buildgrenze:** .283 und Vertragsrevision .282 sind in Chatrecords bzw. im ersten tatsächlichen Narratorrequest belegt; `plan-c0.4` und `extract-5.31` stehen in den Records. Der OR282-LOCAL-APPROACH-Text ist vorhanden. Der genaue installierte Git-Commit ist nicht eindeutig aus den Dateien feststellbar. `8e94fc35` ist die angeleitete und hier statisch geprüfte Referenz. Keine Screenshots, Medieninhalte oder Lautheitsmessung vorhanden. Keine Swipes im Upload; getestete Revisionen oder Reloads lassen sich daraus nicht behaupten. Wiederholtes Falten des aktiven Snapshots ergibt keine Fehler.

## 2. Verlauf und positive Befunde

45 Chatnachrichten (22 User-, 23 Assistantnachrichten), 21 Enginezüge einschließlich Charaktererstellung; `#assign` ist kein zusätzlicher normaler Modellzug. 19 narrativ erzeugte Antworten. Die drei Systemantworten der Erstellung/Attributverteilung benötigen keine Narration. Ein Run, keine zusätzlich gezählten Fortsetzungen.

- Mage mit Flame Lance/Arcane Wave, normale Registrierung M9: **50 → 30 cp**, genau 20 cp Gebühr.
- M11/M12 generieren/zeigen vier Novice-Angebote einschließlich Einstiegsjagd, Dungeon und neuem Aufsuchen-Vertrag.
- M13 nimmt den Boundary-Stone-Vertrag an. Erste Reise zu den Gartenparzellen, falsche Fertigmeldung, Rückkehr und abgewiesene Abgabe. Zweite Reise zum eigentlichen Ankerort, anschließend erfolgreiche Abgabe M27: **30 → 75 cp**, genau 45 cp, Levelaufstieg. Keine doppelte Auszahlung.
- M31 nimmt den ausdrücklich gefährlichen Mossback-Auftrag an, M33 verteilt die fünf freien Attributpunkte. M35–M38 erreichen Tor und ersten Raum. Drei Goblin Scouts, solo.
- M39 gewähltes SHORT-Flächenband wird nach den schnelleren Gegnern leer; Zauber nicht gebucht. Zwei fehlgeschlagene Fluchtversuche, Tod M43, entsprechend erzählt M44.
- 11 PULSE-Würfe, ein offenes `strange`-Fenster auf dem Rückweg M18. Das Leuchten im Graben wird passiert, die Reise endet in der Halle. Das neue Aufsuchen-Abenteuer muss keine zusätzliche Pflichtbegegnung bekommen.

## 3. U23-R1 · P2 · READY-Meldung widerspricht formaler Erfüllung

### Original und Ursache

Der Vertrag `quest.check_the_verge_boundary_stone` hat genau einen REACH-Baustein. Sein Siteanker zeigt auf **`loc.ashbridge.verge`**. M15 bucht über einen typisierten HUD-GO hingegen **`realm.duskreach.the_plots_by_the_public_roadside_verge_outside_ashbridge`**, das benachbarte Jagdgebiet. Das ist ein anderer Ort, kein Unterknoten des Vertragsankers. Der Snapshot beweist den ausgewählten GO, nicht, in welchem geöffneten UI-Tab er angeklickt wurde. Der eigentliche Vertrags-Zielknopf zeigt laut eigener Projektion korrekt auf `loc.ashbridge.verge`.

M16 erzählt trotzdem, Alaric stehe am Boundary Stone. Der Extractor meldet `quest.progress` und `quest.ready`; diese Erinnerungsfelder werden gespeichert. Die REACH-Raste fehlt weiterhin, weil die tatsächliche `scene.moved`-Ankunft nicht am Ankerort oder dessen Teilbaum liegt. Das ist die in D1a festgelegte Trennung zwischen erzähltem Fortschritt und formaler Erfüllung.

[**`src/display.js:162`**](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8e94fc3576ddb5663ca11d08c24c693ff00998d9/avereth-engine/src/display.js#L162) gibt für jedes `quest.ready`-Event ungeprüft `QUEST READY FOR TURN-IN` aus. Die falsche Zeile steht im **archivierten M16-Panel**, nicht nur in der Prosa. Dagegen prüfen [`questsModel`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8e94fc3576ddb5663ca11d08c24c693ff00998d9/avereth-engine/src/ui/model/panes.js#L30), `readyText` und die Abgabe `contractReady`/`contractSettlement` am wirklichen Zielstand. Deshalb bietet der Tab weiterhin „Zum Ziel“ an und M19 wird zu Recht nicht bezahlt.

### Eigene Reproduktion

| Stand nach Nachricht | Erinnerungsfeld `q.ready` | formales `contractReady` | Ergebnis |
|---|---:|---:|---|
| M14 Annahme | false | false | Ziel offen |
| M16 Gartenparzellen | true | **false** | archivierte Systemzeile behauptet trotzdem READY |
| M18/M20 erste Rückkehr/Abgabe | true | false | keine Auszahlung |
| M22 eigentlicher Ankerort | true | **true** | REACH jetzt erfüllt |
| M24 zusätzliches Anschauen | true | true | Untersuchung ändert die formale Erfüllung nicht |
| M27/M28 Abgabe | true | true | abgeschlossen, einmal 45 cp |

Die Probe faltet die Originalpräfixe neu, prüft Zielanker, Raste, mechanische Abgabe, Text und Aufträgeprojektion. [Quelle und Ergebnis](analysis/README.md).

### Gewichtung und begrenzte Empfehlung

Die Fertigmeldung ist **Pflichtkorrektur**, weil eine Engine-Systemanzeige zu einer unnötigen Rückreise und einem abgewiesenen Abgabezug beiträgt. Vor der Korrekturentscheidung den unabhängigen Gegenreview abwarten. Sachgerechtes Ziel ist eine einheitliche Erfüllungsinformation in Systemzeile, Siegel, Kontext und Aufträge-Tab aus der bestehenden formalen Prüfung. Keine neue Untersuchungsregel, keine Zusammenlegung verschiedener Orte aufgrund ähnlicher Wörter, keine neue Orts-/Verbwortliste und keine zusätzliche Bestätigungsrunde.

Die Standortverwechslung der Prosa verstärkt den Effekt. Die Daten belegen aber keinen falschen Anker im Aufträge-Tab und keinen Grund, dessen korrekten Knopf oder die sichere Abgabesperre zu lockern. Dass ein ankerfremder Ort ebenfalls nach Boundary Stone aussieht, sollte im Gegenreview als Identitäts-/Erzählkontext geprüft werden, bevor daraus ein eigener größerer Ortsumbau wird. Registerbezug QUEST-01/08 und WELT-09.

## 4. Weitere Befunde und Beobachtungen

| Befund | Bewertung |
|---|---|
| M26 erzählt schon Zahlung, obwohl nur Reise gewählt | Modellüberschreitung. `payout`-Fakt wird abgelehnt, Münzen bleiben 30; erst M27 zahlt 45. Keine Doppelzahlung und kein zusätzlicher Geldvalidator nötig. |
| Brett wird erst beim Lesen erzeugt | Implementierungsstand, kein vergessener beschlossener Fix: QUEST-06 ist bisher nicht umgesetzt und war Vorschlag. `boardFor` reagiert auf `board.read`/implizites Lesen, nicht auf bloßes GO. Die Nutzeranregung ist berechtigt als gewünschte Richtung, aber noch kein neuer Implementierungsauftrag. In M6 behauptet die Prosa **kein** leeres Brett; sie zeigt Papiere. Das befürchtete konkrete Falschbehauptungs-/Abenteurerproblem ist in diesem Run nicht nachgewiesen. |
| Erstes Reisen mit zwei gehörten Musikstarts | Nutzer berichtet, nicht störend. Originalereignisse zeigen nur eine Ortsübernahme in die Halle. Eigene Auswahlprobe M4/M5: Siedlungsmusik, M6: Gildenmusik. Ein initialer Start nach Klick plus Kategorienwechsel ist plausibel. Medien-/Wiedergabelog fehlt; zwei tatsächliche Titelwechsel sind nicht bewiesen. Keine zwei mechanischen Reisen und kein Pflichtfix. |
| Umgebung zu leise gegenüber Musik | Nutzererfahrung bestätigt, mit ruhigeren Reise-Titeln besser hörbar. Dateien/Lautheit fehlen; Prozentregler sind kein Vergleich der Aufnahmepegel. Ortsabhängig nur Umgebung (z. B. Schmiede) als Wunsch erhalten, konkrete Mischungsregel noch nicht beschlossen. |
| Brett wird in Prosa nochmals aufgezählt | M12/M30 wiederholen den Katalog entgegen der bestehenden Kürzeanweisung. Komfort-/Performancebeobachtung; keine neue Satzsperre. |
| Sechs abgelehnte Deltas | M8 fehlender wörtlicher Standpunktbeleg, M26 unerlaubter Auszahlungsfakt, M38 ungenauer Gruppen-Awareness-Beleg, M42 drei Kampfpositionsmeldungen. Getrennte Wirkung geprüft. Kein durch diese Serie begründeter genereller Repair-/Lockerungsauftrag. |
| M6 Rangtafel mit „F“ | Einzelne Erzählungen vermischen Power- und Gildenrang. Registrierung bucht korrekt. Beobachten, keine neue Wortlautprüfung. |

## 5. Kampf und Tod

M39 nennt der bestätigte HUD-Entwurf ausdrücklich das feste Band SHORT und die möglichen vorherigen Züge aller drei Goblins. Initiative **10/8/8 vor PC 7**. Alle drei schließen SHORT → ENGAGED und treffen für **19 + 10 + 8 = 37 HP**, PC 80 → 43. Das gewählte SHORT-Band ist danach nicht mehr erreichbar; Arcane Wave und dessen 14 MP werden **nicht** verbraucht. Die Engine wartet weiter auf **Alarics Zug in Runde 1**. Ein eigener Spielerzug wurde nicht heimlich als erfolgloser Zauber verbraucht.

M41 wählt Flucht: Nahkampfflucht 15 %, Wurf 40, fehlgeschlagen. Gegner-Runde 2 kostet 35 HP, 43 → 8. M43 erneut Flucht: Wurf 81 > 15. Ein Treffer für 19 reicht zum Tod, HP auf 0, kein nachträglicher Sieg/XP. Die Gegner bleiben unverletzt. Prosa und gebuchtes Ende passen zusammen.

Das ist ein harter Soloausgang, aber kein belegter Rechen-, Besitz- oder Savefehler. Der Auftrag enthielt eine Gruppen-/Solo-Gefahrenwarnung. Der alte Short-Band-Entwurf und die Nähe der Gegner sind für die Bedienbarkeit relevant; eine automatische Bandänderung oder Rettung widerspräche der bisherigen Zielwahl. Keine neue Kiting- oder Fluchtbalance aus diesem einzelnen Verlauf beschließen. Das Feedback nennt selbst noch keine Bewertung des Todes; sie wird ihm nicht nachträglich zugeschrieben.

## 6. Nächster Schritt

Unabhängiger Claude-/Codex-Gegenreview der Originale, dieses Reviews, des Feedbacks und der Messdaten. Besonders R1 mit dem tatsächlichen D1a-Zielpfad und den Anzeigeverbrauchern bestätigen. Danach gemeinsam über eine gezielte Pflichtkorrektur und den Umfang einer Performance-Nachprüfung entscheiden. Medienmischung, Chattransparenz und frühere Brettgenerierung getrennt von R1 behandeln. Keine Produktänderung und kein neues Providerbudget durch diesen Upload.


## 7. Nachtrag nach Claude-Gegenreview · 02.12.2026

[Gegenreview und unabhängiger GPT-Abgleich](CODEX_GEGENREVIEW.md#gpt-abgleich) abgeschlossen. R1 umfasst auch falsche Fertigbehauptungen im Erzählgedächtnis, fehlende Erzählerkorrektur und eine READY-Meldung beim formalen Übergang ohne Story-`quest.ready`. Die sichere Abgabesperre bleibt richtig.

Performancepräzisierung: Die ursprünglichen **57,7 s** einschließlich Extraktion sind für den Maßstab „bis zur nächsten möglichen Eingabe“ richtig; die Oberfläche sperrt das Senden während des Weltabgleichs. Zeitstempelgegenrechnung ungefähr 58,0 s, 7/19 über 60 s. 33,9 s betreffen nur die fertige Erzählung. Die zweite Startbrettanfrage war durch den bestehenden validierten Ersatz vermeidbar; frühere Bewertung entsprechend zurückgenommen. [Aktualisierte Messauswertung](PERFORMANCE.md). Jetzt gemeinsame Entscheidung über den begrenzten R1-Patch und die empfohlene P3-Abkürzung; Performance gezielt anhand vorhandener F-Forschung nachprüfen. Kein Implementierungsauftrag durch die Reviews.
