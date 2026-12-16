# 06 · Begründete Zielempfehlung

[Bericht](README.md) · [05 Auswirkungen](05_AUSWIRKUNGEN.md) · [07 Komplexitätsabbau](07_KOMPLEXITAETSABBAU.md)

**Kurzfassung**

- **Empfehlung: Konsolidierung im bestehenden A0-Buch mit den Regeln aus V1, in Stufen. Keine neue Parallelarchitektur.**
  - Der Kern der Synthese hat sich bestätigt: Die Engine bucht, Preise geregelter Ware kommen von der Engine, Ware und
    Eigentum sind typisiert, es gibt ein Angebotsbuch für UI, Planner und Erzähler.
  - Nicht bestätigt hat sich die Form, in der der Prototyp diesen Kern umsetzt: ein paralleles Angebotsbuch mit Sitzen
    und Nebenakte, die Regel M3, Vorschläge mit Buchung nach der NSC-Antwort, die breite Eigentumsregel, der Marktblock
    für den Erzähler und das Freigabekriterium „0 P“.
- **Leitsatz:** *Der Preis steht da, bevor der Spieler zustimmt. Gebucht wird nur auf seine Zustimmung, im Spielerzug.
  Der Erzähler spricht, die Engine kassiert.*
- **Sofort und ohne Modellrisiko (Stufen 0–2):** Eigentum und Warenklasse am Objekt, eine Händleridentität, ein
  Angebotsbuch, ein GEAR-MARKET-Text, sichtbare Preise, Beuteverkauf über das Ankaufsfenster, kleine Richtpreistabelle.
- **Nur nach einem bezahlten Folgelauf (Stufe 3):** Freitext bucht über Zeilenbezug statt über Worterkennung. Erst
  dann fällt der große Teil des Altcodes. Für einen schwachen Planner ist ein Rückfall vorab festgelegt: Freitext
  erzeugt dann nur einen Knopf.
- Die endgültige Zielarchitektur legen GPT-Gegenreview und Nutzer fest. Die offenen Entscheidungen stehen in
  [08](08_NUTZERENTSCHEIDUNGEN.md), die Stufen in [09](09_STUFENPLAN.md).

## 1 · Was die Experimente für die Empfehlung bedeuten

Vor dem Experiment lautete die Empfehlung der Synthese
([analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md](analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md)): neue Architektur nach V1
unter Ruleset 3, mit Stufe 0 vorab. Nach den eigenen, vorab festgelegten Kriterien gibt das Experiment dafür **keine
Freigabe** ([04](04_EXPERIMENTE.md), [prototyp/ERGEBNISSE.md](prototyp/ERGEBNISSE.md)).

Drei unabhängige Gutachten haben die Ergebnisse danach neu bewertet, aus Sicht von Spielerlebnis, Buchungszuverlässigkeit
und Einfachheit ([analyse/neubewertung/](analyse/neubewertung/)). Alle drei kommen zum selben Grundurteil: **ändern,
nicht verwerfen**. Die Stopps hängen an Zusatzentscheidungen, nicht am Kern. Zwei der drei Gutachten empfehlen
ausdrücklich die Konsolidierung im A0-Buch statt einer neuen Architektur. Das dritte schlägt Stufen vor, die dazu passen.

| Element | Urteil | Beleg |
|---|---|---|
| Engine bucht, Buchung am Spielerdatensatz vor der Erzählung | **bestätigt** | Gute Fassungen: Prototyp K19 N4 D0 P0, A0 K10 N2 D0 P0. Die vier N des Prototyps sind gewollt (B03 Rückholung, I52 Gebot 1, S5 zwei zu niedrige Gebote). Bei eingeschleusten Modellfehlern sinkt der Anteil D+P von 11/22 (A0) auf 6/47 (`daten/fault_matrix.json`, summary) |
| Warenklasse am Objekt statt Namensabgleich | **bestätigt** | B07 in allen Fassungen K ([04](04_EXPERIMENTE.md)); die Namensidentität `src/v4/trade.js:539-557` ist die Ursache |
| Engine-Preis für Ware mit Profil | **bestätigt, Nutzerentscheidung nötig** | Erzählte Ausrüstungspreise liegen nur zu 27 % im Band ×0,6–1,6 der Referenz (`daten/corpus_prices.json`); A0 bindet F-Ausrüstung schon heute still (`src/v4/world.js:5362`) |
| Ein Angebotsbuch für UI, Planner und Erzähler | **bestätigt als Richtung** | Heute sieht nur die UI die Engine-Zeilen `counterQuotes` (`src/v4/counter.js:170-223`); daraus folgen T88 und L61 |
| Erfassung von Erzählerangeboten | **bleibt nötig** | X8b: 50,5 % der Angebote liegen außerhalb der Katalogzeilen, aber nur 8,2 % außerhalb jeder Warenklasse |
| Regel M3 („gesehen“ nur am Tresen oder per Spielerbetrag) | **verworfen** | Hauptursache des X2-Stopps und der Mehraufrufe in X5 (S1-Freitext, L14, T88 je 9 Aufrufe, 3 Spielerzüge, 1 Bestätigung) |
| Händlersitz beim Erstkontakt aus dem Siedlungsinhalt | **verworfen** | F7, F21, F22; Spannung zu W9; L77 bleibt trotzdem bei 2 Zügen |
| Vorschlag mit Buchung nach der NSC-Antwort (`propose`) | **verworfen** | X9: streng nur 27,3 % eindeutige Zuordnung; F25 bleibt P |
| Kurzmodus ohne Extractor (V5) | **verworfen** | X8a: 22,7 % der Handelszüge tragen Nicht-Handelsfakten |
| Breite Eigentumsregel (Stufe 0 des Prototyps) | **ersetzt** | blockiert das Hinlegen (S0a); die enge Regel hält B03 und gibt S0a/S0b frei (zwei unabhängige Offline-Proben, [analyse/neubewertung/](analyse/neubewertung/)) |
| Erzählerblock mit allen Händlern am Ort | **verworfen** | X4: Erzähler +452 Tok am Markt in einem Zug ohne Handel |
| Paralleles `quoteBook` mit Nebenakte und Materialisierung | **verworfen** | 23 der 67 Sonderlogik-Zweige in `consent.js`/`settle.js` sind Adapterkosten an A0 `bookPurchase` ([prototyp/MESSUNG.md](prototyp/MESSUNG.md)) |
| Freigabekriterium „0 P über jede Fehlausgabe“ | **neu fassen** | A0 bucht bei F11, F18, F19 mit Preis, F12 und F20 ebenfalls falsch; kein Einzugsverfahren ohne Bestätigung erfüllt es offline ([08](08_NUTZERENTSCHEIDUNGEN.md) H2) |
| Freitext bucht über Zeilenbezug ohne Bestätigung | **offen, nur live klärbar** | hängt an der Treue des Planners bei Zeile, Menge und Richtung ([§7](#7--risiken-gates-und-rückfälle)) |

Zwei Korrekturen am Lagebild aus der Bestandsaufnahme gehören hierher:

- **„Freitext buchte in II-B 0 von 9 Absichten“ überzeichnet das Problem.** Bei genauer Durchsicht waren davon nur etwa
  zwei echte Zahlungsabsichten im selben Zug (I52, L77). Die übrigen waren Anfragen, richtig nicht gebuchte Fälle oder
  ein Questakt (Gutachten Zuverlässigkeit und Einfachheit, `doubts`).
- **Freitext bucht gut, wenn die Engine-Zeile vorher besteht.** Im Korpus buchen Freitextkäufe gegen ein bestehendes
  Angebot zu 85–93 % (Kauf 16/18, Unterkunft 14/15, Verkauf 21/24). Ohne vorheriges Angebot gelingt fast nichts
  (Unterkunft 0/15, Verkauf 1/38). 57 von 72 angebotsbasierten Buchungen fallen genau einen Zug nach dem Angebot
  (Gutachten Spielerlebnis; der Korpus ist überwiegend simuliert). **Das Problem ist also nicht der Freitext, sondern
  der fehlende sichtbare Preis vor der Zustimmung.** Darauf baut die Empfehlung.

## 2 · Die empfohlene Zielarchitektur: sechs Regeln

### R1 · Eine Kasse

Jede Bewegung von Gold und Ware geht durch die vorhandenen A0-Funktionen `bookPurchase` und `bookSale` oder einen
einzigen Goldhelfer für Lohn, Gebühr und Direktzahlung. Heute wird Gold an 20 Stellen in 9 Dateien gebucht (R7).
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
bei offener Kaufentscheidung (`src/v4/counter.js:69-74`) entfällt.

### R3 · Der Preis kommt von der Engine, wo es eine Regel gibt

- **Engine bindend:** Ausrüstung (`gearRetailPrice` × Qualität), Tränke und Kanonangebote, Ankauf 75/50 %
  (ENT-486), eine kleine, vom Nutzer freigegebene Richtpreistabelle für Unterkunft, Mahlzeit und Grunddienste.
  Faktoren für Händler und Region sind Daten, keine Wortlisten.
- **Erzähler bindend:** Unikate und Sonderdienste ohne Regel (ENT-417). Ihr Preis wird einmal erfasst und gilt danach
  fest, bis der Erzähler neu bepreist (ENT-429). Eine schon angenommene Zeile bleibt geschützt.
- Das stille Überschreiben in `src/v4/world.js:5336-5372` wird zur sichtbaren Bindung: Der Erzähler bekommt den
  Engine-Preis **vor** der Erzählung, das Preisschild zeigt ihn.
- Kein Preisband als Schiedsrichter: Erzählte Ausrüstungspreise streuen zu stark (oben).

### R4 · Zustimmung im Spielerzug

- Zustimmung ist ein Klick, ein freier Satz mit Bezug auf eine gezeigte Zeile oder ein eigener Betrag.
- Der Planner liefert nur Zeilenbezug, Menge und Richtung, nie einen Preis.
- **Gebucht wird sofort im Spielerzug, wenn der Preis von der Engine gezeigt oder vom Spieler genannt wurde.** Sonst
  zeigt die Engine einen vorbefüllten Knopf „Kaufen · N Gold“ mit 0 Modellaufrufen. Einen Bestätigungszug in Textform
  gibt es nie.
- Die vorhandene A0-Satzzeichenregel bleibt: Ein reiner Fragesatz bucht nicht (`src/v4/trade.js:148`). Sie ist kein
  Wortmuster und schließt F19 als reine Preisfrage.
- Ein Betrag des Spielers bindet. Es wird nie zu einem anderen Betrag gebucht.
- Eine Blindgrenze für Kleinbeträge ohne gezeigten Preis ist eine Option nach dem Folgelauf, kein Startbestandteil
  ([08](08_NUTZERENTSCHEIDUNGEN.md) H12).

### R5 · Nach der Erzählung verlässt nichts den Spieler

Zielregel für Stufe 3. Nach der Erzählung bucht die Engine nur noch Zugänge zum Spieler: Gabe, Questlohn, Anteil.

- Bedingte Käufe, Gebote und erzählte Abschlüsse werden zu Zeilen, denen der Spieler zustimmt.
- Was der Erzähler als Übergabe oder Zahlung erzählt, ohne dass gebucht wurde, erscheint als **offene Position** mit
  Knopf (Bezahlen, Annehmen, Zurückgeben). Aus einer stillen Divergenz wird so eine sichtbare, ohne aus Prosa zu buchen.
- Belege: Bedingter Kauf nach der Erzählung 0/8 gegenüber `offer.accept` vorher 18/24 (R6 §5.3), X9 27 %, T88.

### R6 · Identität und Eigentum am Objekt

- Das Objekt erbt von der Zeile Warenklasse bzw. SKU, Profil (Qualität, Effekt, Herkunft) und Label. Der Name ist nur
  Anzeige. Wiederverkauf, Ankauf und Rückkauf lesen das Objekt, nie den Namen.
- `owner` ist ein im Fold abgeleitetes Feld. Die Sperre beim Nehmen greift nur, wenn der Spieler die Sache schon einmal
  besaß (`had_pc`) und der Eigentümer lebt. Verkaufte Ware ist damit geschützt (B03). Hinlegen, Übergaben und Beute von
  Toten bleiben frei (S0a, S0b, ENT-363, ENT-440).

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
| Feilschen | Gespräch; Preis bleibt fest (Startform) | Engine | – | 0 |
| Trinkgeld, Bestechung, Goldgeschenk an NSC | `pay` mit genau einer Goldzahl | Spieler | Spielerzug | 0 |
| Questlohn, Gildengebühr | wie heute | Engine-Regel | wie heute | 0 |
| Gabe NSC → Spieler | wie heute über den Gabepfad | – | Antwort | 0 |
| Fähre, Maut | Preis auf der Reiseoption, mit `go` gebucht | Engine-Tabelle | Spielerzug | 0 |
| Kombination | ein Korb je Gegenpartei, atomar, Verkauf vor Kauf | je Zeile | Spielerzug | 0 |
| Abbruch | ohne Zustimmung keine Buchung; Edit/Swipe heilt, weil die Buchung am Spielerdatensatz hängt | – | – | 0 |

## 5 · Was bewusst nicht empfohlen wird

- **Eine neue Handelsarchitektur unter Ruleset 3.** 202 Testdateien erben das Start-Ruleset
  (`src/v4/runtime.js:112-133` lässt nur Ruleset 2 zu). Die Stufen 0–2 brauchen keinen Ruleset-Wechsel, Stufe 3 nur
  einen Vertragsschnitt.
- **Den Prototyp `src/v5x` übernehmen.** Er bleibt auf dem Experimentierbranch. Übernommen werden seine Testfälle
  (F1–F25, S0a, S0b) und die Invariante „Kopf = Posten“, nicht sein Code.
- **Eine Engine-Ladenkasse ohne Erzählung (V5) und einen Kurzmodus ohne Extractor:** X8a.
- **Ein Preisband als Schiedsrichter (V3):** Streuung der erzählten Preise.
- **Weitere Wortlisten, Ausnahmeregeln oder Promptreparaturen** für einzelne Fälle. Das widerspricht dem Auftrag und war
  die Hauptquelle des Änderungsdrucks (R7, .300/.301).
- **Den reinen UI-Handel (Freitext bucht nie).** Er wäre am sichersten, nimmt aber natürliche Rollenspielmomente, die
  heute schon funktionieren. Er bleibt als vorab festgelegter Rückfall ([§7](#7--risiken-gates-und-rückfälle)).

## 6 · Abwägung gegen die Alternativen

| Kriterium | Status quo .301 | Synthese V1 (Prototyp) | Konsolidierung (Empfehlung) | nur UI bucht |
|---|---|---|---|---|
| Buchungszuverlässigkeit | Buchung korrekt, aber Divergenz und Nichtbuchung | weniger D, mehr N; Rest-P aus Planner | wie V1 ohne M3- und Sitz-Frust; Rest-P aus Planner bis zum Folgelauf | höchste |
| Sonderfälle | ~245 Wortmuster, drei Händlererkennungen | 13 Sonderlogik-Kategorien | etwa 5–6 Kategorien [E] (Gutachten Einfachheit) | am wenigsten |
| Modellaufrufe | Freitextkauf 3–7 | mehr als A0 (X5) | wie A0, Bestätigung als Knopf statt Zug | wie Tresen heute |
| Tokens | Handelsregeln 17–18 % von Planner- und Extractor-Prompt | Planner −0,9 bis −1,1k, Extractor −0,76k, Markt +452 | wie V1 nach Stufe 3, Erzähler nur Fokus-Händler [E] | ähnlich |
| Spielgefühl | Freitext oft ohne Wirkung, Zahlenwidersprüche | Bestätigungszüge | Preis sichtbar, Freitext bucht, Knopf statt Rückfrage | klickig |
| Migration | – | groß, Ruleset 3 | stufenweise, jede Stufe einzeln rückbaubar | mittel |
| Kanonkonflikte | – | ENT-430, ENT-439, W9, ENT-440 | ENT-439, ENT-430 nur in Stufe 3 | Kanon L354, ENT-481 |

## 7 · Risiken, Gates und Rückfälle

Offline nicht prüfbar ist die Treue der Modelle ([04](04_EXPERIMENTE.md)). Deshalb hängt Stufe 3 an einem bezahlten
Folgelauf mit gesondertem Auftrag (ENT-416). Die Schwellen werden vorab festgelegt, damit kein neuer Zyklus aus Prompt-
und Wortreparaturen entsteht:

| Messgröße im Folgelauf | Schwelle | Folge |
|---|---|---|
| Planner bindet Zeile, Menge und Richtung richtig | ≥ 95 % | Stufe 3 voll |
| | 90–95 % | Stufe 3 nur für gezeigte Preise |
| | < 90 % | **Rückfall:** Freitext bucht nicht, er erzeugt nur Knopf oder Quote (0 Aufrufe) |
| Frage als Kauf gebunden | > 1 % | zusätzliches Planner-Feld `ask` statt Wortregel |
| Erzähler nennt den Engine-Preis | ≥ 90 % | Erzähler bekommt die Zeilen des Fokus-Händlers |
| | < 90 % | Erzähler nennt keine Zahlen; nur das Preisschild zeigt sie |
| Gewerbe neuer Personen richtig erkannt | < 85 % | Händleridentität nur aus Weltdaten |
| Übergabe trotz NOT BOOKED (F18) | > 5 % | Händlerware mit Profil bleibt „unbezahlt“ beim Händler |
| P im neuen Arm gegenüber A0 | höher | Stopp |

Bleibende Risiken ohne Folgelauf:

- Rest-P aus der Wahl des Planners (falsche Zeile oder Menge) besteht in A0 genauso. In der Zielarchitektur steht es
  sofort in Quittung und Erzählung und lässt sich per Edit oder Swipe heilen.
- Die Gabe NSC→Spieler bleibt eine Buchung nach der Erzählung (F18, B03 F3+Move, in beiden Armen P).
- Das Preisschild kann den Erzählfluss stören. Ob Spieler es wahrnehmen, klärt nur ein natürlicher Test.

## 8 · Bezug zu Kanon und Entscheidungen

| Regel | Wirkung der Empfehlung |
|---|---|
| ENT-409/410 Engine bucht, Erzähler erzählt | umgesetzt und verschärft (R1, R5) |
| ENT-417 Erzähler bepreist kreative Ware und Dienste | bleibt für Unikate und Sonderdienste |
| ENT-429 Preise dürfen sich ändern, angenommener Preis geschützt | bleibt; Neubepreisung ersetzt die Zeile |
| ENT-430 „keine neue Handelsarchitektur“ | Stufen 0–2 sind Konsolidierung; Stufe 3 ersetzt die Wort-Zustimmung und braucht eine ausdrückliche Entscheidung |
| ENT-439 Listenpreis nur Orientierung | **ändert sich** für Ware mit Profil (H6) |
| ENT-354/360/361 Angebot ≠ Zustimmung, keine Doppelbuchung | bleibt; Zustimmung nur über Zeilenbezug |
| ENT-363 Tote halten nichts, ENT-440 Hinlegen | gewahrt durch die enge Eigentumsregel |
| ENT-438 `stock: ample` | umgesetzt |
| ENT-481/486 Routinehandel, Ankauf 75/50 %, Nachschub | umgesetzt; Ankaufsfenster auch für Freitext |
| W9 Siedlungen erzeugen keine NSC, Waren oder Preise | gewahrt (kein Sitz aus Siedlungsinhalt); Atlas-Läden nur nach eigener Entscheidung (H19) |
| Kanon L354 Handel bleibt erzählter Zug | berührt durch die lokale Quittung bei reinem Klick (H14) |
| ENT-23 kein Lager, keine Bank, kein Kredit | gewahrt |

## 9 · Bezug zum gemeinsamen Fachplan (ENT-498)

ENT-498 fragt für Handel und Beute: Wie bleiben Profil, Preis, Eigentum und einmalige Funde bei Nachlieferung,
Übergabe und Wiederverkauf erhalten? Für die Herstellung: Wann wird die Variante verbindlich, wie werden Material,
Zahlung, Dauer und Übergabe gebucht?

Die Regeln R1–R6 beantworten den Handelsteil ohne neuen Buchungsweg:

- **Profil und Einmaligkeit** hängen am Objekt (R6). Nachlieferung erzeugt neue Objekte mit Tabellenprofil, nie ein
  Unikat und nie zum alten Erzählerpreis.
- **Eigentum** entsteht durch Übergabe oder Buchung (R6).
- **Wiederverkauf** liest Profil und Kaufpreis des Objekts.
- **Auftragsarbeit** (ENT-497) ist eine Zeilenart im selben Buch. Die Variante bindet mit der Zahlung im Spielerzug. Das
  Objekt entsteht beim Handwerker mit Eigentümer Spieler und einem Fertigstellungstermin. Die Abholung ist eine Übergabe
  ohne Gold. Material in Verwahrung bleibt Eigentum des Spielers.

Diese Leitplanken sind Vorschläge für den gemeinsamen Fachplan, keine Mechanikfestlegung ([08](08_NUTZERENTSCHEIDUNGEN.md) H21).
