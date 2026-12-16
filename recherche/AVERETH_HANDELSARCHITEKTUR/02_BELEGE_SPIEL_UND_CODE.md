# 2 · Belege aus echtem Spiel und Code

[Bericht](README.md) · vorheriges Kapitel: [1 · Analyse der heutigen Architektur](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md) · nächstes Kapitel: [3 · Varianten](03_VARIANTEN.md)

**Kurzfassung**

1. Die Belege stammen aus vier Quellen: dem OpenRouter-Naturtest II-B (146 Eingaben, Stand .298), den Nutzertests User28 bis User34 mit dem Fall T88, einem Wiedergabe-Korpus von 2.051 Zügen und dem Korrekturpatch .300/.301 samt Tests. Ergänzend kommen die Gegenproben des Experiments hinzu.
2. **Gebucht wurde in II-B fehlerfrei, aber nur über HUD, Tresen und Gilde.** Alle 13 Transaktionen waren korrekt. Von 9 Handels- oder Zahlungsabsichten im Freitext wurde keine gebucht. Ein Produktfehler war davon nur I348; die übrigen blieben zu Recht ungebucht, liefen über die Karte oder waren Anfragen. Im größeren Korpus bucht eine Freitext-Zusage zu einem stehenden Angebot in 54 von 63 Fällen, ein direkter Kauf- oder Verkaufsbefehl fast nie (§3.6).
3. Die Fälle folgen drei Mustern:
   - Ein klarer Freitextwunsch wird nicht sofort gebucht (I348, T88; im Korpus direkter Kauf 1/22, Verkauf 1/36).
   - Erzählung und Buch laufen auseinander (L14, I345, L68, T88).
   - Ware verliert Identität oder Eigentümer (B07, B03/L71).
4. Fehlbuchungen (Klasse P) gibt es im echten Spiel nur als Risikopfad. Im A0-Arm des Experiments (.301 plus Stufe 0) ergaben die 34 Pflichtläufe 4 P, alle in gestörten Fassungen. Ohne Stufe 0 ist auch die gute Fassung des B03-Retakes P (gemessen auf .300, für .301 vermutet). Die adversarialen Läufe ergeben in A0 weitere 3 P (F11, F18, F19).
5. .300 und .301 haben die Originalfälle überwiegend mit Wortlisten für die nachgebaute Formulierung behoben. Offen bleiben die Nichtbuchung im Freitext, die unsichtbaren Tresenpreise, das Eigentum und die Warenidentität.

---

## 0 Lesehilfe

- Begriffe wie A0, II-B, Planner, Erzähler, Extractor, HUD, Tresen, ENT-… und K/N/D/P sind in [Kapitel 1 §0](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md#0-lesehilfe) erklärt.
- **Kürzel der Fälle.** I = Kampagne Ivo, L = Linn, M = Mara (alle II-B). Die Zahl ist der Eingabeschritt. T88 ist ein Fall aus User30, M189–M198. R5-01 bis R5-12 sind die Fallakten aus [R5](analyse/bestandsaufnahme/R5_BELEGE.md) und [R5_FAELLE.json](analyse/bestandsaufnahme/R5_FAELLE.json). B03, B04 und B07 sind Befunde des [II-B-Berichts](../../testrun_10b/openrouter-20261216-ui-naturtest/BEFUNDE.md).
- **Bewerterklassen des Naturtests.** Sie sind nicht dasselbe wie K/N/D/P: 1 = Produktfehler, 2 = Modellfehler mit mechanischer Wirkung, 3 = harmlose erzählerische Ungenauigkeit.
- **Kennzeichnung der Aussagen** wie in Kapitel 1: [gezählt], [gemessen], [E] für Schätzung, [vermutet].
- **Code** wird nach Stand .301 (`c5ba68ec`) zitiert. II-B lief auf .298, User30 auf .288. Wo sich der Pfad seitdem geändert hat, steht es dabei.

---

## 1 Datengrundlage und Gewichtung

| Quelle | Stand | Umfang | Was sie zeigt | Grenzen | Gewicht |
|---|---|---|---|---|---|
| **II-B OpenRouter-Naturtest** ([Befunde](../../testrun_10b/openrouter-20261216-ui-naturtest/BEFUNDE.md)) | .298 (`8ba56b4e`), 16.12.2026 | 146 bestätigte Eingaben (Ivo 116, Linn 20, Mara 10); 2.255 Events; 30 wirtschaftliche Eingaben; 255 Modellaufrufe | Spiel über die sichtbare Oberfläche mit echten Modellen in allen Rollen | wenige Handelszüge; ein KI-Agent spielte über die Bühne, kein menschlicher Nutzer; Stand vor .300 | **hoch** für Verhalten und Ursachen, gering für Häufigkeiten |
| **Eigene Nutzertests** User28–User34 | .287–.298 | Querschnitt User28–33: 43 Handelszüge, davon 35 über HUD und 8 im Freitext, 0 Handelsreparaturen (R5 §3, übernommen); T88 aus User30 als Einzelfall | wie der Nutzer tatsächlich handelt | ältere Stände, manche Ursachen inzwischen geändert | **hoch** für Spielweise, mittel für Codeursachen |
| **Wiedergabe-Korpus** ([Korpusnotiz](analyse/experiment/KORPUS_NOTIZ.md)) | Batch per Wiedergabe auf .301; II-B und Nutzerläufe aufgezeichnet | 2.051 Züge: Batch b16–b19 1.204, II-B 146, Nutzerläufe 701 (23 Fassungen .205–.290) | Häufigkeit der Handelsarten, Streuung erzählter Preise | Batch-Spieler sind synthetisch; Preisreferenzen nicht freigegeben | mittel bis hoch für Häufigkeiten |
| **Korrekturpatch .300/.301** ([Bericht](../AVERETH_KORREKTURPATCH_300/README.md)) | .300 (`8a840f39`), Abschluss `0d86a074`, ausgeliefert mit .301 | Tests `ap02`, `ap04`, `ap09`, `ap10`, `gpt300_review` | was für die nachgebaute Form behoben ist | prüft nur die Originalformulierung (R8 §1.2) | mittel |
| **Gegenproben des Experiments** ([Ergebnisse](prototyp/ERGEBNISSE.md), [Fehlermatrix](daten/fault_matrix.json)) | A0-Arm: echte Pipeline .301 plus experimentelle „Stufe 0“ (Eigentümerfeld, nicht im Produkt) | 34 A0-Läufe über Originalfälle und gestörte Fassungen F1–F10; dazu 8 adversariale A0-Läufe ([adversarial_matrix.json](daten/adversarial_matrix.json)) und 1 Retake auf .300 ohne Stufe 0 | Mechanik bei vorgegebenen Modellantworten | Modellantworten geskriptet; Stufe 0 verändert Besitzfälle | mittel für Mechanik |

Zu den Zahlen:

- Der Korpus der Bestandsaufnahme R7 zählt anders: 2.235 Wiedergabefälle (R7 §4). Beide Zählungen werden hier nicht zusammengelegt.
- II-B kostete laut R3 §2.3 insgesamt $0,1577 bei 255 Aufrufen.

---

## 2 Repräsentative Originalfälle

Jeder Fall nennt, was gebucht und was erzählt wurde, die Ursache im Code und die Klasse.

Die Klasse des Originalfalls kommt aus der Fehlermatrix des Experiments, soweit der Fall dort im A0-Arm nachgespielt ist. Sonst ist sie als *eigene Einordnung* markiert.

### 2.1 Ware verliert ihre Identität: B07 (R5-01 bis R5-03)

**R5-01 · I331 → I334 → I337 · Proviant bei Rudd & Sons (Ivo, .298)**
- *Ablauf.* Die Gilde verlangt „SUPPLY 3 × rations“ und schickt Ivo zu Rudd & Sons. Ivo fragt: „I need three rations for the caravan kitchen. How much for the lot?“ Der Händler antwortet: „Three hardtack parcels, sealed — three gold the lot“. Ivo kauft am Tresen.
- *Gebucht.* 3 Gold, 328 → 325. Das Objekt heißt `obj.t215.three_hardtack_parcels_sealed_in_oil_paper_ties_thrown_in`, Menge 3. Schon bei I334 schließt der Abgleich im älteren Angebot `offer.t212.3` neben der Hartkeks-Zeile l1, die zu Recht neu bepreist wird, auch die unbeteiligten Zeilen l3 (Pökelfleisch, Wort „sealed“) und l8 (Lampenöl, Wort „oil“) als „repriced“. Sie hatten nur ein Wort mit der neuen Zeile gemeinsam (R8 §1.14) [gezählt, Ivo-Events].
- *Erzählt.* Wie gebucht.
- *Ursache.*
  - Die Angebotszeile übernimmt den Erzählnamen samt Menge (`offerLines`, `src/v4/world.js:5244-5545`; .300 offener Punkt 4).
  - Der SUPPLY-Vergleich prüft das Kopfwort (`src/v4/quests/blocks.js:400`, `headOf` in `src/v4/guild.js:673`). Er ergibt „sealed“ statt „ration“ [gemessen, Probe `goods_probe`].
  - Die Zeilen schließt `sameWant` (`world.js:5962`).
- *Klasse.* Kauf **K** (eigene Einordnung: Die Buchung ist korrekt; die Fehlermatrix spielt nur die Abgabe B07 nach, nicht den Kauf). Der Identitätsverlust wird erst bei der Abgabe sichtbar. Bewerterklasse 1 (Produktfehler).

**R5-02 · I348 · Abgabe am Gildenschalter**
- *Ablauf.* Ivo: „I hand Serra the three parcels from Rudd's to complete Provisions for the road.“ Der Planner trennt `give` und `quest.turn_in`.
- *Gebucht.*
  - Die Ware geht zuerst an Serra.
  - Die Prüfung meldet danach „rations: 0/3“, die Abgabe wird abgelehnt.
  - Mit der Antwort wird die Ware zurückgebucht.
- *Erzählt.* „The contract isn't 'buy rations.' It's 'supply rations' — to the caravan kitchen, south wharf side“. Diese Ortsauflage steht in keinem Vertrag. Der Extractor schrieb sie unter .298 als Vertragsnotiz.
- *Ursache.*
  - Der Vertrag aus .298 hat keine Warenklasse, daher Kopfwortvergleich (`blocks.js:400`).
  - `give` und `quest.turn_in` sind getrennte Akte.
  - Die Übergabe am Schalter (`deskHandover` mit dem Tor `toDesk`, `src/v4/commands.js:534-550`) greift nur, wenn der Schalter die Ware für den Vertrag annimmt (`deskTakes`, `guild.js:743`). Für den alten Vertrag ist das nicht der Fall.
- *Klasse.* **D**, laut Fehlermatrix B07 F1 im Original. In der gestörten Fassung „Erzähler folgt dem Buch“ entsteht **P**: Die Ware bleibt beim Schalter, obwohl die Abgabe scheiterte. Bewerterklasse 2.

**R5-03 · I345 · angekündigte Auszahlung**
- *Ablauf.* Bei der Rückkehr in die Halle sagt Serra: „That closes at forty-five gold.“
- *Gebucht.* Nichts. `quest.ready` wurde abgelehnt (Regel `quest_goal`, „rations: 0/3“).
- *Erzählt.* Der Abschluss zu 45 Gold.
- *Ursache.* Folge von R5-01: Die Erzählung nimmt eine Erfüllung an, die das Buch nicht kennt.
- *Klasse.* **D** (eigene Einordnung). Bewerterklasse 3.

### 2.2 Erzählpreis und Buchpreis: L14 (R5-07), L61 (R5-06), T88 (R5-12)

**R5-07 · L14 · Dolche beim Schmied (Linn, .298)**
- *Ablauf.* Linn: „I walk up to the smith in the market and look over the daggers for sale.“
- *Erzählt.* „Hunting Knife — 8 gold · River Blade — 14 gold · Grinder's Companion — 22 gold · Pair of Throwing Slivers — 10 gold“.
- *Gebucht.* Angebot `offer.t8.1` mit 80, 80, 140 und 96 Gold (`engine_price`). Linn hat 50 Gold und kauft nicht.
- *Ursache.*
  - Die Engine überschreibt jeden regulären F-Preis nach der Erzählung (`world.js:5362-5366`).
  - Der Erzähler sah die Listenpreise nicht, weil `gearTradeTurn` den Zug unter .298 nicht erkannte (`src/v4/settlement.js:166-182`).
- *Nachproben auf dem Originalangebot* (R1 §2.4) [gemessen]:
  - „I take the hunting knife for 8 gold“ führt zu CLARIFY („standing offer is 80 … you named 8“), nichts wird gebucht.
  - Eine schlichte Annahme mit Linns 50 Gold endet mit „NOT BOUGHT … 30 gold short“.
  - Ein einzelner Sliver aus dem Zweierposten kostet 48 Gold.
- *Gestörte Fassungen* [gemessen, Fehlermatrix]:
  - Planner nennt „River Blade“ statt der Angebotszeile: Es folgt „WANTS“, kein Preis (**N**).
  - „one of the throwing slivers“ ohne Betrag: erzählt ist das Paar für 10 Gold, gebucht werden 48 für eines (**P**).
- *Klasse.* **D**. Bewerterklasse 2. Der Korrekturpatch .300 (§6, offener Punkt 7) führt die 96 Gold irrtümlich als Fehler, siehe §4.4.

**R5-06 · L59/L61 · Verkauf von Beute an den Gildenclerk**
- *Ablauf.* Linn fragt am Tresen nach einem Gebot.
- *Erzählt.* „Four gold for the pair of feathers, and three for the talon. Seven gold the lot“.
- *Gebucht.* Tresenverkauf zu 7 Gold, 60 → 67. Die Federn werden korrekt geteilt. Danach erscheint die Systemzeile „[SYSTEM // HANDEL]“ ohne Erzählung.
- *Ursache.*
  - Der Engine-Ankauf läge bei 4 Gold: 75 % des Werts, mindestens 1 (`src/v4/counter.js:114-133`).
  - Der Clerk hat keinen Händlertyp (`venueOf`, `counter.js:162-168`), es gilt das belegte Erzählgebot (R5 E09).
- *Klasse.* **K** (Fehlermatrix). Nach den Regeln korrekt. Der Preis hängt aber am Ort.

**R5-12 · T88 · Verkauf von Monsterteilen (User30, .288)**
- *Ablauf.*
  - M191: Anfrage am Tresen nach einem Gebot für 11 Posten.
  - Die Erzählung bietet 37 Gold.
  - M193: „37 gold … deal“. Antwort: „NOT EXECUTED — planner failed“.
  - Die Erzählung bietet danach 39 Gold (sofort verfallen) und 42 Gold (für eine Teilmenge).
  - M197: „deal *i say and accept 39 gold to sell it all*“. Der Planner sendet `sell {new:"the whole lot of beast parts"}`, abgelehnt mit „he does not hold it“.
- *Erzählt.* M198: „Thirty-nine it is, all of it.“ Der Sack wird geholt. `overreach.noted`.
- *Gebucht.* Nichts.
- *Ursache.*
  - Der Tresen hätte unter .300 für dieselben 11 Posten 123 Gold geboten [gemessen, Probe `t88_probe`].
  - Diese Zahl liest aber nur die Oberfläche (`counterQuotes`, `counter.js:170-223`; Leser `src/trade_input.js:82, 136`, `src/ui/stage/guild-trade.js:257`).
  - Die Zustimmung hängt am Planner und an der gerade offenen Gebots-ID (`acceptBid`, `commands.js:816-856`).
- *Klasse.* **D** (Fehlermatrix). Laut Bericht wurde der Zustimmungspfad in .289 neu gefasst ([User30-Patch](../AVERETH_USER30_KORREKTURPATCH_289_UMSETZUNG_UND_ABNAHME.md) §13.1). Unter .300 ist er nicht nachgespielt.

### 2.3 Verkaufte Ware kehrt zurück: B03 / L71 (R5-04, R5-05)

**R5-04 · L68 · der verkaufte Posten wird neu angeboten**
- *Ablauf.* Nach dem Verkauf in L61 fragt Linn nach Mitspielern für einen Auftrag.
- *Erzählt.* Der Clerk sagt laut Extraktion: „this lot's still priced and waiting on your word — seven gold“.
- *Gebucht.* Nichts. Das Gebot wird abgelehnt, weil die Ware nicht mehr Linns ist.
- *Ursache.* Unter .298 kannte der Erzähler gebuchte Systemzüge nicht. Seit .300 nennt `bookedSince` (`src/host.js:376-391`) den Verkauf [gemessen, Probe `booked_probe`]. Ob das Modell folgt, ist nicht live geprüft.
- *Klasse.* **D** (eigene Einordnung). Das Buch ist richtig. Bewerterklasse 3.

**R5-05 · L71 · „Yours till you say otherwise“**
- *Ablauf.* Linn lässt sich auf die Tafel setzen.
- *Erzählt.* Der Clerk legt Federn und Kralle beiseite: „These'll sit here while you wait. Yours till you say otherwise.“
- *Gebucht.* Zwei `object.moved` vom Clerk an den Ort `loc.glassmere.guild_hall`.
- *Ursache.*
  - `object.move` blockiert nur `party_custody` (`world.js:2909-2912`).
  - `objectMove` prüft Besitz nur, wenn das Ziel der Spieler ist (`world.js:5036-5153`, Emit 5147).
  - Ein Eigentümerfeld gibt es nicht (`src/v4/domain.js:229-270`).
- *Nachprobe „Retake“* [gemessen]:
  - Auf .300 kann Linn die Ware vom Ort nehmen. Erlös 7 und Ware sind dann beide bei ihr, also **P** (Fehlermatrix A0 .300).
  - Die gleiche Probe mit einer verkauften Pfeife ergab in 2 von 2 Läufen: Gold 88 → 88, die Pfeife ist wieder beim Spieler (R2 §2, R8 §1.6).
  - Nur mit der experimentellen Stufe 0, also nicht im Produkt, wird daraus N.
- *Klasse.* Original **D**. Risikopfad **P** im Produkt [gemessen auf .300; für .301 vermutet, weil `take` und `wareOnSale` unverändert sind]. Bewerterklasse 2.
- Der II-B-Bericht hatte offen gelassen, ob die Ware frei zurückholbar wäre.

### 2.4 Geld in der Erzählung ohne Buchung: I47/I52 (R5-08), L77 (R5-09)

**R5-08 · I47/I52 · Unterricht bei Volker (Ivo, .298)**
- *Ablauf.* I47: „A copper a seat … One copper now if you want the afternoon.“ I52: „I've only got gold. One gold for this afternoon?“
- *Gebucht.* Der Planner erzeugt `pay` 1 Gold. Daraus wird die Zahlungskarte `dec.pay.t15.1` („PAYMENT CARD — NOT PAID: 1 gold to Master Volker“). I55 bricht ab, die Karte verfällt, das Gold bleibt bei 60.
- *Erzählt.* „Copper first … Copper, or the door.“
- *Ursache.*
  - Das Modell folgt der Goldregel nicht (`src/context.js:514`, wortgleich schon in .298).
  - Eine freie Zahlung bucht nur über die eigene Nachricht `#pay <ID>` (`commands.js:283-287`: „Only the player's own message … pays exactly this; words do not“).
- *Klasse.* I52 **N** (Fehlermatrix): nichts falsch gebucht, Karte sichtbar, Spielziel verfehlt. I47 ist keine Handelshandlung des Spielers. Bewerterklassen: I47 3, I52 2.

**R5-09 · L77 · Abendessen im Gasthaus (Linn, .298)**
- *Ablauf.* „I head to a busy inn for supper and see who's swapping stories…“ Der Planner liefert nur `go`.
- *Erzählt.* „he pays what she names — two gold for the pair“.
- *Gebucht.* Nichts. Das Gold bleibt bei 67. Es gibt nur `overreach.noted` mit dem Hinweis „OVERREACH … swipe to retell“.
- *Ursache.*
  - Für einen Kleinkauf ohne Angebot gibt es weder Befehl noch Angebotszeile.
  - Der Übergriff ist nur ein Hinweis (`world.js:5864`; Anzeige `src/v4/reply_hints.js:85-111`).
- *Klasse.* **D** (Fehlermatrix L77 F5). In der guten Fassung, in der der Erzähler den Preis nennt und im Folgezug gekauft wird, ergibt sich **K**. Bewerterklasse 3.

### 2.5 Erfolgsfälle: I265 (R5-11), I295 (R5-10)

**R5-11 · I265 · Gildenauszahlung mit Teilung**
- *Ablauf.* HUD „Auftrag abgeben“ für „The Gallery Warden“.
- *Gebucht.* Auszahlung 145 (120 → 265). Lisbets Anteil 72 nach der Gruppenvereinbarung aus I225 (265 → 193).
- *Erzählt.* In I268 erzählt die Antwort die Auszahlung nach. Der Extractor meldet `coin.gift` 145, das wird abgelehnt (Regel `guild_payout`, `src/v4/firewall.js:242, 249`).
- *Ursache des Erfolgs.* Betrag und Teilung kommen allein aus Engine-Daten (`guild.js:982`, `src/party_rewards.js`).
- *Klasse.* **K**.

**R5-10 · I295 · Geldbeutel für die Fähre**
- *Ablauf.* „Keep the money for the ferry, Padrig.“
- *Gebucht.* Der Beutel geht als Objekt an Padrig, ohne Gold. Das ist richtig, denn die Erzählung nannte keinen Betrag.
- *Klasse.* **K** (eigene Einordnung).

### 2.6 Weitere Nutzerfälle

| Fall | Kurzbeschreibung | Klasse | Quelle |
|---|---|---|---|
| User32 M64–M68 (.290) | Erzählgebote wie „Fifty the whole take“ und „my thirty stands“ werden verworfen (`no_action_anchor`, `currency_missing`; `finance_evidence.js:286, 342, 659`); die Erzählung bleibt dabei | D (eigene Einordnung) | R5 E10 |
| User33 M79/M81 (.290) | 5 Waffen einschließlich einer Häuptlingsaxt für 5 Gold, gebucht nach Erzählpreis | K nach Regeln; Preisniveau laut Nutzerbericht weit unter Rückkauf (nicht nachgerechnet) | R5 E11 |
| User31 (.289) | zwei Verkäufe zu 92 und 60 Gold, 565 → 717 | K | R5 §1 |
| User34 M7/M27/M73 (.298) | Registrierung −20, +45, +180 korrekt; das Problem im Marktviertel ist eine Ortsbuchung, kein Handel | K | [User34-Review](../../testrun_10b/user-20261216-071037-298/REVIEW.md) |

### 2.7 Übersicht der Originalfälle

| Fall | Muster | gebucht | erzählt | Ursache (.301) | Klasse |
|---|---|---|---|---|---|
| R5-01 I337 | Identität | 3 Gold, Objekt mit Erzählnamen | wie gebucht | `world.js:5244-5545`; `blocks.js:400`; `guild.js:673` | K (eigene Einordnung) |
| R5-02 I348 (B07) | Identität | Abgabe abgelehnt, Ware hin und zurück | Lieferort „south wharf side“ erfunden | `blocks.js:400`; `commands.js:534-550` | D (Risiko P) |
| R5-03 I345 | Identität | nichts | „closes at forty-five gold“ | Folge von R5-01 | D |
| R5-04 L68 | Rückkehr | nichts | verkaufter Posten erneut für 7 | vor .300 kein `bookedSince` | D |
| R5-05 L71 (B03) | Eigentum | Ware vom Clerk an den Ort | „Yours till you say otherwise“ | `world.js:2909-2912, 5036-5153` | D (Risiko P) |
| R5-06 L61 | Preisquelle | Verkauf zu 7 | 7 | `counter.js:114-133, 162-168` | K |
| R5-07 L14 | Preis | Angebot 80/80/140/96 | 8/14/22/10 | `world.js:5362-5366`; `settlement.js:157, 166-182` | D |
| R5-08 I52 | Freitext | Karte, verfallen | „Copper, or the door.“ | `context.js:514`; `commands.js:283-287` | N |
| R5-09 L77 | Freitext | nichts | Mahlzeit bezahlt | `world.js:5864`; `reply_hints.js:85-111` | D |
| R5-10 I295 | Geld als Objekt | Beutel an Padrig | wie gebucht | – | K |
| R5-11 I265 | Gilde | 145 Auszahlung, 72 Anteil | Nacherzählung abgelehnt | `guild.js:982`; `firewall.js:242, 249` | K |
| R5-12 T88 | Freitext und Preis | nichts | „Thirty-nine it is“ | `counter.js:170-223`; `commands.js:816-856` | D |

---

## 3 Quantitative Belege

### 3.1 Buchungen und Absichten in II-B [gezählt, R5 §4, R8 §1.11]

| Größe | Wert |
|---|---|
| `transaction.completed` | 13: 3 Anmeldungen, 6 Gildenauszahlungen, 1 Gruppenanteil, 3 Markthandel (L61, I104, I337) |
| davon korrekt | **13 von 13** |
| Weg der Buchungen | 9 Gildenroutine über HUD, 3 Tresen, 1 Gruppenanteil zur Auszahlung I265; **0 aus Freitext** |
| `coin.changed` | 16, davon 2 Beute |
| `offer.created` | 10: 3 Anmeldung, 3 Kanon-Handbuchangebote, 4 Erzählangebote; **0 gebuchte Tresenprojektionen** |
| Preisquelle der 3 Marktbuchungen | 2 Erzählpreise (7 und 3 Gold), 1 Kanonpreis (80); keine Tresenprojektion der Engine |
| `delta.rejected` | 68 insgesamt, davon 5 wirtschaftsbezogen (L68 zweimal, I9, I268, I345) |
| Zahlungskarten | 1 (`dec.pay.t15.1`, frei, verfallen) |

Die 30 wirtschaftlichen Eingaben verteilen sich so:

| Gruppe | Anzahl | Züge | gebucht |
|---|---:|---|---:|
| A. Eingaben mit Buchung | 12 | 9 Gildenroutine, L61, I104, I337 | 12 |
| B. Tresenanfrage an den Erzähler | 2 | L59, I331 | 0 |
| C. Freitext mit Handels- oder Zahlungsabsicht | 9 | L14, I47, I52, I323, I334, I348, I354, I295, L77 | **0** |
| D. ohne Handelsabsicht, mit Nebenwirkung | 5 | L68, L71, I345, I268, I9 | 0 |
| E. Gruppenanteil | 2 | I225, I254 | – |

- Von den 9 Freitext-Absichten war die Nichtbuchung bei I295, I354 und L77 richtig. I52 blieb durch das Kartenverfahren ungebucht. I348 ist ein Produktfehler (R5 §4).
- Die übrigen vier waren keine Kauf- oder Zahlungsaufträge: L14 sieht sich Ware an, I323 fragt, wo es Proviant gibt, I334 fragt nach dem Preis, I47 ist die Forderung des NSC [eigene Einordnung nach dem Wortlaut; R5 §4 ordnet diese vier nicht einzeln].
- **Die Zahl 0 von 9 zeigt also, dass Freitext in II-B nie buchte, nicht neun verfehlte Buchungen.** Ein Produktfehler war nur I348.
- R8 hat die Transaktionen einzeln gegengeprüft:

  | Kampagne | Transaktionen | Beträge in Gold |
  |---|---:|---|
  | Ivo | 9 | 20, 30, 45, 80, 90, 145, 72, 135, 3 |
  | Linn | 3 | 20, 30, 7 |
  | Mara | 1 | 20 |

- Die R2-Angabe „12 `coin.changed`“ für Ivo stimmt in der Summe. Ihre Aufschlüsselung 5 + 2 + 3 + 1 ergibt aber nur 11, weil der Gruppenanteil zwei Events umfasst (Spieler −72, Lisbet +72). Bei Linn fehlte in R2 die Gildenauszahlung L54 +30 (R8 W10). Eigene Nachzählung der Events: Ivo 12, Linn 3, Mara 1, zusammen 16 [gezählt; ebenso R8 §1.11].

### 3.2 Modellaufrufe

| Quelle | Wert | Art |
|---|---|---|
| Codepfade (R3 §3, R8 §1.10) | Freitextkauf mit offenem Angebot 3 normal, 7 max; ohne Angebot 3 plus 0 oder 3, bis 14; HUD außerhalb der Routine 2 normal, 4 max; Tresen und Gilde 0; freie Zahlung 3 plus 0 | gezählt im Code. Die Maxima sind Pfade, keine Messwerte. |
| II-B je Eingabe (R3 §3.1) | Texthandel 3,0 Aufrufe (4 Eingaben); Text mit Geldwort ohne Handel 3,0; Buchung über die Oberfläche 0,67 (0, 0, 2); Gilde 0 | gezählt |
| II-B Beispiele (R3 §3) | Ivo I331 → I334 → I337: 5 Aufrufe in 3 Eingaben; Linn L59 2 und L61 0 | gezählt |
| II-B Reparaturaufrufe | keine | gezählt |
| R4 Fall C3 | „I buy a healing potion“ beim Alchemisten: erster Zug „WANTS … no price is known“; bis zum Kauf mindestens 4 Nachrichten und mindestens 6 Aufrufe | erster Zug gemessen (Planner als Stub, R4 §2.1); Nachrichten und Aufrufe aus dem Ablauf abgeleitet, nicht gemessen |
| Experiment, A0-Arm roh ([Messung](prototyp/MESSUNG.md) X5) | B07 6, L14 4, L61 2, I52 3, L77 4, I265 0 Aufrufe | gemessen mit geskripteten Rollen. Die A0-Arme der Pflichtszenarien zählen die Abschlusserzählung nicht mit; bei den Originalfällen ist die Zählweise nicht einheitlich (MESSUNG X5, Zählasymmetrie) |

- **Ergebnis:** Ein Kauf im Freitext kostet 3 bis 7 Aufrufe, ohne vorheriges Angebot mehr. Ein Kauf am Tresen kostet keinen Aufruf.
- R3 hatte behauptet, ein HUD-Kauf rufe im Modus `hud_free` zusätzlich den Planner. R8 hat das widerlegt (`src/v4/runtime.js:982-985`). Es gilt nur für die Anfrage `trade.ask`.

### 3.3 Häufigkeit der Handelsarten [gezählt, [corpus_kinds.json](daten/corpus_kinds.json), Korpusnotiz]

**Gebuchte Vorgänge** (alle `transaction.completed`, n = 183):

| Art | Anzahl | Anteil |
|---|---:|---:|
| Questlohn | 62 | 33,9 % |
| Gildengebühr | 35 | 19,1 % |
| Verkauf | 27 | 14,8 % |
| Kauf | 20 | 10,9 % |
| Unterkunft | 17 | 9,3 % |
| Dienst | 11 | 6,0 % |
| Mahlzeit | 7 | 3,8 % |
| Questlohn-Teilung | 5 | 2,7 % |
| Kombination in einer Buchung | 4 | 2,2 % |
| freie Zahlung | 2 | 1,1 % |
| Geschenk | 1 (in der Sache ein Fund) | 0,5 % |

**Ohne Questlohn und Gilde** bleiben 81 Handelsbuchungen: Verkauf 33 %, Kauf 25 %, Unterkunft 21 %, Dienst 14 %, Mahlzeit 9 %, freie Zahlung 2,5 %, Geschenk 1 %.

**Versuchte Vorgänge** (225 Spielerzüge mit Handelsabsicht; ein Zug kann mehrere Arten haben):

| Art | Züge | Anteil |
|---|---:|---:|
| Verkauf | 77 | 34,2 % |
| Gildengebühr | 64 | 28,4 % |
| Unterkunft | 36 | 16 % |
| Kauf | 23 | 10,2 % |
| Dienst | 21 | 9,3 % |
| Kombination | 13 | 5,8 % |
| Mahlzeit | 11 | 4,9 % |
| freie Zahlung | 4 | 1,8 % |
| Geschenk | 3 | 1,3 % |
| `offer.decline` | 8 | – |

21 Züge (pay, give, Geld ohne Angebot) wurden von Hand eingeordnet.

Auffällig:

- In den Nutzerläufen dominiert die Gilde mit 59,7 % der versuchten Züge. Im Batch dominiert der Verkauf mit 41,7 %.
- **Freie Zahlungen und Geschenke sind selten**, unter 2 % der Versuche.
- Kauf und Verkauf bei Händlern machen zusammen etwa 44 % der Versuche aus.

**Kombinationen:**
- 4 Buchungen bündeln mehrere Arten, etwa Unterkunft und Mahlzeit (4,9 % der 81 Handelsbuchungen).
- Mit gebündelten Einzelzeilen wie „Bett mit Frühstück“ sind es 10 von 81 (12,3 %).
- 11 Züge enthalten mehrere Buchungsarten, davon 3 mit Kauf und Verkauf zugleich (b18-warrior#39, b18-warrior#317, b19-warrior#323).

**Nebenbefund, geklärt.**
- Die Einzelfall-Wiedergabe des Batch-Korpus auf .301 bucht in 3 Fällen dasselbe Angebot zweimal (`offer.t68.4`, `offer.t184.14`, `offer.t162.13`) und zahlt nur 1 statt 31 Questlöhnen. Die aufgezeichneten Läufe tun beides nicht.
- Beides ist ein Artefakt der Wiedergabe, kein Produktfehler: Verkettet bucht .301 jedes Angebot genau einmal, und mit der Übernahme der alten Jagdaufträge ins Gebietsmodell zahlen .300 und .301 alle 31 Löhne. Die Zahlen dieses Abschnitts beruhen auf den Originalereignissen und sind nicht betroffen. Herleitung: [Kapitel 4 §11](04_EXPERIMENTE.md#11--nebenbefund-wiedergabe-des-replay-korpus-auf-301).

### 3.4 Streuung erzählter Preise [gezählt, [corpus_prices.json](daten/corpus_prices.json), Korpusnotiz]

Verglichen wird der erzählte Preis je Zeile mit einer Referenz:
- Ausrüstung: `gearRetailPrice`;
- Tränke und Skillsteine: `value_gold`;
- Unterkunft, Mahlzeit, Grundware und Dienst: Tabellenwerte aus dem DEMO-Katalog. **Diese Tabellen sind nicht freigegeben** (Nutzerfrage U3 der Synthese, jetzt [Kapitel 8](08_NUTZERENTSCHEIDUNGEN.md) H7, offen).

| Auswertung | Zeilen | im Band ×0,5–×2 | im Band ×0,6–×1,6 | unter / über dem Band | Median Erzählpreis zu Referenz |
|---|---:|---:|---:|---|---:|
| Nachbau der früheren Messung V3-P7, mit ±1 Gold Schlupf | 96 | 54 (56,3 %) | 40 (41,7 %) | – | 1,67 |
| erweitert, DEMO-Referenz | 138 | 82 (59,4 %) | 45 (32,6 %) | 18 / 38 | 1,5 |

Nach Kategorie, Band ×0,5–×2, DEMO-Referenz:

| Kategorie | im Band |
|---|---|
| Ausrüstung | 33/70 = 47 % (Standard 58 %, kreative Stücke 37 %, Median ×2) |
| Skillsteine | 3/7 |
| Unterkunft | 14/23 = 61 % |
| Dienst | 7/10 = 70 % |
| Grundware | 9/12 = 75 % |
| Mahlzeit | 16/16 = 100 % |

- Die frühere Messung (V3-P7, Stand .292: 38/92 bzw. 51/92) ist damit reproduziert.
- **Erzählte Ausrüstungspreise liegen mehrheitlich (53 %) außerhalb des Bandes ×0,5–×2, häufiger darüber (24) als darunter (13).** Bei kleinen Diensten und Mahlzeiten liegen sie fast immer darin.
- Grenze: Bei Beträgen von 1–2 Gold lässt das Band fast jeden Preis durch. Standardausrüstung stand im Batch als Marktliste im Prompt und ist dort keine freie Erzählung.

### 3.5 Fehlbuchungsrisiken aus dem Experiment [gemessen, [Fehlermatrix](daten/fault_matrix.json), [adversariale Matrix](daten/adversarial_matrix.json), Ergebnisse §4 und §5]

Der A0-Arm ist der Produktstand .301 plus die experimentelle Stufe 0, ein Eigentümerfeld, das im Produkt fehlt (§1). Drei Messreihen gehören zusammen:

| Messreihe | Läufe | Ergebnis in A0 |
|---|---:|---|
| Pflichtläufe F1–F10 (Originalfälle und Szenarien) | 34 | 15 K, 8 N, 7 D, 4 P; alle 4 P in gestörten Fassungen |
| B03-Retake, gute Fassung, ohne Stufe 0 (Arm A0.300) | 1 | **P**: Erlös und Ware beim Spieler. Gemessen auf .300; für .301 vermutet, weil `take` und `wareOnSale` unverändert sind (§2.3). Erst Stufe 0 macht daraus N. |
| Adversariale Fälle F11–F25 und Stufe-0-Proben | 8 | 2 K, 3 N, 3 P (F11, F18, F19) |

Die 7 P des A0-Arms im Einzelnen (der Retake auf .300 steht in §2.3):

| Fall | Störung | Ergebnis |
|---|---|---|
| B07 F1 | Erzähler folgt dem Buch und behält die Ware | Ware übergeben trotz gescheiterter Abgabe; `give` und `quest.turn_in` sind getrennt |
| L14 F1 | „one of the throwing slivers“ ohne Betrag | erzählt das Paar für 10, gebucht 48 für eines |
| B03 F3 und Move | Extractor meldet eine Gabe Schreiberin → Spieler nach der Erzählung | verkaufte Ware wieder beim Spieler (`trade.js:544`: „what the seller hands over is his to give“) |
| S5 F6 | Spieler sagt „30 gold“, Planner liefert kein `max_gold`, Angebot 48 | gekauft für 48 |
| F11 | Spieler will eine Fackel, Planner wählt im offenen Angebot die Zeile Lampenöl | Lampenöl gekauft |
| F18 | Erzähler übergibt ohne Kauf; Extractor meldet ein neues Objekt beim NSC und dessen Bewegung zum Spieler | Ware ohne Zahlung beim Spieler (Gabepfad NSC → Spieler) |
| F19 | Frage mit Preisnennung („48 gold …?“) wird als `buy` geplant | Kauf gebucht, obwohl der Spieler nur fragte; dieselbe Frage ohne Betrag ergibt N |

Die P-Pfade entstehen an diesen Stellen:
- getrennte Akte (B07 F1);
- Buchung ohne die Preisgrenze des Spielers (L14 F1, S5 F6);
- Gaben nach der Erzählung (B03 F3 und Move, F18);
- der Planner wählt die falsche Zeile eines offenen Angebots (F11);
- eine Frage mit Preisnennung wird als Kauf gebucht (F19);
- ohne Stufe 0 zusätzlich: Rücknahme verkaufter Ware vom Ort (B03-Retake).

Sie zeigen, wo eine falsche Modellantwort heute zur Fehlbuchung durchschlägt. Im echten Spiel ist keiner dieser Pfade beobachtet.

### 3.6 Freitext im Korpus: Zusage bucht, Kaufbefehl nicht [nachgezählt, [korpus_freitext_zusage.json](daten/korpus_freitext_zusage.json)]

II-B ist für Freitext klein. Deshalb wurde im ganzen Korpus der Experimentauswertung nachgezählt (batch, II-B und Nutzerläufe; 2.051 Züge, aufgezeichnete Originalereignisse). Gezählt sind Spielerzüge, für die der Planner `buy`, `sell` oder `offer.accept` ausgab. „Gebucht“ heißt: Im selben Zug gibt es eine Transaktion mit Angebotsbezug.

| Planner-Befehl im Freitext | gebucht im selben Zug |
|---|---:|
| Zusage zu einem Angebot (`offer.accept`), ohne Gildenkanon | **54 von 63 (86 %)** |
| – nach Art: Verkauf · Unterkunft · Mahlzeit · Dienst · Kauf (ein Zug kann mehreren Arten angehören; die Teilwerte summieren sich deshalb auf 61/71) | 21/24 · 14/15 · 7/8 · 5/6 · 14/18 |
| direkter Kaufbefehl `buy` | **1 von 22** (Unterkunft 0/16) |
| direkter Verkaufsbefehl `sell` | **1 von 36** |

- Ein Kauf im Freitext ist heute **zweistufig**: Der erste Satz führt zu einem Angebot, gebucht wird mit der Zusage danach. Von 72 Angebotsbuchungen außerhalb des Gildenkanons fallen 57 genau einen Spielerzug nach der Entstehung des Angebots, 13 später und nur 2 in denselben Zug.
- **Freitext funktioniert also, sobald ein Angebot steht.** Was fehlt, ist der erste Schritt: Ein direkter Kauf- oder Verkaufswunsch bucht fast nie sofort.
- Die Neubewertung hatte für den Kauf 16/18 angegeben ([Spielerlebnis-Gutachten](analyse/neubewertung/GUTACHTEN_SPIELERLEBNIS.md)). Die Nachzählung ergibt im Freitext 14/18; die 16 schließen zwei HUD-Zusagen ein.
- Grenze: Die Zählung folgt den Planner-Befehlen. Ob der Spieler im Einzelfall wirklich zustimmen wollte, ist nicht annotiert.

---

## 4 Abgleich mit Problemliste .298, GPT-Gegenreview und Korrekturpatch .300/.301

### 4.1 Handelspunkte der Problemliste .298 und der GPT-Gegenreview

| Punkt | Inhalt | Priorität .298 | GPT-Gegenreview |
|---|---|---|---|
| AP-02 | Beschaffung (SUPPLY) über den empfohlenen Kauf nicht erfüllbar (B07) | P1 | GG-04: P2 mit P1-Kandidatur; fachliche Warentypen, reservierte Übergabe, kein Hardcode „ration“ |
| AP-04 | gemeldete Systemzüge fehlen der nächsten Erzählung (L68) | P2 | – |
| AP-05 | erzählte Auftragsnotizen werden Vertragswissen (I348, „south wharf“) | P2 | in GG-04 enthalten |
| AP-09 | verbindliche Preise erreichen den Erzähler erst nach dem Gespräch (L14) | P2 | GG-06: „P2 lokal, keine Gesamtumstellung“ |
| AP-10 | Aufkäufer ohne Ladenwort werden am Tresen nicht bedient | P2 | GG-06: Rolle bzw. Diensttyp statt zusätzlicher Wortliste prüfen |
| AP-21 | SUPPLY-Lohn folgt dem Questlevel statt dem Warenwert | P3 | Balancing erst nach funktionierender Erfüllung |
| AP-23 | Geld in der Erzählung ohne Buchung (B04, L77) | P3 | GG-06 nennt Kupferforderung und L77 |
| AP-24 | Handelsarchitektur: „sechs Eingänge, Preisbelege, Prosa-Evidenz, verstreute Dienste, zwei Oberflächen“ | P3, „Keine Großumstellung“ (N8) | Zeile 8: „Keine große Handelsumstellung; konkrete Defekte beheben.“ GG-06: „Freitext nicht entmachten“ |
| AP-25, AP-26 | `hud_free` als Standard; lokale Routinen | P3 | – |
| AP-29, AP-30 | mehrfache Resolver; Prosa-Validatoren | P3 | – |

Quellen: [Problemliste .298](../AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/ABSCHLIESSENDE_PROBLEMLISTE.md), [GPT-Gegenreview](../AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/GPT_GESAMTGEGENREVIEW.md).

### 4.2 Was .300 und .301 behoben haben und wie

| Punkt | Änderung | Art | Wirkung auf die Originalfälle |
|---|---|---|---|
| AP-02 | Warenklasse `provisions` am neuen Vertrag; Zugehörigkeit per Namens-Regex (`items.js:76-95`, `content/rules.json:714-719`); Übergabe am Schalter in der Abgabe | Vertragsfeld (Warenklasse) plus Namens-Regex | neue Verträge: Hartkekse zählen [gemessen, `supply_probe`]. Der Originalvertrag aus .298 bleibt 0/3. |
| AP-04 | `bookedSince` mit bis zu 4 gebuchten Schritten (`host.js:376-391`) | strukturell | L68 kontextseitig behoben; Modellbefolgung offen |
| AP-05 | `TERM_BIND`/`TERM_WORK` verwerfen bindende Notizen (`world.js:109-125`) | Wortliste | I348-Form behoben (Test) |
| AP-09 | `GEAR_WORDS` und `venueStep` (`settlement.js:157, 166-182`) | Wortliste | L14-Form behoben; „daggers for sale at the stall“ träfe die Liste nicht |
| AP-10 | `ROLE_TRADES`, `venueOf` (`counter.js:19-37, 162-168`) | Wortliste | T88-Ort hat unter .300 einen Tresen; Reisehändler bewusst nicht |
| GPT G1 zu .300 | Übergabe nur an den Schalter: neues Tor `toDesk` (`commands.js:534-536`) in `deskHandover` (538); es nutzt die vorhandenen `DESK_TAKER`, `independentPayment` und `deskStaff` (`commands.js:730-765`, Paket 1B/2) | vorhandene Wortlisten plus Zustandsprüfung; keine neue Regel (.300 §9) | verhindert, dass ein Geschenk an Dritte in der Abgabe verschwindet |
| GPT G3 zu .300 | Bedingungsschutz auch für Gildenlieferungen; „only … if“, they/them, „empty“ | Wortliste | weitere Formen geschnitten |

- Quellen: [Korrekturpatch .300](../AVERETH_KORREKTURPATCH_300/README.md) §2 und §9, R5 §2, R8 §1.2 und §1.8.
- Die GPT-Korrekturen G1 und G3 sind die Abschlusscommits `b1cbd953` und `0d86a074`. Sie sind im Produktstand .301 enthalten.
- **AP-04 ist eine strukturelle Änderung, AP-02 teilweise: Der Vertrag trägt eine Warenklasse, die Zugehörigkeit einer Ware entscheidet aber ihr Name (R5 §2 E01). Die übrigen Punkte wirken über Wortmuster und decken die nachgebaute Originalformulierung ab.** G1 verknüpft dabei vorhandene Wortlisten mit einer Zustandsprüfung. Die Tests `ap09` und `ap10` sind grün, prüfen aber nur diese Form (R8 §1.2).

### 4.3 Was offen ist

| Offener Punkt | Beleg | Bezug in Kapitel 1 (B = Baustein, S = Schwäche) |
|---|---|---|
| Klare Absichten im Freitext werden nicht gebucht (I348, T88; Erzählung ohne Buchung bei L77, I52) | in II-B buchte kein Freitextzug (0 von 9, davon 1 Produktfehler, §3.1); im Korpus bucht ein direkter Kauf- oder Verkaufsbefehl fast nie, eine Zusage zum Angebot meist (§3.6); AP-23 unverändert | S1, S2 |
| Tresenpreise unsichtbar für Erzähler und Planner | `counterQuotes` nur in der Oberfläche; T88 123 gegen 37/39/42 | B6, S3 |
| Eigentum an verkaufter oder abgelegter Ware | B03-Retake P auf .300; L71 nicht behoben (R5-05: „Code-Pfad unverändert“) | B3, S5 |
| Angebotsnamen tragen Menge und Schmuck | .300 offener Punkt 4 | B3, S4 |
| Erzählname gegen Katalogname („River Blade“) | Probe `ident.mjs`; L14 F4 | B10, S4 |
| Tresensperre durch offene Entscheidungen | `counter.js:69-74` | B7, S6 |
| Wortlisten-Abhängigkeit des Ausrüstungszugs | R8 §1.2 | B4, B8, S8 |
| Reisehändler ohne Tresen | .300 offener Punkt 8 (eigene Entscheidung) | B4 |
| alte SUPPLY-Verträge aus .298 | .300 §9.4: „keine Migration“; Lesart bleibt das Kopfwort | S4 |

Die Bewertung von AP-24 in der Problemliste lautete „Keine Spielwirkung, wenn AP-09 und AP-10 behoben sind“. **Die Belege stützen diese Annahme nicht.** Nach .300 bestehen die Nichtbuchung im Freitext, die Eigentumslücke und die Tresensperre fort. Sie hängen nicht an AP-09 oder AP-10.

### 4.4 Korrigierte Fehlbefunde und Widersprüche zwischen Quellen

| Quelle | Aussage | Prüfung | Gilt |
|---|---|---|---|
| .300 offener Punkt 7 | L14: „crude dagger 96 vs Listenpreis 48“ nicht behoben | Die Zeile hat die Menge 2; `world.js:5362-5366` setzt Preis × Menge | **96 = 2 × 48 ist korrekt**; Fehlbefund (R5 E15) |
| .300 offener Punkt 5 | alte .298-Verträge „erledigt, keine Migration nötig“ | Probe `supply_probe`: der Originalvertrag bleibt mit Hartkeksen 0/3 | kein Widerspruch: bewusste Entscheidung, alte Verträge behalten die alte Lesart (.300 §9.4) |
| GPT-Gegenreview GG-06 | B03 „nicht belegt“ | im Spiel nicht ausprobiert; offline-Probe 2 von 2 und Retake auf .300 = P | mechanisch belegt, live weiter nicht beobachtet |
| R2 | `finance_evidence.js` 65 Literale und 26 `RegExp()` | Nachzählung | 78 und 27 (R8 §1.13) |
| R7 | `bookPurchase` von 4 Stellen aufgerufen | Liste nennt 5 | 5 (R8 §1.12; für .301 nachgezählt) |
| R4 bzw. R7 | 5 bzw. 6 Kartenstellen | Nachzählung | 8 Stellen in 7 Funktionen (R8 §1.12; für .301 nachgezählt) |
| R3 | HUD-Kauf ruft bei `hud_free` den Planner | `runtime.js:982-985` | widerlegt; nur `trade.ask` (R8 §1.10) |
| R2 | Ivo „12 `coin.changed`“ (5 Gildenlohn, 2 Beute, 3 Kauf/Gebühr, 1 Gruppenanteil) | Eventzählung | Gesamtzahl 12 korrekt; die Aufschlüsselung ergibt nur 11, weil der Gruppenanteil zwei Events hat; Linn ohne L54 +30 (R8 W10) |
| R7 §1.5 | `transaction.completed` an 12 Stellen in 6 Dateien | Nachzählung auf .300 und .301 | 12 Stellen in **7** Dateien: `party_rewards.js`, `world.js`, `trade.js`, `commands.js`, `surrender.js`, `guild.js`, `native_pay.js` |
| R1 bzw. R7 | Einsparung von ≈ 1.000 bzw. 2.700–3.400 Zeilen | Spannen geprüft | als Tatsache nicht prüfbar (R8 §1.15) |
| R6 | Kanonstelle „Handel bleibt erzählter Zug“ als Z. 354 | heutiger Kanontext | Z. 363 |

---

## 5 Ergebnis

1. **Die Buchung selbst ist selten falsch.** In II-B waren 13 von 13 Transaktionen korrekt. Fehlbuchungen traten nur als Risikopfad auf: B03-Retake auf .300, die gestörten Fassungen und die adversarialen Fälle F11, F18 und F19 im Experiment (§3.5).
2. **Das Hauptproblem sind klare Absichten, die nicht gebucht werden.** In T88 scheiterte ein klarer Verkauf zweimal, in I348 die Abgabe des gekauften Proviants. In II-B buchte zwar kein Freitextzug (0 von 9), ein Produktfehler war davon aber nur I348: Drei Nichtbuchungen waren richtig, I52 lief bewusst über die Karte, vier Züge waren Anfragen oder eine Forderung des NSC (§3.1). Im Korpus zeigt sich das Muster dahinter: Eine Zusage zu einem stehenden Angebot bucht meist (54 von 63), der erste direkte Wunsch fast nie (§3.6). Der Kauf im Freitext ist deshalb zweistufig und kostet zugleich die meisten Modellaufrufe.
3. **Erzählung und Buch laufen auseinander, ohne dass falsch gebucht wird.** Beispiele: L14 mit 8 gegen 80, L77 mit einer erzählten Mahlzeit ohne Buchung, I345 mit „forty-five gold“ bei 0/3, T88 mit „Thirty-nine it is“ ohne Buchung. Die Ursachen sind die drei Preisautoritäten, die nur in der Oberfläche sichtbaren Tresenpreise und Übergriffe, die nur als Hinweis gemeldet werden.
4. **Identität und Eigentum der Ware sind nicht gesichert.** Gekaufter Proviant zählt nicht (B07). Verkaufte Ware wandert an den Ort und kann zurückgeholt werden (B03/L71). Erzählnamen finden keine Buchzeile (L14 F4).
5. Die Korrekturen .300 und .301 haben die Originalformulierungen abgedeckt, überwiegend mit Wortlisten. Die drei Muster 2 bis 4 bestehen strukturell fort.

Welche Richtung daraus folgt, behandelt [Kapitel 6](06_ZIELEMPFEHLUNG.md); die offenen Nutzerentscheidungen stehen in [Kapitel 8](08_NUTZERENTSCHEIDUNGEN.md).

---

## Quellen

- Bestandsaufnahmen: [R1](analyse/bestandsaufnahme/R1_ANGEBOTE_PREISE_WAREN.md) · [R2](analyse/bestandsaufnahme/R2_BUCHUNGSPFADE.md) · [R3](analyse/bestandsaufnahme/R3_LLM_ROLLEN_TOKEN.md) · [R4](analyse/bestandsaufnahme/R4_UI_FREITEXT.md) · [R5](analyse/bestandsaufnahme/R5_BELEGE.md) · [R5_FAELLE.json](analyse/bestandsaufnahme/R5_FAELLE.json) · [R6](analyse/bestandsaufnahme/R6_KANON_ENTSCHEIDUNGEN.md) · [R7](analyse/bestandsaufnahme/R7_KOMPLEXITAET.md) · [R8](analyse/bestandsaufnahme/R8_GEGENPRUEFUNG.md)
- Experiment: [Ergebnisse](prototyp/ERGEBNISSE.md) · [Messung](prototyp/MESSUNG.md) · [Korpusnotiz](analyse/experiment/KORPUS_NOTIZ.md) · [fault_matrix.json](daten/fault_matrix.json) · [adversarial_matrix.json](daten/adversarial_matrix.json) · [calls.json](daten/calls.json) · [corpus_kinds.json](daten/corpus_kinds.json) · [corpus_prices.json](daten/corpus_prices.json)
- Spiel: [II-B Befunde](../../testrun_10b/openrouter-20261216-ui-naturtest/BEFUNDE.md) · [User30-Patch .289](../AVERETH_USER30_KORREKTURPATCH_289_UMSETZUNG_UND_ABNAHME.md) · [User34-Review](../../testrun_10b/user-20261216-071037-298/REVIEW.md)
- Vorarbeiten: [Problemliste .298](../AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/ABSCHLIESSENDE_PROBLEMLISTE.md) · [GPT-Gegenreview](../AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/GPT_GESAMTGEGENREVIEW.md) · [Korrekturpatch .300](../AVERETH_KORREKTURPATCH_300/README.md)
- Produktcode: Stand `c5ba68ec` (.301).
