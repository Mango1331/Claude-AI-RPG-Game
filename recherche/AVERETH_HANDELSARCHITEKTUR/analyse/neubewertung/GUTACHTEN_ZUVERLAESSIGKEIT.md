
## lens
Buchungszuverlässigkeit (P Fehlbuchung, D stille Divergenz, N Nichtbuchung/Frust), Fehlermodell günstiger Modelle (GLM-5.3-Flash low in Planner/Erzähler/Extractor) und Kanontreue; dazu die kritische Prüfung „Buchung vor der Erzählung“ gegen „Buchung nach der Erzählung“. Eigene Gegenproben offline im Scratchpad ([Notizen]/reassess/): A0-Arm für F12 und F20 (a0_f12_f20.mjs, dbg.mjs), enge Eigentumsregel in einer Kopie der Engine (reassess/eng, domain.narrow1.js, x0_narrow_owner.json). Keine Modell- oder Netzaufrufe, keine Änderung an experiment/trade-architecture:avereth-engine oder main, keine Git-Operationen.

## verdict_on_synthesis
ÄNDERN, nicht verwerfen. Der Kern der Synthese ist belegt. Verworfen werden müssen das Freigabekriterium, mehrere Zusatzteile und die Big-Bang-Einführung.

1. BEHALTEN (belegt):
- eine Projektion als einziges Angebotsbuch, Zustimmung über einen Zeilenbezug, Engine-Preis für profilierte Ware, atomarer Korb je Gegenpartei, BOOKED/NOT BOOKED an den Erzähler, typisierte Fakten.
- Belege: X1 erreicht in allen 8 Originalfällen in der guten Fassung K ohne Prosa-Regex (ERGEBNISSE §3). X6: 765 Zeilen ersetzen 2.004. X7: Median 1,29 ms.
- Der Prototyp schließt drei P-Typen, die A0 hat:
  - F1: L14, „one sliver ohne Betrag“ bucht in A0 48 statt der erzählten 10 (fault_matrix).
  - F6: S5, A0 bucht 48 bei gesagten 30.
  - F20: eigene A0-Probe, Spieler sagt 40, Planner setzt max_gold 46 ohne price_evidence, A0 bucht −46.

2. VERWERFEN: „0 P über jede Fehlausgabe“ als Freigaberegel (§6.d X3). Diese Regel kann offline keine Architektur erfüllen, die Freitext in einem Zug ohne Bestätigung bucht, A0 eingeschlossen:
- F11, F18 und F19 mit Preis sind laut adversarial_matrix in A0 ebenfalls P.
- F12 ist in A0 P (eigene Probe: Los 10 Fackeln, „Two torches“, Planner qty 4, A0 bucht −4).
- F20 ist in A0 P (siehe oben).
- Prototypspezifisch sind nur zwei P:
  - F19 als reine Preisfrage: Die eine A0-Satzzeichenregel auf dem Spielerzitat (trade.js:148 `/^\s*[^.!?;]+\?\s*$/`) fiel weg. Das ist kein Wortmuster auf Prosa und ist behebbar.
  - F25: Er entsteht nur durch den neuen Vorschlagsmechanismus.
- Fazit: Das X3-„Stopp“ zeigt nicht, dass V1 schlechter ist als A0. Es zeigt, dass Rest-P durch Vertrauen in den Planner strukturell bleibt. Er muss begrenzt, sichtbar und korrigierbar sein, nicht unmöglich.

3. ÄNDERN M3 („vom Erzähler genannter Preis gilt als ungesehen“):
- M3 ist die Hauptursache für den X2-Stopp und für X5. Aufrufe/Spielerzüge/Bestätigungszüge: S1-Freitext 9/3/1, L14 9/3/1, T88 9/3/1 (MESSUNG X5).
- Ersatz: „gesehen“ heißt, die Engine hat den Preis gezeigt (Tresen, Preisschild-Systemzeile, Quote, Quittung).
- consent.js führt dafür schon das Set `seen`. Messwerte mit sichtbarem Preis: S1 am Tresen 3/1/0, T88 am Tresen 5/2/0.

4. ÄNDERN Stufe 0 (Eigentum aus jeder Entstehung in der Hand):
- Stufe 0 sperrt das Hinlegen (S0a) und widerspricht ENT-440 sowie Kanon L197–199.
- Eigene Probe mit enger Regel (Eigentum entsteht durch Übergabe an eine Person; bei Entstehung nur für pc):
  - B03-Rückholung bleibt N (geschützt). S0a und S0b werden K.
  - b03, b07, i265 und t88_l61: 29/29.
  - tests/v5x: 141/144. Die 3 Fehler sind die Assertions der breiten Regel.

5. STREICHEN:
- Gewerbesitz aus dem Siedlungsinhalt (U6): verletzt W9 (Kanon L134/138/309), F21 teilt Fenster und Bestand, L77 braucht trotzdem 2 Züge.
- Vorschlag mit Buchung nach der NSC-Antwort: X9 ordnet streng nur 27 % zu, F25 bleibt P.
- Kurzmodus: X8a 22,7 %.
- Ruleset-3-Big-Bang: J3, 202 Testdateien erben das Start-Ruleset.
- Kostenargument: entfällt, ist aber für die Wartezeit ohnehin nachrangig, siehe performance.

6. PRÄZISIEREN „Buchung vor der Erzählung“:
- A0 bucht offene Angebote schon heute im Spielerrecord. Im F11-A0-Arm ändert sich das Gold bereits bei `a.say`, vor jeder Antwort.
- Belegt und neu ist zweierlei: Die Zeile existiert und ist sichtbar, bevor der Spieler schreibt. Und keine Abbuchung hängt an der Antwort desselben Zuges.
- Belege: .183 bedingter Kauf nach der Erzählung 0/8 gegenüber offer.accept 18/24 (r6 §5.3); X9 27 %; T88.
- „Nach der Erzählung“ hat einen echten Vorteil, den die Synthese unterschätzt: Vom Erzähler geführte Abschlüsse bleiben stimmig. S5 F10 ergibt in A0 K, im Prototyp D. Das löst man mit sichtbaren offenen Positionen, nicht mit Buchungen.

7. RAHMEN: als Konsolidierung in A0 in Stufen (V4-Rahmen mit V1-Regeln), nicht als neue Architektur unter RS3.
- Damit schrumpft der Konflikt mit ENT-430 auf wenige ausdrückliche Entscheidungen: U2/ENT-439, U7, U9, U14.
- Das folgt dem Muster der Kampfforschung: kleines Modul, Standard unverändert bis zum Naturtest (Kampf-README, Empfehlung).

## target_architecture
„Ein Buch, sichtbare Preise, Abbuchung nur auf Zustimmung im Spielerrecord“: Konsolidierung von A0 mit V1-Regeln.

BAUSTEINE
- B1 Angebotsbuch als reine Projektion. Es vereint A0 `s.offers`, die Engine-Fenster und das Ankaufsfenster (heute `counterQuotes`, nur UI, R8 §1.4), erfasste Erzählerzeilen und Quoten.
  - Kurz-ID je Zeile, deterministisch je (Verkäufer, Tag). Kein Lager (ENT-23/417).
  - Alltagsware `stock: ample` (ENT-438), Einzelstücke 1.
- B2 Zustimmung (`resolveTradeCommand`): Zeilenbezug (ID, Kurz-ID, SKU oder exaktes Label) mit Menge und Richtung ergibt book, quote, clarify oder refuse. Vier Bremsen, keine Wortlisten:
  - Blindgrenze min(5 Gold, 10 % der Börse), nur für Preise, die die Engine nicht gezeigt hat, in beide Richtungen.
  - Spielerbetrags-Wächter: Nennt der Spieler einen Betrag, bucht nichts zu einem anderen (`goldEvidence` nur auf dem Spielertext).
  - Fragesatz-Bremse: Endet der zitierte Spielersatz mit „?“, bucht er höchstens bis zur Blindgrenze, sonst Quote.
  - `max_gold`.
- B3 Abrechnung `settleBasket` über die vorhandenen `bookPurchase`/`bookSale`, atomar je Gegenpartei, Verkauf vor Kauf. Kopf = Posten wird Invariante in mechanical_invariants.
- B4 Erfassung im Antwortrecord. Sie bucht nie, sie legt nur Zeilen an:
  - neue Erzählerzeilen für Ungeregeltes (Art, Warenklasse, Gold, Label; Goldliteral in der Prosa als Bremse);
  - Labels für Fensterzeilen;
  - Gewerbe-Enum `person.trade` einmal beim Erstkontakt, mit Begründung korrigierbar;
  - Gegenangebote des NSC als neue Zeile, die die alte ersetzt (ENT-429).
- B5 Sichtbarkeit:
  - Preisschild-Systemzeile der Engine unter der Antwort für erwähnte oder neu erfasste Zeilen (A0 hat dafür `offerCard`, display.js:357-368).
  - Quittung mit Posten.
  - Offene Positionen mit Knopf für alles, was erzählt, aber nicht gebucht ist (A0 erkennt es heute als `overreach.noted`).
  - NOT BOOKED mit Grund.
- B6 Eigentum im Fold:
  - `owner` entsteht nur durch Übergabe an eine Person bzw. eine Buchung; bei Entstehung nur für pc. Die Gruppe ist ausgenommen.
  - TAKE fremden Eigentums lebender Eigentümer wird Rückkaufquote.
  - Händlerware mit Engine-Profil (Gear, Tränke), die der Erzähler ohne Buchung übergibt, bleibt Eigentum des Händlers: „unbezahlt“, mit den Knöpfen Bezahlen und Zurückgeben.

ROLLEN
- Spieler: klickt oder schreibt frei. Zustimmung ist ein Satz mit Bezug auf eine gezeigte Zeile oder ein Klick; eigene Beträge binden.
- UI: Tresen, Preisschilder, offene Positionen und Quittung lesen dasselbe Buch. Ein Klick ist ein Spielerzug ohne Modell (heutiger Tresenpfad, 0 Aufrufe).
- Planner: übersetzt Freitext in `trade`/`ask`/`pay`/`give`/`take`/`go` mit Zeilenbezug und Menge. Er nennt nie selbst einen Preis; es gibt keine WANTS mehr.
- Engine: Projektion, Bindung, Bremsen, Buchung, Eigentum, Invarianten; optional ein Feilschwurf.
- Erzähler: Stimme, Szene, Labels, Unikate und Sonderdienste mit eigenem Preis. Er spricht TRADE HERE NOW (nur der Händler im Fokus) und BOOKED/NOT BOOKED und bucht nie.
- Extractor: Gewerbe, Labels, Erfassung, Gaben NSC→PC, Meldung von Überschreitungen. Keine bid- oder offer-Deltas für Fensterware.

BUCHUNGSZEITPUNKTE
1. Spielerrecord vor der Erzählung: jede Abbuchung von Gold oder Ware des Spielers, nur auf Zeilen, die vor seiner Nachricht im Buch standen. Auch der Klick auf eine offene Position bucht hier.
2. Antwortrecord: nur Zugänge zum Spieler, also Münzgabe mit Literal (wie `giftFree`), Objektgabe sowie Questlohn und Anteil nach Engine-Regel.
- Invariante: Nach der Erzählung verlässt nichts den Spieler. Zwang (`coerce`, Strafe, Raub) bleibt ein eigener Regelpfad.

PREISAUTORITÄT
- Engine für Ware mit Profil: Gear, Tränke, Kanon, Ankauf 75/50 % (ENT-486), kleine Dienst-Tabelle (falls U3). Ohne Band.
- Erzähler für Ungeregeltes, ab Erfassung bindend, bis er neu bepreist (ENT-429).
- Feilschen wirkt nur über eine erfasste Gegenzeile oder optional über den Wurf.

IDENTITÄT
- Das Objekt erbt von der Zeile `sku`, Profil (Qualität, Effekt), Warenklasse, Label und Herkunft. Der Name ist nur Anzeige.
- Wiederverkauf, SUPPLY und Rückkauf lesen das Objekt, nie den Namen.

## elements
- {"element": "Ein Angebotsbuch als Projektion (s.offers + Engine-Fenster/Ankauf + erfasste Zeilen), gelesen von UI, Planner und Erzähler", "status": "belegt_sofort", "evidence": "Heute sieht nur die UI counterQuotes, Erzähler und Planner sehen sie nicht (R8 §1.4, W9). Daraus folgen T88 (123 gegen erzählt 37/39/42) und L61 (4 gegen 7). market.js 180 Zeilen; V4 Stufe K 1.141/1.142 [synthese §2.10]; X7 1,29/1,91 ms.", "gate": "keins für die Projektion; Sichtbarkeit beim Erzähler siehe X-live-2"}
- {"element": "Engine-Preis bindend für profilierte Ware, ohne Band (U2)", "status": "bedingt", "evidence": "A0 bindet reguläres F-Gear schon heute (world.js:5362 gearRetailPrice; der zweite Preis wird nur bei revised zum Gegenangebot). ENT-439 ist damit im Code faktisch übersteuert. Ein Band würde ständig greifen: Ausrüstung liegt nur zu 47 % in ×0,5–2, nur zu 27 % in ×0,6–1,6 (korpus.md, Preisstreuung).", "gate": "Nutzerentscheidung U2 (ENT-439 anpassen, Kanon L149)"}
- {"element": "Abbuchung nur im Spielerrecord; nach der Erzählung nur Zugänge zum PC", "status": "bedingt", "evidence": "Payment .183: bedingter Kauf nach der Erzählung 0/8, offer.accept vorher 18/24 (r6 §5.3). X9: Zuordnung streng 27 %. F25 P. A0 bucht offene Angebote bereits vor der Erzählung (F11-A0-Arm). Nach der Erzählung buchen heute world.js:5475-5518 (priced_within) und bid (5690ff).", "gate": "U14; X-live-1 (Planner-Treue), weil bedingte Käufe dann über die Zeile laufen"}
- {"element": "„Gesehen“ = von der Engine gezeigt (Preisschild, Tresen, Quote) statt M3", "status": "bedingt", "evidence": "M3 verursacht die Bestätigungszüge in S1, L14 und T88 (jeweils 9/3/1, MESSUNG X5 Ursache 1). consent.js known() kennt `seen`. Mit gezeigtem Preis: S1 3/1/0, T88 5/2/0. A0 rendert Angebotskarten als Systemzeilen (display.js:357-368).", "gate": "offline umsetzbar; ob Spieler das Preisschild wahrnehmen, klärt X-live-4"}
- {"element": "Blindgrenze min(5 G, 10 %) für Ungesehenes, in beide Richtungen", "status": "belegt_sofort", "evidence": "F13: P→N (K4). Sie begrenzt Rest-P aus Planner-Fehlern (F11/F12 nur bis 5 Gold). Kosten: Quote nur bei ungesehenem Preis.", "gate": "U7"}
- {"element": "Spielerbetrags-Wächter (Literal nur auf dem Spielertext)", "status": "belegt_sofort", "evidence": "v5x mit Wächter: F6 N (S5, L61), F20 N. A0: S5 F6 P (48 statt 30); eigene Probe F20 P (−46 bei gesagten 40, ohne price_evidence; a0_f12_f20.mjs). Frust: F15 „pay 2“ wird N bei zwei Zahlen im Text.", "gate": "keins; die Regel ist portierbar nach A0 (Stufe 1)"}
- {"element": "Fragesatz-Bremse (Satzzeichen, kein Wortmuster)", "status": "bedingt", "evidence": "A0 trade.js:148 fängt die reine Preisfrage (F19 A0 N). Zweisätzige Fragen mit Preis sind in beiden Armen P (adversarial_matrix). Vorschlag: endet der Satz mit „?“, bucht er höchstens bis zur Blindgrenze. Kosten: eine höfliche teure Bitte („Could I buy the sword?“) wird Quote mit Knopf.", "gate": "offline prüfbar; Rate durch X-live-1 (ask vs trade)"}
- {"element": "Enges Eigentum (Übergabe an eine Person, bei Entstehung nur pc) statt Stufe 0", "status": "belegt_sofort", "evidence": "Eigene Probe in der Kopie: B03-Rückholung bleibt N; S0a K; S0b K; b03/b07/i265/t88_l61 29/29; tests/v5x 141/144, die 3 Fehler sind Assertions der breiten Regel. Volle Suite `current`: 5.030 Tests, 37 Fehler gegen 19. Die 18 zusätzlichen sind UI-, Browser- und Asset-Tests, weil style.css und Bühnenassets nicht kopiert wurden; kein Handels- oder Eigentumstest kam neu hinzu.", "gate": "U9; im Produkt erneut mit vollem Baum zu messen"}
- {"element": "Eigentum nur durch Buchungsmarker (strenge Variante)", "status": "offen", "evidence": "Eigene Probe: Auf Replays fällt der B03-Schutz weg, weil die aufgezeichneten Sale-Events keinen Marker tragen. Brauchbar nur für neue Kampagnen (V7 erlaubt das); nötig für Verwahrung beim Handwerker (ENT-497).", "gate": "ENT-498-Fachplan"}
- {"element": "Warenklasse/sku am Objekt aus der Zeile (B07)", "status": "belegt_sofort", "evidence": "X1 B07 K in beiden Fassungen (fault_matrix); synthese §2.10 (V2 E3 7/7). AP-02 wirkt heute nur für neue Verträge (R8 §1.8).", "gate": "keins"}
- {"element": "Gewerbe-Enum beim Erstkontakt statt Rollen-Regex (ROLE_TRADES/shopKind/GEAR_WORDS)", "status": "bedingt", "evidence": "Drei Händlererkennungen mit eigenen Wortlisten (R8 §4.2). F7: 4 N nur im Prototyp; F22 mit K10 korrigierbar (+1 Zug).", "gate": "X-live-3 (Extractor ≥ 90 %)"}
- {"element": "Gewerbesitz aus dem Siedlungsinhalt (U6)", "status": "verworfen", "evidence": "W9 (Kanon L134/138/309); F21 teilte Fenster und Bestand (ENT-23/438); L77 bleibt am neuen Ort bei 2 Zügen (X1).", "gate": "–"}
- {"element": "BOOKED/NOT BOOKED/OFFEN-Block an den Erzähler", "status": "bedingt", "evidence": "Offline nicht bewertbar: 55 von 87 narratorOut sind der Platzhalter 'x' (ERGEBNISSE §6). F18 zeigt, dass ein Erzähler, der den Block übergeht, P bzw. D erzeugt.", "gate": "X-live-2 (Übergabe trotz NOT BOOKED ≤ 5 %)"}
- {"element": "Offene Positionen statt stiller Divergenz (erzählt, nicht gebucht → Knopf)", "status": "offen", "evidence": "Die D-Fälle beider Arme sind Erzählung ohne Buchung: L77 F5, S1 F5, S5 F10, T88 F1. A0 erkennt einen Teil als overreach.noted (r5 §4: L77). Damit würde aus D ein sichtbares N mit 0 Modellaufrufen. Noch nicht gebaut.", "gate": "U15; offline baubar und prüfbar"}
- {"element": "Korb je Gegenpartei atomar, Verkauf vor Kauf", "status": "belegt_sofort", "evidence": "S10 in 1 Zug, 3 Aufrufe (fault_matrix, MESSUNG X5). Kombinationen 5–12 % der Buchungen (korpus.md).", "gate": "keins"}
- {"element": "Feilschwurf je (Seed, Händler, Ware, Tag)", "status": "offen", "evidence": "X8c n=8 trägt keine Aussage, bewusstes Nachfeilschen 0/5. F24: Die Grenze ist per Edit-Bisektion auffindbar. S5 F10 ergibt D. Spannung zu ENT-429. Konsistent mit dem Kampfmuster „Engine löst auf, Erzähler spricht“.", "gate": "U4; Live-Probe des Spielgefühls"}
- {"element": "Vorschlag mit Buchung nach NSC-Antwort (propose/accepted)", "status": "verworfen", "evidence": "X9 streng 3/11 = 27,3 %; F25 mit konsistent falschem `by` ergibt P; F16.", "gate": "–"}
- {"element": "Kurzmodus ohne Extractor (V5)", "status": "verworfen", "evidence": "X8a 22,7 % (händisch „echt“ 10,9 %).", "gate": "–"}
- {"element": "Direktzahlung `pay` bei einziger Goldzahl im Spielertext", "status": "bedingt", "evidence": "K5: F15 P→N; Rest „pay 2“ wird Frust. Freie Zahlung ist mit 2,5 % der Handelsbuchungen selten (korpus.md).", "gate": "U5"}
- {"element": "Gabe NSC→PC: Münze mit Literal (giftFree), Händlerware mit Profilprüfung „unbezahlt“", "status": "bedingt", "evidence": "F18 und B03 F3+Move sind P in beiden Armen (adversarial_matrix, fault_matrix). Die Profilprüfung deckt nur Gear und Tränke (KRITIK §8 grundsätzlich 4).", "gate": "U18; Rate in X-live-2/3"}
- {"element": "Rückgabe zum Kaufpreis (Storno ohne Modell)", "status": "offen", "evidence": "Einen Storno-Typ gibt es nicht (R8 §4.9). Die Rückgabe würde Rest-P aus F11, F12 und F19 billig korrigierbar machen. Missbrauchsrisiko: kaufen, benutzen, zurückgeben.", "gate": "U17"}
- {"element": "Ruleset 3 / Gesamtumbau", "status": "verworfen", "evidence": "J3: 202 Testdateien erben das Start-Ruleset (synthese U10). ENT-430. Die Kampfforschung zeigt den inkrementellen Weg.", "gate": "–"}
- {"element": "Absolutes 0-P-Kriterium offline als Freigaberegel", "status": "verworfen", "evidence": "A0 ist P bei F11, F18, F19 mit Preis (Matrix), F12 und F20 (eigene Proben). Kanon §13.10 verlangt 0 P in der natürlichen Abnahme. Das ist der richtige Ort für das Kriterium.", "gate": "U13"}

## user_decisions
- {"id": "U1 (ändern)", "question": "Welche Zielrichtung empfiehlt der Bericht?", "options": "A) neue Architektur nach der Synthese, gestuft unter RS3 · B) Konsolidierung in A0 mit V1-Regeln, Stufen 1–3 mit eigenem Gate je Stufe, ohne RS3 · C) Status quo plus Einzelfixes", "recommendation": "B", "reason": "Die X3- und X5-Stopps sprechen gegen das Freigabekriterium und gegen M3 bzw. den Sitz, nicht gegen den Kern. A0 hat dieselben P-Typen (F11, F12, F18, F19, F20). B verringert den ENT-430-Konflikt und folgt dem Kampfmuster. C lässt die Preisdivergenz (L14, T88, L61), B03 und B07 offen."}
- {"id": "U2 (behalten, präzisiert)", "question": "Ist der Engine-Preis für profilierte Ware bindend?", "options": "A) Engine bindend für Gear, Tränke, Kanon und Ankauf, ohne Band; der Erzähler preist Ungeregeltes · B) Listenpreis nur Orientierung (ENT-439) · C) Engine bepreist alles", "recommendation": "A, ENT-439 ausdrücklich anpassen", "reason": "A0 übersteuert F-Gear bereits still (world.js:5362). A macht das ehrlich und sichtbar. Ein Band würde bei Ausrüstung ständig greifen (47 % in ×0,5–2)."}
- {"id": "U3 (behalten)", "question": "Gibt es eine kleine freigegebene Tabelle für Grunddienste und Grundwaren?", "options": "A) Tabelle mit etwa 15–25 Einträgen (Unterkunft, Mahlzeit, Bad, Seil, Fackel, Ration) · B) erzählt, einmal erfasst, Zustimmung per Klick oder Satz", "recommendation": "A, klein und vom Nutzer gesetzt", "reason": "Unterkunft, Mahlzeit und Dienst sind 44 % der Handelsbuchungen ohne Quest und Gilde (21+9+14 %). Mahlzeiten liegen zu 100 % im Band ×0,5–2. Nur so geht L77 an einem bekannten Ort in 1 Zug."}
- {"id": "U4 (ändern)", "question": "Wie läuft Feilschen?", "options": "A) Engine-Wurf, der Erzähler spricht das Ergebnis · B) Gespräch; das Ergebnis wird als Gegenzeile erfasst und per Klick oder Folgesatz angenommen · C) wie heute mit Buchung nach der Erzählung", "recommendation": "B als Vorgabe in Stufe 3, A als spätere Option nach einer Live-Probe", "reason": "B erzeugt weder P noch D und kostet einen Klick. A hat D bei S5 F10 und Bisektion bei F24 und braucht ENT-429-Klärung. C hat die .183-Schwäche (0/8)."}
- {"id": "U5 (behalten)", "question": "Direktzahlung statt Zahlungskarte?", "options": "A) `pay` sofort, wenn der Betrag die einzige Goldzahl im Spielertext ist; sonst Rückfrage oder Karte · B) Karte immer", "recommendation": "A", "reason": "K5 schließt F15 (P→N). Freie Zahlungen sind selten (2,5 %). ENT-425 („Planner-Betrag genügt“ verworfen) bleibt gewahrt."}
- {"id": "U6 (streichen)", "question": "Gewerbesitz aus dem Siedlungsinhalt?", "options": "A) Sitz erzeugt ein Fenster vor jedem NSC · B) Fenster erst mit anwesendem NSC und typisiertem Gewerbe", "recommendation": "B", "reason": "A verletzt W9, F21 teilt Bestände, und L77 bleibt trotzdem bei 2 Zügen. Der Erstkontakt kostet in B natürlicherweise den Fragezug."}
- {"id": "U7 (ändern)", "question": "Wann bucht eine Zustimmung ohne Rückfrage?", "options": "A) wie die Synthese mit M3 (erzählter Preis gilt als ungesehen) · B) gesehen heißt von der Engine gezeigt (Tresen, Preisschild, Quote, Quittung); Blindgrenze nur für Ungesehenes; ein Fragesatz bucht höchstens bis zur Blindgrenze · C) jede Zustimmung per Klick", "recommendation": "B", "reason": "B beseitigt die M3-Bestätigungszüge (S1, L14, T88: 9/3/1) und hält A2 bzw. Kanon L91 ein. ENT-456 („Preis allein ist nie Zustimmung“) wird durch die Fragesatz-Bremse gestützt."}
- {"id": "U8 (streichen)", "question": "Kurzmodus ohne Extractor?", "options": "A) volle Erzählung · B) Kurzmodus", "recommendation": "A, Frage schließen", "reason": "X8a 22,7 %, ENT-481."}
- {"id": "U9 (ändern)", "question": "Wie wird Eigentum eingeführt?", "options": "A) Stufe 0 breit (Eigentum aus jeder Entstehung in einer Hand) · B) eng: durch Übergabe an eine Person bzw. Buchung, bei Entstehung nur pc; Tote halten nichts zurück · C) erst später", "recommendation": "B, ungegatet in Stufe 1", "reason": "Eigene Probe: B03 bleibt geschützt, S0a und S0b werden K. A verletzt ENT-440 und Kanon L197–199 (S0a)."}
- {"id": "U10 (streichen)", "question": "Harness auf RS2 pinnen, neue Suiten für RS3?", "options": "A) ja · B) entfällt bei U1-B", "recommendation": "B", "reason": "Ohne Ruleset-Wechsel nicht nötig. Bei U1-A gilt die Synthese."}
- {"id": "U11 (behalten, außerhalb des Kerns)", "question": "Dienstwirkungen (Fährticket an go gekoppelt, Mahlzeit)?", "options": "A) Fährticket jetzt, Mahlzeit später · B) zurückstellen", "recommendation": "A, aber als eigener Inhaltsschritt nach Stufe 2", "reason": "R8 §4.5: Die Zahlung ist nicht an die Reise gekoppelt. Für die Buchungsarchitektur ist das irrelevant."}
- {"id": "U12 (behalten)", "question": "Alltagsware stock: ample (ENT-438)?", "options": "A) ja · B) erzählte Losgröße wie heute", "recommendation": "A", "reason": "Heute ist der Bestand die erzählte Losgröße (R8 §4.2)."}
- {"id": "U13 (neu)", "question": "Welches Abnahmekriterium gilt für Buchungszuverlässigkeit?", "options": "A) 0 P offline über jede geskriptete Fehlausgabe · B) relativ und sichtbar: je gemeinsamem Fehlertyp P ≤ A0; 0 stille P oder D, jede Fehlbuchung steht in Quittung und Erzählerblock; Abbuchungs-P bei Ungesehenem nur bis zur Blindgrenze; die absolute 0-P-Prüfung in der natürlichen Abnahme (§13.10) mit X-live-Schwellen", "recommendation": "B", "reason": "A ist für jede Einzugsarchitektur unerfüllbar (A0 auch P bei F11, F12, F18, F19, F20). ENT-430 akzeptiert Vertrauen in den Planner ausdrücklich."}
- {"id": "U14 (neu)", "question": "Gilt die Invariante „Nach der Erzählung verlässt nichts den Spieler“?", "options": "A) ja: bedingte Käufe, Gebote und Abschlüsse werden Zeilen und brauchen Zustimmung im Spielerrecord · B) nein: priced_within und bid nach der Erzählung bleiben", "recommendation": "A, nach X-live-1", "reason": ".183 0/8; X9 27 %. Mit Fenstern ist der Preis vorher bekannt, und bedingte Käufe lösen sofort auf."}
- {"id": "U15 (neu)", "question": "Was passiert mit erzählten, aber ungebuchten Übergaben und Zahlungen?", "options": "A) offene Position mit Knopf (Bezahlen, Annehmen, Zurückgeben), 0 Modellaufrufe · B) wie heute overreach, nur intern vermerkt", "recommendation": "A", "reason": "Das macht D (L77, S1 F5, S5 F10, T88) sichtbar, ohne aus Prosa zu buchen."}
- {"id": "U16 (neu)", "question": "Vorschläge mit Buchung nach NSC-Antwort?", "options": "A) streichen; die NSC-Antwort wird erfasste Zeile, der Spieler stimmt zu · B) behalten mit Pflichtfeld `by`", "recommendation": "A", "reason": "X9 27 %, F25 bleibt P mit konsistent falschem `by`."}
- {"id": "U17 (neu)", "question": "Rückgabe als Korrektur von Planner-Fehlbuchungen?", "options": "A) Rückgabe zum Kaufpreis beim selben Händler, solange unbenutzt und vor Ortswechsel oder Zeitfortschritt · B) keine; Korrektur nur per Edit (kostet eine neue Erzählung) · C) nur Ankauf 50 % (ENT-486)", "recommendation": "A", "reason": "Rest-P aus F11, F12 und F19 wird ohne Modellaufruf korrigierbar, wie der Rückkauf in klassischen RPGs. Die Bedingung „unbenutzt“ begrenzt Missbrauch."}
- {"id": "U18 (neu)", "question": "Was gilt, wenn der Erzähler trotz NOT BOOKED Händlerware übergibt (F18)?", "options": "A) Händlerware mit Engine-Profil bleibt Eigentum des Händlers, „unbezahlt“ mit Bezahlen oder Zurückgeben · B) Gabe wie heute (P) · C) Übergabe verwerfen (D)", "recommendation": "A", "reason": "Das schließt F18 für wertvolle Ware typisiert ohne Prosa-Regex. Bei billiger Ware ohne Profil bleibt ein kleiner Rest-P."}
- {"id": "U19 (neu)", "question": "Bucht Freitext sofort, oder ist er ein Schalter abhängig von der Planner-Treue?", "options": "A) Freitext bucht gesehene Zeilen sofort · B) Freitext erzeugt nur Quote oder offene Position, gebucht wird am Tresen bzw. per Klick", "recommendation": "A als Ziel; B als vorab festgelegter Rückfall, wenn X-live-1 mehr als 5 % buchungswirksame Fehlbindungen zeigt", "reason": "Die Nutzerforderung lautet: keine Bestätigung bei einfachem Kauf. Ob das trägt, entscheidet allein die Treue des Planners."}
- {"id": "U20 (neu)", "question": "Bezahlter Folgelauf X-live (ENT-416)?", "options": "A) freigeben im Umfang des xlive_plan, Budget etwa 3 USD · B) zurückstellen und Stufe 1 bis 2 ohne Live-Beleg bauen", "recommendation": "A vor Stufe 3", "reason": "Die Rate von F11, F12, F19, F18 und F7 ist offline nicht bestimmbar (ERGEBNISSE §8)."}
- {"id": "U21 (neu, ENT-498)", "question": "Werden Identitätsregeln für Ausrüstung, Handwerk und Wiederverkauf jetzt festgehalten?", "options": "A) Invariante jetzt festhalten: Das Objekt trägt Identität (sku, Profil, Qualität, Effekt, Herkunft, Unikat); Fenster entstehen nur aus Inhalt; Nachlieferung nie zum alten Erzählerpreis; Auftragsarbeit als Zeile, deren Variante mit der Zahlung bindet; das Objekt liegt beim Handwerker (Eigentümer pc, ready_at); Material in Verwahrung bleibt pc · B) alles erst im gemeinsamen Fachplan", "recommendation": "A als Leitplanke, Mechanik im ENT-498-Fachplan", "reason": "Das beantwortet die offenen Handelsfragen aus 08_GEGENREVIEW Tabelle „Handel und Beute“ und „Herstellung“ ohne neuen Buchungspfad."}

## stages
- {"name": "Stufe 1 · Sicherheit ohne Umbau (A0, ungegatet)", "content": "- enges Eigentum (U9)\n- Warenklasse/sku am Objekt aus der Zeile (B07)\n- Spielerbetrags-Wächter (F6/F20)\n- Fragesatz-Bremse (F19)\n- Kopf = Posten als Invariante in mechanical_invariants\n- NOT-BOOKED-Grund an den Erzähler bei gescheiterten Handelsbefehlen", "gate": "- `current`: Fehlermenge = Basis\n- Offline-Fälle B03, S0a, S0b, B07, S5 F6, F20, F19 im A0-Arm grün\n- Nutzerentscheidung nur U9", "removable": "- breite Stufe-0-Regel (domain.js:234)\n- Namensabgleich `wareOnSale` (trade.js:527-557, ≈ 30 Zeilen) nach sku/owner\n- `keepsLong`/`useOf`-Namensregex (items.js:76-95, 620-637, ≈ 40 Zeilen) nach goods am Objekt\n- AP-05-Wortliste `TERM_BIND`/`TERM_WORK` (world.js:107-116), wenn B07 über goods läuft\n- Summe ≈ 80–130 Zeilen, ≈ 10–15 Regex [E]", "risk": "- Altchats ohne Marker; nach V7 unkritisch\n- persönliche Dinge eines NSC, die er hinlegt, sind wie auf .300 nehmbar\n- die Fragesatz-Bremse macht höfliche teure Bitten zur Quote"}
- {"name": "Stufe 2 · Ein Buch, sichtbare Preise", "content": "- `quoteBook`-Projektion für Planner (OFFERS mit Kurz-ID), Erzähler (TRADE HERE NOW, nur der Händler im Fokus) und UI\n- Preisschild-Systemzeilen; „gesehen“ = von der Engine gezeigt (U7-B)\n- Engine-Preis für profilierte Ware ohne Band (U2-A), kleine Dienst-Tabelle (U3)\n- Gewerbe-Enum statt drei Wortlisten\n- Erfassung ungeregelter Erzählerzeilen mit ENT-429-Neubepreisung\n- offene Positionen (U15)", "gate": "- U2, U3, U7, U15\n- X-live-2: Erzähler ≥ 90 % preistreu\n- X-live-3: Extractor-Gewerbe ≥ 90 %\n- Offline: L14, T88, L61 ohne Prosa/Buch-Abweichung bei treuem Erzähler; S1 und T88 mit 0 Bestätigungszügen bei gezeigtem Preis", "removable": "- counter.js:181/201 (Erzählpreis verdrängt das Regal)\n- counter.js:137-154 (Nachschub zum alten Erzählerpreis)\n- ROLE_TRADES/shopKind/venueOf/SHOP_NAME (counter.js:19-64, 161-168)\n- GEAR_WORDS/gearTradeTurn (settlement.js:157-182)\n- zweiter GEAR-MARKET-Text (items.js:259-295 → einer)\n- stiller Override wird Fensterbindung (world.js:5336-5372)\n- sameWant-Repricing (world.js:5291-5293, 5936-5943)\n- rules.json trades[*].words\n- Summe ≈ 300–450 Zeilen, ≈ 40–60 Regex [E]", "risk": "- Erzähler übergeht TRADE HERE NOW (F1): wird durch das Preisschild sichtbar\n- Erstkontakt ohne Gewerbe (F7): +1 Zug\n- Promptwachstum am Marktplatz (+452 Tok): durch Fokus-Händler begrenzen"}
- {"name": "Stufe 3 · Keine Abbuchung nach der Erzählung", "content": "- Bedingte Käufe, Gebote, Abschlüsse und NPC-Gebote (T88) werden Zeilen bzw. Quoten mit Zustimmung im Spielerrecord (U14, U16)\n- Feilschen als Gespräch mit erfasster Gegenzeile (U4-B)\n- `pay` direkt (U5)\n- unbezahlte Händlerware (U18)\n- Thekensperre und WANTS entfallen", "gate": "- U14, U16, U4, U18\n- X-live-1: buchungswirksame Fehlbindung des Planners ≤ 2 %, Frage→Kauf ≤ 1 %; sonst Rückfall U19-B\n- natürliche Abnahme §13.10: 0 P", "removable": "- world.js: priced_within nach der Erzählung (5475-5518), bid (5690-≈5800), saleCard/sale (5880-≈5940), Teile von dealTerms\n- commands.js: Kartenhelfer bis auf „Betrag unklar“ (≈ 245-383), WANTS-Entscheid (≈ 2496-2537)\n- counter.js:69-74 (Sperre)\n- trade.js: WANTS-Zustimmung (837ff), bidPart-Wortleser\n- finance_evidence.js: Kauf- und Verkaufsleser (von 753 bleiben moneyLiteral/goldEvidence für Wächter und Gabe)\n- native_pay-Kaufpfade (92/110)\n- Planner- und Extractor-Handelsregeln FR4–FR8\n- Summe ≈ 900–1.300 Zeilen, ≈ 80–110 Regex [E]", "risk": "- Haggle-Abschlüsse kosten einen Klick oder Folgesatz\n- Planner-Rest-P bleibt (Blindgrenze, Quittung, Rückgabe)\n- Testrückbau erst nach Abnahme (ENT-415): ≈ 96 Finanztests, ≈ 129 Angebotstests (synthese §4.3)"}
- {"name": "Stufe 4 · Erweiterungen (optional)", "content": "- Feilschwurf (U4-A)\n- Rückgabe (U17)\n- Dienstwirkungen (U11)\n- Schankfenster/venue\n- regionale Faktoren und Händlerprofile als Inhalt\n- ENT-495–498: Qualität und Effekt am Objekt, Auftragsfertigung als Zeile mit Variante, Verwahrung beim Handwerker", "gate": "- jeweilige Nutzerentscheidung\n- gemeinsamer Fachplan Kampf/Handel/Ausrüstung (ENT-498)\n- Live-Probe des Feilschgefühls", "removable": "– (nur neuer Inhalt; kein neuer Buchungspfad)", "risk": "- Missbrauch der Rückgabe\n- Wurf gegen ENT-429\n- Inhaltspflege der Tabellen"}

## removal
Grundsatz: Rückbau erst nach Abnahme der jeweiligen Stufe (ENT-415/V9). Zahlen sind Schätzungen [E] auf gemessenen Funktionsgrenzen aus R8 §1.15/§6 und eigenem grep im Worktree. Gesamtbestand ≈ 7.000 Handelszeilen und ≈ 245 Wortmuster (R7).

Stufe 1 (≈ 80–130 Zeilen, ≈ 10–15 Regex):
- breite Eigentumsregel bei Entstehung (domain.js:234);
- Namensabgleich `wareOnSale` (trade.js:527-557);
- Namensurteil der Warenklasse (items.js:76-95, 620-637);
- AP-05 `TERM_BIND`/`TERM_WORK` (world.js:107-116);
- später die Nehmerlaubnis über `laid_by_pc` (native_actions.js:75, atlas-model.js:72 laut V4).

Stufe 2 (≈ 300–450 Zeilen, ≈ 40–60 Regex):
- Händlererkennung dreifach → ein Enum: counter.js:19-64 und 161-168, settlement.js:157-182, rules.json:483-492.
- Erzählpreis verdrängt Regal und Nachschub: counter.js:137-154, 181, 201.
- zwei GEAR-MARKET-Texte → einer (items.js:259-295).
- stiller Override → Fensterbindung (world.js:5336-5372).
- sameWant/sameArticle-Repricing (world.js:5291-5293, 5936-5943; Ursache I334).
- Erzählerblöcke PRICES und PENDING TRADE (context.js:1220-1300).

Stufe 3 (≈ 900–1.300 Zeilen, ≈ 80–110 Regex):
- world.js: offerLines-Anteile für Fensterware (5244-≈5545), Buchung nach der Erzählung priced_within (5475-5518), bid (5690-≈5800), saleCard/sale (5880-≈5940).
- commands.js: Kartenhelfer (≈ 245-383, 8 Kartenstellen in 7 Funktionen laut R8 §1.12, bis auf „Betrag unklar“), WANTS (≈ 2496-2537), vier Gildengebühr-Sonderwege prüfen (2364-2400).
- trade.js: WANTS-Zustimmung, `bidPart`.
- counter.js:69-74 (Sperre).
- finance_evidence.js: Kauf- und Verkaufsleser, etwa 250–400 der 753 Zeilen; es bleiben `moneyLiteral`/`goldEvidence`/Belegprüfung für Wächter und `giftFree`.
- native_pay.js:92/110.
- Prompt: Planner-Handelsregeln (X4 −899 bis −1.133 Tok), Extractor offer/bid für Fensterware (−760 Tok).

Summe: ≈ 1.300–1.900 Zeilen (≈ 19–27 % des Handelscodes), ≈ 130–185 Regex.

Neu hinzu kommen ≈ 600–800 Zeilen:
- Kern aus src/v5x: market, consent, settle, capture und narrator_block mit ≈ 530 Codezeilen, gemessen 597 Codezeilen für alle Module;
- dazu Preisschild, offene Positionen und Eigentum.

Netto ≈ −700 bis −1.200 Zeilen.

Voraussetzungen:
- Stufe 2 braucht U2/U3/U7.
- Stufe 3 braucht U14/U16 und X-live-1.
- Testgruppen (≈ 96 Finanzbelege, ≈ 129 Angebotsleser, ≈ 17 Preisheuristik) fallen erst nach Abnahme.
- Wichtig: Gold wird heute an 20 Stellen in 9 Dateien gebucht (R7). Ziel ist, dass jede Abbuchung durch `settleBasket` läuft. Questlohn, Anteil, Beute und Zwang bleiben eigene Regelpfade.

## player_experience
Kauf am Tresen:
- wie heute: 3 Klicks, 0 Modellaufrufe.
- neu: Freitext und Tresen zeigen dieselben Preise, es gibt keine Sperre durch offene WANTS-Entscheidungen mehr (counter.js:69-74).

Kauf per Freitext:
- Fragezug „Was hast du an Dolchen?“: Der Erzähler beschreibt, die Engine hängt Preisschilder an.
- Folgesatz „Ich nehme das Jagdmesser“: bucht im Spielerrecord, 1 Zug, 0 Bestätigungen (heute im L14-Original Prosa 8 gegen Buch 80).
- Direkter Kauf ohne Fragezug: unter 5 Gold sofort, darüber Quote mit Knopf.
- Fehlbindung des Planners: steht sofort in der Quittung und in der Erzählung (BOOKED) und lässt sich korrigieren (Rückgabe U17 oder Edit).

Verkauf:
- Ankaufsfenster 75/50 %.
- „Deal“ nach gezeigtem Ankaufspreis bucht in 1 Zug (T88 am Tresen 5/2/0).
- Ohne Mengenangabe nie „alles“ (K3, ENT-360/447).

Dienste:
- Unterkunft und Mahlzeit nach Tabelle in 1 Zug an einem bekannten Ort.
- Sonderdienste: erzählter Preis, einmal erfasst, Zustimmung im Folgesatz oder per Klick.

Feilschen:
- bleibt Gespräch (ENT-417).
- Die Gegenzahl des Händlers wird als Zeile mit Knopf sichtbar; das kostet einen Klick statt einer stillen Divergenz (S5 F10).
- Ein Wurf wäre schneller und RPG-typisch, aber erst nach einer Live-Probe.

Geschenk und freie Zahlung:
- „Zwei Gold für die Auskunft“ bucht direkt, wenn das die einzige Zahl ist.
- Gabe an den Spieler wie heute.
- Unbezahlte Händlerware erscheint als „gehört Maren · Bezahlen/Zurückgeben“.

Kombination:
- „Felle verkaufen, Seil kaufen, Zimmer nehmen“ ergibt einen atomaren Korb je Gegenpartei mit festem Grund je Zeile (S10, 1 Zug).

Abbruch:
- `go` lässt Quoten verfallen, keine Sperre.
- Rückkehr am selben Tag: gleicher Preis.

Freitext gegenüber UI:
- Beide Wege sind gleichwertig, weil sie dasselbe Buch und dieselbe Bindung nutzen.
- Natürliche Sätze genügen; Kennungen sieht der Spieler nie. Der Tresen-Klick erzeugt einen Satz in der Spielsprache statt der englischen Zeile (J1 Q5).

Bewusster Preis:
- Ein paar Klicks bei Sonderfällen (Feilschabschluss, unklarer Betrag, offene Position).
- Dafür entfallen stille Divergenzen und Gratis-Rückholungen.

Gegenüber dem Prototyp:
- Die Frust-N durch M3, Erstkontakt-Sitz und Vorschläge (KRITIK §3: etwa die Hälfte der 36 Prototyp-N) fallen weitgehend weg.

## performance
Belegt:
- Engine-Buchung: Median 1,29 ms, p95 1,91 ms (T88, X7). Die volle Spielerphase liegt im Median bei 3,5 ms (KRITIK B18).
- Tresen: 0 Modellaufrufe (R4 §1.2, II-B 13/13).
- Wartezeit wird von der Ausgabelänge bestimmt: ≈ 55 ms je Ausgabetoken. Ein Zug braucht im Median 45,2 s (Erzähler 23,9 s, Extractor 16,6 s, Planner 5,8 s). −1.100 Prompttoken „wirken kaum“ (Kontextforschung README, 03, 04).
- Folge 1: Der X4-Stopp (+452 Tok Erzähler-Eingabe am Marktplatz) betrifft Kosten, kaum Tempo.
- Folge 2: X5 (Zusatzzüge) ist der eigentliche Tempofaktor. Jeder vermiedene Bestätigungszug spart ≈ 45 s.

Die Zusatzzüge des Prototyps haben benannte Ursachen (MESSUNG X5): M3, Erstkontakt, Feilschen als eigener Zug, Blindgrenze beim Verkauf. Die Zielarchitektur entfernt M3 (Preisschild) und den Sitz. Es bleiben Erstkontakt (natürlicher Fragezug) und Feilschen.

Erwartung [E]:
- S1, L14 und T88 mit gezeigtem Preis bei 3 Aufrufen in 1 Kaufzug, wie der Prototyp „am Tresen“: S1 3/1/0, T88 5/2/0.
- Prompt: Planner −0,9 bis −1,1k Tok statisch, Extractor −0,76k (X4).
- Den Erzählerblock auf den Händler im Fokus begrenzen, statt alle Sitze zu senden: KRITIK B14 maß OFFERS 2.245 Tok bei 5 Sitzen.

Offen:
- echte Tokenzahlen mit Tokenizer statt Zeichen/4;
- reale Aufrufzahlen mit Swipes und Reparaturen (Planner-Reparatur bis 3 Aufrufe, runtime.js:233-327);
- ob Preisschilder die Fragezüge verringern.

## extensibility
Alles Neue wird Zeilenquelle oder Objektfeld, nie ein neuer Buchungspfad.

- Bessere Ausrüstung (ENT-495/496): Qualität, Effekt und Herkunft stehen im Profil der Zeile und gehen beim Kauf ans Objekt. Der Preis kommt aus `gearRetailPrice` mal Qualitäts- bzw. Effektfaktor im Inhalt. Wiederverkauf liest Profil und `paid_each` (counter.js:128-131).
- Seltene Waren und Einzelstücke: Zeile mit `stock 1` und Unikat-ID. Keine Nachlieferung (counter.js:147 schließt Objektlose schon aus); Nachlieferung nie zum alten Erzählerpreis.
- Regionale Unterschiede: Faktor je Siedlung bzw. Region im Inhalt für das Fenster. Sortimentsgrenze bleibt Plausibilität (W6). Kein Markt (W3/W5).
- Besondere Händler: Gewerbe-Enum plus Händlerprofil im Inhalt (Sortiment, Ankaufsquote, Feilschspielraum). Kuriosa erzählt der Erzähler und werden einmal erfasst (ENT-417/481).
- Handwerk und Auftrag (ENT-497):
  - Bestellung ist eine Zeile mit Variante. Die Variante bindet mit der Zahlung im Spielerrecord. Anzahlung (HANDEL-15) wäre eine zweite Zeile.
  - Das Objekt entsteht beim Handwerker mit Eigentümer pc und `ready_at`. Die Abholung ist eine Übergabe ohne Gold.
  - Material wird verwahrt und nicht verkauft. Das verlangt die strenge Eigentumsregel „nur durch Buchung“ mit Event-Marker. Laut meiner Probe greift sie auf Altchats nicht und ist deshalb für neue Kampagnen zu bauen.
- ENT-498 (Profil, Preis, Eigentum und Einmaligkeit bei Nachlieferung, Übergabe und Wiederverkauf): beantwortet durch die Invariante „Identität am Objekt, Name nur Anzeige, Eigentum nur durch Übergabe oder Buchung“.
- Feilschwurf und Dienstwirkungen (Fähre an `go`, `well_fed`) sind spätere Module auf derselben Zeile.
- Grenze: Jede neue Preisquelle braucht eine Nutzerentscheidung nach Kanon L149/W5. Die Architektur erzwingt keine Preisliste, macht sie aber an einer Stelle möglich.

## xlive_plan
Nur ein Vorschlag, nichts ausgeführt. Er braucht eine Freigabe nach ENT-416. Modell: GLM-5.3-Flash low wie im Produkt. Budget ≤ 3 USD; Vergleich: Die Kontextforschung kostete mit 390 Extractor-Läufen u. a. 0,96 USD.

X-live-1 · Planner, kontrafaktisch, entscheidend für U14/U19:
- Material: die 225 Spielerzüge mit Handelsabsicht aus dem Korpus (korpus.md, Sicht B) und etwa 60 gezielte Sätze: reine Preisfragen, Fragen mit Preis, höfliche Bitten, Mengen, Verkauf gegen Kauf, zwei Zahlen, „deal“ ohne Betrag.
- Je Satz ein Planner-Aufruf mit dem neuen OFFERS-Block (Kurz-ID) auf dem rekonstruierten Zustand. Soll vorher von Hand annotieren.
- Messgrößen: Zeilen-, Mengen- und Richtungstreue; ask gegen trade; pay-Betrag. Daraus der Anteil buchungswirksamer Fehlbindungen, getrennt nach „unter der Blindgrenze“ und „gesehener Preis“.
- Schwellen:
  - buchungswirksame Fehlbindung ≤ 2 % und Frage→Kauf ≤ 1 %: U19-A, Stufe 3 freigeben;
  - 2–5 %: U19-A nur mit Rückgabe (U17) und Fragesatz-Bremse;
  - > 5 %: Rückfall U19-B (Freitext erzeugt Quoten und Knöpfe).
- Umfang ≈ 285 Aufrufe.

X-live-2 · Erzähler, ≈ 40–60 Aufrufe in 8 Szenen:
- Szenen: Fenster nennen, BOOKED, NOT BOOKED, Quote, abgelehntes Gebot, Unikat, unbezahlte Übergabe, Marktplatz mit Fokus-Händler.
- Messgrößen: Fensterpreis korrekt gesprochen (Ziel ≥ 90 %); Übergabe oder Zahlung trotz NOT BOOKED (F18/F10, Ziel ≤ 5 %); erfundene Preise für Fensterware (≤ 10 %).
- Über 10 % Übergaben trotz NOT BOOKED: U18 wird Pflicht vor Stufe 3.

X-live-3 · Extractor auf den Ausgaben von X-live-2:
- Gewerbe-Enum beim Erstkontakt ≥ 90 % (F7/F22);
- Label bzw. Erfassung ungeregelter Zeilen ≥ 90 % (F17);
- Meldung von Überschreitungen für offene Positionen ≥ 80 %.

X-live-4 (optional, nach Stufe 2) · eine kurze natürliche Sitzung mit ≈ 30 Handelszügen:
- Zusatzzüge je Handel ≤ A0;
- 0 stille D;
- jede Fehlbuchung sichtbar;
- wird das Preisschild wahrgenommen (Kaufsatz ohne vorherige Preisfrage)?

Nicht Teil: Spielgefühl beim Feilschwurf. Das gehört in einen eigenen kurzen Naturtest, wenn U4-A gewünscht ist.

## radical_alternative
Ernsthaft geprüft: „Die Erzählung bucht nie, Freitext auch nicht, Geld bewegt sich nur per Klick.“ Jede Bewegung von Gold oder Ware entsteht durch einen Klick auf eine Engine-Zeile: Tresen, Preisschild, Quote oder offene Position. Planner und Extractor schlagen nur vor.

Dafür spricht:
- Rest-P durch Planner oder Extractor wäre praktisch 0, weil der Klick selbst die Zustimmung ist.
- D wäre 0, weil Erzähltes nur als offene Position erscheint.
- Der Code schrumpft am stärksten: finance_evidence-Leser, bid-, deal- und Kartenpfade fallen ganz weg.
- 0 Modellaufrufe je Buchung.
- In II-B und User28–33 liefen die Buchungen ohnehin über HUD bzw. Tresen: 13/13, und 35 von 43 Handelszügen über das HUD (r5 §4).

Dagegen spricht:
- Es widerspricht der Nutzerforderung „einfache Käufe ohne zusätzliche Bestätigung“ und ENT-481 bzw. Kanon L354 („Freitext bleibt vollwertig“).
- ENT-430 hat mit D3 bereits live 15 von 16 Handelsbuchungen mit richtigem Betrag aus Freitext gezeigt (Register, N8).

Ergebnis: nicht als Ziel, aber zu großen Teilen übernommen.
- Die Invariante „nach der Erzählung keine Abbuchung“ und die offenen Positionen sind diese Idee für alles, was der Erzähler führt.
- Die volle Form bleibt der vorab festgelegte Rückfall U19-B, falls X-live-1 die Planner-Treue nicht belegt. Dafür ändert sich nur ein Schalter, nicht die Architektur.

Ebenfalls geprüft und verworfen:
- V5 Engine-Shop mit Quittung ohne Extractor: X8a 22,7 %, ENT-481.
- „Alles nach der Erzählung, nur besser extrahieren“: X9 27 %, .183 0/8. Dazu kommt die Grenze des Extractors: Kleinere Modelle sind keine Option (Kontextforschung), und GLM-5.3-Flash ist mit Note 4,4 schon das beste.

## doubts
Nachgeprüft:

1. „Modellfehler führen in A0 seltener zu P“: widerlegt.
- Eigene Offline-Proben auf dem A0-Arm (a0_f12_f20.mjs, dbg.mjs):
  - F12: Los 10 Fackeln, Planner qty 4 statt 2 → A0 bucht −4 (P).
  - F20: Angebot 46, Spieler „40 … not more“, Planner max_gold 46 ohne price_evidence → A0 bucht −46 (P). Mit price_evidence, die nicht im Text steht → 0.
- Die adversariale Matrix führt A0 für F12, F13, F16, F17, F20–F25 als „–“ (nicht gefahren). Der Vergleich „P 9 gegen 3“ ist daher asymmetrisch.

2. „Keine Fragesperre ohne Prosa-Regex“ (ERGEBNISSE §7, KRITIK B16):
- Die A0-Sperre ist eine Satzzeichenregel auf dem Spielerzitat (trade.js:148), keine Prosa und keine Wortliste. F19 als reine Frage ist also eine behebbare Lücke, nicht strukturell.
- Die Variante mit Preis ist in beiden Armen P.

3. Stufe 0:
- Die enge Regel behebt S0a und S0b und hält B03 (Probe in reassess/eng).
- Die volle Suite in der Kopie (5.030 Tests) hatte 18 Mehrfehler, alle in UI-, Browser- und Asset-Tests (style.css und Bühnenassets nicht kopiert). Diese Teilmenge ist nicht aussagekräftig und im Produkt neu zu messen.
- Die strenge Variante „nur durch Buchung“ greift auf Replays nicht, weil den aufgezeichneten Sale-Events der Marker fehlt.

4. „Freitext buchte in II-B 0 von 9“: überzeichnet.
- Laut r5 §4 waren I295, I354 und L77 richtig nicht gebucht, I323 und I334 Anfragen, I348 eine Questabgabe.
- L14 ist kein gescheiterter Kauf: Der Spieler ging danach zur Gilde (linn idx 9, selbst gelesen).
- Echte gescheiterte Kaufabsichten gab es etwa 1–2 (I52 Karte). Die Divergenz ist belegt, ein „Freitext funktioniert nicht“ nicht.

5. D 2 gegen 7:
- Weitgehend ein Artefakt: 55 von 87 Erzähler-Ausgaben sind der Platzhalter 'x' (ERGEBNISSE §6).
- In S5 F10 ist A0 sogar stimmiger (K) als der Prototyp (D).

6. N-Anteil 52 % gegen 23 %:
- Nicht normiert. Der Prototyp lief mehr Fehlfassungen (70 gegen 34 Läufe).
- Prototypspezifischer Frust nach KRITIK §3 etwa: F7 ×4, M3-Bestätigungen, F15 „pay 2“, F22.

7. X4 als Stoppkriterium ist für die Wartezeit wenig relevant (Ausgabelänge dominiert, Kontextforschung). X5 ist entscheidend.

Eigene Unsicherheiten:

8. Wirksamkeit des Preisschilds:
- Ob Spieler Systemzeilen wahrnehmen und ob sie die Erzählung stören, ist unbelegt (ENT-50 toleriert Dopplung).
- Ob A0s offerCard-Systemzeilen im II-B-Lauf sichtbar waren, habe ich nicht geprüft.

9. Fragesatz-Bremse:
- Die Bremse erzeugt neue N bei höflichen teuren Bitten. Wie oft, klärt nur X-live-1.
- Für Deutsch und Englisch gleich, aber nicht für Sätze ohne Satzzeichen.

10. Rückgabe (U17) kann missbraucht werden (kaufen, benutzen, zurückgeben). Die Bedingung „unbenutzt“ braucht ein Nutzungsmerkmal am Objekt, das ich nicht geprüft habe.

11. Profilprüfung gegen F18 deckt nur Gear und Tränke. Bei billiger Ware ohne Profil bleibt Rest-P.

12. Unbelegte Schätzungen:
- Rückbau- und Regexzahlen sind [E] auf Funktionsgrenzen.
- Die Spannen in commands.js (Kartenhelfer, WANTS) habe ich nur stichprobenhaft gelesen.

13. Übernommene Zahlen:
- X8b und X9 beruhen auf händischen Annotationen und dem nicht freigegebenen DEMO-Katalog. Ihre Gültigkeit habe ich nicht nachgeprüft, nur ihre Reproduzierbarkeit laut KRITIK B13.
- Die ENT-430-Livezahl 15/16 stammt aus dem Register. Ob dabei Freitext oder Karten buchten, habe ich nicht im Original geprüft.

14. Erfolgsaussicht der Konsolidierung (U1-B):
- Sie ist ebenfalls nicht live belegt. Sie stützt sich auf denselben Planner-Vertrauensrest wie V1, nur ohne M3, Sitz und Vorschlag.
- Eine Erfolgsquote kann man ihr nach Kanonregel nicht zuschreiben, bevor X-live gelaufen ist (r6 §5.4: „Varianten ohne eigenen Lauf bekommen keine Erfolgsquote“).
