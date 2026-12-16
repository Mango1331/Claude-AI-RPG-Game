# 05 · Auswirkungen auf Spielgefühl, Performance und Erweiterungen

[Bericht](README.md) · zurück: [04 Experimente](04_EXPERIMENTE.md) · weiter: [06 Zielempfehlung](06_ZIELEMPFEHLUNG.md)

**Kurzfassung**

1. **Der getestete Prototyp tauscht stille Abweichungen gegen sichtbare Nichtbuchungen.** Stille Divergenzen sinken von 7 auf 2. Nichtbuchungen steigen von 8 in 34 Läufen (24 %) auf 37 in 70 Läufen (53 %). Vor der Korrekturrunde war knapp die Hälfte der Nichtbuchungen Frust bei klarer Absicht (16 von 36, [KRITIK](prototyp/KRITIK.md) §3). Für den Endstand liegt keine neue Einordnung vor.
2. Am Tresen und mit genanntem Betrag bleibt ein Kauf ein Zug. **Im reinen Freitext kostet der Prototyp Zusatzzüge:** Heiltrank (S1) 3 statt 2 Spielerzüge, Felle ohne Betrag (T88) 3 Züge mit einer Bestätigung, Abendessen an einem neuen Ort (L77) 2 Züge statt des Ziels von einem.
3. **Die Engine-Laufzeit ist kein Engpass** (gemessen 1,29 ms Median für Angebotsbuch, Bindung und Abrechnung). Kosten und Wartezeit hängen an den Modellaufrufen. Der Prototyp braucht in 2 von 5 Pflichtszenarien mehr Aufrufe als A0, und am Marktplatz wächst der Erzählerprompt um 452 Tokens ohne Handel.
4. Echte Tokenzahlen, Wartezeiten, die Treue von Planner und Erzähler und das Spielgefühl kann nur ein bezahlter Live-Lauf klären.
5. Erweiterungen wie bessere Ausrüstung (ENT-495–498), Unikate, regionale Preise und Handwerk brauchen feste Warenprofile, Eigentum und einen Erfassungsweg für erzählte Ware. Gegen den (nicht freigegebenen) Demo-Katalog liegen 50,5 % der erzählten Angebote und Freitextwünsche außerhalb fester Katalogzeilen und 8,2 % außerhalb jeder Preisklasse (nur Angebote: 58,9 % bzw. 8,6 %; §3.3).
6. Dieses Kapitel beschreibt Folgen und spricht keine Empfehlung aus; die Abwägung steht in [06](06_ZIELEMPFEHLUNG.md).

---

## Begriffe, Vergleichsarme und Kennzeichnung

| Begriff | Bedeutung |
|---|---|
| A0 | Der Produktstand. Die Bestandsaufnahme (Spalte „A0 heute“) beschreibt .300 (8a840f39). Im Experiment lief A0 als Vergleichsarm auf .301 (c5ba68ec) mit der kleinen „Stufe 0“ (Eigentum und Warenklasse am Objekt). Wo das einen Unterschied macht, ist es vermerkt. |
| Prototyp | Der getestete Entwurf `src/v5x` auf dem Experimentzweig, Endstand nach der Korrekturrunde. Er setzt die Synthese um (Basis V1 mit Übernahmen aus V2–V5, siehe [03](03_VARIANTEN.md) §5). Er ist nicht in die Laufzeit verdrahtet. |
| übrige Varianten | V1–V5 aus [03](03_VARIANTEN.md). Für sie gibt es nur Entwurfsproben und Gutachten, keine Läufe im Experiment. Aussagen sind deshalb qualitativ. |
| Planner, Erzähler, Extractor | Modellrollen: Spielertext → Befehle; Antwortprosa; Fakten aus der Prosa. |
| Tresen, HUD | Handels-UI; gebucht wird ohne Modellaufruf. Routinehandel am Tresen bleibt ganz ohne Aufruf, ein HUD-Kauf läuft danach als erzählter Zug ([01](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md) §1.3). Der Tresen ist die Bühnenansicht mit Warenkorb. |
| U1–U12 | Nutzerfragen der Synthese vor dem Experiment; in [08](08_NUTZERENTSCHEIDUNGEN.md) in H1–H22 aufgegangen (Zuordnung dort am Ende; hier genannt: U2 → H6, U4 → H9, U11 → H22). |
| Quote | Preisangebot der Engine, das der Spieler erst bestätigen muss. |
| Blindgrenze | Betrag (Synthese: ≈ 5 Gold bzw. ≈ 10 % der Börse), ab dem ein Kauf oder Verkauf zu einem nicht gesehenen Preis nur eine Quote erzeugt. Als „gesehen“ gilt im Prototyp nur ein Preis vom Tresen oder aus den eigenen Worten des Spielers (Regel M3). |
| K / N / D / P | korrekt gebucht · nicht gebucht, sichtbar (richtig oder Frust, siehe §1.1) · stille Divergenz (Prosa ≠ Buch, ohne Fehlbuchung) · Fehlbuchung |
| ENT-…, L… | Einträge im [Entscheidungsregister](../../ideenregister/REGISTER.md) bzw. Zeilen im [Designkanon](../../02_DESIGN_KANON.md) |

**Wichtiger Vorbehalt.** Alle Prototypläufe sind offline. Jede Ausgabe von Planner, Erzähler und Extractor ist geskriptet. Die Läufe zeigen, wie die Engine auf eine gegebene Ausgabe reagiert, nicht wie oft ein Modell diese Ausgabe erzeugt ([ERGEBNISSE](prototyp/ERGEBNISSE.md) §1).

**Kennzeichnung:** [M] gemessen · [Z] gezählt (auch: aus geskripteten Läufen gezählt) · [E] geschätzt · [W] Wertung oder Vermutung. Codestellen gelten für Stand c5ba68ec, Prototypstellen für den Experimentzweig.

---

## 1 · Spielgefühl

### 1.1 Was der Spieler neben einer korrekten Buchung erleben kann

Neben dem gewünschten Ergebnis (K) gibt es vier Ausgänge. Sie fühlen sich verschieden an [W]:

| Ausgang | Was der Spieler erlebt | Beispiel |
|---|---|---|
| **D** stille Divergenz | Die Erzählung sagt etwas anderes als das Buch. Der Spieler merkt es spät oder gar nicht. | L14: Prosa „8 Gold“, im Angebot der Engine 80 (Linn kauft nicht). T88: Felle erzählt für 37/39/42 verkauft, nichts gebucht. |
| **N** sichtbare Nichtbuchung | Eine Meldung „nicht gebucht“ oder eine Rückfrage. Richtig, wenn die Absicht unklar war; Frust, wenn sie klar war. | F15 „pay 2“: Der richtige Betrag wird zur Rückfrage, weil eine zweite Zahl im Text steht. |
| **Bestätigungszug** | Die Engine nennt Ware, Menge und Preis; der Spieler bestätigt. Ein Zug mehr, dafür nachvollziehbar. | S1 im reinen Freitext: Anfrage, Kauf, Quote, Zusage. |
| **P** Fehlbuchung | Falscher Betrag oder falsche Ware im Buch. Wird von keinem Gutachter gegen Komfort verrechnet. | B03: verkaufte Ware ohne Zahlung zurückgenommen (.300). |

Der Prototyp verschiebt die Gewichte zwischen diesen Ausgängen. Die Abwägung, welcher Ausgang für den Spieler am ehesten hinnehmbar ist, ist eine Produktfrage. Sie wird hier nur mit Zahlen belegt.

### 1.2 Gesamtbild in Zahlen

**Fehlerkatalog F1–F10 mit Originalfällen und Szenarien** ([daten/fault_matrix.json](daten/fault_matrix.json), Summenzeile `je_arm`; [ERGEBNISSE](prototyp/ERGEBNISSE.md) §5) [Z]:

| Arm | Läufe | K | N | D | P | N-Anteil |
|---|---|---|---|---|---|---|
| A0 (.301 + Stufe 0) | 34 | 15 | 8 | 7 | 4 | 23,5 % |
| A0 .300 (Zusatzlauf B03) | 1 | – | – | – | 1 | – |
| Prototyp | 70 | 27 | 37 | 2 | 4 | 52,9 % |

- Davon nur die „guten Fassungen“ (Modell macht keinen Fehler): A0 10 K, 2 N; Prototyp 19 K, 4 N.
- Mit dem Literalwächter, der nach X3 Pflicht ist, bleibt beim Prototyp eine Fehlbuchung: B03 mit zusätzlicher Extractor-Bewegung an den Spieler.
- **Abweichung zwischen Quellen:** Die Kritik vor der Korrekturrunde nennt 36 von 69 (52 %) gegen 8 von 35 (23 %), dort mit dem .300-Lauf im A0-Arm ([KRITIK](prototyp/KRITIK.md) §3). Hier steht der Endstand.

**Einordnung der Nichtbuchungen** (Kritik §3, Stand vor der Korrektur, 36 N):
1. 20 richtig abgelehnt: Silber, falsche Antwort, verfallene Quote, weggeswipte Zeile, zu niedriges Gebot, Rücknahme ohne Zahlung, unterschrittener Mindestpreis.
2. 11 Frust durch Modellfehler bei klarer Absicht: fehlendes Gewerbe beim Erstkontakt (F7) 4-mal, nur im Prototyp; Name statt ID (F4) 4-mal, in A0 ebenfalls N; nur `go`/`rest` (F5) 2-mal, in A0 D; T88 mit Wächter 1-mal.
3. 5 Frust durch die Preisherkunftsregel U2: Der Spieler nimmt einen erzählten Preis an (S1, L14, L61). A0 bucht dort zum erzählten Preis.

Die Korrekturrunde hat einzelne Läufe verschoben, z. B. T88 „deal“ ohne Betrag und ohne Wächter von K zu N (Korrektur K4, [daten/fault_matrix.json](daten/fault_matrix.json)). Eine neue Einordnung der 37 N des Endstands liegt nicht vor.

**Adversariale Fälle F11–F25** ([daten/adversarial_matrix.json](daten/adversarial_matrix.json)) [Z]: Prototyp K 7, N 18, P 9 in 34 Läufen (vorher P 16); A0 K 2, N 3, P 3. Die verbleibenden Fehlbuchungen entstehen, wenn der Planner unter der Blindgrenze die falsche Zeile, Menge oder Richtung wählt (F11, F12, F19, F20 ohne Wächter), bei Gaben vom NSC an den Spieler (F18) und bei konsistent falscher Antwortzuordnung (F25) ([ERGEBNISSE](prototyp/ERGEBNISSE.md) §7 Nr. 1, 2, 4).

**Grundsätzliche Spannung** (ERGEBNISSE §7 Nr. 5): Fragt die Engine bei nicht gesehenen Preisen nach, entstehen Bestätigungszüge. Fragt sie unterhalb der Blindgrenze nicht nach, bucht sie dort ohne eigenen Beleg und behält ein Rest-P. **Keine Bestätigungszüge und keine ungedeckten Buchungen sind zugleich nicht zu haben.**

### 1.3 Zugzahlen der Belegfälle

Quelle: [daten/calls.json](daten/calls.json), gute Fassungen [Z]. Format: Modellaufrufe gesamt / Spielerzüge / Bestätigungszüge.

| Fall | A0 | Prototyp |
|---|---|---|
| S1 Heiltrank | 4 / 2 / 0 | 3 / 1 / 0 (Preis am Tresen gesehen) · 3 / 1 / 0 (Spieler nennt den Preis) · **9 / 3 / 1** (reiner Freitext: Anfrage, Kauf, Quote, Zusage) |
| T88 Felle verkaufen | A0 bucht nie; im Original erzählt, nicht gebucht (D) | 5 / 2 / 0 (Tresen) · 6 / 2 / 0 (Teilverkauf über Stückzahl) · **9 / 3 / 1** („deal“ ohne Betrag) |
| L77 Abendessen | 4 / 2 / 0 (Kauf im Folgezug; im Original blieb es ungebucht, D) | 3 / 1 / 0 (bekanntes Gasthaus; nur weil 2 Gold unter der Blindgrenze liegen, `tests/v5x/l77.test.js`) · **6 / 2 / 0** (neues Gasthaus) |
| L14 Schmied | 4 / 2 / 0 | 6 / 2 / 0 (Betrag genannt) · 9 / 3 / 1 (ohne Betrag) |
| B03 Rücknahme | 4 / 1 | 6 / 2 (Quote „gehört dem Händler“) · 9 / 3 / 1 (Rückkauf) |

- **L77:** Am neuen Ort wird die Bedienung erst mit der Antwort als Händler gebunden; die Mahlzeit ist erst im Folgezug buchbar. Ziel der Synthese war ein Zug (X1, ERGEBNISSE §3). Die Kritik zählt das als „+1 Zug gegenüber A0“; nach calls.json brauchen beide Arme 2 Spielerzüge, A0 aber nur deshalb, weil der Vergleichsarm den Kauf ausdrücklich im Folgezug ausführt.
- **T88:** Seit der Korrekturrunde gilt die Blindgrenze auch beim Verkauf (K4). „deal“ ohne Summe wird deshalb zur Quote. Nennt der Spieler die Summe oder steht er am Tresen, bleibt es bei 2 Zügen.
- **F15 „pay 2“** (Korrektur K5): Ein Betrag gilt nur, wenn er die einzige unbeanspruchte Goldzahl im Text ist. Damit wurde eine Fehlbuchung zu N, aber auch ein richtiger Fall zu einer Rückfrage ([ERGEBNISSE](prototyp/ERGEBNISSE.md) §6).

### 1.4 Je Handelsart

Häufigkeit im Korpus ([daten/corpus_kinds.json](daten/corpus_kinds.json)) [Z]: Von 183 Buchungen sind 33,9 % Questlohn und 19,1 % Gildengebühr. Ohne diese beiden (81 Buchungen): Verkauf 33 %, Kauf 25 %, Unterkunft 21 %, Dienst 14 %, Mahlzeit 9 %, freie Zahlung 2,5 %, Geschenk 1 %. Unter den versuchten Handelszügen (225) ist Verkauf mit 34,2 % am häufigsten.

| Handelsart | A0 heute | Prototyp (Endstand) | übrige Varianten (qualitativ, laut Entwurf bzw. Gutachten) |
|---|---|---|---|
| **Kauf** | Tresen: 0 Aufrufe, 1 Zug. Freitext ohne stehendes Angebot: „WANTS … no price is known“, mindestens 2 Züge und 6 Aufrufe ([R4](analyse/bestandsaufnahme/R4_UI_FREITEXT.md) §2.1). F-Ausrüstung: Erzählpreis wird still überschrieben (L14, D). | Tresen oder genannter Betrag: 1 Zug. Reiner Freitext über der Blindgrenze: Quote und Bestätigung (S1 3 Züge). Kein D bei L14. | V1, V5: wie Prototyp, V5 mit kurzer Quittung statt Szene. V2: Engine-Artikel vor der Erzählung, sonst Erzählervertrag. V3: 1 Zug bei Treffer im Band, sonst Ablehnung und Neugenerieren. V4: bekannter Händler 1 Zug, Erstbesuch wie heute. |
| **Verkauf** | Tresen-Ankauf zum Richtwert (½, Monsterteile ¾), 0 Aufrufe. Erzählte Gebote: T88 nicht gebucht (D), L61 Federn zu 7 statt 4 gebucht. | Ankaufsfenster: T88 123 Gold, L61 4 Gold mit exaktem Stapelsplit. Ohne Betrag über der Blindgrenze: Quote. Verkauf ohne Menge: Rückfrage „he has N“ (K3). | V5: Engine-Ankauf (Probe: 8 Felle +88). V2: Engine-Ankauf vorher bekannt (36). V3: Gebot im Band. V4: gemeinsame Projektion. |
| **Mengen** | Bestand = erzählte Losgröße; ENT-438 („gewöhnliche Stückwaren ausreichend verfügbar“) nicht umgesetzt. Teilmengen nur bei ganzzahligem Stückpreis ([R8](analyse/bestandsaufnahme/R8_GEGENPRUEFUNG.md) §4.2). | Stückzahl `units`; Katalog zeigt „has N“. Falsche Stückzahl unter der Blindgrenze bucht (F12 „units 4“, P). F-Ausrüstung im Demo-Inhalt mit Bestand 1 je Tag und Sitz, gegen ENT-23/ENT-438 (Kritik §7 Nr. 8). | V3: Band je Stück. V4: `stock: 'ample'` für Regalware. V1: `units` statt Wortleser. |
| **Unterkunft, Mahlzeit** | Kein Engine-Preis. Mahlzeit ohne Spielwirkung; Unterkunft als 24-Stunden-Status; Bezahlen löst keine Rast aus (R8 §4.5). L77: erzählt, nicht gebucht. | Bekanntes Gasthaus 1 Zug (nur unter der Blindgrenze), neues 2 Züge. Im Kombinationssatz S10, wo niemand Zimmer vermietet, kommt nur die allgemeine Rückfrage „no line with that id, sku or name“ statt des vorgesehenen Grunds „hier vermietet niemand“ ([GEGENPROBEN_NOTIZ](analyse/experiment/GEGENPROBEN_NOTIZ.md)). Keine Spielwirkung der Mahlzeit. | V5: Dienstkatalog mit Wirkung (Mahlzeit `well_fed`). V2: Grundbedarfstabelle (N2). V3: Mahlzeit gegen die (nicht freigegebene) Demo-Referenz 16/16 im Band ×0,5–2, gegen V3s eigene Tabelle 9/16 (56 %) ([daten/corpus_prices.json](daten/corpus_prices.json)); bei 1–2 Gold lässt das Band fast jeden Preis durch ([KORPUS_NOTIZ](analyse/experiment/KORPUS_NOTIZ.md)). V4: keine Engine-Preise, L77 bleibt. |
| **Dienst** (Heilung, Unterricht, Bad) | Engine-Dienstangebote nur für Gildenregistrierung und Dungeontor; alles andere aus Erzählung und Extraktion (R8 W6). I52 (Unterricht): im Original eine Kupferforderung, die Karte wurde nie bezahlt; im Vergleichsarm Karte und `#pay`, 3 / 2 / 1. | I52 Lehrer: Gebot unter dem Fensterpreis → N; Fensterpreis genannt → K in 2 Zügen; Vorschlag 1 Gold mit Zusage des NSC → K in 1 Zug (der Prototyp bucht Zusagen mit benanntem Antwortenden; nach X9 soll künftig die strikte Rückfallregel mit Zusatzzug gelten). | V2, V5: Dienst mit Wirkung je Posten bzw. Katalog. V1: Dienste aus Tabelle. |
| **Fähre, Reise** | Dienst „other“, kein Engine-Preis, **keine Kopplung an die Bewegung**: Wer zahlt, kommt nicht deshalb hinüber (R8 §4.5). | Nicht gebaut, nicht getestet. Die Synthese sah ein an `go` gekoppeltes Ticket vor (U11). | V5: Ticket (`ticket.issued/used`). V2: Posten mit Wirkung „Überfahrt“. V1: Kopplung als offene Sonderlogik. V3: Forderung `ask`, Ankunft bleibt Bewegung. V4: unverändert. |
| **Feilschen** | Erzählung plus Extractor; Swipes erzeugen verschiedene Preise (S5: 5 Swipes, 5 Preise). | Ein Wurf je Händler, Ware und Tag: 100 Swipes, 1 Ergebnis. Der Wurf bucht nicht im selben Zug. Gegenquote in der Mitte zwischen Grenze und Liste (K12); die Grenze bleibt per Edit auffindbar (F24). ENT-429 („Händler dürfen den Preis ändern“) ist nicht umgesetzt. | V1, V5: Wurf mit Erzählstimme. V2: Gegenangebot im Korridor 70–130 % als Gespräch. V3: frei im Band, aber „Swipe-Feilschen“. V4: wie heute. |
| **Questlohn, Übergabe** | Gildenlohn engine-kanonisch. Lohn für freie Arbeit ist nur ein belegtes Geschenk; die vereinbarte Höhe wird nirgends gespeichert (R8 §4.6). | Abgabe und Auszahlung laufen über den A0-Pfad (I265 unverändert, 0 Aufrufe). B07 Rationen: 3 statt 2 Spielerzüge. Stufe 0 blockiert das Hinlegen einer Sache durch einen NSC (S0a) und damit eine Übergabe durch Ablegen. | V2: Lohnvertrag (`wage`) für freie Arbeit (J3, Übernahme Nr. 10). Übrige: Questpfad unverändert. |
| **Geschenk, Trinkgeld** | Asymmetrisch: Gegenstand sofort, Gold nur über Zahlungskarte und `#pay`. In II-B gab es genau eine Zahlungskarte, sie verfiel (R8 §1.11, §4.7). | Direktzahlung ohne Karte. Zahlung und Vorschlag an dieselbe Person im selben Zug → Rückfrage (K6). Gaben vom NSC an den Spieler bleiben auf dem A0-Pfad und können fehlbuchen (F18). | V1 (mit N6), V2, V5: Direktzahlung. V3: Direktbuchung bei ausdrücklicher Zahl. V4: Direktzahlung empfohlen (N1). |
| **Kombinierte Aktionen** | S10 (Felle verkaufen, Seil kaufen, Zimmer nehmen): 2 Züge, 4 Aufrufe. Die UI kann nur eine Person und eine Richtung; HUD-Handel mit weiterem Geschäft im Begleittext wird abgewiesen ([R4](analyse/bestandsaufnahme/R4_UI_FREITEXT.md) §2.3). Keine Rückabwicklung. Korpus: 4,9 % der Handelsbuchungen (12,3 % mit gebündelten Zeilen). | S10: 1 Zug, 3 Aufrufe; Korb atomar je Gegenpartei. Quote annehmen und weitergehen im selben Satz bucht (F23, nach K2). | V2: „alle oder keiner“ mit Rückfragen. V5: Korb je Gegenpartei. |
| **Abbruch, Ablehnung, unfertige Geschäfte** | Ablehnen schließt das ganze Angebot. Eine offene Kauf- oder Verkaufsentscheidung sperrt den Tresen am Ort über viele Züge, ist aber nur im Entstehungszug buchbar (R8 §1.5). S11: 10 / 4 / 0. Revision S15: Edit 1 → 2 wird „NOT BOUGHT“ (Frust). | S11: 18 / 6 / 0 (Quote, Gebot, hinaus, zurück, Gebot, Kauf mit Betrag). Alte Quote nach dem Weggehen und weggeswipte Zeile → N. Quoten verfallen erst nach der Abrechnung (K2). S15: 10 / 1 / 0, keine Doppelbuchung. | V3: Ablehnungen am Bandrand. V5 laut Entwurf: Tresensperre entfällt, weil es keine offenen Kauf- und Verkaufsentscheidungen mehr gibt. |
| **Eigentum nach Verkauf** | .300: verkaufte Ware ist gratis zurücknehmbar (B03, P). .301 + Stufe 0: N. | Rücknahme → Quote „gehört dem Händler“, Rückkauf zur Quote (K, 3 Züge). Die Habe Toter darf genommen werden (K11, ENT-363). | Alle Varianten setzen `owner` am Objekt ([03](03_VARIANTEN.md) §4). |

### 1.5 Freitext gegen UI

1. **A0:** Die UI ist der zuverlässigste Weg: Zeilen-ID, keine Wortprüfungen, kein Modellaufruf für die Buchung (ein HUD-Kauf wird danach erzählt, [01](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md) §1.3). Alle 13 Buchungen in II-B liefen über HUD, Tresen oder Gildenpanel, keine über Freitext (R8 §1.11). Zwölf davon kamen ohne Modellaufruf aus; der Tresenkauf des Gilden-Handbuchs I104 lief mit Erzähler und Extractor (2 Aufrufe, R3 §3). Der Freitext trägt die Last der Wortheuristiken ([R4](analyse/bestandsaufnahme/R4_UI_FREITEXT.md) §5).
2. **Prototyp:** Tresen und Freitext lesen dasselbe Angebotsbuch und binden über ID, Kurz-ID, SKU oder exaktes Label. Weil ein nur erzählter Preis nicht als „gesehen“ gilt (M3), kostet der reine Freitext über der Blindgrenze einen Bestätigungszug, der Tresen nicht (S1: 1 gegen 3 Spielerzüge; T88: 2 gegen 3).
3. **Kanonspannung:** Diese Bestätigungen stehen gegen A2/Kanon L85 („Keine zusätzlichen Pflichtbestätigungen“) und L91 („besser als wiederkehrende Bestätigungen“) sowie ENT-417 („bucht bei eindeutiger Zustimmung“) (Kritik §7 Nr. 5).
4. **Ungelöst in allen Varianten:** Die Spielernachricht eines UI-Kaufs ist ein englisches Label („I buy 1 × fine F-Rank sword from Maren … for 140 gold in total.“), Systemzeilen sind englisch (J1 Q5).
5. **Übrige Varianten:** V1 und V5 geben Tresen und Freitext dieselbe Zeile (je 15/15 Punkte beim Zusammenspiel), V2 nur für stehende Verträge (14/15), V4 teilt die Projektion (12/15), V3 behält die Trennung (9/15) ([03](03_VARIANTEN.md) §3.2).

---

## 2 · Performance

### 2.1 Was gemessen ist und was nicht

| Größe | A0 | Prototyp | Art |
|---|---|---|---|
| Modellaufrufe je Eingabe im echten Spiel | II-B gemessen ([R3](analyse/bestandsaufnahme/R3_LLM_ROLLEN_TOKEN.md) §3) | keine echten Läufe | [M] nur A0 |
| Modellaufrufe je Szenario | Stub-Zähler in geskripteten Abläufen | dto. | [Z] |
| Prompt-Tokens je Rolle | echte Prompts von .301, Zeichen/4 | subtraktiv aus A0 plus Prototypblöcke, Zeichen/4 | [E] |
| Laufzeit der Buchung | Benchmark | Benchmark | [M] |
| Wartezeit auf Modellantworten | nicht gemessen | nicht gemessen | – |
| Geld | II-B: 0,1577 US-Dollar für 255 Aufrufe (Kostenbericht, in R3 übernommen) | – | nur A0 |

### 2.2 Modellaufrufe

**A0 im echten Spiel** ([R3](analyse/bestandsaufnahme/R3_LLM_ROLLEN_TOKEN.md) §3.1) [M]: Ein Freitext-Handelszug kostete in II-B im Mittel 3,0 Aufrufe (Planner, Erzähler, Extractor), so viel wie jeder andere Textzug (2,94). Eine UI-Buchung kostete im Mittel 0,67 Aufrufe, eine Gildenaktion 0. Die Stichprobe ist klein: 4 Freitext-Handelszüge und 3 UI-Buchungen. Obergrenzen laut Code: Planner 3, Erzähler 2, Extractor 2 je Zug ([R8](analyse/bestandsaufnahme/R8_GEGENPRUEFUNG.md) §1.10). Reparaturaufrufe kamen in II-B nicht vor.

**Pflichtszenarien im Experiment** ([prototyp/MESSUNG.md](prototyp/MESSUNG.md) X5; [daten/calls.json](daten/calls.json)) [Z]:

| Szenario | A0 roh | A0 normiert | Prototyp |
|---|---|---|---|
| S1 Tresen bzw. Preis genannt | 4 | 6 | 3 |
| S1 reiner Freitext | 4 | 6 | **9** |
| S5 Feilschen | 12 (5 Swipes) | 14 | 203 (100 Swipes); auf 5 Swipes normiert 11 |
| S10 Kombination | 4 | 6 | 3 |
| S11 Abbruch und Rückkehr | 10 | 12 | **18** |
| S15 Revision | 13 | 15 | 10 |

- **Zählasymmetrie:** Die A0-Arme endeten ohne die abschließende Erzählung, die Prototyp-Arme zählten sie mit. „Normiert“ addiert bei A0 deshalb 2 Aufrufe (MESSUNG X5).
- **Ergebnis:** X5 („Prototyp ≤ A0 in jedem Szenario“) ist nicht erfüllt: S1 im reinen Freitext und S11 liegen auch normiert darüber. In den Originalfällen liegen 8 von 12 Fassungen mit A0-Vergleich roh über A0.
- **Ursachen** (MESSUNG X5): Bestätigung bei nicht gesehenem Preis; Feilschen als eigener Zug; Bindung des Händlers erst beim Erstkontakt; Eigentum als Quote; Blindgrenze beim Verkauf. ERGEBNISSE §7 Nr. 9 nennt das strukturell.

**Übrige Varianten** (Entwürfe, [E]): V1, V2, V3 und V4 nennen 3 Aufrufe für einen Freitextkauf in einem Zug. V5 nannte 2 (1 bei abgeschalteter Erzählung); dieser Vorteil hing am Kurzmodus ohne Extractor, der nach X8a verworfen ist ([03](03_VARIANTEN.md) §6.1). V2 braucht nach X9 einen Zusatzzug, wenn ein NSC zusagen muss.

### 2.3 Tokens je Rolle

**A0-Grundlast** [M für die Zeichen, E für die Tokens]: Planner-System 13.133, Extractor-System 9.550, Erzählervertrag 9.824 Tokens auf .301 (MESSUNG X4). R3 nennt für .300 ≈ 13.009 Tokens. Der Unterschied (124 Tokens) ist nicht aufgeklärt. Vom Stand kommt er nicht: Die Planner-Module sind zwischen .300 und .301 unverändert, und mit R3s festen Optionen ergibt der statische Aufbau auf beiden Ständen dieselben ≈ 13.009 Tokens (eigene Nachrechnung [M]). Wahrscheinlich liegt er an der Messweise [W]: R3 baut den Prompt statisch mit festen Optionen (`privateQuests:false`, `fieldWork:false`; [R3](analyse/bestandsaufnahme/R3_LLM_ROLLEN_TOKEN.md) §0), MESSUNG fängt den echten Request eines Spielstands ab, und der Planner-Prompt hängt von solchen Optionen ab (`src/v4/planner.js:391-400`). In II-B kostete ein Freitext-Handelszug im Mittel 40.339 Eingabe- und 916 Ausgabetokens über drei Aufrufe [M, n = 4, R3 §3.1]. Regeltexte zu Handel, Preis und Zahlung machten ≈ 8,6 % aller Eingabetokens des Korpus aus, zusammen mit Übergabe- und gemischten Regeln ≈ 18,4 % [E, Hochrechnung in R3 §2.3]. Dieser Anteil fällt in jedem Zug an, auch ohne Handel. Laut dem in R3 übernommenen Kostenbericht waren beim Planner 61 %, beim Extractor 66 % und beim Erzähler 24 % gecacht.

**Prototyp gegen A0 je Zug** ([prototyp/MESSUNG.md](prototyp/MESSUNG.md) X4) [E]:

| Zug | Planner | Erzähler | Extractor | Summe der drei Prompts (eigene Addition) |
|---|---|---|---|---|
| S1 Kaufzug Alchemistin | −1.130 | −728 | −1.116 | 36.074 → 33.100 (−8,2 %) |
| S3 T88 Verkauf | −899 | −543 | −653 | 41.001 → 38.906 (−5,1 %) |
| S6 L77 Bestellung | −1.133 | −102 | −1.174 | 38.149 → 35.739 (−6,3 %) |
| S10 Kombination | −1.106 | −949 | −1.083 | 36.769 → 33.631 (−8,5 %) |
| Ort (Laden, Gespräch ohne Handel) | −893 | **+169** | −753 | 39.197 → 37.721 (−3,8 %) |
| Markt (5 Händlersitze, ohne Handel) | −102 | **+452** | +38 | 39.197 → 39.587 (**+1,0 %**) |
| Reise (`go`, ohne Handel) | −1.188 | 0 | −1.047 | 39.282 → 37.048 (−5,7 %) |

Die Summenspalte addiert je einen Aufruf jeder Rolle; zusätzliche Aufrufe in Zusatzzügen sind darin nicht enthalten.

Befunde:
1. **Die Ersparnis ist fast ganz statisch:** Planner −1.188 und Extractor −760 Tokens in jedem Zug, weil Regeltexte wegfallen.
2. **Am Handelsort wächst der Erzählerprompt:** Der Block TRADE HERE NOW geht in jedem Zug an einem Handelsort an den Erzähler, auch ohne Handelsabsicht; sonst erfindet er Preise (F1/D). Am Markt sind das +452 Tokens, über der vorab festgelegten Stoppschwelle von +300. **X4 ist damit gestoppt.** Ein typisierter Befehl „inquire“, der den Block nur bei Handelsabsicht sendet, ist weder gebaut noch gemessen (ERGEBNISSE §7 Nr. 6).
3. **Das Angebotsverzeichnis für den Planner** ist der größte wachsende Posten: am Markt +1.086 Tokens. Es zehrt die statische Ersparnis des Planners dort fast auf (−102).
4. **Ungeprüfte Texte:** Die Ersatzregeln (Planner 392, Extractor 227 Tokens) hat kein Modell gesehen. Würde der Planner-Text doppelt so lang, läge S3 bei −507. Bliebe ein Ausrüstungstext in der Größe des kompakten A0-Textes (≈ 287 Tokens), sänke die Erzähler-Ersparnis in Ausrüstungszügen auf etwa −440 bis −660 (MESSUNG X4, Befunde 3 und 4).

**Übrige Varianten** (nach J3-Nachmessung, [Synthese](analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md) §1) [E]: V5 −3,0 bis −3,3k, V2 −1,9 bis −2,8k, V1 −1,6 bis −2,2k (Extractor −0,9 bis −1,1k plus Planner −0,7 bis −1,1k, eigene Addition), V4 +0,15 bis +0,3k. V3 (nicht in der Synthese): Erzähler bis +368, nämlich Tag-Pflicht +193 nur in Handelszügen plus Preisführer +175, falls er immer aktiv ist (eigene Addition aus [V3](analyse/entwurf/V3_ERZAEHLER_VORSCHLAG_PREISBAND.md) §5, Probe P6); Extractor ≈ −530 ([J3](analyse/entwurf/BEWERTUNG_J3.md) §1 Nr. 5). **Alle diese Zahlen sind vor dem Marktplatzbefund entstanden.** Der Erzählerblock am Handelsort betrifft jede Variante, die dem Erzähler vor der Erzählung Preise zeigt (V1, V2, V4, V5) [W].

### 2.4 Laufzeit der Engine

Gemessen mit 1.000 Iterationen nach 100 Aufwärmrunden, Node v22, Xeon 2,3 GHz ×4, ohne Last (MESSUNG X7) [M]. Median / p95 in ms:

| Szenario | Prototyp (Angebotsbuch + Bindung + Abrechnung) | A0-Referenz mit Zustandskopie | A0 nur Buchung |
|---|---|---|---|
| T88 Verkauf, 11 Zeilen | 1,29 / 1,91 | 1,07 / 1,53 | 0,02 / 0,03 |
| L77 Mahlzeit, 1 Zeile | 0,39 / 0,50 | 0,34 / 0,46 | 0,02 / 0,03 |

- Fast die ganze Zeit verbraucht die Zustandskopie (`structuredClone`); A0 hat denselben Aufwand. Die ganze Spielerphase des Prototyps braucht 2,62 ms (Median, T88).
- **X7 ist erfüllt** (Ziel: Median ≤ 5 ms, p95 ≤ 20 ms). Bei keiner Variante ist die Engine-Rechenzeit ein Engpass [W, Synthese §1: „vernachlässigbar“].

### 2.5 Wartezeit für den Spieler

Wartezeiten auf Modellantworten wurden in dieser Forschung nicht gemessen. Ableitbar ist nur die Struktur [E]:
- Die Wartezeit je Zug folgt der Zahl der nacheinander laufenden Modellaufrufe. Bei A0 und Prototyp sind das im Regelfall drei je Textzug (Planner, Erzähler, Extractor); die Obergrenze laut Code liegt bei sieben (3 + 2 + 2).
- Der Spieler erlebt zusätzlich jeden Zusatzzug als eigene Runde aus Tippen und Warten. Deshalb wiegen die Zusatzzüge aus §1.3 (S1-Freitext, T88, L14, L77 neu) für das Spielgefühl schwerer als die Tokenersparnis je Zug [W].
- Tresenbuchungen laufen ohne Modellaufruf; ob danach eine Erzählung folgt, bestimmt die Wartezeit.

### 2.6 Was nur ein bezahlter Live-Lauf klären kann

Nach ERGEBNISSE §8; der Lauf braucht einen eigenen Auftrag (ENT-416):
1. **Treue des Planners:** Trifft er Zeilen-ID bzw. Kurz-ID, Menge und Richtung (Ziel ≥ 95 %)? Davon hängt ab, wie oft die Rest-Fehlbuchungen unter der Blindgrenze eintreten.
2. **Preistreue des Erzählers** mit TRADE HERE NOW (Ziel ≥ 90 %): Hält er sich an BOOKED/NOT BOOKED, oder erzählt er trotzdem eine Übergabe (F18)?
3. **Gewerbeklassifikation** des Extractors beim Erstkontakt (F7, F22) und die Antwortzuordnung (F25).
4. **Wirkung der gekürzten Regeltexte** (392 bzw. 227 Tokens) auf die Qualität.
5. **Echte Tokenzahlen** mit Tokenizer statt Zeichen/4, Cache-Treffer und reale Aufrufzahlen mit Swipes und Wiederholungen.
6. **Wartezeit** je Zug und je Geschäft.
7. **Spielgefühl:** Frust durch N und Bestätigungszüge, Feilschen als Wurf (U4), blockiertes Hinlegen (S0a).

ERGEBNISSE §8 schlägt vor, den Lauf auf F11/F12/F19/F20, F18, F25 und die Zugzahl von S1, T88 und L77 auszurichten.

---

## 3 · Erweiterungen

### 3.1 Was heute schwer ist

Bestandsaufnahme ([R8](analyse/bestandsaufnahme/R8_GEGENPRUEFUNG.md) §4.1–4.3, §4.8; [J3](analyse/entwurf/BEWERTUNG_J3.md) §1.1) [M]:
1. **Qualität gibt es nur bei Ausrüstung.** `qualityOf` liest Qualitätswörter aus dem Namen; das zuletzt genannte gewinnt. Gewöhnliche Waren haben weder Qualität noch Engine-Preis.
2. **Listenpreise gibt es nur für Waffen.** Rüstung läuft über eine Wertformel; Platte, Kette und Leder kosten darüber alle 64 Gold.
3. **Warenidentität hängt am Namen.** Der Erzählname („River Blade“) lebt nur als `appearance` und erreicht weder Planner noch UI.
4. **Es gibt kein Eigentümerfeld.** Eigentum wird aus Halter, Merkern und Namensabgleich erschlossen (B03).
5. **Engine-Tagesware** (fine, superior, exceptional; `openEquipmentStock`) entsteht am Zugende nach der Erzählung (`src/v4/world.js:3413`, Stand c5ba68ec; in R8 für .300 Z. 3388). Nachschub kommt zum alten Erzählerpreis.
6. **Händlererkennung** läuft über mindestens drei eigene Wortlisten.
7. **Anfertigung** (HANDEL-08) ist nicht gebaut, Anzahlungen (HANDEL-15) sind zurückgestellt; es gibt keine Fälligkeit und keine Lieferzeit.
8. **Kein regionales Preismodell** (`counter.js` kennt keine Region; V4 §S16).

### 3.2 Was die Ausrüstungsentscheidungen ENT-495–498 vom Handel verlangen

Quelle: [Ausrüstungsforschung, Gegenreview und Entscheidungen](../AVERETH_AUSRUESTUNGSFORSCHUNG/08_GEGENREVIEW_UND_ENTSCHEIDUNGEN.md) (16.12.2026).

| Entscheidung | Inhalt (gekürzt) | Folge für den Handel [W] |
|---|---|---|
| ENT-495 Qualität und Herkunft | Fünf Qualitäten von Crude bis Exceptional; Superior kann einen passiven Effekt tragen, Exceptional regulär einen besonderen Effekt; besondere Einzelstücke in jeder Qualität möglich. Interessante Ausrüstung soll auch aus geeigneten Händlerangeboten kommen. | Eine Ware braucht ein festes Profil (Qualität, Effekt, Herkunft), aus dem der Preis folgt. Ein Name reicht dafür nicht. |
| ENT-496 Spürbare Effekte | Orientierung 10–16 Effektvarianten im F/E-Einstieg; Eigenschaften stehen ab Entstehung fest. | Das Profil muss beim Erzeugen der Ware feststehen und bei Kauf, Übergabe und Wiederverkauf gleich bleiben. |
| ENT-497 Auftrag und Handwerk | Schmiede und Handwerker größerer Städte fertigen auf Bestellung, mit Wahl zwischen Eigenschaften oder Ausführungen. Langfristig eigenes Schmieden und Verzaubern; Rezepte offen. | Braucht eine gebuchte Bestellung mit Zahlung, Fälligkeit, Material und Übergabe. Heute gibt es dafür keinen Mechanismus. |
| ENT-498 Gemeinsamer Fachplan | Erst nach Abschluss von Kampf- und Handelsforschung zusammenführen; kein vorgezogener Merge. Für Handel und Beute offen: Wie häufig trägt Superior einen Effekt? Wie bleiben Profil, Preis, Eigentum und einmalige Funde bei Nachlieferung, Übergabe und Wiederverkauf erhalten? Für Herstellung: Wann wird die Variante verbindlich, wie werden Material, Zahlung, Dauer und Übergabe gebucht? | Die Handelsarchitektur muss diese Fragen tragen können; beantworten soll sie der gemeinsame Fachplan. |

### 3.3 Seltene Waren und Unikate

**Katalogabdeckung X8b** ([daten/corpus_x8b.json](daten/corpus_x8b.json); [KORPUS_NOTIZ](analyse/experiment/KORPUS_NOTIZ.md)) [Z]. Geprüft wurden 151 erzählte Angebotszeilen und 31 Freitextabsichten gegen den **Demo-Katalog** des Prototyps (vom Nutzer nicht freigegeben). Stufen: Z = eine Katalogzeile passt; K = keine Zeile, aber eine Preisregel deckt die Klasse; A = außerhalb.

| Kategorie | n | Z | K | A |
|---|---|---|---|---|
| Dienst | 87 | 78 | 3 | 6 |
| Ausrüstung | 34 | 3 | 31 | 0 |
| Unikat | 46 | 1 | 38 | 7 (Skillsteine, Magie) |
| Standardware | 15 | 8 | 5 | 2 |
| **zusammen** | **182** | 90 | 77 | 15 |

- **50,5 % liegen außerhalb fester Katalogzeilen, 8,2 % außerhalb jeder Preisklasse.** Nur die 151 Angebotszeilen: 58,9 % bzw. 8,6 %. Bei den Nutzerläufen allein liegen 7 von 27 Angeboten (25,9 %) außerhalb jeder Klasse, im Batchkorpus 4,5 %.
- **Wer Unikate behalten will, braucht einen Erfassungsweg:** Außerhalb plus Unikat-mit-Klasse ergibt rund 29 % (53/182).
- Dienste passen gut auf Katalogzeilen (78 von 87). Ausrüstung passt selten auf eine Zeile, aber fast immer auf eine Preisregel.
- Die Ankaufsregel deckt 93 von 98 bekannten Objekten (94,9 %). Die Grundwarenliste des Krämers Rudd liegt bei 3 von 8.
- **Preisstreuung erzählter Unikate:** Kreative Ausrüstung liegt nur zu 37 % im Band ×0,5–2 um den Profilpreis (Median ×2) ([daten/corpus_prices.json](daten/corpus_prices.json)).
- **Prototyp:** Eine erzählte Zeile wird einmal erfasst, nie über eine Fensterzeile gelegt und nie als Dienst für Engine-Ware angenommen (`src/v5x/capture.js`, Korrektur K7). Die Ausrüstungszeilen des Prototyps rechnen nur mit Rang F (`src/v5x/market.js:45`, Experimentzweig); Regionen kommen in `src/v5x` und im Demo-Katalog nicht vor.

### 3.4 Was welche Variante erleichtert

Quellen: Entwürfe §S13 und §S16, [J1](analyse/entwurf/BEWERTUNG_J1.md) §1.2 und S16, Punkte „Erweiterbarkeit“ aus [03](03_VARIANTEN.md) §3.2. Alles qualitativ; nichts davon ist im Experiment gebaut.

| Erweiterung | A0 heute | Prototyp | V1 | V2 | V3 | V4 | V5 |
|---|---|---|---|---|---|---|---|
| Festes Warenprofil (Qualität, Effekt, Herkunft; ENT-495/496) | nur Ausrüstung, aus Namen gelesen | Profil nach Platz, Familie, Qualität, Rang (Fensterzeilen nur Rang F) | Qualität Teil der SKU; Unikat als Engine-Profil | SKU mit Basis, Qualität, Rang; Herkunft je Zahl | Typ mit Qualität im Anhang; Ware ohne Typ hat keine Mechanik | SKU und Label an der Zeile | SKU im Sortiment; Kuriosum mit Stufe |
| Einmalige Funde, Unikate | erzählt, über Namen erfasst | einmal erfasst | Engine-Kuriosum, Preis erst im Folgezug | Erzählervertrag, einmal erfasst | frei, ohne Band | Zeile mit Bestand 1 | nur über Kuriosum-Wochenplatz, sonst nicht kaufbar |
| Eigentum über Übergabe und Wiederverkauf (ENT-498) | kein Feld | `owner` (Stufe 0); Hinlegen blockiert (S0a) | `owner` | `owner` im Fold | `object.owner` | `owner` | `object.owner` |
| Auftragsfertigung (ENT-497) | nicht gebaut | nicht gebaut | `svc:commission` (Liste ×1,25, Lieferzeit, Abholen) | Vertrag mit fälligem Posten `due`, Material als Posten | Angebot mit Fertigstellung `ready` | Objekt beim Schmied, Eigentum beim Spieler, `ready_at` | `commission.ordered/ready` |
| Eigenes Handwerk, Verzauberung (in keinem Entwurf ausgearbeitet) | – | – | Material als Inhaltszeile | Material als Posten | Material als Typ `material:<id>` | – | Material als Inhaltszeile |
| Regionale Preise | kein Modell | keins | `region_factor` | Faktor in der Projektion | Abweichung im Band | nur über Band ×2 | Region im Sortiment |
| Besondere Händler | nur erzählt | – | Gewerbe `curio` mit Tagesrotation | über Vertragsarten | Bandklasse „rare/greedy“ | – | Temperament, Kuriosum |
| Punkte Erweiterbarkeit (von 15) | – | – | 13 | 15 | 9 | 6 | 12 |

**Befunde [W]:**
1. Alle Engine-zuerst-Varianten verlagern Profil und Preis in Inhaltsdaten. Das erleichtert Qualität, Rang und Region, setzt aber plausible Referenzpreise voraus. Die heutigen Formeln liefern sie nur für Waffen (§3.1 Nr. 2).
2. Für einmalige Funde und Auftragsfertigung ist der allgemeinste Baustein ein gebuchter Posten mit Fälligkeit (V2). V1 und V5 lösen dasselbe mit eigenen Codepfaden; J1 weist darauf hin, dass Kuriosa-Rotation und Anfertigung dort neuer Code sind.
3. Die X8b-Zahlen zeigen, dass ein reiner Katalog die erzählte Vielfalt nicht abdeckt. Jede Variante, die Unikate behalten will, braucht neben dem Katalog einen Erfassungsweg für erzählte Ware.
4. ENT-498 verlangt ausdrücklich, dass Profil, Preis und Eigentum bei Nachlieferung, Übergabe und Wiederverkauf erhalten bleiben. Das setzt die drei typisierten Fakten voraus, auf die alle Entwürfe unabhängig gekommen sind ([03](03_VARIANTEN.md) §4).

Welche Architektur diese Erweiterungen tragen soll, wird hier nicht entschieden. Die Abwägung steht in [06](06_ZIELEMPFEHLUNG.md).

---

[Bericht](README.md) · zurück: [04 Experimente](04_EXPERIMENTE.md) · weiter: [06 Zielempfehlung](06_ZIELEMPFEHLUNG.md)
