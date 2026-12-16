# 10 · Prüfung dieses Berichts

[Bericht](README.md) · vorheriges Kapitel: [09 Stufenplan](09_STUFENPLAN.md) · nächstes Kapitel: [11 Fachplan Implementierung](11_FACHPLAN_IMPLEMENTIERUNG.md)

**Kurzfassung**

1. Jede Arbeitsstufe wurde unabhängig gegengeprüft: die Bestandsaufnahme (R8), die Varianten (drei Gutachter), das Experiment (adversariale Prüfung und Korrekturrunde), die Empfehlung (drei Gutachten) und der Bericht selbst in drei Prüfrunden.
2. In den drei Prüfrunden des Berichts fielen 178 Befunde an. Alle wurden nach eigener Gegenprüfung der Korrektoren ganz oder teilweise übernommen; abgelehnt wurde keiner, zwei Befunde der zweiten Runde wurden in einer anderen Datei eingearbeitet. Die Kernaussagen hielten. Präzisiert wurden vor allem Zahlen, Zählweisen, Codezeilen, die Herkunft der Daten und die offen benannten Risiken.
3. Der Hauptautor hat den Experimentierbranch selbst nachgeprüft (146/146 Prototyp-Tests; volle Profilsuite mit derselben Fehlermenge wie die Basis .301), Korpuszahlen selbst nachgezählt und mehrere Angaben berichtigt (§3).
4. **Nicht geprüft werden konnte, wie oft echte Modelle die betrachteten Fehler machen.** Dafür braucht es den bezahlten Folgelauf X-live mit gesondertem Auftrag ([09 §6](09_STUFENPLAN.md#6--bezahlter-folgelauf-x-live)). Die endgültige Zielarchitektur folgt erst nach GPT-Gegenreview und Nutzerentscheidung.

---

## 1 · Prüfkette

| Stufe | Prüfung | Ergebnis | Dokument |
|---|---|---|---|
| Bestandsaufnahme R1–R7 | adversariale Gegenprüfung R8: 15 Kernbehauptungen gegen Code `.300 (8a840f39)`, Original-Events und erneut ausgeführte Proben | 11 bestätigt, 3 teilweise, 1 nicht prüfbar; keine im Kern widerlegt; einzelne Nebenangaben korrigiert (z. B. `hud_free`, Zahl der Regex-Literale, Kartenerzeuger, Aufrufer von `bookPurchase`) | [R8](analyse/bestandsaufnahme/R8_GEGENPRUEFUNG.md) |
| Varianten V1–V5 | drei unabhängige Gutachter mit festen Kriterien, Punkte und Borda-Wertung | V5 höchste Punktsumme (131), V1 beste Borda-Wertung (14), V3 bei allen dreien letzter; Synthese auf V1-Basis mit vorab festgelegten Stoppkriterien | [J1–J3](analyse/entwurf/), [Synthese](analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md) |
| Experiment | adversariale Prüfung des Prototyps (14 neue Fehlfassungen, Testechtheit, Messzahlen, Kanon) | „Modellfehler führen höchstens zu N oder D“ widerlegt; 0 P überwiegend durch Nichtbuchung; Stufe 0 blockiert legitime Züge | [KRITIK](prototyp/KRITIK.md) |
| Experiment | Korrekturrunde K1–K13 und erneute Messung | keine Freigabe; X0, X6, X7 erfüllt, X2, X3, X4, X5, X8a, X9 verfehlt | [ERGEBNISSE](prototyp/ERGEBNISSE.md), [04](04_EXPERIMENTE.md) |
| Empfehlung | drei unabhängige Gutachten (Spielerlebnis, Zuverlässigkeit, Einfachheit) mit eigenen Offline-Gegenproben; Prüfung eines Nebenbefunds | alle drei: ändern statt ersetzen; zwei von drei: Konsolidierung im A0-Buch; Nebenbefund ist Wiedergabeartefakt | [neubewertung/](analyse/neubewertung/) |
| Bericht | drei Prüfrunden (§2) und Nachprüfungen des Hauptautors (§3) | siehe unten | dieses Kapitel |

## 2 · Prüfrunden des Berichts

Runde 3 hatte vier Prüfer mit getrennten Blickwinkeln: Zahlen über alle Kapitel (8 Befunde), Urteile, Kennungen und Verweise einschließlich einer Linkprüfung aller relativen Links und Anker (17), Vollständigkeit gegen den Auftrag und Lesbarkeit (20) sowie die Sicht eines kritischen Gegenreviewers (14).

Jede Runde bestand aus unabhängigen Prüfern, die jede Aussage zu widerlegen versuchten, und aus Korrektoren, die jeden Befund vor der Übernahme selbst gegen die Quelle prüften. Geprüft wurde gegen den Produktcode `c5ba68ec` (.301), den Experimentierbranch, die Daten unter [daten/](daten/), die Arbeitsnotizen, den Kanon und das Ideenregister.

| Runde | Gegenstand | Befunde | übernommen | teilweise | abgelehnt |
|---|---|---:|---:|---:|---:|
| 1 | 01 und 02 | 19 | 16 | 3 | 0 |
| 1 | 03 und 05 | 13 | 13 | 0 | 0 |
| 1 | 04 | 15 | 14 | 1 | 0 |
| 2 | 06 | 20 | 16 | 4 | 0 |
| 2 | 07 | 22 | 18 | 2 | 0 [^r2] |
| 2 | 08, 09 und README | 30 | 25 | 5 | 0 |
| 3 | kapitelübergreifend, Teile 1–5 | 13 | 11 | 2 | 0 |
| 3 | kapitelübergreifend, Teile 6–9 und README | 46 | 44 [^r3] | 2 | 0 |
| **zusammen** | | **178** | **157** | **19** | **0** |

[^r3]: Darin zwei doppelt gemeldete Befunde, die mit derselben Änderung erledigt sind.

[^r2]: Zwei der 22 Befunde zu 07 betrafen Folgeänderungen in 09 und README. Der Korrektor von 07 durfte diese Dateien nicht ändern; eingearbeitet sind sie über die Korrektur von 08, 09 und README und die anschließende Angleichung durch den Hauptautor.

### Wichtigste Korrekturen

**Runde 1 (Teile 1–5)**
- „0 von 9 Freitext-Absichten“ war ohne Einordnung als Hauptbeleg verwendet. Nur I348 war ein Produktfehler; drei Nichtbuchungen waren richtig, I52 lief über die Karte, vier Züge waren Anfragen ([02 §3.1](02_BELEGE_SPIEL_UND_CODE.md)).
- P-Pfade in A0 waren unvollständig: Ergänzt sind die falsche Zeilenwahl des Planners (F11) und die als Kauf gebuchte Preisfrage (F19); der A0-Arm ist .301 plus Stufe 0, ohne Stufe 0 ist auch der B03-Retake P.
- Codeangaben: `transaction.completed` an 12 Stellen in 7 (nicht 6) Dateien; `offerLines` reicht bis `world.js:5545`; Questlohn neuer Kampagnen läuft über `giftFree`, `finishPayment` ist Altpfad.
- Zählweisen im Experiment vereinheitlicht: Fehlbuchungen roh 13, mit Wächter und M3 noch 7; der Frust-Anteil von 44 % gilt für den Kritikstand, nicht für den Endstand; die Blindgrenze schützt nur, solange der Spieler keine Goldzahl nennt.
- Varianten: 33 (nicht 39) Buchungspfade enden in einer Buchungsfunktion; V3-Anhangtreue ist ein Codekommentar, keine Messung.

**Runde 2 (Teile 6–9, README)**
- Dissens der Gutachten offengelegt: Das Spielerlebnis-Gutachten empfiehlt eine gestufte neue Architektur und weicht in Blindgrenze, Feilschwurf, Atlas-Sitzen und Rückgängig ab ([06](06_ZIELEMPFEHLUNG.md)).
- Edit heilt eine Buchung, Swipe nicht (Swipe wiederholt nur die Antwortphase).
- Die beiden verbleibenden Textprüfungen am Spielertext (Fragesatzregel, Betragsleser) sind als solche benannt; das Zahlverbot für den Erzähler als Rückfall ist als ungeprüfte Prompt-Regel gekennzeichnet.
- Nicht gebaute Bausteine als Risiko aufgenommen: Erkennung offener Positionen, Bestimmung des Händlers im Fokus, Schutz nie besessener Auslage nach Wegfall von `wareOnSale`.
- Abbaubilanz nachgerechnet: netto etwa −300 bis −1.750 Zeilen [E] statt −500 bis −2.000; ohne Stufe 3 kaum Zeilengewinn. Wortmuster auf `c5ba68ec` nachgezählt.
- ENT-498: Stufen 0–2 berühren Eigentum, Profil, Warenklasse und Ankaufspreis; sie werden mit dem gemeinsamen Fachplan abgestimmt oder ausdrücklich vorgezogen (H21, jetzt in der Startliste).
- X-live um einen A0-Vergleichsarm ergänzt, damit die Stoppschwelle „P höher als A0“ auswertbar ist; jede Stufe hat Gate, Abnahme sowie Abbruch und Rückbau.

**Runde 3 (kapitelübergreifend)**
- **Zahlen:** Fehlbuchungsläufe in 03 einheitlich gezählt (roh 13, mit Wächter und M3 7); Unterkunft, Mahlzeit und Dienst sind rund 40 % (32 von 81 verschiedenen Buchungen) statt 43 %; X8b mit Bezugsbasis (Angebote allein 58,9 % bzw. 8,6 %); I104 lief mit 2 Modellaufrufen, nicht ohne.
- **Urteile und Verweise:** ENT-417 und ENT-429 stehen in 06 als anzupassen, wie in 08 und 09; die Tresensperre ist überall als offene Frage (H10) geführt; die Klasse N heißt überall „nicht gebucht, sichtbar (richtig oder Frust)“; Navigation von 02 und 03 ergänzt; alle relativen Links und Anker aufgelöst.
- **Vollständigkeit gegen den Auftrag:** ergänzt oder offen benannt sind der Lohn für private Arbeit (zurückgestellt), die Ablehnung einer Zahlung durch den NSC, die ungetestete Fähre samt Abstimmung mit der Reise- und Ortsarchitektur, Dienstwirkungen (Stufe 4), eigenes Handwerk (ENT-497), die Qualität erzählter Funde und Beute, die Abwägung nach Erweiterbarkeit, Geschwindigkeit, UI/Freitext und entfernbarem Code sowie die Nähe der Empfehlung zu V4; H6 hat die Option D (Engine-Profilpreis auch für Unikate mit Preisklasse).
- **Ausgeschlossene Mittel:** Der Empfänger-Wächter für `pay` ist als Worterkennung benannt (bis X-live-1 wird die Karte empfohlen); die bleibenden Namensleser für Profil und Qualität sind aufgeführt; Feilschen mit festem Preis hängt an einer ungeprüften Prompt-Regel und hat eine Messgröße.
- **Sicht des Gegenreviewers:** Der Schluss „Freitext bucht, sobald ein Angebot steht“ stammt fast ganz aus automatischen Testläufen; die Spalte „Konsolidierung“ in 06 §6 ist eine Übertragung [E], die empfohlene Kombination ist weder gebaut noch offline gegen die Fehlerfälle geprüft; Stufe 3 hat ein Komfortkriterium (≥ 95 % unmittelbar erfolgreich); 09 §6 nennt Stichprobengrößen und die Grenzen der Schwellen; der Doppelbuchungsschutz der Kampfforschung liegt nur auf deren Experimentierbranch; M3 hatte die Fehlbuchung L14 F1 geschlossen; der Rückfall bei schwachem Planner ist eine Teilentscheidung in H1 (B1/B2).
- **Nacharbeit des Hauptautors nach Runde 3:** fünf Hinweise der Korrektoren für Dateien außerhalb ihrer Gruppe eingearbeitet; die Herkunft des Korpus überall gleich beschrieben (Batch-Läufe und II-B spielte ein LLM-Testspieler nach einem Spielauftrag, echte Spielersätze nur aus persönlichen Läufen); die Teiloptionen in H1 von „R1/R2“ in „B1/B2“ umbenannt, damit sie nicht mit den Regeln R1–R6 verwechselt werden.

## 3 · Nachprüfungen des Hauptautors

| Prüfung | Ergebnis |
|---|---|
| Prototyp-Tests `node --test tests/v5x/*.test.js` auf `e3399c5f` | 146/146 grün [gemessen] |
| volle Profilsuite `node tools/test_profile.mjs current` auf `e3399c5f` | 5.070 Tests, 5.051 bestanden, 19 Fehler; Fehlermenge nach Datei, Zeile und Name identisch mit der Basis `c5ba68ec` [gemessen] ([daten/baseline_301_failures.txt](daten/baseline_301_failures.txt)) |
| Korpus: Freitext-Zusage und Kaufbefehl | nachgezählt ([daten/korpus_freitext_zusage.json](daten/korpus_freitext_zusage.json)). Bestätigt: 57 von 72 Angebotsbuchungen einen Zug nach dem Angebot; Verkauf 21/24, Unterkunft 14/15, Mahlzeit 7/8. Berichtigt: Kauf 14/18 statt 16/18 (die 16 enthielten zwei HUD-Zusagen); „ohne vorheriges Angebot“ präziser als „direkter Kauf- oder Verkaufsbefehl“ (Kauf 1/22, Verkauf 1/36) ([02 §3.6](02_BELEGE_SPIEL_UND_CODE.md)) |
| Herkunft des Korpus | in den Quellen nachgeschlagen: Die Batch-Läufe b16–b19 spielte ein LLM-Testspieler nach einem Spielauftrag (`tools/st_live`, Leitfaden `current_test`), II-B ein LLM-Testspieler über OpenRouter. „Geskriptete Spieler“ war ungenau und ist berichtigt |
| Nebenbefund Replay | Codestellen auf `c5ba68ec` geprüft; zwei Zeilen von `commands.js` waren nach dem Experimentierbranch gezählt (+3 durch Stufe 0) und sind berichtigt ([04 §11](04_EXPERIMENTE.md#11--nebenbefund-wiedergabe-des-replay-korpus-auf-301)) |
| Datenschutz und Form | keine absoluten Pfade, keine E-Mail-Adressen, keine Modellkennungen der Berichtsautoren im Bericht (Suche über alle Dateien) |

Die Skriptnamen der Neubewertung sind im Notizordner teils vertauscht; die in den Gutachten genannten Zahlen wurden deshalb nicht über die Dateinamen, sondern über die Ausgaben nachvollzogen.

## 4 · Was diese Prüfung nicht leisten kann

- **Modelltreue:** Alle Modellausgaben der Experimente sind geskriptet. Wie oft Planner, Erzähler und Extractor die betrachteten Fehler wirklich machen, misst erst X-live.
- **Spielgefühl:** Kein echter Spieler hat den Prototyp oder die empfohlene Linie gespielt. Aussagen zum Spielgefühl stützen sich auf Zugzahlen, Klassen und Fallbeispiele.
- **Produktmessung der engen Eigentumsregel:** offline in einer Kopie geprüft, im Produkt noch nicht ([08](08_NUTZERENTSCHEIDUNGEN.md) H17).
- **Schätzungen [E]:** Zeilen-, Muster- und Kostenzahlen der Zielarchitektur sind Schätzungen mit Herleitung, keine Messungen.
- **Einordnungen:** Die Klassen K/N/D/P der Originalfälle und die Einordnung einzelner II-B-Züge (z. B. I52, L77) sind begründete Einschätzungen; sie sind als solche gekennzeichnet.

## 5 · Hinweise für das GPT-Gegenreview

Folgende Punkte tragen die Empfehlung und verdienen eine unabhängige Prüfung:

1. Trägt die Datenlage den Schluss „das Problem ist der fehlende sichtbare Preis vor der Zustimmung“ ([06 §1](06_ZIELEMPFEHLUNG.md), [02 §3.6](02_BELEGE_SPIEL_UND_CODE.md))?
2. Wiederholt Stufe 3 (Zustimmung über Zeilenbezug) Annahmen, die im Experiment gescheitert sind, oder sind die Gates und der Rückfall ([09 §4](09_STUFENPLAN.md), [06 §7](06_ZIELEMPFEHLUNG.md#7--risiken-gates-und-rückfälle)) ausreichend?
3. Sind die beiden verbleibenden Textprüfungen am Spielertext mit dem Auftrag vereinbar, der mehr Worterkennung ausschließt?
4. Ist die enge Eigentumsregel (R6) die richtige Mitte zwischen Schutz verkaufter Ware und Hinlegen/Beute?
5. Sind die Nutzerentscheidungen H1–H22 vollständig und die Empfehlungen konsistent ([08](08_NUTZERENTSCHEIDUNGEN.md))?

---

## 6 · Unabhängiger GPT-Gegenreview (16./17.12.2026)

**Stand und Prüfgrenze:** Dokumentation auf `main` @ `45440203`, Handelsversuch `experiment/trade-architecture` @ `e3399c5f` (Basis .301 `c5ba68ec`), reguläre Entwicklung .302 `8a79798b`. GPT prüfte die Zielarchitektur, Stufenplanung, relevante Codeänderungen, Daten und Gegenproben. Eigener Offline-Lauf `node --test tests/v5x/*.test.js`: 145 bestanden, 0 fehlgeschlagen, 1 übersprungen (historischer .300-Vergleich, dessen gesonderter Checkout fehlte), 146 Fälle insgesamt. Die volle Profilsuite wurde für den Gegenreview nicht wiederholt; 5.051/5.070 und die 19 vorbestehenden Reisefehler sind Claudes Berichtsbefund. Keine echten Provideraufrufe und kein eigener Naturtest. **Keine Produkt-, Kanon-, Integrations- oder Installationsfreigabe.**

### Urteil

Die Forschung bestätigt die strukturelle Ursache: drei Preisquellen, verstreute Buchungspfade (20 Goldmutationsstellen in neun Dateien), etwa 245 Wortmuster und fehlende eindeutige Waren-/Eigentumsidentität. II-B zeigt, dass die bestehende UI-Kasse bereits eine brauchbare Basis ist: 13 korrekte Buchungen, 12 ohne Modellaufruf. Im ausgewerteten Korpus buchen 54/63 Freitext-Zusagen ohne Gilde; ohne voriges Angebot Kauf 1/22, Verkauf 1/36. Die Daten stammen überwiegend von LLM-Testspielern; sie sind keine allgemeine Spielerfehlerquote und belegen nicht, dass die Zielarchitektur bereits funktioniert. Ein sichtbarer konsistenter Preis ist zentral, aber nicht die einzige Ursache (u. a. B03, B07, L14, T88, I52).

Der Parallelprototyp verfehlt X2/X3/X4/X5; seine Nichtbuchungen und die zusätzlichen gezielten Fehlfassungen müssen nach tatsächlicher Reibung bzw. Folgen gewichtet werden. Unterschiedlich große Versuchsarme sind keine direkt vergleichbaren realen Fehlerraten. **Zustimmung zur Richtung V4-Rahmen + V1-Regeln auf A0; kein Merge von v5x oder des gesamten Handelsbranches.** Der Branch basiert auf .301 und enthält außerdem die breite, nicht zur Übernahme empfohlene Eigentumsregel. Die vorgeschlagene Konsolidierung ist noch nicht implementiert oder natürlich getestet.

### GPT-Empfehlungen für den Fachplan (keine neuen Nutzerentscheidungen)

| Kennung / Priorität | Befund und Korrekturanforderung |
|---|---|
| GPT-H-01 / P1 | Eine Kasse und ein Angebotsbuch. Engine-Preis für geregelte Ware, erfasster Preis für kreative Unikate/Sonderdienste, einheitlicher Ankauf 75/50 % und kleine Richtpreistabelle. Preisautorität bereits beim Zusammenführen des Buches herstellen: keinen Zwischenzustand mit zwei widersprüchlichen Zeilen für dieselbe Ware zulassen (09 §2; H6/H7/H8/H11, ENT-417/429/439/486). |
| GPT-H-02 / P1 | Gezeigt bedeutet nicht zwingend verstanden: Der Spieler könnte einer abweichenden Erzählerzahl zustimmen. Gültige Planner-ID garantiert weder richtige Ware noch Menge/Richtung (F11/F12/F19). Keine Blindgrenze; keine Buchung einer Frage oder bei Preiswiderspruch. Bei unklarer Bindung vorbefüllter UI-Knopf mit Ware/Menge/Gesamtpreis, kein zusätzlicher Modellzug/ausufernde Wortliste. Standardpreise möglichst nicht frei nacherzählen, wenn Zahlen nicht zuverlässig übernommen werden (H12/H13/H2). Ein 95-%-Komfortziel ist keine Garantie für mechanische Korrektheit. |
| GPT-H-03 / P1 | Enge, fachlich begründete Eigentumsregel statt breiter Prototypsperre (H17/R6). Verkaufte Ware nicht gratis zurückholen, nie besessene Händlerauslage über Objekt-/Zeilenidentität schützen; eigenes Ablegen und Aufheben, legitime Gaben, Partyverwahrung und Beute weiterhin möglich. Der enge Vorschlag ist noch nicht auf dem Produktstand getestet. Gegenstände und Questware nach IDs/Profilen statt Namensähnlichkeit führen. |
| GPT-H-04 / P1 | Direkte Zahlung muss Betrag, Empfänger und Autorisierung binden (H15/R5). Ablehnung eines Angebots oder einer Zahlung darf nicht zu verlorenem Gold führen; eine später möglicherweise erkannte Extractor-Rückzahlung genügt nicht. Bei unklarer oder bedingter Zahlung sichtbares Angebot/Karte vor Buchung; keine nachträgliche Abbuchung allein aus Prosa. Keine doppelte Ware oder Zahlung im nächsten erzählten Zug nach lokalem Handel; mit Beuteschutz der Kampfforschung abstimmen. |
| GPT-H-05 / P2 | Standardpreise zunächst fest; kreative Sonderangebote bleiben erhalten. Keine Feilschsimulation, Regionalökonomie, neue Händlerwelten oder Handwerksmechanik als Voraussetzung für Grundhandel. Kein Ausbau von Textwächtern für seltene Sonderformulierungen. H9/H18/H19 und spätere Ausrüstung/Anfertigung (ENT-495–498) abgrenzen. |
| GPT-H-06 / P2 | Abnahme nach 01: während der Umsetzung gezielte Rot/Grün-/Schutzfälle; relevante aktuelle Integrations-, Vertrags-, Save-/Reload-/Revision- und ST-Proben. Größtes erforderliches Profil einmal am gemeinsamen Abschlusskandidaten; keine vollständige Suite oder historische Replay-Neuabnahme pro Zwischenstufe; bestehende erforderliche Release-Referenzen bleiben bis ausdrücklich geprüfter Ablösung gültig. Keine Alt-Tests kosmetisch unbemerkt anpassen. |

### Umsetzungsaussicht und Aufwand

Geschätzter Nettoabbau 300–1.750 Zeilen und Wortmuster etwa 245 auf 90–130 (vor allem Stufe 3); nicht gemessen an einem neuen Produkt. Der Engine-Rechenweg selbst ist kein nennenswerter Engpass; Modellaufrufe, zusätzliche Züge und unnötiger Kontext sind maßgeblich. Händlerfokus statt globalem Marktblock. X-live mit A0-Vergleich ist grundsätzlich sinnvoll, sofern die Zielprompts konkret vorliegen: Claudes Schätzung etwa 700 Aufrufe, 0,40–0,70 USD, nicht freigegeben. Messgrößen, Stichprobenbegrenzung und Handlungsfolgen vorab festlegen, echte Spielerformulierungen und UI-Naturspiel getrennt von Störfällen prüfen. Bei schwacher Modellbindung sichere UI-Zustimmung oder bisheriger stabiler Weg, nicht mehr Wortlisten.

GPT-Bewertung: Forschungstiefe 9/10, technische Qualität 9/10, praktischer Mehrwert 8/10, Aufwand/Ergebnis 6/10. Das Verwerfen des aufwendigen Parallelprototyps ist ein echter Erkenntnisgewinn. Die fünf Varianten, drei Gutachten und drei Berichtsprüfrunden mit 178 Befunden sind gründlich, aber im Verhältnis zum Ziel zu umfangreich; rückblickend Extra hoch ohne Ultracode plus gezielte Korrekturrunde empfohlen (qualitatives Urteil, kein gemessener Zeitvergleich).

**Nächster Schritt:** getrennte Fachpläne für Kampf und Handel auf `main`, abgestimmt über [ENT-498/Ausrüstungsentscheidungen](../AVERETH_AUSRUESTUNGSFORSCHUNG/08_GEGENREVIEW_UND_ENTSCHEIDUNGEN.md) und [Kampfkandidat III](../AVERETH_HYBRIDE_KAMPFARCHITEKTUR/11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md). Gemeinsame Schnittstellen für Buchungen, Beute, Eigentum, Profile und deterministische Effekte vor einer späteren Implementierungsfreigabe zusammenführen. Reihenfolge empfohlen: Kampf, Handel, mechanische Ausrüstungserweiterung, gemeinsame technische und natürliche Abnahme. H1–H22 bleiben Vorschläge, bis Nutzerentscheidungen vorliegen; keine Kanon-/Registerstatusänderung aus diesem Review allein. Keine weitere breite Forschungsschleife.
