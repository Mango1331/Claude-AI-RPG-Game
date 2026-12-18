# Abschlussbericht · Avereth .307 Korrekturkandidat · OpenRouter-Naturtest 18.12.2026

**Kandidat:** `ac125e47` (Branch `claude/a0-307-korrektur-g1-g2-g4`, Basis A0 .307 `ddcf289b`). Keine Integration auf A0.

**Tester:** Claude als wissender Spieler: Claude kennt die Korrekturen und die Ziele. Die Eingaben sind trotzdem natürlich gewählt: die UI für Kampf, Reisen, Quests und Handel, Freitext für Gespräche und Erkundung.

**OpenRouter** bediente nur die Produktrollen (GLM-5.3-Flash, Reasoning low, Wafer/us). Bezahlte Testspieleraufrufe: 0.

**Umfang:**
- 186 Eingaben in 4 Kampagnen: A1 58, A2 38 (gestorben), A3 50, A4 40 als Ersatz für A2.
- Spielzeit 1 h 40 min (02:52–04:32 UTC).

**Kosten:** 0.180493 USD bei 263 Generationen. Ledger, Schlüsselstand und verify-Summen stimmen überein (Hartgrenze 3 USD).

## 1. Ergebnis der Korrekturen

| Korrektur | Urteil | Kern |
|---|---|---|
| G1 aufgabenbezogene Vergütung | **bestanden** | Einfache F-Aufträge liegen jetzt bei 30–135 g statt bis 475 g; Kampf- und Dungeonaufträge liegen höher (145–275 g). Ausgezahlt wurde der Brettbetrag. |
| G2 Nahkampfeinstieg | **bestanden** | „Näher gehen + Angriff“ bucht Schritt und Angriff in einem Zug (3 Fälle).<br>Bei Fähigkeiten mit eigener Annäherung und noch 2 Bändern Abstand führen Hinweis und Bewegungsaktion zum Ziel. Hier wäre der kombinierte Knopf ein kleiner UX-Wunsch, kein Fehler. |
| G4 Wiederaufnahme mit lokaler Kampfrunde | **bestanden (live)** | 1 Normalfall mit 5 lokalen Runden im Präfix und 3 Wiederaufnahmen nach Absturz. Danach wird der erste HUD-Zug jeweils gebucht; keine Revisionsablehnung. |
| G5 dritte Person (optional) | ok | 1 Fall korrekt behandelt. |

Damit sind die Befunde P5 (Wiederaufnahme nach Kampf) und die G1-Überbezahlung aus .305 im natürlichen Spiel nicht mehr aufgetreten.

## 2. Neue und bestätigte Befunde (Details in [BEFUNDE.md](BEFUNDE.md))

| Prio | Nr. | Befund |
|---|---|---|
| hoch | N1 | Eine **Rettungsperson**, die per „Einladen“ in die Gruppe kommt, erhält die Hälfte der Auftragsbelohnung. Die Gildenzeile verschweigt die Teilung, die Erzählung nennt den vollen Betrag. |
| hoch (Runner) / mittel | N2 | Das **Sieg-Toast verdeckt die Kampffiguren**; das ist die nachgewiesene Ursache von P8/F6 aus .305. Für Menschen ist es störend, für die Automatik führt es zum Abbruch. |
| mittel | N3 | Eine **bezahlte Bootsüberfahrt** bucht nur Gold, die Reise bleibt der 270-min-Fußweg. |
| mittel | N4 | Erzählte Preise weichen von den Engine-Preisen ab (G3-Muster). Die Buchungen sind korrekt, „Verhandeln“ gleicht die Erzählung an. |
| mittel | N5 | Eine improvisierte Kreatur zählt nicht als Questziel. Echte Zielkreaturen zählen. |
| niedrig | N6–N10 | Menge im Warennamen, Leihgabe wird verkaufbar, asymmetrische Reisezeit, „Nur Auskunft“ trotz Preis; Flucht- und Dungeonhärte für Solo-Schurken. |
| Modell | M1 | finish=length: comment 3/18 (abgeschnittene Sätze), extract 2/99 (unvollständige Weltübernahme, Engine unberührt). |
| Erzählung | E1–E4 | Erzählte Zahlungen ohne Buchung; Zustandsdrift (Horn, „both of you“, Geschlecht); irreführender „warden“. |

**Handel:**
- Alle Käufe, Verkäufe und Dienstleistungen wurden **richtig gebucht**.
- Abweichungen waren **nur erzählerisch** (N4, N6, E1).
- Eine echte Fehlbuchung ist N3: Gold wurde ohne Gegenleistung in der Reise abgebucht.

## 3. Spielgefühl und Schwierigkeit

**Positiv:**
- Die UI-Wege tragen das Spiel. Atlas, Questbuch, Angebote mit Menge und die Kampfoberfläche reagieren schnell: lokal gebucht 4.3 s im Median, reine Bedienung 2.9 s.
- Freitext für Gespräche wird in der Regel sinnvoll und ortsbezogen beantwortet.
- Die Questvielfalt auf den Brettern ist gut.

**Hart:**
- F-Rang-Dungeon L1 gegen einen Solo-Schurken der Stufe 3: drei Goblins mit zusammen 189 HP, −39 HP schon in Runde 1.
- Die Flucht gibt freie Treffer und zeigt die 50-%-Chance nicht an.
- Das wirkt für einen Neueinsteiger unfair. Es ist eine Balance-Entscheidung, keine Korrektur in diesem Auftrag.

**Krieger und Magier:** Sie kamen mit Gefährten beziehungsweise Zaubern gut durch Dungeons und erreichten Stufe 8 und 7.

## 4. Leistung und Kosten

**Wartezeit des Spielers** (Anzeige der nächsten Szene minus eigene Entscheidung):

| Zugart | Median | p90 |
|---|---|---|
| Freitext | 26.4 s | 43.3 s |
| UI mit Erzählung | 24.1 s | 44.7 s |
| UI lokal | 4.3 s | 15.3 s |

Claudes Entscheidungszeit ist getrennt erfasst (Freitext-Median 10.8 s), siehe [BETRIEBSNOTIZEN.md](BETRIEBSNOTIZEN.md).

**Kosten je Rolle:**

| Rolle | USD | Aufrufe | Ø Dauer |
|---|---|---|---|
| extract | 0.0787 | 99 | 12.6 s |
| narrator | 0.0704 | 98 | 10.6 s |
| plan | 0.0304 | 47 | – |
| comment | 0.0008 | 18 | – |
| party_decision | – | 1 | – |
| player | 0 | – | – |

**Vergleich mit .305:** 1.27 USD, davon 0.43 USD Spieler-KI. Pro Eingabe kostete dieser Lauf 0.00097 USD statt 0.00256 USD (496 Eingaben), also etwa 2.6-mal weniger. [KOSTEN.json](KOSTEN.json)

## 5. Runner

Die lokale Spielersteuerung mit gebündelten Klickfolgen hat sich bewährt: keine Spielerkosten und keine autonome Spieler-KI.

**Grenzen:**
- R1: Einige Panel-Knöpfe sind nicht als Bedienung exponiert (Toast-×, „Zurück zum Angebot“, „erneut übernehmen“).
- R2: Der Offline-Engine-Replay endet am ersten lokalen Kampfzug. Das ist eine Werkzeuggrenze; die .305-Zuordnung zu F2 war nur teilweise richtig.
- R3: Zwei Bedienfehler des Testers, beide ohne Produktfolge.

## 6. Empfehlungen

1. **N1 vor der Integration beheben.** Gerettete, begleitete oder gebrachte Auftragspersonen sollten keinen Anteil erhalten. Alternativ sollte die Teilung in der Gildenzeile sichtbar und vor dem Einladen erkennbar sein.
2. **N2:** Das Sieg-Toast nach kurzer Zeit oder beim nächsten Kampfklick schließen, oder es außerhalb der Figurenfläche platzieren. Danach ist P8 für Runner und Menschen erledigt.
3. **N3:** Die gekaufte Überfahrt soll die Reise tatsächlich verkürzen. Alternativ soll sie nicht als Verkehrsmittel verkauft werden.
4. Die Entscheidung über **G3** (N4/N6) bleibt bei dir.
5. **Runner (optional, Werkzeug):**
   - die fehlenden Panel-Knöpfe exponieren;
   - den Engine-Replay für `combat_local` nachrüsten, damit Offline-Prüfungen Kampfaufnahmen tragen.
6. Die **Balance** des F-Rang-Dungeons für Solo-Schurken und die Anzeige der Fluchtchance bei Gelegenheit prüfen.

**Gesamturteil:**
- G1, G2 und G4 sind auf `ac125e47` im natürlichen Spiel bestätigt.
- Vor einer Übernahme auf A0 empfehle ich N1, wegen falscher Goldvergabe ohne Hinweis, und N2.
- Die Integration bleibt deine Entscheidung.

## Nachtrag (18.12.2026)

Auf Wunsch des Nutzers sind N1 und N2 auf dem Korrekturbranch behoben: Commit `ce45d067` (`claude/a0-307-korrektur-g1-g2-g4`).
- **N1:** Die Person, um die es in einem Bring-Auftrag geht, erhält weder Gold noch XP.
- **N2:** Im Kampf lässt das Sieg-Fenster Klicks zu den Figuren durch und schließt sich mit dem nächsten Schritt.

Die Einzelheiten stehen in `avereth-engine/docs/KORREKTUR_307_G1_G2_G4.md` auf diesem Branch. Es gab keinen neuen Live-Lauf und keine Integration auf A0.
