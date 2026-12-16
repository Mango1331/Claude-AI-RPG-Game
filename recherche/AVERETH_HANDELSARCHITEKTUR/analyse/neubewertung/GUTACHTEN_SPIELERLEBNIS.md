
## lens
Spielerlebnis und RPG-Gefühl: klassisches CRPG-Händlerfenster (feste Preise, Sofortkauf, Feilschen als Fertigkeit) gegen dynamisches LLM-Rollenspiel; Gewichtung stiller Abweichung (D), frustrierender Nichtbuchung (N) und Bestätigungszug; natürliche Abwicklung von Geschenk, Trinkgeld, Questlohn, Unterkunft und Fähre.

## verdict_on_synthesis
ÄNDERN, nicht ersetzen. Der Kern der Synthese ist aus Spielersicht richtig und durch die Daten gedeckt: Die Engine bucht, eine Zeile steht für ein Ding, Zustimmung gibt es nur über die Zeile, es gibt owner im fold und goods/sku, der Feilschwurf ist deterministisch, pay/propose wirken direkt, die Erfassung geschieht einmal. Für den Kern sprechen zwei Befunde aus ERGEBNISSE.md (Fehlermatrix, nach Fassung aufgeteilt mit reassess/tx3.mjs). (1) In den guten Fassungen kommt v5x auf K19 N4 D0 P0, A0 auf K10 N2 D0 P0. Alle vier v5x-N sind gewollt: B03 Rücknahme der Quote bei eigener Ware, I52 Gebot 1, S5 Gebote 30/44. (2) Bei den eingeschleusten Fehlern sinkt der Anteil D+P von 11/22 (50 %, A0) auf 6/47 (13 %, v5x). Die „überwiegend negativen“ Ergebnisse treffen nicht den Kern. Sie treffen vier Zusatzentscheidungen, und genau die würde ich ändern. (a) M3 („gesehen“ nur über HUD oder einen Spielerbetrag) macht jeden Freitextkauf eines erzählten Preises über der Blindgrenze zum Bestätigungszug. Das kostet X2-Stopp S1 (+1 Zug), X5 S1 9>4 und S11 18>10 Aufrufe. Ersatz: „Gesehen“ heißt „von der Engine angezeigt“, über eine deterministische deutsche Angebotsleiste unter der Antwort bzw. am Tresen. Wo Rückfrage nötig ist, kommt sie als vorbefüllter Knopf (0 Aufrufe), nie als Textzug. (b) Der Erstkontakt hängt an der Extractor-Bindung (ERGEBNISSE §7, J1 Q1 „überall ungelöst“). Ersatz: Läden werden Orte aus dem Atlas. Es gibt 578 Dienstadressen, davon 46 ausdrückliche „bei“-Händler, und sie sind schon beim ersten Stadtbesuch bekannt (city_directory.js, Nutzerwunsch U34-04). (c) Der Marktblock im Erzählerprompt (X4 +452 Tok) wird ersetzt: Preiszeilen gibt es nur in Planner-Handelszügen, sonst zeigt die Leiste die Preise. (d) Die Stufe-0-Eigentumsregel „wer es in die Hand bekommt, dem gehört es“ (domain.js, Diff c5ba68ec..236ccf07) erzeugt S0a, ist also ein Artefakt und kein Grundsatzproblem. Ersatz: owner entsteht nur aus Handels- und Geschenkköpfen, mit Transaktionsmarke an bookSale/bookPurchase. Zusätzlich empfehle ich vier Änderungen. Das X3-Kriterium „0 P“ wird an die Kanon-Fehlertoleranz (ENT-409/410) angepasst und nach Richtung und Sichtbarkeit gestaffelt. Beute wird nur über das Engine-Ankaufsfenster verkauft (ENT-486, 75/50 %). Feilschen wird eine sichtbare Probe. Eine reine Klickbuchung erzeugt eine lokale Quittung nach dem Gildenmuster (User34 „klar besser“). Freigabe: Die UI-Teile und Stufe 0 können sofort kommen. Die Freitext-Direktbuchung kommt erst nach einem kleinen X-live-Lauf. Die harte Gesamtregel der Synthese (§6.d: jedes P bedeutet keine Freigabe) halte ich für fehlkalibriert. Die verbleibenden adversarialen P sind überwiegend klein, sichtbar, wertgedeckt und per Edit umkehrbar: F11 −1, F12 −4 für 4 Fackeln, F18 zugunsten des Spielers. Nur F19-48 und F25 sind echte Spielerschäden.

## target_architecture
Leitsatz: „Der Laden ist ein Ort, der Preis ist ein Schild, der Erzähler ist die Stimme, die Engine ist die Kasse.“ Er entspricht dem Muster der Kampfforschung: Engine löst auf und bucht, Bühne zeigt, Regie entscheidet nur, wann erzählt wird.

BAUSTEINE
(1) Sitz: ein Handelsort mit Typ und Warenklassen. Primär stammt er aus einer kuratierten Atlas-Adresse (inn/market/forge/temple/pier und „bei“-Einträge wie „Pear Weight — Ankauf von Harz und Fellen“) und ist beim ersten Stadtbesuch bekannt. Organische Händler (Wanderhändler, Dörfer, Erzählerfiguren) typisiert der Extractor einmal. Der Sitz trägt später Regions- und Händlerfaktoren.
(2) Ware: goods/sku und Profil sitzen am Objekt, nicht am Namen (Anlass B07).
(3) Zeile: ID, Ding, Menge/Bestand, Richtung (kaufen/verkaufen/Dienst), Preis, Preisquelle.
(4) Preisrang: Engine-Klassenpreis bzw. kleine Tabelle (U3) > einmal erfasster Erzählerpreis, nur für Dinge außerhalb jeder Klasse (X8b: 8,2 %) > Spielerbetrag bei pay.
(5) Angebotsleiste: Die Engine rendert sie deterministisch und auf Deutsch am Sitz, unter der Antwort, einklappbar. Jede Zeile hat Preis und Knopf, dazu kommen „Alles verkaufen · N Gold“ und Korb. Was dort stand, gilt als gesehen.
(6) Buchung
- Klick bucht sofort, mit 0 Modellaufrufen und lokaler Quittung. Erzählt wird nur, wenn der Spieler Worte anfügt.
- Freitext: Der Planner liefert trade{line, qty, dir} oder pay{to, amount}. Die Engine bucht im selben Zug vor der Erzählung, wenn die Zeile eindeutig ist und der Preis angezeigt, vom Spieler genannt oder ≤ Blindgrenze ist.
- Sonst zeigt die Leiste einen vorbefüllten Knopf „Kaufen · N Gold“. Einen Textbestätigungszug gibt es nie.
- Die Quittung trägt „Rückgängig“ bis zum nächsten Zug. Zusätzlich heilen Edit und Reswipe, weil die Buchung am Spielerdatensatz hängt.
(7) Verkauf von Beute und Ausrüstung läuft nur über das Engine-Ankaufsfenster (75 %/50 %, Auffüllen nach 24 h, ENT-486) mit Filter je Sitz („Ankauf von Monsterteilen“). Erzählergebote für Beute entfallen.
(8) Feilschen ist eine sichtbare Probe mit einem Wurf je (Seed, Händler, sku, Tag) und Modifikatoren aus Fertigkeit, Laune und Beziehung. Das Ergebnis erscheint als neuer Zeilenpreis, ein Gegengebot als Knopf.
(9) Zahlungen: pay mit eigenem Betrag bucht sofort, das gilt für Trinkgeld, Bestechung und Goldgeschenk SC→NSC. Ein bedingtes Angebot wird nach der NSC-Antwort eine Zeile mit Knopf, nicht automatisch angenommen (X9).
(10) Questlohn und Gildengebühr bleiben wie heute (Engine, ENT-471).
(11) Unterkunft und Dienste stehen als kleine Tabelle am Sitz (Zimmer, Mahlzeit, Heilung, Reparatur). Fähre und Maut stehen als Preis auf der Reiseoption („Überfahrt · 2 Gold“) und werden mit go gebucht.
(12) Eigentum: owner entsteht nur aus Handels- und Geschenkköpfen und aus Erzeugung im Bestand eines Sitzes. object.moved ändert owner nicht. Ein toter Halter hält nichts (ENT-363).

ROLLEN
- Spieler entscheidet. Sein Klick, sein eigener Betrag oder sein klares Ja zu einer angezeigten Zeile ist die Zustimmung (ENT-456: ein Preis allein ist nie Zustimmung).
- UI zeigt Sitze, Leiste, Tresen, Quittung, Rückgängig und den Reisepreis, alles in deutschen Texten.
- Planner übersetzt Freitext in Zeilen-ID, Menge und Richtung oder in pay. Er setzt nie Preise.
- Engine ist die einzige Autorität für Preis, Bestand, Kasse und Eigentum. Sie bucht und rendert die Leiste.
- Erzähler gibt Persönlichkeit, Atmosphäre und Feilschdialog. Er nennt Zahlen nur, wenn er sie bekommt, erfindet Preise nur für wirklich Neues und bucht nie.
- Extractor typisiert organische Händler, erfasst Neues einmal, meldet NSC→SC-Geschenke und bucht kein Gold aus Prosa.

BUCHUNGSZEITPUNKT: ein einziger, nämlich im Zug der Zustimmung vor der Erzählung, am Spielerdatensatz.
PREISAUTORITÄT: allein die Engine. Ein erfasster Erzählerpreis wird Engine-Preis und ändert sich nur über Feilschen oder Händlerlaune (ENT-429); eine schon angenommene Zeile bleibt geschützt.
IDENTITÄT: über sku und Objekt-ID, nicht über das Label.

## elements
- {"element": "Engine als einzige Buchungsstelle, Buchung vor der Erzählung am Spielerdatensatz", "status": "belegt_sofort", "evidence": "ENT-409/410 (Engine bucht Mechanik). Gute Fassungen: v5x K19 N4 D0 P0, A0 K10 N2 D0 P0 (ERGEBNISSE Fehlermatrix, nach Fassung aufgeteilt in reassess/tx3.mjs). User28–33: 43 Handelszüge, 35 HUD, 0 Reparaturen (r5_belege Querschnitt). X7: T88 1,29/1,91 ms.", "gate": "keins"}
- {"element": "Eine Zeile = ein Ding, Zustimmung nur über Zeilen-ID/sku, nie über den Preis allein", "status": "belegt_sofort", "evidence": "ENT-456. X3: F1–F10 mit 4 P roh, 1 im Endstand (B03 F3+Move); adversarial P 16 → 9. Namensidentität trade.js:539-557 ist die Ursache von B07 (headOf „sealed“ vs. „ration“, BEFUNDE: „größtes Hindernis für den Spieler“).", "gate": "keins"}
- {"element": "goods/sku am Objekt statt Namensidentität", "status": "belegt_sofort", "evidence": "B07 (II-B BEFUNDE); r8_gegenpruefung: Warenidentität namensbasiert, GEAR_WORDS-Wortgate. Voraussetzung für Ausrüstungsprofil ENT-495.", "gate": "U9/Stufe 0"}
- {"element": "Eigentum eng: owner nur aus Handels-/Geschenkköpfen, mit Transaktionsmarke", "status": "belegt_sofort", "evidence": "Stufe-0-Diff c5ba68ec..236ccf07: domain.js setzt m.owner = to bei jedem object.moved in eine Nicht-Party-Hand, commands.js verweigert TAKE. Das erzeugt S0a (Hinlegen blockiert, KRITIK). bookSale in trade.js emittiert object.moved ohne Verkaufsmarke, deshalb ist eine Marke nötig (Code gelesen).", "gate": "kleine Codeänderung; U9 geändert"}
- {"element": "Angebotsleiste: „gesehen“ = von der Engine angezeigt (ersetzt M3)", "status": "bedingt", "evidence": "X2 S1: „1 Zug am Tresen oder mit genanntem Betrag, im reinen Freitext +1 Bestätigung“, das ist allein ein M3-Effekt. User32 wünschte Angebotsknöpfe (r5_belege), U34-04 klickbare Läden. BEFUNDE L14: „Bei verbindlichen Preisen muss bereits das Gespräch dieselben Zahlen zeigen“. Heute laufen 57 von 72 angebotsbasierten Buchungen genau einen Zug nach dem Angebot (reassess/tx2.mjs); die Leiste fällt in dieses Muster.", "gate": "U13; UI-Entwurf; X-live: weicht der Erzähler sichtbar von der Leiste ab (J1 Q2, L14 8/14/22/10 vs. 80/80/140/96)?"}
- {"element": "Bestätigung nur als vorbefüllter Knopf, nie als Textzug; Quittung mit Rückgängig", "status": "belegt_sofort", "evidence": "X5: S1-Freitext 9 > 4, S11 18 > 10 Aufrufe, Ursache Textbestätigung (ERGEBNISSE §7 Punkt 9). Tresen: 3 Klicks, 0 Aufrufe (r4_ui_freitext). Kanon §1: keine zusätzlichen Pflichtbestätigungen. Edit-Umkehr ist durch die Buchung am Spielerdatensatz schon gegeben.", "gate": "U14 (Rückgängig)"}
- {"element": "Freitext bucht direkt bei eindeutiger, angezeigter Zeile", "status": "bedingt", "evidence": "Freitext gegen bestehendes Angebot bucht schon heute hoch: Kauf 16/18, Unterkunft 14/15, Mahlzeit 7/8, Verkauf 21/24 (reassess/tx1.mjs). Rest-P aus dem Planner: F11 (−1, Lampenöl/Fackel), F12 (4 Einheiten, −4), F19 (Frage als Kauf, einmal −48), F25 (falsches by).", "gate": "X-live: Planner-Genauigkeit bei Zeile/Menge/Richtung ≥ 95 %, P gegen den Spieler über der Blindgrenze = 0"}
- {"element": "Blindgrenze (~5 Gold/10 % Börse) nur für nicht angezeigte Zeilen", "status": "bedingt", "evidence": "Die verbleibenden adversarialen P liegen überwiegend ≤ Blindgrenze und sind wertgedeckt (F11, F12, F19-Fackel). F19-48 lag über der Grenze, war aber als Preis genannt; dort schützt die Grenze nicht, nur Rückgängig hilft.", "gate": "U7 geändert"}
- {"element": "Sitze aus dem Atlas (kuratierte Adresszuordnung)", "status": "bedingt", "evidence": "reassess/via.mjs, via2.mjs: 578 Dienstadressen (inn 46, market 28, forge 18, pier 2, jetty 1, „bei“ 46). Von 42 Städten haben forge 15, inn 29, market 27, „bei“ 13. 65 Dörfer ohne Einträge. Fehlklassifikation „Royal Mint“ als forge. city_directory.js macht guild/inn/temple/chapel/market/forge/jewel beim Erstbesuch bekannt.", "gate": "U16; Kuration der Zuordnung; W9-Spannung (Sitz erzeugt ein Fenster, keinen NSC)"}
- {"element": "Extractor-Typisierung organischer Händler beim Erstkontakt", "status": "offen", "evidence": "ERGEBNISSE §7 (Erstkontakt), J1 Q1 („überall ungelöst“), X9 strikt 3/11 = 27,3 % eindeutige Antwortzuordnung.", "gate": "X-live (Erfolgsquote im ersten Zug)"}
- {"element": "Beuteverkauf nur über das Engine-Ankaufsfenster (75/50 %)", "status": "belegt_sofort", "evidence": "Verkauf ist mit 34,2 % die häufigste Handelsabsicht (corpus_kinds) und die zäheste: nur 8/27 in einem Zug (reassess/gaps.mjs), blindes sell 1/38 (tx1.mjs). T88: 123 vs. 37/39/42; U33: 5 Gold für 5 Waffen. Kanon ENT-486 hat Faktoren und Auffüllung schon entschieden.", "gate": "U15; Umsetzungsstand von ENT-486 im Code nicht geprüft"}
- {"element": "Erzählerpreis einmal erfassen, nur außerhalb jeder Klasse", "status": "belegt_sofort", "evidence": "X8b: 50,5 % außerhalb der Katalogzeilen (Erfassung Pflicht), aber nur 8,2 % außerhalb jeder Klasse. ENT-417 (kreative Waren und Dienste vom Erzähler).", "gate": "U2/U3"}
- {"element": "Klassenpreise mit Band statt Einzelkatalog", "status": "bedingt", "evidence": "Preisstreuung Korpus: Ausrüstung nur 27 % innerhalb ×0,6–1,6, Mahlzeiten 100 % innerhalb ×0,5–2, Unterkunft 61 %. Synthese U3: heute „64 für alles“ bei Rüstung.", "gate": "U3 (Werte vom Nutzer freizugeben)"}
- {"element": "Marktblock aller Sitze im Erzählerprompt", "status": "verworfen", "evidence": "X4 Stopp: Erzähler +452 Tok am Markt (MESSUNG X4, 5 gebundene Sitze).", "gate": "ersetzt durch U17"}
- {"element": "Preiszeilen an den Erzähler nur in Planner-Handelszügen", "status": "offen", "evidence": "Vermutung ohne Messung. Sie spart die +452 Tok in Nicht-Handelszügen und lässt den Erzähler im Handelszug die Leistenzahl nennen. Gegenbefund J1 Q2: Erzähler halten Engine-Preise nicht verlässlich.", "gate": "X-live"}
- {"element": "Kurzmodus ohne Extractor (V5)", "status": "verworfen", "evidence": "X8a 22,7 % Handelszüge mit Nicht-Handelsfakten (händisch echt 10,9 %), Schwelle 10 %.", "gate": "-"}
- {"element": "NSC-Antwortzuordnung als Buchungsgrund (V2)", "status": "verworfen", "evidence": "X9 strikt 27,3 %, großzügig 72,7 % < 90 %.", "gate": "bedingte Angebote als Knopf nach der Antwort"}
- {"element": "Feilschen als sichtbare, deterministische Probe", "status": "bedingt", "evidence": "X8c: 3/8 Wiederholgebote, alle nach gescheiterten A0-Buchungen; bewusstes Nachfeilschen 0/5. Nur 8 Feilschzüge im Korpus. J1: V5 „Miras letztes Wort“ fühlt sich maschinell an. F24-Bisektion per Edit möglich.", "gate": "U4 geändert"}
- {"element": "pay/propose direkt; Goldgeschenk und Trinkgeld SC→NSC über pay", "status": "belegt_sofort", "evidence": "r8: Geschenke asymmetrisch, SC→NSC-Gold nur per Karte. II-B: I52 (Kupfer/Karte) und L77 sind die echten Same-Turn-Zahlungsabsichten. Kanon L149 (#pay-Karten), U5.", "gate": "U5"}
- {"element": "NSC→SC-Geschenke über den Geschenkpfad, Ladenbestand nur per Handelskopf", "status": "bedingt", "evidence": "F18: Leck (Dolch geschenkt, zugunsten des Spielers). B03 F3+Move P über den A0-Geschenkpfad (gegenproben.md; trade.js:534-546 „what the seller hands over is his to give“).", "gate": "U20; X-live: Häufigkeit von F18"}
- {"element": "Unterkunfts- und Diensttabelle am Sitz", "status": "bedingt", "evidence": "Blindes Unterkunft-buy 0/15, mit Angebot 14/15 (tx1.mjs). Unterkunft 16 % der Absichten. r8: Dienste ohne Engine-Preise außer Gilde und Dungeontor.", "gate": "U3"}
- {"element": "Fähre/Maut als Preis auf der Reiseoption", "status": "bedingt", "evidence": "r8: Fähre nicht an go gekoppelt. Das Fährbeispiel im Planner (576 Zeichen) fällt dann weg (MESSUNG X4 Streichliste).", "gate": "U11"}
- {"element": "Mahlzeit mit Wirkung", "status": "offen", "evidence": "r8: Mahlzeit ohne Wirkung. L77: Abendessen wird ausgeweitet. Mahlzeit 4,9 % der Absichten, 7 Buchungen.", "gate": "U11 geändert"}
- {"element": "Lokale Quittung bei reinem Klick (0 Aufrufe), Erzählung nur bei eigenen Worten", "status": "belegt_sofort", "evidence": "User34 REVIEW: lokale Gildenroutine „klar besser“. GPT S7: Routine mit Kurzbestätigung plus Animation. ENT-471/481 (Routinehandel über die Engine).", "gate": "U8 geändert (Spannung zu Kanon L354)"}
- {"element": "Deutsche UI-Texte", "status": "belegt_sofort", "evidence": "J1 Q5 und r4_ui_freitext: englische Labels.", "gate": "keins"}
- {"element": "Kopf = Posten (headCovers) für Erzählerzeilen", "status": "bedingt", "evidence": "Synthese §2. Wird mit der Leiste und Klassenpreisen seltener nötig (X8b 8,2 %).", "gate": "Stufe 3"}
- {"element": "X3-Freigabekriterium „0 P“", "status": "offen", "evidence": "Kanon-Fehlertoleranz ENT-409/410: „Gelegentliche Ungenauigkeit, eine zusätzliche Nachricht oder ein Reswipe sind akzeptabel …“. Das Kriterium bestraft sichtbare, umkehrbare 1-Gold-Fehler wie stille Verluste.", "gate": "U18"}

## user_decisions
- {"id": "U1", "question": "Neue Handelsarchitektur gestuft? (ÄNDERN)", "options": "A) Stufen neu geschnitten: Stufe 0 ungegatet (goods/sku, enges owner, deutsche Texte, pay direkt, lokale Klickquittung); Stufe 1 Leiste, Knopf und Rückgängig; Stufe 2 Ankaufsfenster, Atlas-Sitze, Tabellen, Fähre; Stufe 3 Freitext-Direktbuchung und Feilschprobe nach X-live; Stufe 4 Abbau. B) Synthese-Stufen unverändert. C) Status quo mit Einzelreparaturen.", "recommendation": "A", "reason": "Die Stopps in X2, X4 und X5 hängen an M3, am Marktblock und an der Erstkontaktbindung, nicht am Kern. Die UI-Stufen brauchen kein Modellvertrauen und tragen sofort. ENT-430 wird nur für Handel aufgehoben."}
- {"id": "U2", "question": "Preisherkunft (BEHALTEN mit Änderung)", "options": "A) Engine bindend über Klassenpreis × Qualität (× Region/Händler später); Erzählerpreis nur außerhalb jeder Klasse, einmal erfasst. B) Listenpreis nur Orientierung (heute ENT-439). C) Engine bepreist alles (V5).", "recommendation": "A", "reason": "X8b: Nur 8,2 % liegen außerhalb jeder Klasse. Damit ist die Engine für über 90 % zuständig, ohne erfundenen Großkatalog. ENT-417 bleibt für Unikate. C scheitert an diesen 8,2 % und an X8a."}
- {"id": "U3", "question": "Kleine Preistabelle (BEHALTEN, Zuschnitt ändern)", "options": "A) Klassentabelle (Grundwaren, Dienste, Rüstung/Waffen nach Qualität) plus Unterkunft/Dienste je Sitztyp plus Ankaufsfaktoren, Werte vom Nutzer freigegeben. B) Dienste erzählt mit Blindgrenze.", "recommendation": "A", "reason": "Blindes Unterkunft-buy 0/15 (tx1.mjs). Rüstung heute „64 für alles“. DEMO-Werte aus v1_catalog.json sind nicht freigegeben."}
- {"id": "U4", "question": "Feilschen (ÄNDERN)", "options": "A) Sichtbare Probe: ein Wurf je (Händler, sku, Tag), Modifikatoren Fertigkeit/Laune/Beziehung, Ergebnis als neuer Leistenpreis, Gegengebot als Knopf, Erzähler spricht den Dialog. B) Wurf als Rahmen, Erzähler wählt die Zahl (Buchung nach der Erzählung). C) wie heute.", "recommendation": "A", "reason": "Feilschen als Fertigkeit ist klassisches CRPG-Vergnügen. Die Sichtbarkeit nimmt dem Wurf das Maschinengefühl (J1 zu V5). X8c: bewusstes Nachfeilschen 0/5, daher kein Zweitwurf. Die F24-Bisektion per Edit wird als Einzelspieler-Meta hingenommen."}
- {"id": "U5", "question": "Direktzahlung pay/propose (BEHALTEN, erweitern)", "options": "A) pay mit eigenem Betrag sofort, auch Goldgeschenk und Trinkgeld SC→NSC; bedingte Angebote werden nach der NSC-Antwort eine Zeile mit Knopf. B) Karte bleibt Pflicht.", "recommendation": "A", "reason": "Der eigene Betrag ist Zustimmung. Die Asymmetrie SC→NSC (r8) entfällt. X9 verbietet die automatische Annahme bedingter Angebote, ein Knopf kostet 0 Aufrufe."}
- {"id": "U6", "question": "Gewerbesitz beim Erstkontakt (ÄNDERN, aufgegangen in U16)", "options": "A) Sitz primär aus kuratierter Atlas-Adresse, bekannt beim Stadtbesuch; Extractor-Typisierung nur für organische Händler. B) Synthese-A: Sitz aus dem Siedlungsinhalt nur bei ausdrücklicher Suche. C) nur Erzählung/Extractor.", "recommendation": "A", "reason": "578 Adressen sind schon vorhanden, U34-04 wünscht genau diese Flächen, und der Erstkontakt (J1 Q1) ist für Städte gelöst. Für Dörfer bleibt B/C."}
- {"id": "U7", "question": "Zustimmung = Zeilen-ID + Menge mit Blindgrenze (ÄNDERN)", "options": "A) „Gesehen“ = angezeigt oder vom Spieler beziffert; Blindgrenze nur für nicht angezeigte Zeilen; Rückfall = vorbefüllter Knopf. B) jede Zustimmung per Klick (UI-only). C) M3 wie v5x.", "recommendation": "A, mit B als festgelegtem Rückfall bei schlechtem X-live", "reason": "C verursacht die X2- und X5-Stopps. A hält 1 Zug und 0 Zusatzaufrufe für den häufigen Fall „Angebot, dann nehme ich“ (57/72 Buchungen einen Zug nach dem Angebot)."}
- {"id": "U8", "question": "Erzählung bei Handelszügen (ÄNDERN)", "options": "A) Reiner Klick = lokale Quittung (0 Aufrufe), erzählt nur mit angefügten Worten oder per Einstellung; Freitext immer erzählt. B) volle Erzählung als Vorgabe (Synthese). C) Kurzmodus ohne Extractor (V5).", "recommendation": "A", "reason": "User34 lobt die lokale Gildenroutine. Die Wartezeit hängt vor allem an der Ausgabelänge. C ist durch X8a verworfen. Die Spannung zu Kanon L354 entscheidet der Nutzer."}
- {"id": "U9", "question": "owner ungegatet (ÄNDERN)", "options": "A) Ja, aber eng: owner nur aus Handels-/Geschenkköpfen und Sitzbestand, mit Transaktionsmarke an bookSale/bookPurchase; object.moved ändert owner nicht. B) Stufe-0-Regel „wer es in die Hand bekommt“.", "recommendation": "A", "reason": "B erzeugt S0a (Hinlegen blockiert, KRITIK) und ist ein Artefakt der breiten Regel. A ohne Marke ließe verkaufte Ware ownerlos, weil bookSale nur object.moved emittiert."}
- {"id": "U10", "question": "Ruleset 3 mit Harness-Pin (BEHALTEN)", "options": "A) Harness auf RS2 pinnen, neue Suiten für RS3. B) alle Tests auf RS3 umstellen.", "recommendation": "A", "reason": "202 Testdateien erben das Start-Ruleset (Synthese U10)."}
- {"id": "U11", "question": "Dienstwirkungen (ÄNDERN beim Essen)", "options": "A) Fähre als Preis auf der Reiseoption, mit go gebucht; Mahlzeit als Wirtshauszeile mit kleiner Wirkung (well_fed). B) Fähre wie A, Mahlzeit nur bei Unterkunft inklusive, sonst reine Erzählung ohne Buchung. C) Fähre und Mahlzeit erzählt.", "recommendation": "A", "reason": "Eine Goldbuchung ohne Wirkung fühlt sich wie Steuer an, eine Fahrt ohne Bezahlung wie ein Leck (r8). „Überfahrt · 2 Gold“ auf dem Reiseknopf ist die natürlichste CRPG-Form."}
- {"id": "U12", "question": "ENT-438 stock: ample für Alltagsware (BEHALTEN)", "options": "A) ja. B) Bestand = erzählte Losgröße.", "recommendation": "A", "reason": "Sonst ist F12 (falsche Menge) bei Fackeln ein Lagerfehler statt einer Kleinigkeit."}
- {"id": "U13", "question": "Wo erscheint die Angebotsleiste?", "options": "A) Am Sitz unter jeder Antwort, wenn gültige Zeilen bestehen, einklappbar. B) Nur im Tresenfenster auf Abruf. C) Gar nicht (M3).", "recommendation": "A", "reason": "Nur A macht „gesehen“ unabhängig vom Erzähler und deckt den Freitextkauf im Angebotszug. B lässt S1-Freitext beim Zusatzzug."}
- {"id": "U14", "question": "Wie wird eine unsichere Freitextbuchung behandelt?", "options": "A) Vorbefüllter Knopf, keine Buchung. B) Textbestätigungszug. C) Buchen plus Quittung mit Rückgängig bis zum nächsten Zug. D) A über der Blindgrenze, C darunter.", "recommendation": "D", "reason": "B kostet 3 Aufrufe und eine Nachricht (X5). Unter der Grenze ist ein sichtbarer, umkehrbarer Fehler angenehmer als ein Stopp. Darüber schützt der Knopf vor F19-48-artigen Schäden."}
- {"id": "U15", "question": "Verkauf von Beute", "options": "A) Nur Engine-Ankaufsfenster (ENT-486, Händlerfilter je Sitz); Erzähler kommentiert. B) Erzählergebote erfasst wie heute. C) beides.", "recommendation": "A", "reason": "Häufigste und zäheste Absicht: 34,2 %, nur 8/27 in einem Zug, blindes sell 1/38. Dazu T88 und U33. Vorhersehbarer Beutewert ist CRPG-Kern."}
- {"id": "U16", "question": "Atlas-Adressen als kanonische Handelssitze", "options": "A) Halbautomatische Zuordnung über das detail-Feld plus Kurationsliste (Fehltypen wie Royal Mint), beim Stadtbesuch bekannt. B) nur organische Sitze.", "recommendation": "A", "reason": "578 Adressen, davon 46 „bei“-Händler mit Warenprofil. Abdeckung in 42 Städten; 65 Dörfer bleiben organisch."}
- {"id": "U17", "question": "Welche Preise sieht der Erzähler?", "options": "A) Zeilen des aktuellen Sitzes nur in Planner-Handelszügen. B) Marktblock immer (X4 +452). C) Nie: der Erzähler nennt keine Zahlen, nur die Leiste.", "recommendation": "A, mit C als Rückfall", "reason": "B ist durch X4 gestoppt. C nimmt dem Händlergespräch Würze, ist aber die sichere Lösung, falls Erzähler trotz Zeilen falsche Zahlen nennen (L14, J1 Q2)."}
- {"id": "U18", "question": "Freigabekriterium für Fehler", "options": "A) 0 P (Synthese §6.d). B) Gestuft: 0 stille D mit mechanischer Folge; 0 P gegen den Spieler über der Blindgrenze; sichtbare, umkehrbare P ≤ Blindgrenze ≤ 1 je 50 Handelszüge; spielergünstige P beobachten.", "recommendation": "B", "reason": "Entspricht der Kanon-Fehlertoleranz ENT-409/410. A blockiert jede Architektur, auch A0 (F19 trifft A0 genauso)."}
- {"id": "U19", "question": "Schutz gegen Frage als Kauf (F19)", "options": "A) Rückgängig (U14) plus Knopf über der Grenze. B) zusätzliches Planner-Feld ask/trade. C) Wortregel auf „?“.", "recommendation": "A; B nur, wenn X-live F19 öfter als 1 % zeigt", "reason": "Der Auftrag will keine Wortregeln. A ist strukturell und kostet 0 Aufrufe."}
- {"id": "U20", "question": "NSC→SC-Geschenke", "options": "A) Geschenkpfad wie heute, Sitzbestand nur per Handelskopf übertragbar. B) Geschenke nur per Engine-Kopf.", "recommendation": "A", "reason": "Geschenke sind Erzählmomente. F18 ist spielergünstig, also beobachten statt verriegeln."}
- {"id": "U21", "question": "Mengen wie „alles“ und Zahlwörter", "options": "A) Planner liefert units (auch all), die Engine löst gegen den angezeigten Bestand auf, die Quittung zeigt die Menge, Rückgängig hilft. B) Bei jeder Menge > 1 Knopf.", "recommendation": "A", "reason": "F12 (−4) ist sichtbar und wertgedeckt. B kostet bei Verkauf und Kombi zu viel."}
- {"id": "U22", "question": "Rückfall, falls der Freitext-Planner in X-live versagt", "options": "A) UI-only: Freitext bucht nie, füllt nur die Leiste vor. B) Freitext bucht nur ≤ Blindgrenze. C) weiter verbessern.", "recommendation": "Schwellen vorab festlegen: < 90 % Genauigkeit → A; 90–95 % → B; ≥ 95 % → Ziel", "reason": "Verhindert eine neue Runde von Prompt- und Wortreparaturen."}

## stages
- {"name": "Stufe 0 · Fundament (ungegatet)", "content": "- goods/sku am Objekt statt Namensidentität.\n- Enges owner mit Transaktionsmarke an bookSale/bookPurchase; ersetzt die breite Stufe-0-Regel in domain.js.\n- Deutsche UI-Texte.\n- pay direkt, auch Goldgeschenk und Trinkgeld SC→NSC.\n- Lokale Quittung für reine Tresenklicks (Gildenmuster).", "gate": "U5, U8, U9", "removable": "- Namensidentität trade.js:539-557 (~20 Zeilen).\n- Pay-Karte für eindeutige Beträge (Teil der 8 Kartenemitter in 7 Funktionen).\n- Die 7 owner-Zeilen in domain.js und 2 in commands.js werden durch eine schmalere Regel ersetzt.", "risk": "- Ohne Marke bleiben verkaufte Dinge ownerlos.\n- Testbasis 5070/5051/19 (X0) muss grün bleiben."}
- {"name": "Stufe 1 · Angebotsleiste und Knopf", "content": "- Deterministische Leiste am Sitz; „gesehen“ = angezeigt.\n- Vorbefüllter Knopf statt Textbestätigung.\n- Quittung mit Rückgängig bis zum nächsten Zug.", "gate": "U13, U14; UI-Entwurf", "removable": "- M3-Logik in consent.js.\n- bookedSince-Brücke.\n- Tresensperre counter.js:69-74.\n- Kartenemitter für offer.accept.", "risk": "- Die Leiste kann den Erzählfluss stören.\n- Ein Erzähler mit abweichender Zahl macht den Widerspruch sichtbar (L14). Ehrlicher als heute, aber ein Immersionsbruch."}
- {"name": "Stufe 2 · Orte, Tabellen, Ankauf", "content": "- Atlas-Sitze (kuratiert) und Engine-Ankaufsfenster 75/50 % mit Händlerfilter.\n- Klassen-, Unterkunfts- und Diensttabelle.\n- Fährpreis auf der Reiseoption.\n- Erzähler-Preiszeilen nur in Handelszügen.", "gate": "U3, U11, U15, U16, U17", "removable": "- Erzählergebote für Beute und Planner-Regeln sell/BID/Verkaufsregel.\n- Fährbeispiel und Regel „8-trade“.\n- Planner-Streichliste gesamt: 6.321 Zeichen ≈ 1.580 Tok → 392 Tok (MESSUNG X4).\n- Extractor-Angebotserfassung für Klassenware.", "risk": "- Kurationsaufwand von 578 Adressen.\n- 65 Dörfer ohne Sitz.\n- Tabellenwerte brauchen Nutzerfreigabe.\n- Der Ankauf stellt den Händler als NSC nicht dar."}
- {"name": "Stufe 3 · Freitext-Direktbuchung und Feilschprobe", "content": "- Planner trade{line, qty, dir} bucht direkt bei angezeigter Zeile; sonst Knopf (U14-D).\n- Feilschen als sichtbare Probe.\n- Bedingte Angebote als Knopf nach der NSC-Antwort.", "gate": "X-live mit den Schwellen aus U22 und U18; U4, U19", "removable": "- offer.accept/offer.decline-Kommandos und BID-Regeln.\n- Wortmuster ~245 → 110–140 (Synthese §4).\n- Regexbestand derzeit 169 Literale + 33 RegExp().", "risk": "Natürliche Häufigkeit von F19/F25 unbekannt; Erstkontakt organischer Händler (X9)."}
- {"name": "Stufe 4 · Abbau der Altpfade", "content": "- A0-Angebotssystem, restliche Kartenemitter.\n- bookPurchase von 5 Aufrufern auf 1.\n- Drei Preisautoritäten auf eine.", "gate": "Stufe 3 stabil über mehrere X-live-Läufe; U10 (RS2-Pin)", "removable": "- ~1.700–2.400 Zeilen laut Synthese §4.\n- Vergleichswert Prototyp: 765 Zeilen ersetzten 2.004 (X6).", "risk": "Regressionen in 202 Testdateien, die das Ruleset erben."}

## removal
Konkret und mit Voraussetzung:

(1) Namensbasierte Warenidentität trade.js:539-557 und GEAR_WORDS-Wortgate (r8). Voraussetzung: goods/sku am Objekt (Stufe 0).

(2) Acht Kartenemitter in sieben Funktionen und die #pay-Karte für eindeutige Beträge (Kanon L149). Voraussetzung: pay direkt (U5) und Knopf statt Karte (U14).

(3) Tresensperre counter.js:69-74, bookedSince-Brücke (r4) und M3-Pfad in src/v5x/consent.js. Voraussetzung: Leiste (U13).

(4) Planner-Systemprompt, Streichliste laut MESSUNG X4:
- BID-Regel 272 Zeichen, pay mit Kartenregeln 896;
- buy 567, sell 562, offer.accept 1.429, offer.decline 58;
- Fährbeispiel 576, Verkaufsregel 301, BID-Beispiel 267, „8-trade“ 574.
Zusammen 6.321 Zeichen ≈ 1.580 Tok, ersetzt durch 392 Tok (netto −899 bis −1.133 Tok je Planner-Aufruf). Der Extractor spart −760 Tok. Voraussetzung: Ankaufsfenster (U15), Fähre an Reiseoption (U11), Zeilen-ID im Planner (Stufe 3).

(5) Erzählergebote für Beute samt Erfassung, Kopf=Posten für Klassenware. Voraussetzung: Klassentabelle (U3). Erfassung bleibt nur für die 8,2 % außerhalb jeder Klasse (X8b).

(6) Marktblock src/v5x/narrator_block.js in der Fassung „alle Sitze am Ort“ (X4 +452 Tok). Er wird zu einer Sitzzeile nur im Handelszug (U17) oder entfällt ganz (U17-C).

(7) Breite Stufe-0-Eigentumsregel (domain.js +7, commands.js +2): ersetzen statt erweitern.

(8) Wortmuster: 169 Literale + 33 RegExp() heute; Synthese-Ziel ~245 → 110–140. Mit dem Ankaufsfenster und ohne Erzählerbeutegebote fällt ein weiterer Teil der Verkaufsmuster weg. Die genaue Zahl habe ich nicht gezählt.

(9) Nach X-live: A0-Angebotssystem, offer.accept/decline, bookPurchase-Vielfalt (5 Aufrufer). Gesamt laut Synthese §4 ~1.700–2.400 Zeilen; v5x ersetzte 2.004 Zeilen durch 765 (X6).

Nicht abbauen: Extractor je Zug (X8a), Geschenkpfad NSC→SC (U20), Questlohn/Gildenpfad (ENT-471).

## player_experience
GEWICHTUNG der Fehlerarten aus Spielersicht, von schlimm nach harmlos:
(1) Stille Abweichung mit mechanischer Folge (D). B07: Die Ration ist „sealed“, der Spieler merkt es erst später und verliert Vertrauen in Buch und Erzählung. Das ist das Schlimmste, weil der Spieler den Fehler weder sieht noch korrigieren kann.
(2) Unsichtbarer Verlust gegen den Spieler über der Blindgrenze: F19-48 (Frage als Kauf, −48), F25 (Gold an den falschen NSC).
(3) Wiederkehrende Nichtbuchung und Bestätigungsketten (N), etwa „ich sagte kaufen, nichts passiert“. Heute blindes Unterkunft-buy 0/15, blindes sell 1/38. Ein Textbestätigungszug kostet einen vollen Umlauf mit 3 Aufrufen; die Wartezeit hängt vor allem an der Ausgabelänge (~55 ms/Token).
(4) Sichtbarer, kleiner, umkehrbarer Fehlgriff (F11 −1, F12 4 Fackeln). Er fühlt sich an wie ein Fehlklick, wenn eine Quittung ihn zeigt und Rückgängig ihn heilt.
(5) Spielergünstige P (F18 geschenkter Dolch) und harmlose D (L77 ausgeschmücktes Abendessen).
Ein Knopf statt Textzug macht aus (3) eine Sekunde. Die Leiste macht aus (1) einen sichtbaren Widerspruch.

GESCHÄFTSARTEN
- Kauf. Ziel: Der Spieler betritt „Tin Star — Schmiede“, die er beim Stadtbesuch schon kennt. Die Leiste zeigt „Langschwert · 15 Gold [Kaufen]“. Ein Klick bucht sofort mit lokaler Quittung, oder „Ich nehme das Schwert“ bucht vor der Erzählung, und der Erzähler spielt den Schmied. Heute ist das faktisch zweistufig: 57 von 72 Angebotsbuchungen kommen einen Zug nach dem Angebot, nur 2 im selben Zug (tx2.mjs). Gegen ein bestehendes Angebot bucht Freitext Kauf 16/18. Die Leiste behält das gute Muster bei und streicht die M3-Rückfrage.
- Verkauf ist der wichtigste Hebel. Er ist mit 34,2 % die häufigste Absicht und braucht heute am meisten Züge: nur 8/27 in einem Zug, blindes sell 1/38, T88 123 vs. 37/39/42, U33 „5 Gold für 5 Waffen“. Ein Ankaufsfenster „Alles verkaufen · 37 Gold“ liefert das klassische CRPG-Vergnügen, den Beutewert zu kennen. Der Händler darf murren, die Zahl bleibt fest.
- Unterkunft und Dienst. Heute bucht blindes „ein Zimmer bitte“ 0/15, mit Angebot 14/15. Mit „Zimmer · 5 Silber“ in der Wirtshausleiste bucht schon der erste Satz.
- Feilschen. Selten (8 Züge im Korpus), aber Würze. Es soll eine Fertigkeit sein, keine Bisektion: sichtbare Probe „Feilschen: 13 statt 15 Gold“, der Erzähler spielt den Dialog, ein Versuch je Tag. Bewusstes Nachfeilschen kam nicht vor (X8c 0/5).
- Geschenk und Trinkgeld. „Ich gebe dem Bettler 2 Gold“ bucht sofort über pay. Der eigene Betrag ist Zustimmung, es braucht keine Karte (heute I52 Kupfer über eine Karte). NSC→SC-Geschenke bleiben Erzählmomente über den Geschenkpfad.
- Questlohn und Gilde bleiben wie heute; Nutzerlob in User34.
- Fähre: „Überfahrt · 2 Gold“ auf dem Reiseknopf. Bezahlen und Reisen sind ein Akt, ohne Fährbeispiel im Planner.
- Kombi. „Felle, Seil und ein Zimmer“ (S10, 5–12 % der Absichten) bucht jede angezeigte Zeile einzeln. Die Quittung zeigt alle Posten, jede mit Rückgängig.
- Abbruch. Ohne Zustimmung wird nichts gebucht. Nach der Buchung helfen Rückgängig, Edit oder Reswipe, weil die Buchung am Spielerdatensatz hängt.

FREITEXT GEGEN UI
Beide Wege sind vollwertig. Die UI ist der schnelle Routineweg mit 0 Aufrufen; echte Nutzer nutzten ohne Gildengebühren den HUD etwa 2:1 (tx1.mjs: Nutzer text 51, davon 42 Gildengebühren, HUD 21). Freitext ist der Rollenspielweg und wird nie mit einem Textzug bestraft, schlimmstenfalls mit einem vorbefüllten Knopf.

Meine Antwort auf die Kernfrage: Die UI bzw. der Tresen bucht immer. Freitext bucht direkt, wenn die Zeile angezeigt ist; sonst leitet er in die Leiste. Das ist ein Hybrid und weder „Freitext bucht immer“ noch „nur UI“.

## performance
BELEGT
- Tresenklick: 3 Klicks, 0 Aufrufe (r4_ui_freitext).
- Freitext mit bestehendem Angebot: 3 Aufrufe (Planner, Erzähler, Extractor).
- Freitext ohne Angebot heute: ≥ 6 Aufrufe und ≥ 4 Nachrichten (r4).
- v5x mit M3: S1-Freitext 9 statt 4 Aufrufe, S11 18 statt 10 (X5).
- Engine-Laufzeit vernachlässigbar: T88 1,29/1,91 ms (X7).
- Tokens (X4): Planner netto −899 bis −1.133 Tok, Extractor −760 Tok, Erzähler am Markt +452 Tok (Stopp).

ZIELWERTE (abgeleitet, nicht gemessen)
- Freitextkauf einer angezeigten Zeile: 3 Aufrufe in 1 Nachricht, also kein Zusatz gegenüber einem normalen Zug.
- Rückfallknopf: 0 Aufrufe.
- Reiner Klick mit lokaler Quittung: 0 Aufrufe. Das spart eine ganze Erzählung; bei ~150 Token und ~55 ms/Token sind das grob 8 s (Schätzung aus der Kontextforschung).
- Verkauf über das Fenster: 1 Zug statt heute im Mittel 2–3 (gaps.mjs: Verkauf {1:8, 2:10, 3:4, 4:1, 5:3, 7:1}).
- Unterkunft: 1 Zug statt {1:10, 2:3, 3:4}.

OFFEN (X-live)
- Erzählertokens mit Sitzzeile nur in Handelszügen; ich vermute deutlich unter +452, gemessen ist das nicht.
- Anteil der Freitextkäufe, die auf den Knopf zurückfallen.
- Wirkung der Leiste auf die Ausgabelänge des Erzählers.

## extensibility
Die Zielarchitektur ist für Erweiterungen gebaut, weil sie Preis und Identität über Klasse und Objekt bestimmt statt über Label und Prosa.
- Ausrüstung (ENT-495/496): Das Profil (Qualität, Herkunft, Effekte) sitzt an sku/Objekt; Preis = Klassenbasis × Qualität (später × Region × Händler). Wiederverkauf eines Fundes läuft über das Ankaufsfenster (50 %) und behält die Objekt-ID. Damit ist eine offene Frage von ENT-498 beantwortet: Ein Unikat bleibt beim Weiterverkauf erhalten.
- Seltene Waren: eine Zeile mit Bestand 1, an ein Objekt gebunden. Das Auffüllen nach 24 h (ENT-486) darf Unikate nicht neu erzeugen; die Bestandsregel gilt je sku-Klasse, nicht für Unikate.
- Regionale Unterschiede: Faktor am Sitz bzw. an der Atlasregion. Der Atlas kennt die Regionen schon; ein Feld genügt, ohne Wirtschaftssimulation (DISKUSSION 15.12.: keine Wirtschaftssimulation).
- Besondere Händler: Die 46 „bei“-Einträge tragen schon ein Profil („Ankauf von Harz und Fellen“, „First Weigh — Ankauf von Monsterteilen“, „Even Edge — Ankauf von Rohkristall“, „Clear Jar — Apotheke“). Daraus werden Ankaufsfilter und Warenklassen. Sie sind sofort ein Spielelement, etwa „Monsterteile bringen hier mehr“.
- Handwerk und Auftrag (ENT-497/498): ein Auftrag ist eine Zeile mit zwei Buchungen, Anzahlung per pay und Abholung als Handelskopf mit owner. Die Dauer läuft über die Engine-Uhr, Material ist eine Verkaufs- oder Abgabezeile. Damit gilt für Auftragsarbeit dasselbe Muster wie für jeden Kauf: eine Zeile, eine Zustimmung, eine Buchung. Offen bleibt laut ENT-498 die Bindung der Varianten; dafür braucht es die gemeinsame Planung mit der Kampfforschung.
- Synergie mit dem Kampf: Beute aus Engine-Kämpfen geht ohne Erfassung direkt ins Ankaufsfenster.

## xlive_plan
Nur ein Vorschlag, nicht ausgeführt. Ein kleiner bezahlter Lauf mit GLM-5.3-Flash low in allen Rollen, mit Prototyp Stufe 1–3: Leiste, Knopf-Rückfall, Rückgängig, Ankaufsfenster, Sitzzeile nur im Handelszug.

UMFANG
(a) ~120 geskriptete Freitext-Handelszüge über S1/S5/S10/S11/S15, Unterkunft, Fähre, Verkauf und Geschenk, je Absicht 3 natürliche Formulierungen.
(b) 25 adversariale Formulierungen der Muster F11/F12/F18/F19/F25.
(c) 2 kurze freie Spielsitzungen mit je ~40 Zügen in einer Atlasstadt und einem Dorf (organischer Händler).
Gesamt ~200 Züge, also ~600 Aufrufe.

MESSGRÖSSEN
- Planner-Genauigkeit bei Zeile, Menge und Richtung.
- P je Klasse: gegen den Spieler über der Blindgrenze, ≤ Blindgrenze, spielergünstig.
- F19-Rate (Frage als Kauf).
- Anteil Erzählungen mit Zahl ≠ Leistenpreis, mit und ohne Sitzzeile.
- Knopf-Rückfälle und N je 10 Handelsgeschäfte.
- Züge bis zur Buchung für Verkauf, Unterkunft und Kauf.
- Tokens je Rolle am Markt.
- Erstkontakt organischer Händler: Sitz im ersten Zug ja/nein.

ENTSCHEIDUNGSSCHWELLEN
- Planner ≥ 95 % → Freitext-Direktbuchung; 90–95 % → direkt nur ≤ Blindgrenze; < 90 % → UI-only als Rückfall (U22).
- P gegen den Spieler über der Blindgrenze: ein einziges → dieser Pfad nur per Knopf.
- F19 > 1 % → Planner-Feld ask/trade (U19-B).
- Abweichende Erzählerzahl ≤ 5 % → Sitzzeile im Handelszug; > 15 % → Erzähler ohne Zahlen (U17-C).
- Knopf-Rückfälle ≤ 1 je 10 Geschäfte, ≥ 90 % der Geschäfte an angezeigten Zeilen in 1 Zug.
- Erzählertokens im Handelszug ≤ +150 gegenüber A0.
- Erstkontakt organischer Händler < 70 % → für Dörfer Tresen auf Abruf statt Extractor-Typisierung.

## radical_alternative
Ernsthaft geprüft habe ich „Nur die UI bucht; Freitext erzählt und füllt höchstens den Korb vor“, also das reine CRPG-Händlerfenster.

DAFÜR
- Planner-P (F11, F12, F19, F25) fallen konstruktiv weg.
- Blindgrenze, M3, Kopf=Posten und die Planner-Handelsregeln (~1.580 Tok) entfallen.
- Nutzer nutzen den HUD für echten Handel schon etwa 2:1 (ohne Gildengebühren).
- Klicks kosten 0 Aufrufe, der Code ist der einfachste.

DAGEGEN
- Jeder Freitextkauf braucht einen Klick. Das widerspricht „Freitext bleibt vollwertig“ (DISKUSSION 15.12.) und dem Geist von Kanon §1 (keine Pflichtbestätigungen).
- Freitext gegen ein bestehendes Angebot bucht heute schon 85–93 % (Kauf 16/18, Unterkunft 14/15, Verkauf 21/24). Die Variante würde funktionierende Rollenspielmomente in Klickarbeit verwandeln.
- Trinkgeld und Bestechung über das UI wirken unnatürlich.

URTEIL: Nicht als Ziel, aber als vorab festgelegter Rückfall, falls X-live < 90 % Planner-Genauigkeit zeigt (U22). Für Zahlungen mit eigenem Betrag (pay) gilt der Rückfall nicht; sie bleiben immer direkt.

Ebenfalls geprüft und verworfen:
- V5 „Engine bepreist alles, Quittung ohne Extractor“: X8a 22,7 % Nicht-Handelsfakten, X8b 8,2 % außerhalb jeder Klasse, ENT-417.
- „Erzähler nennt nie Zahlen“: als Rückfall U17-C behalten, als Ziel zu steril.

## doubts
Gegenproben mit Offline-Skripten in [Notizen]/reassess/ (via.mjs, via2.mjs, tx1.mjs, tx2.mjs, tx3.mjs, blind.mjs, gaps.mjs), alle lesend auf tools/v5x/corpus/load.mjs und out/v5x/corpus_kinds.json.

(a) „Freitext buchte in II-B 0 von 9“ (r5_belege, Synthese U5) überzeichnet. Echte Same-Turn-Zahlungsabsichten sind nur I52 und L77. Die übrigen sind Anfragen oder Questakte; I334 war eine Anfrage, gekauft wurde in I337 über den HUD.

(b) „N 52 % vs. 23 %“ (KRITIK) ist ein Artefakt der Fehlermenge (tx3.mjs). In den guten Fassungen hat v5x N4, alle gewollt. Die N entstehen fast nur aus eingeschleusten Fehlern: v5x K8 N33 D2 P4 auf 47, A0 K5 N6 D7 P4 auf 22. v5x verwandelt also D/P in N. Das ist die gewünschte Richtung, solange N sichtbar ist.

(c) S0a als „grundsätzlich“ (ERGEBNISSE §7) halte ich für ein Artefakt der breiten Stufe-0-Regel. Umgekehrt gilt: Die Synthese-Regel §2.3 „object.moved ändert owner nie“ ließe ohne Transaktionsmarke verkaufte Ware ownerlos, weil bookSale nur object.moved, coin.changed und transaction.completed emittiert (Code gelesen).

(d) Der X2-S1-Stopp betrifft den Fall „Freitextkauf über der Blindgrenze ohne Anzeige“. Er ist eine Folge von M3, kein Planner-Fehler.

(e) Die X5-Kosten sind aufgebläht, weil die Bestätigung ein Textzug mit 3 Aufrufen ist statt eines Klicks mit 0 Aufrufen.

(f) Den X4-Stopp könnte man mit einer Sitzzeile nur im Handelszug vermeiden. Das ist eine unbelegte Hypothese.

(g) Das X3-Kriterium „0 P“ trifft A0 genauso (F19 bucht dort ebenfalls) und widerspricht der Kanon-Fehlertoleranz.

EIGENE UNSICHERHEITEN
- Der Korpus ist zum Großteil simuliert: Batch 1204 Züge, alle Text. Die Kanalpräferenz stützt sich auf wenige echte Nutzerzüge (Nutzer text 51 / HUD 21, II-B text 3 / HUD 8).
- Die Atlas-Zuordnung habe ich nur stichprobenhaft geprüft (Royal Mint falsch typisiert); die Kurationsquote ist unbekannt.
- Ob Erzähler sich an die Leiste halten, ist offen. J1 Q2 und L14 sprechen dagegen; dann wird D zu einem sichtbaren Zahlenwiderspruch, besser, aber nicht gut.
- Den Umsetzungsstand von ENT-486 (Ankauf 75/50 %) im Code habe ich nicht geprüft.
- Die Klassifikation von I52/L77 und die Fehlergewichtung sind meine Einschätzung.
- Die F24-Bisektion per Edit nehme ich bewusst hin.
- Die Wartezeitschätzung (~8 s je eingesparter Erzählung) ist abgeleitet, nicht gemessen.
- Ob eine lokale Klickquittung Kanon L354 („Handel bleibt erzählter Zug“) verletzt, muss der Nutzer entscheiden (U8).
