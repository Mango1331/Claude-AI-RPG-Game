# 06 · Begründete Zielempfehlung

[Bericht](README.md) · [05 Auswirkungen](05_AUSWIRKUNGEN.md) · [07 Komplexitätsabbau](07_KOMPLEXITAETSABBAU.md)

**Kurzfassung**

- **Empfehlung: Konsolidierung im bestehenden A0-Buch mit den Regeln aus V1, in Stufen. Keine neue Parallelarchitektur.**
  - Strukturell ist das der Rahmen von V4 (ein Buch aus `s.offers` und Engine-Projektionen, `tradeOf`, ein Goldhelfer,
    `owner`) mit den Regeln aus V1; die typisierte Zustimmung folgt als Stufe 3 (§1).
  - Der Kern der Synthese hat sich bestätigt: Die Engine bucht, Ware und Eigentum sind typisiert, es gibt ein
    Angebotsbuch für UI, Planner und Erzähler. Dass Preise geregelter Ware von der Engine kommen, wird gestützt (kein
    Preisband trägt), ist aber nicht eigens geprüft und braucht eine Nutzerentscheidung.
  - Nicht bestätigt hat sich die Form, in der der Prototyp diesen Kern umsetzt: ein paralleles Angebotsbuch mit Sitzen
    und Nebenakte, die Regel M3, Vorschläge mit Buchung nach der NSC-Antwort, die breite Eigentumsregel, der Marktblock
    für den Erzähler und das Freigabekriterium „0 P“.
- **Leitsatz:** *Der Preis steht da, bevor der Spieler zustimmt. Gebucht wird nur auf seine Zustimmung, im Spielerzug.
  Der Erzähler spricht, die Engine kassiert.*
- **Ohne Folgelauf (Stufen 0–2):** Eigentum und Warenklasse am Objekt, eine Händleridentität, ein Angebotsbuch, ein
  GEAR-MARKET-Text, sichtbare Preise, Beuteverkauf über das Ankaufsfenster, kleine Richtpreistabelle. Freitext bucht
  dort weiter über den heutigen A0-Zustimmungsweg; neu ist nur `pay` direkt bei genau einer Goldzahl im Spielertext
  ([08](08_NUTZERENTSCHEIDUNGEN.md) H15). Zahlungen an NSC laufen bis X-live-1 aber weiter über die Karte (oder einen
  Empfänger-Wächter); I52 bleibt bis dahin kartenbasiert. Modellrisiken bleiben auch hier: die Treue des Erzählers zu
  Engine-Zahlen, die Gewerbeerkennung neuer Personen und die Empfängerwahl des Planners bei `pay`, mit den Schwellen
  aus [§7](#7--risiken-gates-und-rückfälle).
- **Nur nach einem bezahlten Folgelauf (Stufe 3):** Freitext bucht über Zeilenbezug statt über Worterkennung. Erst
  dann fällt der große Teil des Altcodes. Für einen schwachen Planner (unter 90 %) ist der Rückfall vorab festgelegt:
  Freitext erzeugt dann nur einen Knopf. Die Alternative, auf Stufe 3 zu verzichten und die Wort-Zustimmung zu
  behalten, ist eine Teilentscheidung in [08](08_NUTZERENTSCHEIDUNGEN.md#h1--welche-zielrichtung) H1.
- Die endgültige Zielarchitektur legen GPT-Gegenreview und Nutzer fest. Die offenen Entscheidungen stehen in
  [08](08_NUTZERENTSCHEIDUNGEN.md), die Stufen in [09](09_STUFENPLAN.md).

## 1 · Was die Experimente für die Empfehlung bedeuten

Vor dem Experiment lautete die Empfehlung der Synthese
([analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md](analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md)): neue Architektur nach V1
unter Ruleset 3, mit Stufe 0 vorab. Nach den eigenen, vorab festgelegten Kriterien gibt das Experiment dafür **keine
Freigabe** ([04](04_EXPERIMENTE.md), [prototyp/ERGEBNISSE.md](prototyp/ERGEBNISSE.md)).

Drei unabhängige Gutachten haben die Ergebnisse danach neu bewertet, aus Sicht von Spielerlebnis, Buchungszuverlässigkeit
und Einfachheit ([analyse/neubewertung/](analyse/neubewertung/)). Alle drei kommen zum selben Grundurteil: **ändern,
nicht verwerfen**. Die Stopps hängen an Zusatzentscheidungen, nicht am Kern. Zwei der drei Gutachten (Zuverlässigkeit,
Einfachheit) empfehlen ausdrücklich die Konsolidierung im A0-Buch statt einer neuen Architektur (jeweils U1 B).

Strukturell ist diese Konsolidierung V4 ([03](03_VARIANTEN.md) §2.4) mit den Regeln aus V1: ein Buch aus `s.offers` und
den Engine-Projektionen, `tradeOf`, ein Goldhelfer und `owner`, darauf die typisierte Zustimmung als Stufe 3. So
benennen es beide Gutachten („V4-Rahmen mit V1-Regeln“, Gutachten Zuverlässigkeit; „V4 als Basis“ bzw. „V4 als
Stufen 0–2“, Gutachten Einfachheit). Die Schwächen von V4 aus 03 erbt die Linie bis Stufe 2 teilweise:
- Erstbesuch (Bruchstelle L14): Gewerbe-Feld (Stufe 1) sowie Engine-Preis und Preisschild (Stufe 1–2) verkleinern die
  Lücke; am neuen Händler bleibt ein Zug Verzögerung (im Prototyp L77 in 2 Zügen), Atlas-Läden kommen erst mit H19.
- Zustimmungsheuristik (≈ 700 Zeilen) und Wortmuster fallen erst mit Stufe 3. Ohne Stufe 3 bleibt die Linie hier auf
  dem Stand von V4; J3 urteilte, V4 erfülle „einfacher“ nicht.
- Erweiterbarkeit und Sonderfälle (V4 je 6/15, [03](03_VARIANTEN.md) §3.2): Profil am Objekt, `priceOf` mit Faktoren
  und Zeilenarten übernehmen Bausteine von V1 (Erweiterbarkeit 13/15). Neu bewertet ist die Kombination nicht [E].

Das dritte Gutachten (Spielerlebnis) empfiehlt dagegen eine gestufte neue Handelsarchitektur und will ENT-430 für den
Handel aufheben (U1). Seine Reihenfolge passt zur Empfehlung: UI-Teile und Fakten sofort, Freitext-Direktbuchung erst
nach einem Folgelauf. In vier Punkten weicht diese Empfehlung von ihm ab:

| Punkt | Gutachten Spielerlebnis | diese Empfehlung |
|---|---|---|
| Blindgrenze | Teil der Zustimmungsregel (U7, U14 D) | kein Startbestandteil, Option erst nach dem Folgelauf; näher am Gutachten Einfachheit, das sie verwirft ([08](08_NUTZERENTSCHEIDUNGEN.md) H12) |
| Feilschen | sichtbarer Wurf (U4 A) | Preis bleibt fest, Wurf später ([08](08_NUTZERENTSCHEIDUNGEN.md) H9) |
| Atlas-Dienstadressen als Läden | in Stufe 2 (U16) | später als Inhaltsschritt ([08](08_NUTZERENTSCHEIDUNGEN.md) H19) |
| Korrektur einer Fehlbuchung | „Rückgängig“ in der Quittung bis zum nächsten Zug (U14) | Edit; eine Rückgabe ist erst Option in Stufe 4 ([09](09_STUFENPLAN.md#5--stufe-4-erweiterungen)) |

Die Elemente der Synthese im Einzelnen:

| Element | Urteil | Beleg |
|---|---|---|
| Engine bucht, Buchung am Spielerdatensatz vor der Erzählung | **bestätigt** | Gute Fassungen: Prototyp K19 N4 D0 P0, A0 K10 N2 D0 P0. Die vier N des Prototyps sind gewollt (B03 Rückholung, I52 Gebot 1, S5 zwei zu niedrige Gebote). Bei eingeschleusten Modellfehlern sinkt der Anteil D+P von 11/22 (A0) auf 6/47 (`daten/fault_matrix.json`, summary) |
| Warenklasse am Objekt statt Namensabgleich | **bestätigt** | B07: in den guten Fassungen beider Arme K; unter eingeschleusten Fehlern A0 „F1: D P K“, Prototyp „F1: K K · F7: N · F9: K“ ([prototyp/ERGEBNISSE.md](prototyp/ERGEBNISSE.md) §4). Ursache des Scheiterns ist der Kopfwortabgleich beim SUPPLY (`src/v4/quests/blocks.js:400`, `headOf` in `src/v4/guild.js:673`; [02](02_BELEGE_SPIEL_UND_CODE.md) §2.1). Das P in A0 entsteht erst dadurch, dass `give` und `quest.turn_in` getrennte Akte sind: Die Ware ist übergeben, obwohl die Abgabe scheiterte ([02](02_BELEGE_SPIEL_UND_CODE.md) §3.5; Restrisiko in §7) |
| Engine-Preis für Ware mit Profil | **gestützt (kein Band), Nutzerentscheidung nötig** | Erzählte Ausrüstungspreise liegen nur zu 27 % (19/70) im Band ×0,6–1,6 der Referenz (`daten/corpus_prices.json`); das spricht gegen ein Band als Schiedsrichter, prüft aber den bindenden Engine-Preis nicht eigens. Das Gutachten Zuverlässigkeit führt das Element als „bedingt“. A0 überschreibt den erzählten Preis bei F-Ausrüstung schon heute nachträglich mit dem Engine-Preis (`src/v4/world.js:5362`, Systemzeile „PRICE CONFIRMED“ 5415–5421); die schon erzählte Zahl kann davon abweichen |
| Ein Angebotsbuch für UI, Planner und Erzähler | **bestätigt als Richtung** | Heute sieht nur die UI die Engine-Zeilen `counterQuotes` (`src/v4/counter.js:170-223`); daraus folgen T88 und L61 |
| Erfassung von Erzählerangeboten | **bleibt nötig** | X8b: 50,5 % der Angebote und Freitextwünsche liegen außerhalb der Katalogzeilen, aber nur 8,2 % außerhalb jeder Warenklasse (nur Angebote: 58,9 % bzw. 8,6 %; `daten/corpus_x8b.json`). Außerhalb jeder Klasse liegen im Batchkorpus 4,5 % der Angebote, in persönlichen Läufen 7 von 27 (25,9 %, alle Skillsteine bzw. Magie aus einem Angebotszug, U287a#85) |
| Regel M3 („gesehen“ nur am Tresen oder per Spielerbetrag) | **verworfen** | Hauptursache des X2-Stopps und der Mehraufrufe in X5 (S1-Freitext, L14, T88 je 9 Aufrufe, 3 Spielerzüge, 1 Bestätigung). M3 hatte aber die Fehlbuchung L14 F1 geschlossen: Nach abweichender Erzählung („zehn für das Paar“) buchte eine Zusage ohne Betrag den Engine-Preis (48 für eines; in A0 ebenso P). Die Ersatzregel „von der Engine gezeigt“ (R4) öffnet dieses Muster wieder; sie trägt nur, wenn der Spieler das Preisschild vor der Zusage wahrnimmt, und das ist ungemessen. Der Zielkonflikt aus [04](04_EXPERIMENTE.md) §8 Nr. 5 bleibt offen (§7) |
| Händlersitz beim Erstkontakt aus dem Siedlungsinhalt | **verworfen** | F7, F21, F22; Spannung zu W9; L77 bleibt trotzdem bei 2 Zügen |
| Vorschlag mit Buchung nach der NSC-Antwort (`propose`) | **verworfen** | X9: streng nur 27,3 % eindeutige Zuordnung; F25 bleibt P |
| Kurzmodus ohne Extractor (V5) | **verworfen** | X8a: 22,7 % der Handelszüge tragen Nicht-Handelsfakten |
| Breite Eigentumsregel (Stufe 0 des Prototyps) | **ersetzt** | blockiert das Hinlegen (S0a). Die `had_pc`-Regel aus Regel R6 (§2) ändert in der Offline-Suite nichts (61 = 61 Fehler bei 5.070 Tests in Basis- und Probekopie, Gutachten Einfachheit), hält B03 und gibt S0a frei; S0b war nach K11 schon in der Basis K (`daten/adversarial_matrix.json`). Eine zweite Probe mit anderer Regel (Eigentum beim Anlegen nur für pc, TAKE-Prüfung unverändert; Gutachten Zuverlässigkeit) bestätigt die Richtung ([analyse/neubewertung/](analyse/neubewertung/)) |
| Erzählerblock mit allen Händlern am Ort | **verworfen** | X4: Erzähler +452 Tok am Markt in einem Zug ohne Handel |
| Paralleles `quoteBook` mit Nebenakte und Materialisierung | **verworfen** | 23 der 67 Sonderlogik-Zweige in `consent.js`/`settle.js` sind Adapterkosten an A0 `bookPurchase` ([prototyp/MESSUNG.md](prototyp/MESSUNG.md)) |
| Freigabekriterium „0 P über jede Fehlausgabe“ | **neu fassen** | A0 bucht bei F11, F18, F19 mit Preis, F12 und F20 ebenfalls falsch; kein Einzugsverfahren ohne Bestätigung erfüllt es offline ([08](08_NUTZERENTSCHEIDUNGEN.md) H2) |
| Freitext bucht über Zeilenbezug ohne Bestätigung | **offen, nur live klärbar** | hängt an der Treue des Planners bei Zeile, Menge und Richtung ([§7](#7--risiken-gates-und-rückfälle)) |

Zwei Korrekturen am Lagebild aus der Bestandsaufnahme gehören hierher, dazu eine Einschränkung:

- **„Freitext buchte in II-B 0 von 9 Absichten“ überzeichnet das Problem.** Bei genauer Durchsicht waren davon nur etwa
  zwei echte Zahlungsabsichten im selben Zug (I52, L77; Gutachten Spielerlebnis, dort ausdrücklich als eigene
  Einschätzung). L77 war laut den Gutachten Zuverlässigkeit und Einfachheit zu Recht nicht gebucht. Als verfehltes
  Spielziel bleibt I52 (Karte verfallen, Klasse N); ein Produktfehler war nur I348 ([02](02_BELEGE_SPIEL_UND_CODE.md)
  §3.1). I295 und I354 waren richtig nicht gebucht, I323 und
  I334 Anfragen, I348 ein Questakt mit SUPPLY-Fehler, L14 kein gescheiterter Kauf (Gutachten Zuverlässigkeit und
  Einfachheit, `doubts`).
- **Freitext bucht gut, wenn die Engine-Zeile vorher besteht.** Im Korpus bucht eine Freitext-Zusage zu einem
  stehenden Angebot in 54 von 63 Fällen (86 %; nach Art überlappend: Verkauf 21/24, Unterkunft 14/15, Mahlzeit 7/8,
  Dienst 5/6, Kauf 14/18). Ein
  direkter Kauf- oder Verkaufsbefehl bucht im selben Zug fast nie (Kauf 1/22, davon Unterkunft 0/16; Verkauf 1/36).
  57 von 72 angebotsbasierten Buchungen fallen genau einen Zug nach dem Angebot (Gutachten Spielerlebnis, nachgezählt in
  [02](02_BELEGE_SPIEL_UND_CODE.md) §3.6;
  das Gutachten nannte für den Kauf 16/18 einschließlich zweier HUD-Zusagen). **Das Problem ist also nicht der
  Freitext, sondern der fehlende sichtbare Preis vor der Zustimmung.** Darauf baut die Empfehlung.
- **Dieser Schluss stammt fast ganz aus automatischen Testläufen.** 60 der 63 Zusagen und 55 der 58 direkten Befehle stammen
  aus Batch-Läufen, in denen ein LLM-Testspieler nach einem Spielauftrag spielte (Zusagen 51/60, Kauf 1/21, Verkauf 1/34). Persönliche Läufe liefern 3 Zusagen (3/3
  gebucht) und 3 direkte Befehle (0/3); II-B enthält keinen solchen Freitextzug (Offline-Nachzählung nach Korpus mit der
  Zählregel aus `daten/korpus_freitext_zusage.json`). Ob echte Spieler ebenso auf gezeigte Zeilen antworten, klärt erst
  ein Live-Lauf.

## 2 · Die empfohlene Zielarchitektur: sechs Regeln

### R1 · Eine Kasse

Jede Bewegung von Gold und Ware geht durch die vorhandenen A0-Funktionen `bookPurchase` und `bookSale` oder einen
einzigen Goldhelfer für Lohn, Gebühr und Direktzahlung. Heute wird Gold an 20 Stellen in 9 Dateien gebucht
([Bestandsaufnahme R7](analyse/bestandsaufnahme/R7_KOMPLEXITAET.md)).
Jede Buchung schreibt `transaction.completed` mit ihren Posten. „Kopf = Summe der Posten“ wird als Invariante geprüft.

### R2 · Ein Angebotsbuch

Das Buch besteht aus den A0-Angeboten (`s.offers`) und den Engine-Projektionen von heute: Regal, Ankauf zu 75/50 %,
Sonderzeilen (`counterQuotes`). Es ist keine neue Datenstruktur. Alle lesen dasselbe Buch:

- HUD und Tresen wie heute;
- der Planner als `OFFERS`;
- der Erzähler nur die Zeilen des **Händlers im Fokus** (nicht alle Händler am Ort, siehe X4);
- das Preisschild, eine deterministische deutsche Systemzeile der Engine unter der Antwort am Händler. A0 hat dafür
  schon `offerCard` (`src/display.js:357-368`).

Die Zeilen-ID ist deterministisch. Alltagsware hat `stock: ample` (ENT-438), Einzelstücke Bestand 1. Die Tresensperre
bei offener Kauf- oder Verkaufsentscheidung (`src/v4/counter.js:73`, eine Bedingung in `available`) hängt nicht am
Bestand; sie wird in Stufe 1 verengt oder entfällt mit WANTS in Stufe 3 (offen, [08](08_NUTZERENTSCHEIDUNGEN.md) H10).
Die Prüfungen auf Anwesenheit, Bedrohung und Aufmerksamkeit in derselben Funktion bleiben.

### R3 · Der Preis kommt von der Engine, wo es eine Regel gibt

- **Engine bindend:** Ausrüstung (`gearRetailPrice` × Qualität), Tränke und Kanonangebote, Ankauf 75/50 %
  (ENT-486), eine kleine, vom Nutzer freigegebene Richtpreistabelle für Unterkunft, Mahlzeit und Grunddienste.
  Faktoren für Händler und Region sind Daten, keine Wortlisten.
- **Erzähler bindend:** Unikate und Sonderdienste ohne Regel (ENT-417). Ihr Preis wird einmal erfasst und gilt danach
  fest, bis der Erzähler neu bepreist (ENT-429). Eine schon angenommene Zeile bleibt geschützt.
- Das nachträgliche Überschreiben in `src/v4/world.js:5336-5372` (mit der Systemzeile „PRICE CONFIRMED“, 5415–5421)
  wird zur Bindung vor der Erzählung: Der Erzähler bekommt den Engine-Preis **vor** der Erzählung, das Preisschild
  zeigt ihn. Heute kann die schon erzählte Zahl vom gebuchten Preis abweichen.
- Kein Preisband als Schiedsrichter: Erzählte Ausrüstungspreise streuen zu stark (oben).

### R4 · Zustimmung im Spielerzug

- Zustimmung ist ein Klick, ein freier Satz mit Bezug auf eine gezeigte Zeile oder ein eigener Betrag.
- Der Planner liefert nur Zeilenbezug, Menge und Richtung, nie einen Preis.
- **Gebucht wird sofort im Spielerzug, wenn der Preis von der Engine gezeigt oder vom Spieler genannt wurde.** Sonst
  zeigt die Engine einen vorbefüllten Knopf „Kaufen · N Gold“ mit 0 Modellaufrufen. Einen Bestätigungszug in Textform
  gibt es nie.
- Die vorhandene A0-Satzzeichenregel bleibt: Ein reiner Fragesatz bucht nicht (`src/v4/trade.js:148`). Sie ist eine
  Regex auf dem Spielertext, aber keine Wortliste; [prototyp/ERGEBNISSE.md](prototyp/ERGEBNISSE.md) §6 zählt sie als
  Wortmuster. Sie schließt F19 als reine Preisfrage.
- Ein Betrag des Spielers bindet. Es wird nie zu einem anderen Betrag gebucht. Diese Regel folgt dem Gutachten
  Zuverlässigkeit (Spielerbetrags-Wächter); das Gutachten Einfachheit verwirft sie als Wortprüfung.
- Damit bleiben auch in Stufe 3 zwei kleine Textprüfungen am Spielertext: ein Zahlleser für den eigenen Betrag (auch
  für `pay`) und die Fragesatzregel. „Zeilenbezug statt Worterkennung“ gilt für die Wahl der Zeile, nicht für diese
  beiden Bremsen. Bis X-live-1 käme als Übergangslösung höchstens der Empfänger-Wächter für `pay` an NSC hinzu (H15):
  ein neuer Namensabgleich auf dem Spielertext, der nach dem Folgelauf entfiele. Empfohlen ist bis dahin die Karte.
- Eine Blindgrenze für Kleinbeträge ohne gezeigten Preis ist eine Option nach dem Folgelauf, kein Startbestandteil
  ([08](08_NUTZERENTSCHEIDUNGEN.md) H12). Das weicht von zwei der drei Gutachten ab (Spielerlebnis, Zuverlässigkeit),
  die sie als Teil der Zustimmungsregel vorsehen; das Gutachten Einfachheit verwirft sie. Begründung in H12: Unter der
  Grenze buchten im Experiment falsche Planner-Wahlen ungeprüft (F11, F12).
- Ohne Blindgrenze ist dieser Fall nicht erledigt: Eine falsche Planner-Wahl auf einer **gezeigten** Zeile bucht unter
  R4 ohne jede Betragsgrenze. F11 und F12 (Lampenöl zu 1 Gold statt Fackel; 4 statt 2 Fackeln) buchten im Prototyp,
  weil sie unter der Grenze lagen; unter H12-A buchten sie ebenso, sobald die Zeile gezeigt war.

### R5 · Nach der Erzählung verlässt nichts den Spieler

Zielregel für Stufe 3. Nach der Erzählung bucht die Engine nur noch Zugänge zum Spieler: Gabe, Questlohn, Anteil.

- Bedingte Käufe, Gebote und erzählte Abschlüsse werden zu Zeilen, denen der Spieler zustimmt.
- Was der Erzähler als Übergabe oder Zahlung erzählt, ohne dass gebucht wurde, erscheint als **offene Position** mit
  Knopf (Bezahlen, Annehmen, Zurückgeben). Aus einer stillen Divergenz wird so eine sichtbare, ohne aus Prosa zu buchen.
- Belege: Bedingter Kauf nach der Erzählung 0/8 gegenüber `offer.accept` vorher 18/24 ([Bestandsaufnahme
  R6](analyse/bestandsaufnahme/R6_KANON_ENTSCHEIDUNGEN.md) §5.3), X9 27 %, T88.

### R6 · Identität und Eigentum am Objekt

- Das Objekt erbt von der Zeile Warenklasse bzw. SKU, Profil (Qualität, Effekt, Herkunft) und Label. Der Name ist nur
  Anzeige. Für Objekte aus einer Angebotszeile lesen Wiederverkauf, Ankauf und Rückkauf das Objekt, nie den Namen.
- Objekte ohne Angebotsherkunft bekommen Profil und Qualität anders: Kampfbeute aus der Engine trägt ihr Profil
  (Material, Rang). Für erzählte Funde und Beute ohne Profil lesen Ankauf und Profil weiter den Namen (`resale` mit
  `gearProfile`, `gearOf` und `supply` in `src/v4/counter.js:114-124`; `itemProfile` über `qualityOf` in
  `src/v4/items.js`; `useOf`). Diese Namensprüfung bleibt ([07](07_KOMPLEXITAETSABBAU.md) §4); sie zu ersetzen, etwa
  durch ein vom Extractor gemeldetes Profil, ist nicht Teil der Empfehlung.
- `owner` ist ein im Fold abgeleitetes Feld. Die Sperre beim Nehmen greift nur, wenn der Spieler die Sache schon einmal
  besaß (`had_pc`) und der Eigentümer lebt. Verkaufte Ware ist damit geschützt (B03). Hinlegen, Übergaben und Beute von
  Toten bleiben frei (S0a, S0b, ENT-363). Der Rückkauf des eigentlichen Questgegenstands bleibt möglich (ENT-440).

## 3 · Rollen

| Rolle | heute | Ziel |
|---|---|---|
| Spieler | Freitext oder Klick; Bestätigungen und Karten bei Unklarheit | Freitext oder Klick; Knopf statt Bestätigungszug |
| UI | Tresen bucht still (0 Aufrufe), klassisches HUD als erzählter Zug, englische Systemzeilen | ein Buch, deutsches Preisschild, lokale Quittung bei reinem Klick |
| Planner | Befehle mit Wortbelegen, Preisfeldern und Zustimmungsheuristik | Zeilenbezug, Menge, Richtung; `pay` mit eigenem Betrag; kein Preis |
| Engine | bucht zu drei Zeitpunkten, drei Preisquellen | eine Kasse, ein Buch, eine Preisquelle je Warenart |
| Erzähler | bepreist frei, wird teils überschrieben | spricht Händler, Atmosphäre und Feilschen; nennt Engine-Zahlen; bepreist nur Unikate und Sonderdienste |
| Extractor | erfasst Angebote, Gebote, Abschlüsse, Zahlungen | Gewerbe neuer Personen, Labels, Unikate, Gaben NSC→Spieler; keine Gebote und Abschlüsse für Engine-Ware |

## 4 · Handelsarten im Ziel

| Art | Weg | Preisquelle | Buchung | Modellaufrufe zusätzlich zum normalen Zug |
|---|---|---|---|---|
| Kauf Ausrüstung, Trank, Grundware | Klick oder Satz zur gezeigten Zeile | Engine | Spielerzug | 0 |
| Verkauf von Beute und Ausrüstung | Ankaufsfenster, Klick oder Satz | Engine 75/50 % (ENT-486) | Spielerzug | 0 |
| Unterkunft, Mahlzeit, Grunddienst | Zeile aus der Tabelle | Engine-Tabelle | Spielerzug | 0 |
| Unikat, Sonderdienst | Erzähler nennt Preis, Extractor erfasst, dann Satz oder Klick | Erzähler, einmal erfasst | Folgezug | 0 |
| Feilschen | Gespräch; Preis bleibt fest (Startform, wie Gutachten Einfachheit; Spielerlebnis empfiehlt einen Wurf, Zuverlässigkeit eine erfasste Gegenzeile; [08](08_NUTZERENTSCHEIDUNGEN.md) H9) | Engine | – | 0 |
| Trinkgeld, Bestechung, Goldgeschenk an NSC | `pay` mit genau einer Goldzahl; bis X-live-1 die Empfängerwahl misst, an NSC weiter über die Karte (H15) | Spieler | Spielerzug | 0 |
| Gildenlohn, Gildengebühr | wie heute | Engine-Regel | wie heute | 0 |
| Lohn für private Arbeit | wie heute: erzählter Betrag als Geldgabe nach der Erzählung (`giftFree`), als Zugang nach R5 zulässig; die vereinbarte Höhe wird nirgends gespeichert ([01](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md) S10). Ein vereinbarter Lohn als Zeile im Angebotsbuch (V2 `wage`, HANDEL-16) ist zurückgestellt, Option für Stufe 4 | Erzähler | nach der Erzählung | 0 |
| Gabe NSC → Spieler | wie heute über den Gabepfad | – | Antwort | 0 |
| Fähre, Maut | Preis auf der Reiseoption, mit `go` gebucht (nicht gebaut, ungetestet; [09](09_STUFENPLAN.md) §7) | Engine-Tabelle | Spielerzug | 0 |
| Kombination | ein Korb je Gegenpartei, atomar, Verkauf vor Kauf | je Zeile | Spielerzug | 0 |
| Abbruch | ohne Zustimmung keine Buchung; ein Edit heilt, weil die Buchung am Spielerdatensatz hängt und ein Edit eine neue Spielerphase ist; Swipe und Regenerate wiederholen nur die Antwortphase und lassen die Buchung stehen | – | – | 0 |
| Ablehnung durch den NSC | `pay` bucht vor der Erzählung; lehnt der NSC das Geld ab (verweigerte Bestechung, II-B I52 „Copper, or the door.“), fließt es nur zurück, wenn der Extractor die Rückgabe als Gabe NSC→Spieler meldet (nach R5 zulässig). Sonst bleibt eine Divergenz zulasten des Spielers; denkbar ist eine offene Position „zurückgewiesen · zurücknehmen“ nach dem Muster von R5. Ungeregelt und ungeprüft; Szene in X-live-2 ([09](09_STUFENPLAN.md) §6) | – | Antwort | 0 |

Dienste bekommen in den Stufen 0–3 keine Wirkung ([01](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md) S10): Bezahlte Unterkunft
bleibt ein Status und löst keine Rast aus, Heilung und Unterricht bleiben erzählt. Ob Unterkunft an die Rast koppelt
und Heilung oder Unterricht eine typisierte Wirkung bekommen, ist eine Erweiterung der Stufe 4 (Dienstwirkungen, U11;
[09](09_STUFENPLAN.md#5--stufe-4-erweiterungen)); nach „Spaß vor Realismus“ darf es auch bewusst beim Erzählten bleiben.

## 5 · Was bewusst nicht empfohlen wird

- **Eine neue Handelsarchitektur unter Ruleset 3.** 202 Testdateien erben das Start-Ruleset
  (`src/v4/runtime.js:112-133` lässt nur Ruleset 2 zu). Die Stufen 0–2 brauchen keinen Ruleset-Wechsel, Stufe 3 nur
  einen Vertragsschnitt.
- **Den Prototyp `src/v5x` übernehmen.** Er bleibt auf dem Experimentierbranch. Übernommen werden seine Testfälle
  (F1–F25, S0a, S0b) und die Invariante „Kopf = Posten“, nicht sein Code.
- **Eine Engine-Ladenkasse ohne Erzählung (V5) und einen Kurzmodus ohne Extractor:** X8a.
- **Ein Preisband als Schiedsrichter (V3):** Streuung der erzählten Preise.
- **Weitere Wortlisten, Ausnahmeregeln oder Promptreparaturen** für einzelne Fälle. Das widerspricht dem Auftrag und war
  die Hauptquelle des Änderungsdrucks (Bestandsaufnahme R7, .300/.301).
- **Den reinen UI-Handel (Freitext bucht nie).** Er wäre am sichersten, nimmt aber natürliche Rollenspielmomente, die
  heute schon funktionieren. Er bleibt als vorab festgelegter Rückfall ([§7](#7--risiken-gates-und-rückfälle)); ob bei
  einem schwachen Planner er oder der Verzicht auf Stufe 3 (H1-C) gilt, ist eine Teilentscheidung in H1.

## 6 · Abwägung gegen die Alternativen

| Kriterium | Status quo .301 | Synthese V1 (Prototyp) | Konsolidierung (Empfehlung) [E] | nur UI bucht |
|---|---|---|---|---|
| Buchungszuverlässigkeit | überwiegend korrekt; Divergenz, Nichtbuchung und einzelne P: F11, F18, F19 mit Preis (`daten/adversarial_matrix.json`), F12, F20 (Proben Gutachten Zuverlässigkeit); Fehlfassungen F1–F10 A0 K5 N6 D7 P4 (`daten/fault_matrix.json`) | weniger D, mehr N; Rest-P aus Planner | wie V1 ohne M3- und Sitz-Frust; Rest-P aus Planner bis zum Folgelauf | höchste |
| Sonderfälle | ~245 Wortmuster, drei Händlererkennungen | 13 Sonderlogik-Kategorien | etwa 8–9 Kategorien [E]: 5–6 nach dem Gutachten Einfachheit, dazu Direktzahlung, Spielerbetrags-Wächter und Betrag im Spielertext, die die Empfehlung behält (Zählweise [prototyp/MESSUNG.md](prototyp/MESSUNG.md); Zielmarke ≤ 8 aus X6); offene Positionen nicht gezählt | am wenigsten |
| Modellaufrufe | Freitextkauf 3–7 | mehr als A0 (X5) | wie A0, Bestätigung als Knopf statt Zug | wie Tresen heute |
| Tokens | Handelsregeln 17–18 % von Planner- und Extractor-Prompt | Planner −0,9 bis −1,1k, Extractor −0,76k, Markt +452 | wie V1 nach Stufe 3, Erzähler nur Fokus-Händler [E] | ähnlich |
| Entfernbarer Code | – (≈ 7.000 Zeilen Handelscode, ≈ 245 Wortmuster) | 765 Zeilen neu; ersetzbare Spannen gemessen 2.004, realistisch 900–1.800 [E] | netto −300 bis −1.750 [E], fast ganz in Stufe 3; ohne Stufe 3 +100 bis −250 ([07](07_KOMPLEXITAETSABBAU.md) §7) | Wortkonsens fällt ganz, −1.400 bis −1.800 Zeilen [E] (Gutachten Einfachheit) |
| Geschwindigkeit | Engine-Buchung 0,02 ms; Wartezeit folgt Aufrufen und Zusatzzügen ([05](05_AUSWIRKUNGEN.md) §2.4, §2.5) | 1,29 ms Median (X7); Bestätigungszüge verlängern die Wartezeit | Engine im Millisekundenbereich [E]; Wartezeit wie A0, Knopf statt Zusatzzug | Klick ohne Aufruf |
| Erweiterbarkeit | Qualität nur bei Ausrüstung, Identität über Namen, keine Regionen ([05](05_AUSWIRKUNGEN.md) §3.1) | V1 13/15 ([03](03_VARIANTEN.md) §3.2); Prototyp nur Rang F, keine Regionen | Neues nur als Zeilenquelle oder Objektfeld, Auftragsarbeit als Zeilenart (§9); Rahmen V4 6/15, Regeln V1 13/15, die Kombination ist nicht bewertet | wie Empfehlung |
| Zusammenspiel UI/Freitext | getrennte Wege: UI über Zeilen-ID, Freitext über Wortprüfungen | ein Buch für Tresen und Freitext (V1 15/15); Freitext über der Blindgrenze mit Bestätigung | ein Buch für HUD, Tresen, Planner und Erzähler (R2); Freitext ohne gezeigten Preis erzeugt einen Knopf | Freitext füllt nur vor |
| Spielgefühl | Freitext oft ohne Wirkung, Zahlenwidersprüche | Bestätigungszüge | Preis sichtbar, Freitext bucht, Knopf statt Rückfrage | klickig |
| Migration | – | groß, Ruleset 3 | stufenweise, jede Stufe einzeln rückbaubar | mittel |
| Kanonkonflikte | – | ENT-430, ENT-439, W9, ENT-440 | ENT-439, ENT-417, ENT-429; ENT-430 nur in Stufe 3; Kanon L363 und L149, HANDEL-01/ENT-354, ENT-486; bei H12-B ENT-41 (Liste unten) | Kanon L363, ENT-481 |

Die Spalte „Konsolidierung“ ist eine Übertragung, keine Messung. Die empfohlene Kombination (A0-Buch, „gezeigt“ per
Preisschild, keine Blindgrenze, kein `propose`, enge Eigentumsregel, `pay` direkt) ist weder gebaut noch offline gegen
F1–F25 und S1–S15 geprüft; die Matrizen kennen nur die Arme A0, A0.300 und v5x. Die Werte in §1 (D+P 6/47, K19 N4)
stammen vom Prototyp mit M3, Blindgrenze und Vorschlag, also mit Regeln, die die Empfehlung streicht. Vor dem
Folgelauf sind die Schutzfälle gegen diese Kombination zu fahren ([09](09_STUFENPLAN.md) §1, §6).

Kanonkonflikte der Empfehlung im Einzelnen:

- **ENT-439** (Listenpreis nur Orientierung): ändert sich für Ware mit Profil (H6).
- **ENT-417** (Standardwaren mit Engine-Preis, kreative Waren und Dienstleistungen frei vom Erzähler, Feilschen bleibt):
  Tabellendienste bekommen einen Engine-Preis (H7), und beim festen Preis wirkt Feilschen nicht auf den Preis (H9-C).
  Anzupassen oder als Ausnahme festzuhalten; Unikate und Sonderdienste bleiben beim Erzähler.
- **ENT-429** (Händler dürfen Angebot und Preis ändern): Für Ware mit Profil und Tabellenware bindet der Engine-Preis
  (H6, H7, H9). Anzupassen oder als Ausnahme für Ware mit Profil festzuhalten; für Unikate gilt ENT-429 weiter.
- **ENT-430** („keine neue Handelsarchitektur“): erst Stufe 3 ersetzt die Wort-Zustimmung.
- **Kanon L363** („Handel … bleiben erzählte Züge“): berührt durch die lokale Quittung bei reinem Klick (H14).
- **Kanon L149:** Freie ausgehende Zahlungen laufen nur über sichtbare Karte und `#pay`; `pay` direkt weicht davon ab
  (H15). Ein bedingter Kauf wird dort am Antwortende gebucht (E-1); R5 ersetzt das durch Zustimmung im Spielerzug.
- **Engine-Shop:** Kanon L149 und HANDEL-01 führen ihn als gesondert zu entscheidenden Alternativentwurf, ENT-354
  schließt ihn aus. Engine-Preise mit Preisschild und Ankaufsfenster rücken die Empfehlung in diese Nähe (eigene
  Einordnung); das braucht eine ausdrückliche Entscheidung (H6, H8, H11).
- **ENT-486** (Nachschub ausverkaufter Standardlose nach 24 h): entfällt für Alltagsware durch `ample` (H10).
- **ENT-41** (verworfene Bagatellschwelle): nur bei der Option Blindgrenze (H12 B) berührt.

## 7 · Risiken, Gates und Rückfälle

Offline nicht prüfbar ist die Treue der Modelle ([04](04_EXPERIMENTE.md)). Deshalb hängt Stufe 3 an einem bezahlten
Folgelauf mit gesondertem Auftrag (ENT-416). Die Schwellen werden vorab festgelegt, damit kein neuer Zyklus aus Prompt-
und Wortreparaturen entsteht:

| Messgröße im Folgelauf | Schwelle | Folge |
|---|---|---|
| Planner bindet Zeile, Menge und Richtung richtig | ≥ 95 % | Stufe 3 voll |
| | 90–95 % | Stufe 3 nur für gezeigte Preise |
| | < 90 % | **Rückfall:** Freitext bucht nicht, er erzeugt nur Knopf oder Quote (0 Aufrufe); die Alternative, Stufe 3 ganz auszulassen (H1-C), ist eine Teilentscheidung in [08](08_NUTZERENTSCHEIDUNGEN.md#h1--welche-zielrichtung) H1 |
| Frage als Kauf gebunden | > 1 % | zusätzliches Planner-Feld `ask` statt Wortregel |
| Erzähler nennt den Engine-Preis | ≥ 90 % | Erzähler bekommt die Zeilen des Fokus-Händlers |
| | < 90 % | Erzähler nennt keine Zahlen; nur das Preisschild zeigt sie (selbst eine Prompt-Regel und ungeprüft, siehe unten) |
| Gewerbe neuer Personen richtig erkannt | < 85 % | Händleridentität nur aus Weltdaten |
| Übergabe trotz NOT BOOKED (F18) | > 5 % | Händlerware mit Profil bleibt „unbezahlt“ beim Händler |
| P im neuen Arm gegenüber A0 | höher | Stopp |
| `pay`-Empfänger richtig gewählt (X-live-1) | ohne Schwelle vorab | Entscheidung nach dem Lauf; bis dahin `pay` an NSC über die Karte (H15) |
| Erfundene Preise für Engine-Ware (X-live-2) | Ziel ≤ 10 % | ohne festgelegte Folge; Entscheidung nach dem Lauf |
| Erzählter Preisnachlass trotz festem Preis (F10, X-live-2) | > 5 % | Feilschen als erfasste Gegenzeile (H9-B) statt fester Preis [Vorschlag] |
| Zusage ohne Betrag nach abweichender Erzählzahl (L14 F1; X-live-4) | ohne Schwelle vorab | Entscheidung nach dem Lauf (H12) |
| Erfassung von Unikaten und ungeregelten Zeilen (X-live-3) | Ziel ≥ 90 % | ohne festgelegte Folge; Entscheidung nach dem Lauf |
| Meldung offener Positionen (X-live-3) | Ziel ≥ 80 % | ohne festgelegte Folge; darunter fehlt R5 die Grundlage |

Herkunft der Schwellen: Planner (≥ 95 / 90–95 / < 90 %), Erzähler-Preistreue, Gewerbe (85 %) und der Stopp stammen
aus dem Gutachten Einfachheit (Planner gleichlautend im Gutachten Spielerlebnis, U22). Frage als Kauf (1 %), Übergabe
trotz NOT BOOKED (5 %, dort für F18 und F10), erfundene Preise (10 %), Erfassung (90 %) und offene Positionen (80 %)
stammen aus dem Gutachten Zuverlässigkeit. Dieses Gutachten setzt strenger an und misst eine andere Größe: Stufe 3
erst bei höchstens 2 % **buchungswirksamer** Fehlbindung; bei 2–5 % nur mit Rückgabe (U17) und Fragesatz-Bremse; über
5 % Rückfall; Gewerbe ≥ 90 %. Die Empfehlung gibt Stufe 3 bei ≥ 95 % Treue voll frei und sieht die Rückgabe erst in
Stufe 4 vor. Bei 2–5 % buchungswirksamer Fehlbindung fehlt damit die Sicherung, die das Gutachten Zuverlässigkeit
verlangt. Welche Größe gilt, ist vor dem Lauf festzulegen; die Stichprobengröße je Schwelle steht in
[09](09_STUFENPLAN.md#6--bezahlter-folgelauf-x-live) §6.

Bleibende Risiken ohne Folgelauf:

- Rest-P aus der Wahl des Planners (falsche Zeile oder Menge) besteht in A0 genauso. In der Zielarchitektur steht es
  sofort in Quittung und Erzählung und lässt sich per Edit heilen, weil ein Edit eine neue Spielerphase ist. Swipe und
  Regenerate wiederholen nur die Antwortphase und ändern die Buchung nicht ([04](04_EXPERIMENTE.md) §2.1). Eine
  Rückgabe zum Kaufpreis ohne Modellaufruf (Gutachten Zuverlässigkeit, U17) ist erst eine Option in Stufe 4
  ([09](09_STUFENPLAN.md#5--stufe-4-erweiterungen)).
- Die Gabe NSC→Spieler bleibt eine Buchung nach der Erzählung (F18, B03 F3+Move, in beiden Armen P).
- Übergabe und Questabgabe sind getrennte Akte (`give`, `quest.turn_in`): Scheitert die Abgabe, ist die Ware trotzdem
  übergeben (B07 F1, in A0 mit Stufe 0 P; [02](02_BELEGE_SPIEL_UND_CODE.md) §3.5). Die Warenklasse am Objekt nimmt den
  häufigsten Anlass (Namensabgleich), nicht den Pfad. Option: Übergabe und Abgabe als einen Akt buchen, der ganz oder
  gar nicht gilt; bisher keiner Stufe zugeordnet.
- Eine Zusage ohne Betrag nach abweichender Erzählung (L14 F1: erzählt „zehn für das Paar“, gezeigt 48 für eines) bucht
  nach R4 den gezeigten Engine-Preis. In A0 bucht sie heute ebenso (P); M3 hatte das im Prototyp geschlossen. Die Regel
  trägt nur, wenn der Spieler das Preisschild vor der Zusage wahrnimmt. Bei einer Erzähler-Preistreue knapp über 90 %
  bleiben bis zu 10 % abweichende Erzählungen, in denen eine solche Zusage so bucht.
- Das Preisschild kann den Erzählfluss stören. Ob Spieler es wahrnehmen, klärt nur ein natürlicher Test.

Nicht gebaute oder ungeprüfte Bausteine, auf denen die Empfehlung aufsetzt:

- **Fester Preis beim Feilschen** (H9-C): Er setzt voraus, dass der Erzähler keinen Nachlass zugesteht; das ist eine
  Prompt-Regel und ungeprüft. Gibt er nach („fine, 25“, F10), entsteht D oder N statt K wie in A0 (S5 F10,
  `daten/fault_matrix.json`); das Preisschild zeigt weiter den Engine-Preis. Messgröße oben.
- **Rückfall „Erzähler nennt keine Zahlen“** (oben, < 90 %) ist selbst eine Prompt-Regel. Ohne Preiszeilen erfindet der
  Erzähler Preise ([prototyp/ERGEBNISSE.md](prototyp/ERGEBNISSE.md) §7 Nr. 6); ob er ein Zahlverbot befolgt, ist nicht
  gemessen. Messgröße im Folgelauf: Anteil erzählter Zahlen trotz Verbot.
- **Erkennung offener Positionen** (R5): Sie braucht eine Erkennung von „erzählt, aber nicht gebucht“. A0 erfasst
  davon heute nur einen Teil als `overreach.noted`. Quelle (Extractor oder Engine-Prüfung) und Fehlerrate sind offen;
  der Baustein ist nicht gebaut (Gutachten Zuverlässigkeit, Element „offen“).
- **Bestimmung des Händlers im Fokus** (R2): Woran die Engine ihn ohne Absichtserkennung festmacht, ist offen. Eine
  Zustellung nur im Handelszug setzt eine Absichtserkennung vor dem Erzähler voraus, die weder gebaut noch gemessen ist
  ([prototyp/ERGEBNISSE.md](prototyp/ERGEBNISSE.md) §7 Nr. 6).
- **Nie besessene Auslage:** Die enge Eigentumsregel (R6) schützt nur, was der Spieler schon besaß. Ausgelegte
  Händlerware schützt bei .301 im TAKE-Befehl der Wächter `wareOnSale` (`src/v4/commands.js:2225`, Namens- und
  Objektabgleich in `src/v4/trade.js:539-557`). Fällt dessen Namensteil weg ([07](07_KOMPLEXITAETSABBAU.md),
  [09](09_STUFENPLAN.md) Stufe 0), wird solche Ware nehmbar, soweit keine Zeile sie per Objekt bindet.
  [08](08_NUTZERENTSCHEIDUNGEN.md) H17 nennt dieses Restrisiko.

## 8 · Bezug zu Kanon und Entscheidungen

| Regel | Wirkung der Empfehlung |
|---|---|
| ENT-409 Engine bucht, Erzähler erzählt | umgesetzt und verschärft (R1, R5) |
| ENT-417 Erzähler bepreist kreative Ware und Dienste | **anzupassen** (H6, H7, H9): bleibt für Unikate und Sonderdienste; Tabellendienste bekommen einen Engine-Preis, Feilschen wirkt beim festen Preis nicht auf den Preis |
| ENT-429 Preise dürfen sich ändern, angenommener Preis geschützt | **anzupassen** (H6, H7, H9): für Unikate bleibt es (Neubepreisung ersetzt die Zeile); für Ware mit Profil und Tabellenware bindet der Engine-Preis |
| ENT-430 „keine neue Handelsarchitektur“ | Stufen 0–2 sind Konsolidierung; Stufe 3 ersetzt die Wort-Zustimmung und braucht eine ausdrückliche Entscheidung |
| ENT-439 Listenpreis nur Orientierung | **ändert sich** für Ware mit Profil (H6) |
| Kanon „Handel und Zustimmung“ (L147), ENT-456: Angebot bzw. Preis allein ist keine Zustimmung | bleibt; Zustimmung nur über Zeilenbezug |
| ENT-354/360/361 eigenständige Posten und vereinbarte Pakete, eine gemeinsame Handelsgrenze, Preisgrenzen gehen nie still verloren | bleibt (eine Zeile = ein Posten, Korb atomar je Gegenpartei, ein Betrag des Spielers bindet); ENT-354 schließt zudem einen Engine-Shop aus, siehe Kanonkonflikte in §6 |
| ENT-363 Gegenstände auf Leichen regulär nehmbar; dazu Hinlegen und Übergabe frei (S0a) | gewahrt durch die enge Eigentumsregel |
| ENT-440 Kauf und Rückkauf des eigentlichen Questgegenstands | bleibt möglich (Rückkauf statt Nehmen, R6) |
| ENT-438 `stock: ample` | umgesetzt |
| ENT-481/486 Routinehandel, Ankauf 75/50 %, Nachschub nach 24 h | Routinehandel und Ankauf 75/50 % umgesetzt, Ankaufsfenster auch für Freitext. Der Nachschub ausverkaufter Standardlose nach 24 h (`src/v4/counter.js:135-154`) **entfällt** für Alltagsware durch `ample`; Einzelstücke ohne Nachschub. Das ist eine Kanonanpassung ([08](08_NUTZERENTSCHEIDUNGEN.md) H10) |
| W9 Siedlungen erzeugen keine NSC, Waren oder Preise | gewahrt (kein Sitz aus Siedlungsinhalt); Atlas-Läden nur nach eigener Entscheidung (H19) |
| Kanon L363 Handel bleibt erzählter Zug | berührt durch die lokale Quittung bei reinem Klick (H14) |
| ENT-23 kein Lager, keine Bank, kein Kredit | gewahrt |

## 9 · Bezug zum gemeinsamen Fachplan (ENT-498)

ENT-498 fragt für Handel und Beute: Wie bleiben Profil, Preis, Eigentum und einmalige Funde bei Nachlieferung,
Übergabe und Wiederverkauf erhalten? Für die Herstellung: Wann wird die Variante verbindlich, wie werden Material,
Zahlung, Dauer und Übergabe gebucht?

Die Regeln R1–R6 beantworten den Handelsteil ohne neuen Buchungsweg:

- **Profil und Einmaligkeit** hängen am Objekt (R6). Alltagsware wird mit `ample` nicht nachgeliefert, weil sie nicht
  ausverkauft (R2, ENT-486 angepasst). Wo begrenzter Vorrat später nachgeliefert wird, entstehen neue Objekte mit
  Tabellenprofil, nie ein Unikat und nie zum alten Erzählerpreis.
- **Eigentum** entsteht durch Übergabe oder Buchung (R6).
- **Wiederverkauf** liest Profil und Kaufpreis des Objekts.
- **Auftragsarbeit** (ENT-497) ist eine Zeilenart im selben Buch. Die Variante bindet mit der Zahlung im Spielerzug. Das
  Objekt entsteht beim Handwerker mit Eigentümer Spieler und einem Fertigstellungstermin. Die Abholung ist eine Übergabe
  ohne Gold. Material in Verwahrung bleibt Eigentum des Spielers.
- **Eigenes Handwerk** (ENT-497: persönliche Herstellung, Verbesserung, Verzauberung) bucht kein Gold. Es verbraucht
  Material-Objekte (Warenklasse, Eigentum Spieler) und erzeugt ein Objekt mit Profil (`object.created`), wie es das
  Gutachten Einfachheit für später vorsieht. Verzauberung beim Händler ist eine Dienstzeile, die ein Profilfeld setzt;
  der Wiederverkauf liest das neue Profil. Dass eine Verbesserung das Profil nachträglich ändert, steht in Spannung zu
  ENT-496 („Eigenschaften stehen ab Entstehung fest“); das klärt der Fachplan.

Diese Leitplanken sind Vorschläge für den gemeinsamen Fachplan, keine Mechanikfestlegung ([08](08_NUTZERENTSCHEIDUNGEN.md) H21).
