# 03 · Mehrere Varianten mit Vor- und Nachteilen

[Bericht](README.md) · zurück: [02 Belege aus Spiel und Code](02_BELEGE_SPIEL_UND_CODE.md) · weiter: [04 Experimente](04_EXPERIMENTE.md)

**Kurzfassung**

1. Fünf Varianten (V1–V5) wurden unabhängig voneinander entworfen. Sie beantworten dieselben fünf Leitfragen verschieden: Wer setzt den Preis, wann wird gebucht, wie wird Zustimmung erkannt, wie wird Ware identifiziert, und was tut der Erzähler noch?
2. Drei Gutachter haben die Varianten mit je eigenem Blickwinkel bewertet. **V5 hat die höchste Punktsumme (131), V1 die beste Borda-Wertung (14).** Die Punkte sind ungewichtet addiert, die Ränge tragen die Gewichtung jedes Gutachters. Der ganze Punktevorsprung von V5 vor V1 (9 Punkte) entsteht in den drei miteinander verbundenen Kostenkriterien.
3. **V3 lag bei allen drei Gutachtern auf dem letzten Rang.** Erzählte Preise lagen nur zu 41 % im vorgesehenen Band. Ohne Pflichtzeile am Ende des Prompts fehlte der angehängte Datenblock laut einem Codekommentar in einem früheren Test in 6 von 9 Antworten (keine eigene Messung, §3.5).
4. Alle fünf Entwürfe kamen ohne Absprache auf dieselben drei typisierten Fakten: Eigentümer am Objekt, Warenklasse bzw. Artikelkennung (SKU) und ein Gewerbe-Feld statt Wortlisten.
5. Die Synthese vor dem Experiment nahm V1 als Basis und übernahm Teile aus V2–V5. **Das Experiment hat wesentliche Annahmen dieser Synthese nicht bestätigt** ([04](04_EXPERIMENTE.md)). Die Empfehlung ist deshalb in [06](06_ZIELEMPFEHLUNG.md) neu gefasst.
6. Drei Ideen sind nach Messung verworfen oder nachrangig: der Kurzmodus ohne Extractor (X8a), die Zuordnung von NSC-Antworten (X9) und ein reines Preisband.

---

## Begriffe und Kennzeichnung

| Begriff | Bedeutung in diesem Kapitel |
|---|---|
| A0 | Der Produktstand, gegen den verglichen wird. Entwürfe und Gutachten beziehen sich auf .300 (8a840f39), das Experiment auf .301 (c5ba68ec). |
| II-B | Naturtestkorpus mit drei Spielläufen (ivo, linn, mara), aufgezeichnet auf .298. Daraus stammen die meisten Belegfälle. |
| Planner | Modellrolle, die den Spielertext in Engine-Befehle übersetzt (z. B. „Angebot annehmen, Zeile l1“). |
| Erzähler | Modellrolle, die die Antwortprosa schreibt (im Code „Narrator“). |
| Extractor | Modellrolle, die nach der Erzählung Fakten aus der Prosa liest, heute auch neue Angebote und Preise. |
| HUD, Tresen | Handels-UI; gebucht wird ohne Modellaufruf. Routinehandel am Tresen bleibt ganz ohne Aufruf, ein HUD-Kauf läuft danach als erzählter Zug ([01](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md) §1.3). „Tresen“ ist die Bühnenansicht mit Warenkorb. |
| SKU | Typisierte Artikelkennung, z. B. `potion.hp`, unabhängig vom erzählten Namen. |
| Blindgrenze | Betrag, ab dem ein Kauf zu einem nicht gesehenen Preis nicht gebucht, sondern erst angeboten wird (Quote). |
| K / N / D / P | Ergebnisklassen: korrekt gebucht · nicht gebucht, sichtbar (richtig oder Frust) · stille Divergenz (Prosa ≠ Buch, ohne Fehlbuchung) · Fehlbuchung. |
| ENT-…, L… | Einträge im [Entscheidungsregister](../../ideenregister/REGISTER.md) bzw. Zeilen im [Designkanon](../../02_DESIGN_KANON.md) (Zeilennummern nach Stand der Quelle). |

**Belegfälle, auf die sich die Entwürfe stützen** (Einzelheiten in [R5](analyse/bestandsaufnahme/R5_BELEGE.md) und [R8](analyse/bestandsaufnahme/R8_GEGENPRUEFUNG.md)):
- **L14:** Ein Schmied entsteht erst in der Erzählung. Prosa nennt 8/14/22/10 Gold, gebucht werden 80/80/140/96.
- **T88:** Felle werden erzählt für 37/39/42 Gold gehandelt; die Engine hätte 123 Gold geboten.
- **L77:** Ein Abendessen wird erzählt, aber nicht gebucht.
- **B03/L71:** Verkaufte Ware kann ohne Zahlung zurückgenommen werden.
- **Rudd (I331):** Grundwarenliste eines Krämers; nur 3 von 8 Waren deckt eine Engine-Tabelle.

**Kennzeichnung:** [M] gemessen oder geprüft (Probe, Test, Codestelle) · [Z] gezählt · [E] geschätzt · [W] Wertung oder Vermutung. Zahlen ohne Kennzeichen sind aus der genannten Quelle übernommen. Codestellen gelten für Stand c5ba68ec, sofern nicht anders angegeben.

---

## 1 · Leitfragen und zwei Denkrichtungen

### 1.1 Fünf Leitfragen

Jede Variante wurde an denselben fünf Fragen gebaut. Die Spalte „A0 heute“ fasst die Bestandsaufnahme zusammen ([R8](analyse/bestandsaufnahme/R8_GEGENPRUEFUNG.md) §4.8, §1.14, §4.1; [R3](analyse/bestandsaufnahme/R3_LLM_ROLLEN_TOKEN.md) D1–D6; [R4](analyse/bestandsaufnahme/R4_UI_FREITEXT.md) §2.3).

| Leitfrage | A0 heute | Spannweite der Varianten |
|---|---|---|
| 1. Wer setzt Preise? | Drei Preisautoritäten nebeneinander: Engine-Formel (F-Ausrüstung, Kanonangebote, Tresenprojektion), Erzähler (alles andere), alter Erzählerpreis (Nachschub). Welche gilt, entscheiden Ort und Reihenfolge. | Nur die Engine (V5) · Engine, wo eine Regel existiert, sonst der Erzähler (V2, V1 mit Engine-Profilen) · Erzähler innerhalb eines Bandes (V3) · wie heute, aber mit einer gemeinsamen Projektion (V4) |
| 2. Wann wird gebucht? | Drei Zeitpunkte: vor der Erzählung (HUD, eindeutiger Freitext), nach der Erzählung im Abgleich (`world.js`), über Zahlungskarte und `#pay`. | Ein Zeitpunkt vor der Erzählung (V1, V5) · zwei Zeitpunkte mit derselben Buchungsfunktion (V2) · nach der Erzählung am Antwortdatensatz (V3) · wie heute (V4) |
| 3. Wie wird Zustimmung erkannt? | Freitext über Wortprüfungen auf Spielertext und Prosa (`acceptanceWhy`, `wordsChoose`, Verkaufs-/Kauf-Regex), HUD über Zeilen-ID. | Zeilen-ID bzw. SKU plus Menge (V1, V2, V5) · ein Kaufwunsch gilt als Vorabzustimmung bis zum Bandrand (V3) · heutige Prüfungen auf gemeinsamer Projektion (V4) |
| 4. Wie wird Ware identifiziert? | Über Namen. Ein geteiltes Wort reicht für „dieselbe Ware“ (Fall I334). Der erzählte Name lebt nur als `appearance` und erreicht weder Planner noch UI. | SKU bzw. Warenklasse an Zeile und Objekt (alle fünf); bei V3 als Typ im Erzähleranhang |
| 5. Was macht der Erzähler? | Erzählt, nennt Preise, erfindet Händler und Ware. Bei regulärer F-Ausrüstung überschreibt die Engine danach still (L14). | Spricht Engine-Zahlen aus, erfindet keine Standardware (V1) · nennt Zahlen nur für Ungeregeltes (V2) · schlägt mit einem Datenanhang vor (V3) · wie heute, sieht aber alle Engine-Preise (V4) · Quittung in 1–3 Sätzen (V5) |

### 1.2 Zwei Denkrichtungen

Die Entwürfe bewegen sich zwischen zwei Vorbildern [W]:

| | Klassisches Videospiel-RPG | Dynamisches LLM-Rollenspiel |
|---|---|---|
| Bild | Händlerfenster mit Inventar und festen Preisen; Klick, Buchung, kurzer Satz | Händler, Ware und Preis entstehen im Gespräch; Feilschen ist eine Szene |
| Stärke | Jede Zahl stimmt; keine Modellaufrufe für die Buchung; gleiches Verhalten bei Klick und Text | Spontaneität, Lokalkolorit, Sonderwünsche, Händlerpersönlichkeit |
| Schwäche | Gleichförmige Händler; was nicht im Katalog steht, existiert nicht | Zahlen und Identitäten aus Prosa sind fehleranfällig; die Engine muss nachträglich deuten |

Die Bestandsaufnahme trennt entsprechend: Wertvoll sind die Freiheiten bei Szene, Charakter, Unikat und Lokalkolorit. Fehlerträchtig sind Zahlen und Identitäten ([R3](analyse/bestandsaufnahme/R3_LLM_ROLLEN_TOKEN.md) §4). Gutachter J1 ergänzt: Erzählfreiheit ist ungefährlich, wo die Ware keine Spielmechanik hat, und gefährlich bei Waffen, Tränken und Ankauf ([J1](analyse/entwurf/BEWERTUNG_J1.md) §2).

**Einordnung [W]:** V5 liegt am nächsten am Videospiel. V1 nimmt dessen Kern und behält die volle Erzählung. V2 ist der Mittelweg (Engine, wo eine Regel existiert, sonst Erzähler). V4 behält das heutige Mischsystem und vereinheitlicht nur die Preisquelle. V3 liegt am nächsten am LLM-Rollenspiel.

---

## 2 · Die fünf Varianten

### 2.0 Überblick

**Steckbrief**

| | V1 Engine-Angebot zuerst | V2 Vertragsbuch | V3 Erzähler schlägt vor + Preisband | V4 Konservative Konsolidierung | V5 Handel als Spielmodus |
|---|---|---|---|---|---|
| Kernidee | Engine erzeugt vor der Erzählung ein Schaufenster je Händler | Jedes Geldereignis ist ein Vertrag mit Posten; eine Buchungsfunktion | Erzähler hängt einen versteckten Datenblock an; Engine prüft gegen ein Band | Rollen bleiben; eine gemeinsame Preisprojektion für alle Leser | Handelszug mit Engine-Sortiment; Erzählung als kurze Quittung |
| Preisquelle | Engine (Fenster, Feilschwurf, Profile für Unikate) | Engine, wo eine Regel existiert; sonst Erzähler, einmal erfasst | Erzähler innerhalb eines Bandes um einen Referenzpreis | wie heute, Band ×0,5–×2 statt stiller Überschreibung | nur Engine (Sortiment, Wurf, Dienstkatalog) |
| Buchungszeitpunkt | vor der Erzählung | vor der Erzählung (Spielerzustimmung) und nach der Extraktion (Zusage der Gegenseite) | nach der Erzählung, am Antwortdatensatz | wie heute | vor der Erzählung, atomar je Gegenpartei |
| Zustimmung | Zeilen-ID/SKU + Menge | Vertrags-ID + Menge | Kaufwunsch = Vorabzustimmung bis zum Bandrand | heutige Prüfungen | Position im Sortiment; Blindgrenze |
| Warenidentität | SKU (Qualität Teil der SKU) | `sku`/`goods` mit `origin` je Zahl | Typ im Anhang (`gear:<base>:<quality>`, `potion:<id>` …) | `sku`, `label`, `goods` an der Zeile | `sku` im Sortiment |

**Verantwortung je Rolle**

| Rolle | V1 | V2 | V3 | V4 | V5 |
|---|---|---|---|---|---|
| Planner | wählt Fensterzeile per ID + Menge; typisiert das Gewerbe beim Betreten (`go{trade}`) | `agree {Vertrag, Menge}`; bei N6 Gewerbe im `go` | meldet Kaufwunsch ohne Preis | wie heute, liest `quoteBook` | bildet den Zug auf Sortimentspositionen ab |
| Erzähler | spricht Fensterpreise aus, erfindet keine Standardware | nennt Zahlen nur für Ungeregeltes | nennt Preis und schreibt den Datenanhang | wie heute, sieht `quoteBook` und BOOKED | 1–3 Sätze Händlerstimme, keine eigenen Zahlen |
| Extractor | meldet keine Angebote und Gebote mehr | erfasst Erzählerverträge und NSC-Zusagen | entfällt für Wirtschaft | wie heute, erfasst neue Zeilen einmal | im reinen Handelszug übersprungen (Kurzmodus) |
| Engine | Fenster, Buchung, Feilschwurf, Unikat- und Anfertigungsprofile | `settle()`: alle Posten oder keiner; Kopf = Summe der Posten | prüft Händler, Typ, Band, Prosa, Börse, Eigentum; bucht | Projektion, Transaktionshelfer `coinTransfer` | Sortiment, Wurf, Dienstwirkung, Direktzahlung, Blindgrenze |
| Tresen | dieselben Fensterzeilen | stehende Verträge | unverändert | dieselbe Projektion | dasselbe Sortiment |

Der heutige Handelscode umfasst etwa 7.000 Zeilen ([R7](analyse/bestandsaufnahme/R7_KOMPLEXITAET.md); Bezugsgröße in V1). Alle Abbauzahlen unten sind Schätzungen der Entwürfe [E] und wurden von J3 nur stichprobenartig nachgemessen.

### 2.1 V1 · Engine-Angebot zuerst

Quelle: [V1_ENGINE_ANGEBOT_ZUERST.md](analyse/entwurf/V1_ENGINE_ANGEBOT_ZUERST.md)

**Kernidee.** Jeder Händler bekommt ein typisiertes Gewerbe (`entity.trade`, Schlüssel aus `rules.settlements.trades` plus `trainer`, `healer`, `guild_exchange`, `ferry`, `curio`). Aus Gewerbe × Siedlung × Rang × Region erzeugt die Engine **vor der Erzählung** ein Schaufenster: ein Angebot mit der ID `offer.window.<seller>.<at>.<day>`. Dieselben Zeilen lesen Planner, Erzähler (Block TRADE HERE NOW), Tresen und Buchung. Laut Entwurf wird aus drei Preisautoritäten eine und aus drei Buchungszeitpunkten einer [E].

- **Buchung:** vor der Erzählung über die vorhandenen Funktionen `bookPurchase`/`bookSale`.
- **Preisquelle:** der Fensterpreis ist verbindlich. Abweichungen nur über den Feilschwurf der Engine, Beziehung oder Region. Unikate und Anfertigungen sind Engine-Profile mit Preisformel.
- **Was nicht im Fenster steht, ist hier nicht zu kaufen.** Der Erzähler darf das ausspielen, aber keine Ersatzware mit eigenem Preis anbieten.

**Beispiel (aus dem Entwurf).**
- *Freitext:* Bei Mirelle, der Alchemistin, zeigt das Fenster Heiltrank 24, Manatrank 20, Tonikum 15. „Ich nehme einen Heiltrank.“ Der Planner wählt die Zeilen-ID, die Engine bucht −24 Gold vor der Erzählung, Mirelle sagt „Vierundzwanzig, danke.“ Das sind 3 Modellaufrufe in einem Zug; heute sind es mindestens 6 in zwei Zügen ([R4](analyse/bestandsaufnahme/R4_UI_FREITEXT.md) §2.1). „Für zwanzig nehme ich noch einen“ ergibt per Wurf die Untergrenze 22.
- *Tresen:* dieselbe Fensterzeile, ein Klick, 0 Modellaufrufe.
- *Probe P1 [M]:* Mit Zeilen-ID bucht der unveränderte A0-Code 24 Gold (380 → 356). `buy{what:'Heiltrank'}` ergibt dagegen „WANTS — Heiltrank; no price is known“, obwohl das Fenster „Healing Potion“ offen ist. V1 braucht also IDs oder SKUs vom Planner, keine Namen (Sprachgrenze, J1 Q3).

**Vorteile.**
1. Eine Zahl für alle Leser; Tresen und Freitext buchen dieselbe Zeile (UI/Freitext-Zusammenspiel 15/15).
2. Proben [M]: L14 mit gesetztem Schmied: Der grobe Dolch wird zu 48 gebucht, das Jagdmesser (80) mit „30 gold short“ abgelehnt, weil Linn nur 50 Gold hat (P2). T88 ergibt 123 statt 37/39/42, Federn L59 4 statt 7 (P3). Rationen B07 zählen über `travel rations` für den Auftrag (P4). Revision: Regenerate bucht nicht doppelt, Edit rechnet neu (tx [24] → [24] → Edit [48], P5). 39.360 Gitterfälle ohne Invariantenverletzung (P6).
3. Kein Buchungsfakt entsteht aus Prosa, ausgenommen Gaben vom NSC an den Spieler ([J2](analyse/entwurf/BEWERTUNG_J2.md) §0 Nr. 1). Diese Lücke blieb im Experiment als Fehlbuchung F18 bestehen ([prototyp/ERGEBNISSE.md](prototyp/ERGEBNISSE.md) §7 Nr. 2).

**Nachteile.**
1. Der Erzähler verliert die Preisfreiheit für Standardware (Erzählfreiheit 6/15).
2. Die angegebene Abdeckung von 20/25 erzählten II-B-Angeboten ist laut J3 schöngerechnet. Die einzige echte Grundwarenliste (Rudd) liegt bei **3/8** ([J3](analyse/entwurf/BEWERTUNG_J3.md) §1 Nr. 12).
3. Ein erzähltes Unikat bekommt seinen Preis erst im Folgezug.
4. Widerspricht die Prosa dem Buch, gibt es keine Reparatur.
5. Erzählnamen wie „River Blade“ fallen weg; der Planner muss sie aus dem Verlauf erraten (J1 §1.2).
6. Zwei Regelsätze laufen nebeneinander (Ruleset 3 neben 2).
7. Verbindliche Engine-Preise legen Balancefragen offen: Linn hat in L14 50 Gold und kann sich nur den groben Dolch für 48 leisten (Entwurf, Probe P2; ENT-110).

**Kanonkonflikte** (Entwurf §N1–N6):
- N1: Kanon L149, HANDEL-01, ENT-430 „keine neue Handelsarchitektur“. V1 ist der dort genannte „separat zu entscheidende“ Engine-Shop-Entwurf.
- N2: ENT-439 „Listenpreis nur Orientierung“.
- N3: ENT-417 „kreative Waren und Dienste liefert der Erzähler; Feilschen bleibt“.
- N4: Diskussion vom 15.12. „keine still erfundenen Preislisten“.
- N5: W9 „Siedlungscharakter erzeugt keine Händler, Waren oder Preise“.
- N6: L149, ENT-41 „freie Zahlung nur über Karte und `#pay`“.

**Abbau [E].**
- Code: Wegfall ≈ 1.600–2.100 Zeilen (23–30 % von ≈ 7.000), neu ≈ 500–650 (`market.js` 300–400, `market.json` 150–250), ≈ 25–40 neue Tests.
- Prompt: Extractor ≈ −1.150 Tokens statisch und −290 bis −450 im Ausrüstungszug; Planner −700 bis −1.100; Erzähler −700 im Ausrüstungszug, +50 bis +200 im Handelszug.

**Risiken und Bruchstelle.**
- Bruchstelle ist der Moment, in dem ein Händler erst in der Erzählung entsteht (L14). Dort hängt alles an der Typisierung durch ein günstiges Modell. Freigabeschwellen laut Entwurf: 90 % richtige Zeilenwahl, 90 % Preistreue des Erzählers (nur live prüfbar).
- Migration: `campaignSupport` akzeptiert nur Ruleset 2 (`src/v4/runtime.js:112-133`), und 202 Testdateien erben das Start-Ruleset. Kein Entwurf hatte das eingeplant (J3 §2.1).

### 2.2 V2 · Vertragsbuch

Quelle: [V2_VERTRAGSBUCH.md](analyse/entwurf/V2_VERTRAGSBUCH.md)

**Kernidee.** Jedes Wirtschaftsereignis ist ein Vertrag (`deal`) mit Posten (`legs`), einem Status (proposed / agreed / settled / void) und einer Herkunft (`origin`) für jede Zahl. Eine einzige Funktion `settle()` bucht alle Posten oder keinen. Der Transaktionskopf `deal.settled` ist die Summe der Posten. Eigentümer, SKU und Warenklasse stehen am Objekt.

- **Preisquelle:** Engine zuerst, wo der Inhalt eine Regel hat (Ausrüstung, Tränke, Ankauf, Kanon, optional eine Grundbedarfstabelle mit ≈ 12 Einträgen). Sonst nennt der Erzähler die Zahl; sie wird einmal erfasst und nie überschrieben. Bei Engine-Artikeln darf der Händler im Korridor 70–130 % abweichen.
- **Buchung:** zwei Zeitpunkte mit derselben Funktion: vor der Erzählung, wenn der Spieler zustimmt; nach der Extraktion, wenn die Gegenseite zusagt.

**Beispiel (aus dem Entwurf).**
- *Freitext:* „Ich nehme einen Heiltrank.“ Die Engine hat beim Szenenbeginn den Vertrag `d1` projiziert (Heiltrank ×5, je 24). Der Planner gibt `agree {d1, 1}`, `settle` bucht −24 vor der Erzählung; Mirelle: „Vierundzwanzig, wie für jeden.“ Felle verkauft der Spieler zum vorher bekannten Engine-Ankauf von 36. Beim feinen Dolch sagt Mirelle „Hundertzehn“, das ist ein Gegenangebot im Korridor. 3 Aufrufe, über die UI 0.
- *Anmerkung:* Der Entwurf rechnet beim Dolch mit Liste 120. Der F-Listenpreis ist laut J1 140; für das Konzept ist das harmlos ([J1](analyse/entwurf/BEWERTUNG_J1.md) §1.2).
- *Tresen:* stehende Verträge sind die Tresenprojektion; Buchung ohne Modellaufruf.

**Vorteile.**
1. Aus Spielersicht laut J1 am besten ausbalanciert: NSC behalten Handlungsmacht (ablehnen, Gegenangebot), Feilschen bleibt Gespräch, Trinkgeld geht ohne Karte, Erzählnamen bleiben erhalten.
2. Proben [M]: Kopf = Posten gilt heute schon (II-B ivo 8/10, linn 3/3, mara 1/1; Batch 69/69). Eigentum im Fold mit einem 8-Zeilen-Patch, `npm test current` 5.017/5.017 grün (von J3 bestätigt). Warenklasse 7/7.
3. Höchste Erweiterbarkeit (15/15): Posten mit Fälligkeit (`due`) und Vertragsarten tragen Anfertigung und Lohn.

**Nachteile.**
1. Für alles ohne Engine-Zahl bleibt der Extractor die Quelle des Vertrags: Dienste ohne Tabelle, Unikate, NSC-Gebote, Zusagen, Geschenke.
2. Prosa ≠ Buch bleibt möglich.
3. Größter Umbau, auch der Pfade, die heute fehlerfrei laufen (13/13 II-B-Buchungen liefen über HUD bzw. Tresen richtig, [R8](analyse/bestandsaufnahme/R8_GEGENPRUEFUNG.md) §1.11). J3: „der teuerste Umbau für ein Problem, das es nicht gibt“.
4. „Alle oder keiner“ erzeugt Rückfragen.
5. Ohne Gewerbesitz (N6) gibt es vor der Erzählung keinen Schmied, L14 bleibt offen (Probe E4).
6. Der zweite Buchungszeitpunkt erlaubt „Swipe-Feilschen“: Wer neu generieren lässt, bis der Händler ja sagt, kauft billiger (J1).

**Kanonkonflikte** (Entwurf §N1–N7): N1 ENT-430 (neue Architektur, gestuft); N2 ENT-417 und Diskussion 15.12. (Grundbedarfstabelle); N3 L149, ENT-41/42/425 (Direktzahlung statt Karte); N4 ENT-425 (Zustimmung = ID + Menge); N5 ENT-439 (Korridor 70–130 %); N6 W9 (Gewerbesitz); N7 L149 und L354 „Handel bleibt erzählter Zug“.

**Abbau [E].**
- Gezählt [Z]: 44 Buchungspfade: 33 enden in einer Buchungsfunktion, 6 entfallen, 5 sind nicht wirtschaftlich (V2 §6.1, Tabelle). Der Ergebnissatz des Entwurfs darunter nennt 39, zählt dabei aber die 6 entfallenden mit (33 + 6); das widerspricht der eigenen Tabelle, hier gilt die Tabelle. 136 Mechanismen; das Datenmodell trägt 55 % der Mechanismen, aber nur 32 % ihrer Zeilen.
- Code: Wegfall 3.600–4.400, neu 1.350–1.850, netto −2.000 bis −2.900 (30–40 %). J3: über der Obergrenze von 2.700–3.400, die R7 für eine voll engine-autoritative Architektur nennt ([J3](analyse/entwurf/BEWERTUNG_J3.md) §1 Nr. 9).
- Prompt: Planner −2,0 bis −2,5k, Extractor −1,1 bis −1,4k Tokens. J3 hält Planner −1,3 bis −1,8k und Extractor −0,6 bis −1,0k für realistisch (§1 Nr. 7).

**Risiken und Bruchstelle.** Bruchstelle ist der zweite Buchungszeitpunkt: Ordnet der Extractor NSC-Antworten zu ≥ 90 % eindeutig einem offenen Vorschlag zu? Wenn nicht, gilt die Rückfallregel: Eine NSC-Antwort wird nur ein Vorschlag, gebucht wird im nächsten Spielerzug. Das Experiment X9 hat genau das geprüft (§6.2).

### 2.3 V3 · Erzähler schlägt vor, Engine prüft gegen ein Preisband

Quelle: [V3_ERZAEHLER_VORSCHLAG_PREISBAND.md](analyse/entwurf/V3_ERZAEHLER_VORSCHLAG_PREISBAND.md)

**Kernidee.** Der Erzähler hängt an seine Antwort einen versteckten Datenblock `<avereth>{"trade":[…]}</avereth>` an. Die Engine prüft jeden Vorschlag gegen ein Band = Referenzpreis × Korridor (Standard 0,6–1,6 mit ±1 Gold Schlupf, freundlich 0,5–1,4, gierig 0,8–2,0). Der Extractor liest keine Wirtschaft mehr. Ein Kaufwunsch ohne Preis („Ich nehme einen Heiltrank“) gilt als Vorabzustimmung bis zur Bandobergrenze.

- **Buchung:** nach der Erzählung, am Antwortdatensatz. Dadurch bucht ein Swipe nicht doppelt.
- **Preisquelle:** der Erzähler, begrenzt durch das Band. Referenzen kommen aus Engine-Formeln und einer neuen Tabelle für Grundwaren und Dienste (Vorschlag u. a. Ration 1, Mahlzeit 1, Unterkunft 4, Fähre 2 Gold) [E].
- **Asymmetrie (nur Entwurf):** Für den Spieler günstige Ausreißer werden abgelehnt, ungünstige bleiben offen. Das ist nicht geprobt; die Probe lehnt beide Seiten ab.

**Beispiel (aus dem Entwurf).**
- *Freitext:* „Ich nehme einen Heiltrank.“ Mira: „Sechsundzwanzig Gold, heute früh abgefüllt.“ Der Anhang meldet 26; Band 13–40, Prosa und Börse passen, also bucht die Engine nach der Erzählung. 3 Aufrufe in einem Zug. Fehlfall: Mira sagt „acht Gold“ → „Kein Kauf – 8 Gold liegt unter dem Rahmen 13–40“.
- *Tresen:* unverändert, 0 Modellaufrufe.

**Vorteile.**
1. Die meiste Erzählfreiheit (14/15): Händler, Unikat und Preis bleiben in der Szene.
2. Wo die Ware einfach ist, trägt das Band: In der Entwurfsprobe lagen Unterkunft 11/15 und Mahlzeiten 7/8 im Band (J1 Q2).
3. Kein Extractor-Weg für Angebote.

**Nachteile.**
1. **Preistreue:** Ohne Preisführer lagen 38 von 92 historischen Preisen im Band 0,6–1,6 (41 %) und 51 von 92 im Band 0,5–2,0 (55 %). Das Verhältnis Preis zu Referenz reichte bis zum Zwanzigfachen (Probe P7).
2. **Anhangtreue:** Laut Codekommentar fehlte in einem früheren Test der Block in 6 von 9 Antworten, wenn die Pflichtzeile nicht am Ende des Prompts stand (`src/context.js:1665`).
3. „copper“ wurde als 1 Gold gebunden (Probe E4, I52).
4. Zwei Regime (Band und Restextraktion) und „Swipe-Shopping“: Wer neu generieren lässt, bis der Preis passt, kauft billiger (J2).
5. Häufige Ablehnungen am Bandrand; der Spieler müsste neu generieren (J1).

**Kanonkonflikte** (Entwurf §K1–K6):
- K1: Architekturaudit 126 (`patch_plans_10b/architekturaudit_126/`) legt „kein Zurück zu Inline-Reports“ fest; die heutige Ausgaberegel `V4_OUTPUT_LINE` sagt „No <avereth> block“ (`src/context.js:514`).
- K2: W3/W5, keine Preisdeckel und keine erfundenen Preislisten.
- K3: ENT-430 und W1 (neue Architektur; Extractor erfasst Angebote).
- K4: Direktzahlung gegen L149.
- K5: implizite Zustimmung gegen A11/ENT-456 „ein Preis allein ist nie Zustimmung“ und A9.
- K6: Das Typurteil (Identität und Mechanik) wandert zum Erzähler.

**Abbau [E].**
- Code: Wegfall ≈ 1.000–1.250, neu 500–700, netto nach Rückbau −400 bis −650.
- Prompt: Erzähler +193 (Anhangpflicht) und +175 (Preisführer); Extractor −852. J3 hat gerendert nachgemessen: ≈ 530 statt 852 Tokens, also um ≈ 60 % überzeichnet (§1 Nr. 5).

**Risiken und Bruchstelle.** Bruchstelle ist die Preistreue des Erzählers. Freigabe laut J2 nur mit bezahltem Lauf: Anhang vorhanden ≥ 95 %, Prosa = Anhang ≥ 98 %, im Band ≥ 90 % ([J2](analyse/entwurf/BEWERTUNG_J2.md) Kernfrage 10).

### 2.4 V4 · Konservative Konsolidierung

Quelle: [V4_KONSERVATIVE_KONSOLIDIERUNG.md](analyse/entwurf/V4_KONSERVATIVE_KONSOLIDIERUNG.md)

**Kernidee.** Die Rollen bleiben, es gibt keine neue Architektur (ENT-430). Eine Projektion `quoteBook` aus den Angeboten (`s.offers`) und den Tresenpreisen (`counterQuotes`) wird für alle Leser sichtbar: Planner, Erzähler, Tresen. Zeilen tragen `sku`, `label` (Erzählname) und `goods`, Objekte einen `owner`. Jede Münzbewegung läuft über den Helfer `coinTransfer`, der `transaction.completed {kind, lines, via}` schreibt. Statt der stillen Überschreibung gilt ein Band ×0,5–×2 um den Listenpreis.

- **Buchung und Preisquelle:** wie heute, aber aus einer gemeinsamen Projektion.
- **Ehrlich benannte Grenze:** Wo die Erzählung Verkäufer, Preise oder Zahlungen im selben Zug erfindet (L14, L77, T88), bleibt die Divergenz bestehen. V4 macht sie seltener und sichtbarer.

**Beispiel (aus dem Entwurf).**
- *Freitext:* Bei Mira, einer der Engine bekannten Alchemistin: „Einen Heiltrank, bitte.“ Der Planner sieht im Katalog die Tresenzeile „Healing Potion 24g“ und nimmt sie an. Die Engine legt die Zeile als Angebot an und bucht 380 → 356; der Erzähler sieht „BOOKED this turn“. 3 Aufrufe statt heute ≥ 6.
- *Tresen:* wie heute, mit derselben Projektion.

**Vorteile.**
1. Kleinster Eingriff. Der Prototyp ändert 39 Zeilen; Teststufe K 1.141/1.142 grün, der eine Fehler (U28) bestand schon vorher (von J3 bestätigt).
2. Migration am leichtesten (15/15), ohne Gate.
3. Die Kanonpunkte N1–N6 sind überwiegend Klarstellungen.

**Nachteile.**
1. Hilft nur bei bekannten Händlern: In II-B hatte keines der vier Erzählangebote vor der Erzählung eine Projektion (Probe P1: 0 von 4).
2. Die Divergenzarten D-a bis D-g bleiben.
3. Die Zustimmungsheuristik (≈ 700 Zeilen) bleibt.
4. Der Code wächst.

**Kanonkonflikte** (Entwurf N1–N6): N1 L149 gegen ENT-425/430 (Karte oder Direktzahlung); N2 ENT-439 als Band ×0,5–×2 präzisieren; N3 ENT-486-Projektion für alle Rollen verbindlich; N4 L354 und L22/L153 bereinigen; N5 Engine-Preise für Mahlzeit und Unterkunft ausdrücklich nicht in V4; N6 Eigentumssemantik ins Register.

**Abbau [E].**
- Code: Wegfall 200–300, neu 300–400, netto +50 bis +150 (vor dem Rückbau +300 bis +400).
- Prompt: +150 bis +300 Tokens in Siedlungszügen.

**Risiken und Bruchstelle.** Bruchstelle ist der Erstbesuch (L14). V4 erfüllt laut J3 das Ziel „einfacher“ nicht und eignet sich eher als Zwischenstufe.

### 2.5 V5 · Handel als Spielmodus

Quelle: [V5_HANDEL_ALS_SPIELMODUS.md](analyse/entwurf/V5_HANDEL_ALS_SPIELMODUS.md)

**Kernidee.** Sobald Alaric mit einem Händler, Wirt oder Dienstleister handelt, ist der Zug ein **Handelszug**. Die Gegenpartei hat ein Engine-Sortiment aus Archetyp × Rangstufe × Region × Temperament (großzügig 0,9, fair 1,0, geschäftstüchtig 1,1, gierig 1,25).

- Der Planner bildet den Zug auf Positionen ab; die Engine bucht vor der Erzählung, atomar je Gegenpartei.
- Feilschen ist ein Wurf je Händler, Ware und Spieltag.
- Dienste kommen aus einem Katalog mit Spielwirkung (Mahlzeit `well_fed`, Fährticket).
- Freie Zahlungen und Geschenke bucht die Engine direkt aus dem Betrag im Spielertext, ohne Karte.
- Käufe ohne genannten Preis über einer Blindgrenze (Vorschlag 25 Gold oder 10 % der Börse) werden zur Quote (Entwurf §7, V5-K3).
- Der Erzähler spricht 1–3 Sätze zur Quittung (maxTokens ≈ 150). Im reinen Handelszug wird der Extractor übersprungen (Kurzmodus).
- Unikate gibt es als „Kuriosum“ mit einem Wochenplatz je Händler.

**Beispiel (aus dem Entwurf).**
- *Freitext:* „Mira, zwei Heiltränke bitte – und für 15 Gold nehme ich noch einen Manatrank.“ Quittung: „Gekauft 2 × Heiltrank −52 Gold“. Feilschen: Manatrank 22 (20 × 1,1), Gebot 15, Wurf gelungen, Miras letztes Wort 18. „Abgemacht“ bucht −18. 2 Aufrufe (Planner, kurzer Erzähler), 1 bei abgeschalteter Erzählung.
- *Tresen:* Probe B [M]: derselbe typisierte Kauf über die heutige Routinegrenze, 0 Modellaufrufe, 380 → 356.

**Vorteile.**
1. Volle Punkte bei Zuverlässigkeit, Aufrufen, Tokens und Tempo (je 15/15).
2. Proben [M]: 8 Felle +88 Gold (Probe C); Feilschwurf deterministisch, also swipefest (Probe E).
3. Dienste bekommen eine Spielwirkung, die heute fehlt (Mahlzeit ohne Wirkung, Fähre nicht an die Reise gekoppelt, [R8](analyse/bestandsaufnahme/R8_GEGENPRUEFUNG.md) §4.5).

**Nachteile** (vom Entwurf selbst genannt):
1. Keine Erzählerpreise (Erzählfreiheit 3/15).
2. Feilschen ist ein Wurf, kein Gespräch.
3. Ein NSC kann Geld nicht ablehnen.
4. Händler wirken gleichförmig.
5. Quittung statt Szene.
6. Ohne Archetyp kein Sortiment, also „handelt nicht“.
7. Übergangsweise doppelter Code (Ruleset 2 und 3).

Nicht in dieser Liste, aber im Entwurf (§6) und bei J3 (§2.2) genannt: Der Kurzmodus braucht einen neuen Laufzeitzweig.

**Kanonkonflikte** (im Entwurf als U0–U4 geführt; hier V5-K0–K4, um sie von den Nutzerfragen U1–U12 der Synthese zu unterscheiden):
- V5-K0: ENT-430 (Grundsatzentscheidung).
- V5-K1: Engine-Shop als Hauptweg gegen ENT-417, ENT-439, L149.
- V5-K2: verletzt ENT-481/HANDEL-19 („narrative Besonderheiten bewahren“), ENT-486 („Feilschen bleibt Gespräch“) und L354 „Handel bleibt erzählter Zug“.
- V5-K3: Direktzahlung und Blindgrenze gegen A4, ENT-41/42, ENT-425.
- V5-K4: `venue` als Gegenpartei gegen W9.

**Abbau [E].**
- Code: Wegfall ≈ 3.400–3.800, neu ≈ 1.100–1.300. J3: über R7s Obergrenze; der Wegfall zählt `ui_trade.js` mit, dessen Abschaffung keine Nutzerentscheidung vorlegt.
- Prompt: Planner ≈ −2,0k, Extractor −1,3k Tokens. Synthese nach J3-Nachmessung: −3,0 bis −3,3k zusammen. Hochrechnung auf II-B ≈ 220k Tokens, also ≈ 6–7 % des Korpus.

**Risiken und Bruchstelle.** Bruchstelle ist die Grenze zwischen Erzählung und Katalog: Was der Erzähler anbietet und der Katalog nicht kennt, ist nicht kaufbar. Der Kurzmodus ist ein neuer stiller Fehlerweg außerhalb des Handels (J2): Weltfakten im Handelszug gingen ohne Extractor verloren. Das Experiment X8a hat das gemessen (§6.1).

---

## 3 · Bewertung durch drei unabhängige Gutachter

Quellen: [J1](analyse/entwurf/BEWERTUNG_J1.md), [J2](analyse/entwurf/BEWERTUNG_J2.md), [J3](analyse/entwurf/BEWERTUNG_J3.md), [Synthese](analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md) §1. Alle Summen und Borda-Werte unten habe ich aus den Einzelpunkten der drei Gutachten nachgerechnet [Z]; sie stimmen mit der Synthese überein.

### 3.1 Kriterien und Blickwinkel

Elf Kriterien, je 1–5 Punkte, 5 = am besten. Bei Modellaufrufen, Kontext-Tokens und Sonderfällen heißt 5 „am wenigsten“, bei Migration „am leichtesten“.

| Gutachter | Blickwinkel | Gewichtung (nur in der Begründung, nicht in den Punkten) |
|---|---|---|
| J1 | Spielgefühl und Erzählfreiheit | Spielerkomfort und Erzählfreiheit doppelt; Zuverlässigkeit als Untergrenze |
| J2 | Engine-Zuverlässigkeit | Zuverlässigkeit, Wartbarkeit, Sonderfälle und Testbarkeit doppelt |
| J3 | Kosten, Kanon, Migration | Aufrufe/Tokens/Tempo ≈ 30 %, Kanon ≈ 30 %, Migration ≈ 25 %, Rest ≈ 15 % |

Gemeinsame Regel aller drei: Ein Fehlbuchungsrisiko (P) wird nicht gegen eingesparte Aufrufe verrechnet (R6 §5.2).

### 3.2 Punkte je Kriterium (Summe, in Klammern J1/J2/J3)

| Kriterium | V1 | V2 | V3 | V4 | V5 |
|---|---|---|---|---|---|
| Zuverlässigkeit der Buchungen | 12 (4/4/4) | 11 (4/4/3) | 6 (2/2/2) | 9 (3/3/3) | **15** (5/5/5) |
| Komplexität, Wartbarkeit | 10 (3/4/3) | 9 (3/3/3) | 8 (3/2/3) | 6 (2/2/2) | **12** (4/4/4) |
| Sonderfälle | 10 (3/4/3) | 9 (3/3/3) | 6 (2/2/2) | 6 (2/2/2) | **12** (4/4/4) |
| Modellaufrufe | 12 (4/4/4) | 10 (4/3/3) | 9 (3/3/3) | 9 (3/3/3) | **15** (5/5/5) |
| Kontext-Tokens | 12 (4/4/4) | 10 (4/3/3) | 10 (4/3/3) | 6 (2/2/2) | **15** (5/5/5) |
| Geschwindigkeit | 12 (4/4/4) | 10 (4/3/3) | 9 (3/3/3) | 9 (3/3/3) | **15** (5/5/5) |
| Spielerkomfort | **12** (4/4/4) | **12** (4/4/4) | 7 (2/2/3) | 9 (3/3/3) | 11 (4/3/4) |
| Erzählerische Freiheit | 6 (2/2/2) | 12 (4/4/4) | **14** (5/5/4) | 12 (4/4/4) | 3 (1/1/1) |
| Erweiterbarkeit | 13 (4/5/4) | **15** (5/5/5) | 9 (3/3/3) | 6 (2/2/2) | 12 (4/4/4) |
| Zusammenspiel UI/Freitext | **15** (5/5/5) | 14 (5/4/5) | 9 (3/3/3) | 12 (4/4/4) | **15** (5/5/5) |
| Migration, Integration | 8 (3/3/2) | 3 (1/1/1) | 9 (3/3/3) | **15** (5/5/5) | 6 (2/2/2) |
| **Summe** | **122** | **115** | **96** | **99** | **131** |

### 3.3 Summen je Gutachter, Ränge und Borda

| | V1 | V2 | V3 | V4 | V5 |
|---|---|---|---|---|---|
| Summe J1 | 40 | 41 | 33 | 33 | 44 |
| Summe J2 | 43 | 37 | 31 | 33 | 43 |
| Summe J3 | 39 | 37 | 32 | 33 | 44 |
| Rang J1 (V2 > V1 > V5 > V4 > V3) | 2 | 1 | 5 | 4 | 3 |
| Rang J2 (V1 > V5 > V2 > V4 > V3) | 1 | 3 | 5 | 4 | 2 |
| Rang J3 (V1 > V4 > V5 > V2 > V3) | 1 | 4 | 5 | 2 | 3 |
| **Borda** (5 Punkte für Rang 1 … 1 für Rang 5) | **14** | 10 | 3 | 8 | 10 |

### 3.4 Warum V5 die meisten Punkte und V1 die beste Borda-Wertung hat

1. **Punkte und Ränge messen Verschiedenes.** Die Punkte sind ungewichtet addiert. Jeder Gutachter hat seine Gewichtung aber ausdrücklich „in der Begründung, nicht in den Punkten“ angewandt. Die Borda-Zahl fasst die Ränge zusammen, die Punktsumme nicht.
2. **Der ganze Vorsprung von V5 liegt in drei verbundenen Kriterien [Z].** V5 erhält bei Aufrufen, Tokens und Tempo 45 Punkte, V1 36. Das sind genau die 9 Punkte Unterschied (131 − 122). In den übrigen acht Kriterien liegen beide gleichauf: V5 gewinnt 7 Punkte (Zuverlässigkeit, Wartbarkeit, Sonderfälle) und verliert 7 (Komfort, Erzählfreiheit, Erweiterbarkeit, Migration). Die Synthese hält fest, dass Aufrufe, Tokens und Tempo „fast dasselbe“ messen (§1).
3. **Erzählfreiheit 3/15** steht gegen ENT-481, das am Vortag der Bewertung festgelegt hatte: Routinehandel über die Engine, besondere Handelsgespräche weiter erzählt.
4. **J2** gibt V1 und V5 gleich viele Punkte (43) und setzt V1 aus drei Gründen davor: Der Kurzmodus ist ein neuer stiller Fehlerweg, V5 reagiert beim Erstkontakt härter („handelt nicht“), und V5 bricht ENT-481.
5. **J1 und J3** geben V5 die höchste Punktsumme ihres Gutachtens (je 44) und setzen V5 trotzdem nur auf Rang 3. Auch mit J1s doppelter Gewichtung ergäbe sich rechnerisch kein Vorsprung von V1 vor V5 (V5 49, V2 49, V1 46; eigene Rechnung [Z]). **Die Ränge sind also begründete Urteile, keine Formel.** Das ist ein Grund, die Borda-Zahl nicht als Messwert zu lesen.

### 3.5 Warum V3 bei allen Gutachtern letzter war

1. **Preistreue.** Nur 41 % der historischen Erzählerpreise lagen im Standardband 0,6–1,6, 55 % im weiten Band 0,5–2,0 (V3-Probe P7, 38/92 bzw. 51/92). Das Experiment hat das auf .301 nachgebaut und bestätigt: 40/96 = 41,7 % bzw. 54/96 = 56,3 % ([daten/corpus_prices.json](daten/corpus_prices.json)). J3 weist darauf hin, dass ein Teil der Abweichung an unplausiblen Referenzpreisen liegt: Platte, Kette und Leder kosten über dieselbe Formel alle 64 Gold (J3 §1.1).
2. **Anhangtreue.** Ein Codekommentar dokumentiert einen früheren Test: Ohne die Pflichtzeile am Ende des Prompts hatten 6 von 9 Antworten keinen Block (`src/context.js:1665`). Das ist keine eigene Messung dieser Forschung; J3 hat nur bestätigt, dass die Stelle so lautet und für Antworten ohne Pflichtzeile am Ende gilt.
3. **Kanon.** Architekturaudit 126 hat Inline-Reports ausdrücklich verworfen; die heutige Ausgaberegel verbietet den Block (`src/context.js:514`).
4. **Folgen im Spiel.** Häufige „Kein Kauf“-Meldungen am Bandrand, Swipe-Shopping und zwei Regime (J1, J2). Deshalb erhielt V3 die niedrigsten Werte bei Zuverlässigkeit (6), Sonderfällen (6) und Komfort (7).

---

## 4 · Konvergenz: drei typisierte Fakten

**Alle fünf Entwürfe kamen unabhängig auf dieselben drei typisierten Fakten** ([J2](analyse/entwurf/BEWERTUNG_J2.md) §0 Nr. 2; [Synthese](analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md) §0 Nr. 4). Das bestätigt die Bestandsaufnahme, die genau an diesen drei Stellen fehlende Typisierung als gemeinsame Ursache fand ([R8](analyse/bestandsaufnahme/R8_GEGENPRUEFUNG.md) §5).

| Fakt | Heute in A0 (Stand .300 laut R8) | In den Entwürfen |
|---|---|---|
| Eigentümer (`owner`) am Objekt | Kein Feld. Eigentum wird aus `holder`, den Merkern `had_pc`/`laid_by_pc` und einem Namensabgleich mit Angebotszeilen erschlossen (`src/v4/domain.js:229-275`, `src/v4/trade.js:527-557`, Stand c5ba68ec; in R8 für .300 `domain.js:199-245`). Folge: B03. | Alle. Zweimal unabhängig geprobt: V2-Patch 8 Zeilen, 5.017/5.017 grün; V4-Prototyp 39 Zeilen, Stufe K 1.141/1.142 [M]. |
| Warenklasse / SKU an Zeile und Objekt | Nur eine Warenklasse (`provisions`); Identität über Namen; ein geteiltes Wort genügt (`sameWant`, I334). | Alle: SKU mit Basis, Qualität, Rang (V1, V2, V5), `sku`/`label`/`goods` (V4), Typ im Anhang (V3). |
| Gewerbe-Feld statt Wortlisten | Händlererkennung mindestens dreifach mit eigenen Wortlisten (`counter.js` ROLE_TRADES/shopKind, `settlement.js` GEAR_WORDS, `items.js` Ortsname); dazu `words`-Regexe in `content/rules.json:483-492` (J2: eine vierte Wortliste). | Alle in einer Form: `entity.trade` (V1), Gewerbesitz `go{trade}` (V2), Archetyp (V5), eine Erkennungsfunktion `tradeOf` (V4), Händlerart für die Bandklasse (V3). |

**Wertung [W]:** Die Konvergenz ist der belastbarste Befund der Entwurfsrunde, weil sie nicht von der gewählten Architektur abhängt. Das Experiment hat Eigentum und Warenklasse als „Stufe 0“ umgesetzt (siehe [04](04_EXPERIMENTE.md)).

---

## 5 · Die Synthese vor dem Experiment

Quelle: [SYNTHESE_VOR_EXPERIMENT.md](analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md). Die Synthese wurde vor dem Experiment geschrieben und ist hier nur als damaliger Stand wiedergegeben.

**Urteil der Synthese.** Basis ist V1 (Rang 1 bei J2 und J3, Rang 2 bei J1, Borda 14). Ziel war der gemeinsame mechanische Kern von V1 und V5 mit voller Erzählung als Vorgabe. Übernahmen:

| Aus | übernommen |
|---|---|
| V2 | Preisherkunftsregel (Engine, wo eine Regel existiert, sonst Erzähler, einmal erfasst); Kopf = Posten; Rückfallregel für NSC-Antworten |
| V4 | Projektion `quoteBook` als Stufe 0 |
| V5 | Blindgrenze; Korb je Gegenpartei; `venue` als Gegenpartei ohne benannte Person; Direktzahlung |
| V3 | nur das Asymmetrieprinzip für Ausreißerpreise |

Rangfolge der Synthese: V1, V5, V2, V4, V3.

**Leitsätze** (§2.1, gekürzt): eine Zeile, eine Zustimmung, eine Buchung; Preis vor der Erzählung, wo eine Regel existiert; gebucht wird vor der Erzählung im Spielerdatensatz; typisierte Fakten statt Wortlisten; **Modellfehler führen höchstens zu Nichtbuchung**.

**Schätzungen** (§4, alle [E]): Code ≈ 1.700–2.400 Zeilen weniger, neu 600–900 (750–1.150 mit Tabellen), netto −800 bis −1.600. Wortmuster von 245 auf 110–140.

**Offene Entscheidungen** U1–U12, darunter U2 Preisherkunft, U4 Feilschen als Wurf, U5 Direktzahlung, U6 Gewerbesitz, U7 Blindgrenze (≈ 5 Gold bzw. ≈ 10 % der Börse), U8 Kurzmodus, U9 `owner` ohne Gate (§5). Welche H-Frage aus [Kapitel 8](08_NUTZERENTSCHEIDUNGEN.md) jeweils an ihre Stelle tritt, steht in der Zuordnungstabelle am Ende von Kapitel 8.

**Experimentplan** X0–X9 mit vorab festgelegten Erfolgs- und Stoppkriterien (§6.d). Gesamtregel: Eine einzige Fehlbuchung im Fehlerkatalog (X3) bedeutet keine Freigabe.

Die Synthese nannte drei offline prüfbare tragende Behauptungen (§0 Nr. 5). **Das Experiment hat sie nicht bestätigt** ([prototyp/ERGEBNISSE.md](prototyp/ERGEBNISSE.md) §0, §3):

| Behauptung der Synthese | Ergebnis im Experiment |
|---|---|
| Modellfehler führen höchstens zu Nichtbuchung | Fehlbuchungsläufe bleiben: roh 13 (4 im Fehlerkatalog, 9 adversarial), mit Literalwächter und M3 7 (1 + 6; [04](04_EXPERIMENTE.md) §3.1); X3 Stopp |
| Ein Grundmechanismus reicht | Sonderlogik in 13 Kategorien statt höchstens 8 |
| Der Prompt wird kleiner | X4 Stopp: Erzähler +452 Tokens am Marktplatz ohne Handel; X5 (Aufrufe) nicht erfüllt |

Einzelheiten stehen in [04](04_EXPERIMENTE.md). **Die Empfehlung ist deshalb in [06](06_ZIELEMPFEHLUNG.md) neu gefasst**; dieses Kapitel nimmt sie nicht vorweg.

Kleine Ungenauigkeit der Quelle: §6.e der Synthese nennt V5 „zweitbeste nach Punktsumme“. Nach Punktsumme ist V5 erste, nach Borda gleichauf mit V2 zweite (§3.3 oben).

---

## 6 · Verworfene oder nachrangige Ideen

Alle drei wurden vorab mit einem Kriterium versehen und dann am Korpus gemessen. Der Korpus umfasst Batchläufe, II-B und Nutzerläufe; die Annotation ist händisch ([KORPUS_NOTIZ](analyse/experiment/KORPUS_NOTIZ.md)).

### 6.1 Kurzmodus ohne Extractor (V5) · X8a · verworfen

- **Idee:** Im reinen Handelszug läuft der Extractor nicht, der Erzähler schreibt nur eine kurze Quittung. Das spart einen Aufruf.
- **Kriterium:** höchstens 3 % der Handelszüge enthalten Weltfakten, die verloren gingen → Option; mehr als 10 % → verworfen.
- **Ergebnis [Z]:** In 25 von 110 reinen Handelszügen mit Extractor (22,7 %) lieferte der Extractor einen behaltenen Nicht-Handelsfakt: neue Person 10, Beziehung 12, Ort 6, erzähltes Objekt 2, Quest 1. Händisch als „echt“ bewertet: 10,9 %; „echt und angewandt“: 6,4 % ([daten/corpus_x8a.json](daten/corpus_x8a.json)).
- **Folge:** Verworfen; der Extractor läuft immer. Grenze: Die Klassengrenze für Erinnerungen ist eine Ermessensfrage, die II-B-Stichprobe ist klein (4 Züge mit Extractor).

### 6.2 Zuordnung von NSC-Antworten (V2) · X9 · Rückfallregel gilt

- **Idee:** Sagt ein NSC in der Erzählung „einverstanden“, bucht die Engine nach der Extraktion (zweiter Buchungszeitpunkt).
- **Kriterium:** ≥ 90 % der Antworten sind eindeutig einem offenen Vorschlag zuzuordnen.
- **Ergebnis [Z]:** streng 3 von 11 (27,3 %), großzügig 8 von 11 (72,7 %) ([daten/corpus_x9.json](daten/corpus_x9.json)). Die Stichprobe ist klein.
- **Folge:** Stopp. Es gilt die strikte Rückfallregel: Jede NSC-Antwort wird nur ein Vorschlag, gebucht wird mit einem Zusatzzug des Spielers.

### 6.3 Reines Preisband (V3) · nachrangig wegen Streuung

- **Idee:** Der Erzähler setzt jeden Preis, die Engine lässt nur ein Band um eine Referenz zu.
- **Ergebnis [Z]** (Nachbau auf dem Korpus, [daten/corpus_prices.json](daten/corpus_prices.json)): 41,7 % im Band 0,6–1,6 und 56,3 % im Band 0,5–2 (je mit ±1 Gold Schlupf). Je Kategorie im Band ×0,5–2 gegen die Demo-Referenz:

  | Kategorie | im Band ×0,5–2 |
  |---|---|
  | Ausrüstung | 33/70 = 47 % |
  | davon kreative Ausrüstung (Engine-Profil) | 13/35 = 37 % (nur 14 % in ×0,6–1,6) |
  | Unterkunft | 14/23 = 61 % |
  | Mahlzeit | 16/16 = 100 % |
  | Grundware | 9/12 = 75 % |
  | Dienst | 7/10 = 70 % |

- **Folge:** Ein festes Band würde bei Ausrüstung und Unikaten ständig greifen, bei kleinen Diensten kaum (KORPUS_NOTIZ, Preisstreuung). Als alleiniger Mechanismus ist das Band deshalb nachrangig. Das Asymmetrieprinzip (für den Spieler günstige Ausreißer nicht binden) blieb als Baustein in der Synthese.
- **Hinweis:** Die Entwurfsprobe nannte für Unterkunft 11/15 und Mahlzeit 7/8 im Band (J1 Q2). Der Nachbau nutzt eine größere Stichprobe und eine andere Referenztabelle; die Werte sind deshalb nicht direkt vergleichbar.

---

[Bericht](README.md) · zurück: [02 Belege aus Spiel und Code](02_BELEGE_SPIEL_UND_CODE.md) · weiter: [04 Experimente](04_EXPERIMENTE.md)
