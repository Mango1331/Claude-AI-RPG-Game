# Bewertung J1 · Spielerlebnis und Erzählfreiheit · fünf Handelsvarianten im Vergleich

Stand 16.12.2026. Prüfer J1, Blickwinkel: Wie fühlt sich Handel für die Spielerin an? Es geht um natürliche Sprache ohne technische Formulierungen, keine Zusatznachrichten bei Einfachem, Händlerpersönlichkeit, Feilschen, besondere Händler, Unikate, Gasthaus und Geschenke. Spielspaß geht vor Realismus.

Grundlage:
- die Notizen R1–R8;
- die fünf Entwürfe `d_V1` … `d_V5`;
- Stichproben in den Probenordnern `probe_V1` … `probe_V5`.

In `.300 (8a840f39)` und `main` habe ich nichts geändert. Es gab keine Modell- oder Netzaufrufe.

Kennzeichnung:
- **[geprüft]**: Ausgabe oder Skript der Probe selbst gelesen.
- **[Entwurf]**: Angabe des Architekten, nicht nachgeprüft.
- **[Wertung]**: meine Einschätzung.

---

## 0. Urteil in fünf Sätzen

1. **Kein Entwurf löst den Moment, in dem ein Händler erst in der Erzählung entsteht.** Das ist das L14-Muster: Schmied, Laden und Preise kommen in derselben Antwort. Alle Engine-zuerst-Varianten (V1, V2 mit N6, V4, V5) hängen dort an einer neuen Typisierung durch ein günstiges Modell (`go{trade}` bzw. `person.trade`). V3 hängt an Tag-Treue und Preisband. Das ist die eigentliche Spielerfahrung beim ersten Ladenbesuch, und sie ist in keiner Variante belegt.
2. **Aus Spielersicht ist V2 (Vertragsbuch) am besten ausbalanciert.** Die Engine nennt die Zahl, wo eine Regel existiert (Ausrüstung, Tränke, Ankauf, Kanon). Die Erzählung nennt sie, wo keine existiert (Dienste, Unikate, Lokalkolorit). NSC behalten Handlungsmacht (ablehnen, Gegenangebot), Feilschen bleibt Gespräch, Trinkgeld geht ohne Karte, Erzählnamen bleiben erhalten. Das passt zu den Messdaten (§2). V2 ist aber der größte Umbau.
3. **V1 ist die zuverlässigere und schlankere Hälfte desselben Gedankens.** Für Standardware und -dienste fühlt sie sich an wie ein guter CRPG-Laden mit voller Erzählstimme. Sie verliert aber Spontaneität: kein Freundschaftsrabatt, kein Käse bei Rudd, der Unikatpreis erst im Folgezug, Erzählnamen werden verworfen.
4. **V5 ist am verlässlichsten und schnellsten, kostet aber die Seele des Produkts.** Ein Handelszug wird Quittung plus ein bis drei Sätze, und Feilschen ist ein Tageswurf. Als Gesamtvariante verfehlt sie ENT-481 („narrative Besonderheiten bewahren“). Als wählbarer Kurzmodus ist sie wertvoll.
5. **V4 und V3 verfehlen das Ziel aus entgegengesetzten Richtungen.**
   - V4 ändert das Spielgefühl kaum. L14 beim Erstbesuch, L77 und die `#pay`-Karte ohne N1 bleiben, und der Code wächst.
   - V3 lässt der Erzählung die meiste Freiheit, scheitert aber messbar an der Preistreue. Ohne Preisführer lagen nur 41 % bzw. 55 % der erzählten Preise im Band. Zudem belebt V3 Inline-Reports wieder, die laut Audit 126 schon einmal verworfen wurden. Die Spielerin sähe häufig „Kein Kauf – außerhalb Rahmen 13–40“ und müsste swipen.

**Rangfolge (Blickwinkel J1):** V2 > V1 > V5 > V4 > V3. Empfohlen wird **keine Variante unverändert**, sondern eine Pfropfung (§6).

---

## 1. Belegprüfung: Schönfärberei, unbelegte Zahlen, Szenarien, die in Wahrheit scheitern

### 1.1 Querschnitt, betrifft mehrere Varianten

| # | Befund | betrifft | Beleg |
|---|---|---|---|
| Q1 | **Erstkontakt ist überall ungelöst.** V4-Probe P1: In II-B hatte keines der vier Erzählangebote (L14, L59, I331, I334) vor der Erzählung eine Projektion. Bei L14 und I331 war vor der Erzählung kein Händler anwesend. | V1, V2 (N6), V4, V5 | [geprüft] `probe_V4/out_p1_visibility.txt` („Positionen vor Erzählung sichtbar: heute 0, V4 0“) |
| Q2 | **Erzähler halten Engine-Preise nicht von selbst.** Ohne Preisführer: 38 von 92 Preisen im Band 0,6–1,6, mit 0,5–2,0 sind es 51 von 92. Ausrüstung kanonisch 14/32 bzw. 19/32, Ausrüstung frei 5/36 bzw. 13/36; Verhältnis Preis zu Referenz 0,10–20. **Unterkunft 11/15, Mahlzeiten 7/8 im Band.** | alle (V1/V2/V4/V5: Prosa ≠ Buch; V3: Ablehnung) | [geprüft] `probe_V3/out_p7_corpus_band.txt`, `out_p7b_wideband.txt` (Ereignisse .292 und .298, also Gold-Ära) |
| Q3 | **Sprachgrenze:** `buy{what:'Heiltrank'}` ergibt „WANTS — Heiltrank; no price is known“, obwohl das Fenster „Healing Potion“ offen ist. Engine-zuerst funktioniert nur, wenn der Planner IDs bzw. SKUs wählt und keine Namen nennt. | V1, V2, V4, V5 | [geprüft] `probe_V1/out_p1_s1_alchemist.txt` Fall c |
| Q4 | **Lospreis statt Stückpreis im Erzählerblock.** Der heutige TRADE-HERE-NOW-Text, den die V1-Probe nutzt, sagt „Healing Potion … 5 for 120 gold“ bzw. „4 left, 96 gold for them“. Ein günstiger Erzähler kann daraus „120 Gold“ für einen Trank machen. Wie die Zeile formatiert ist, entscheidet mit über die Preistreue. | V1, V2, V4 | [geprüft] ebd. |
| Q5 | **Kein Entwurf behebt die englische Spielernachricht der UI** („I buy 1 × fine F-Rank sword from Maren, weaponsmith, merchant for 140 gold in total.“) und die englischen Systemzeilen (`[SYSTEM // CLARIFY]`, `NOT BOUGHT —`). Das ist für das Spielgefühl ein täglicher Bruch. V5 streicht rund 40 Statuslabels, V2 verkleinert die Labelbindung; das Label selbst bleibt überall. | alle | R4 §1.1, §5 |
| Q6 | **Die genannten Aufrufzahlen von 3 je Freitextzug sind ehrlich.** Ein Handelszug ist nicht teurer als jeder andere Textzug (R3 §3.1). Der Gewinn liegt im zweiten Zug, der heute nötig ist und künftig entfällt, nicht im einzelnen Aufruf. | alle | R3 |

### 1.2 Je Variante

**V1 Engine-Angebot zuerst**
- *Zweifelhaft:* „Der Erzähler darf beschreiben, nicht umbenennen“, und `appearance` als Zweitname entfällt. Erzähler vergeben Eigennamen aber regelmäßig („Hunting Knife“, „River Blade“, „Grinder's Companion“, L14). Ohne gespeicherten Erzählnamen kann der Planner „Ich nehme die River Blade“ nur aus dem Verlauf erraten. Das ist ein P-Risiko (Warenwahl), das V2 und V4 mit `appearance`/`label` vermeiden.
- *Zweifelhaft:* S16 „kein neuer Codepfad“. Für Region, Rang und Material stimmt das. Kuriosa mit Tageshash-Rotation und Anfertigung mit `collect` sind neue Codepfade.
- *Ehrlich benannt:* Rudd-Abdeckung 3/8 [geprüft `out_cov.txt`, die Demo-Tabelle ist kein Nutzerinhalt], Erstkontakt als Bruchstelle, keine Reparatur bei Prosaabweichung.
- *Scheitert in Wahrheit:* S13. Im Einführungszug darf der Erzähler den Kartenpreis nicht nennen. Fragt die Spielerin im selben Zug „Was willst du dafür?“, gibt es keine stimmige Antwort.

**V2 Vertragsbuch**
- *Unbelegte Zahl:* S5 rechnet mit „Liste 120“ für den feinen Dolch (Korridor 84–156). Der F-Listenpreis ist 140 (R1 §2.1). Für das Konzept ist das harmlos, die Rechnung stimmt aber nicht.
- *Optimistisch:* Die größte Einsparung (−3.600 bis −4.400, netto −2.000 bis −2.900) gilt nur mit N2–N6. V2 sagt selbst, dass das Datenmodell allein 55 % der Mechanismen, aber nur 32 % ihrer Zeilen trägt.
- *Belegt:* Eigentum im Fold, Probe E2. B03 wird abgelehnt, und `npm test current` läuft **5.017/5.017 grün** [geprüft `e2_full_current.log`].
- *Scheitert in Wahrheit ohne N2/N6:* S2, S4 (Erstkontakt) und S6 bleiben zweizügig, und L77 bleibt ohne Buchung.
- *Spielmechanischer Nebeneffekt:* Der zweite Buchungszeitpunkt liegt im Antwortrecord. Wer swipet, bis der Händler „ja“ sagt, kauft billiger („Swipe-Feilschen“). V2 nennt das nicht.

**V3 Erzähler schlägt vor, Engine prüft Band**
- *Zirkulär:* „Mit Preisführer im Kontext werden 72/90/150/90 alle gebunden“ beruht auf **von Hand gesetzten** Preisen [geprüft `p2_originals.mjs:27`]. Belegt ist damit nur der Leser, nicht die Erzählertreue.
- *Messbar gegen die Variante:* Die Basisrate liegt bei 41 % bzw. 55 % im Band (Q2). Inline-Blöcke fehlten laut Test 5 in 6 von 9 Antworten. V3 gibt beides selbst an, baut aber die Spielerseite darauf.
- *Nicht geprobt:* das asymmetrische Band. Der Prototyp lehnt beide Seiten ab.
- *Bekannter Fehler:* „copper“ in der Prosa wird als 1 Gold gebunden (I52).
- *Für die Spielerin:* Im Fehlfall steht „Kein Kauf – 8 Gold liegt unter dem Rahmen 13–40“ im HUD, und der Rückweg ist ein Swipe. Das ist genau der Reparaturmechanismus, den der Auftrag ausschließt.

**V4 Konservative Konsolidierung**
- *Ehrlich:* Der Code wächst netto (+50 bis +150 nach dem Rückbau, +300 bis +400 davor). L14 beim Erstbesuch, L77 und Kupfer bleiben.
- *Überzeichnet:* „S1 in einem Zug statt zwei“ gilt nur bei engine-bekannten Händlern. P1 zeigt, dass das in II-B nicht vorkam.
- *Zweifelhaft:* Das Band ×0,5–×2 löst ENT-439 nur, wenn Erzähler die Liste halten. Ohne Liste lagen 13 von 32 kanonischen Ausrüstungspreisen außerhalb (P7b). V4 setzt das Abbruchkriterium selbst bei 20 %.
- *Für die Spielerin:* „River Blade · 80 g (erzählt 8 g)“ an der Theke und eine Karte beim Freitextkauf sind ehrlich, aber technisch und eine Zusatzbestätigung.
- *Belegt:* Tier K 1.141/1.142 mit Owner-Regel [Entwurf; Ausgabedatei vorhanden]. Der einzige Fehler ist ein vorbestehender UI-Test.

**V5 Handel als Spielmodus**
- *Schönfärberei:* „L77 entfällt“. Das gilt nur, wenn der Planner „I head to a busy inn for supper“ als `trade.service{meal}` liest. Zugleich streicht V5 `overreach` für Käufe (§2.2). Liest der Planner nur `go`, erzählt der volle Erzähler eine Zahlung, die nirgends sichtbar wird. Die Divergenz wird also **unsichtbar** statt kleiner.
- *Schönfärberei:* „Eine Kupferforderung kann nicht entstehen, weil der Narrator den Lehrpreis nicht mehr setzt.“ E06 war laut R5 Modell-Nichtbefolgung einer schon bestehenden Gold-Regel. Der Erzähler kann weiter „Copper first“ schreiben. Es folgt nur keine Buchung daraus.
- *Nicht gezeigt:* „2 Aufrufe“. Der Kurzmodus ohne Extractor ist ein neuer Laufzeitzweig, der nicht gebaut ist. Probe B bucht einen **gesetzten** typisierten Akt über die heutige Routinegrenze mit 0 Aufrufen; den Planner-Weg zeigt sie nicht. V5 sagt das selbst.
- *Probe D* bucht Zimmer und Essen gegen ein Fixture-Angebot (15 und 4 Gold), nicht gegen einen V5-Katalog.
- *Spielgefühl Feilschen:* Im Prototyp scheitert der Wurf an zwei von drei Tagen (67, 76 > 55) [geprüft `v5_probe.out`]. „Miras letztes Wort: 48“ an den meisten Tagen fühlt sich nach Automat an, nicht nach Basar.
- *Ehrlich:* §8 benennt die Rollenspielverluste offen. Das ist der redlichste Abschnitt aller fünf Entwürfe.

---

## 2. Was die Messdaten über Erzählfreiheit sagen

Die P7-Messung aus V3 ist für **alle** Varianten der wichtigste Einzelbefund:
- **Unterkunft und Mahlzeiten** setzen Erzähler ohne Vorgabe plausibel: 18 von 23 im Band, mit Ausreißern wie „Zimmer mit Abendessen und Frühstück 20“.
- **Ausrüstung** setzen sie wild: Faktor 0,10–20.

**Folgerung [Wertung]:** Die Erzählfreiheit ist dort ungefährlich, wo die Ware keine Mechanik hat (Essen, Bett, Lokalkolorit, Unikate ohne Werte). Gefährlich ist sie dort, wo die Engine ohnehin rechnen muss (Waffenwerte, Tränke, Ankauf von Beute).

Damit ist V2s Preisherkunftsregel („Engine zuerst, wo der Inhalt eine Regel hat; sonst die Erzählung, einmal erfasst, nie überschrieben“) die einzige, die den Daten folgt:
- V1 und V5 nehmen der Erzählung auch das Gasthaus weg, obwohl es dort gut lief.
- V3 lässt ihr auch die Waffen, obwohl es dort schlecht lief.
- V4 lässt ihr die Waffen beim Erstbesuch.

---

## 3. Gedankliches Durchspielen als Spielerin

Sichtweise: Ich tippe frei, auf Deutsch, und erwarte, dass Einfaches in einer Nachricht erledigt ist. Für jede Zelle gilt: **Wie fühlt es sich an?**

### S1 „Ich nehme einen Heiltrank.“ (Alchemistin bekannt)

| V | Erlebnis | Stolperstein |
|---|---|---|
| V1 | Mirelle reicht die Phiole und nennt 24, das Gold ist weg. Ein Zug. **Gut.** | Ist die Alchemistin nicht als `apothecary` typisiert, kommt „hier ist nichts zu kaufen“. Wählt der Planner einen Namen statt einer ID, kommt WANTS (Q3). |
| V2 | wie V1 | wie V1 |
| V3 | Mira nennt 26 und reicht den Trank, die HUD-Zeile bestätigt es. **Am natürlichsten, wenn es klappt**, weil die Erzählung den Preis macht. | Nennt sie 8 oder 60 oder fehlt der Tag: „Kein Kauf“, Swipe. |
| V4 | wie V1, wenn `shopKind` greift | Eine nur erzählte Alchemistin führt zum heutigen Zweizugpfad. |
| V5 | Quittung „Gekauft 1 × Heiltrank −24“ plus ein Satz. Schnell, aber karg. | Archetyp fehlt: „handelt nicht“. |

### S5 „Für 30 Gold nehme ich es.“ (Liste 40 bzw. 48)

| V | Erlebnis | Stolperstein |
|---|---|---|
| V1 | „Fünfunddreißig, mein letztes Wort.“ Die Zahl würfelt die Engine, die Stimme ist erzählt. Fühlt sich gut an. | Bietet der Händler **von sich aus** „für dich 20“, ist das wirkungslos: Die Prosa verspricht, das Buch bleibt bei 24. Argumente zählen nicht, nur Ansehen und Wurf. |
| V2 | Der Händler antwortet frei im Korridor („Hundertzehn, und ich schleif ihn dir noch“). Das ist echtes Feilschen als Gespräch. | Übersieht der Extractor die Zusage, entsteht eine T88-artige Divergenz. Swipe-Feilschen ist möglich. |
| V3 | wie V2; das Band ist die Untergrenze | Prosa „angenommen“, Tag sagt 35: keine Buchung, Widerspruch |
| V4 | wie V2 (neue Zeile gleicher sku) | Die Zustimmung im Freitext läuft weiter über die B-Wortheuristik. |
| V5 | „[FEILSCHEN · Wurf 31 ≤ 50 gelungen] Miras letztes Wort: 18.“ Spielmechanisch klar, als Rollenspiel nüchtern. An den meisten Tagen: „48, heute nicht mehr.“ | Kein Tausch, keine Gefallen, kein „gib die Felle dazu“. |

### S6 „Ein Zimmer und Abendessen, dann schlafe ich.“ (L77: „I head to a busy inn for supper“)

| V | Erlebnis | Stolperstein |
|---|---|---|
| V1 | ein Zug, Zimmer und Essen gebucht, danach Rast | Liest der Planner L77 nur als `go`, bleibt `overreach` wie heute. Gasthauspreise kommen aus einer Tabelle, obwohl Erzähler sie gut setzen (§2). |
| V2 | mit N2 wie V1; ohne N2 zwei Züge | ohne N2 bleibt L77 unverändert |
| V3 | Die Wirtin nennt den Preis, der Tag bucht nach der Erzählung. L77 wird natürlich gelöst, wenn der Tag kommt. Schlafen folgt erst im nächsten Zug. | Tag fehlt |
| V4 | zwei Züge (Preis, dann Kauf), dann Schlafen; L77 bleibt | – |
| V5 | ein Zug; die Mahlzeit bekommt **Spielwirkung** (`well_fed`). Das ist ein echter Spaßgewinn. | Ein neu erzähltes Gasthaus ohne Archetyp ergibt „NOT BOOKED – no inn known here“. L77 wird unsichtbar (§1.2). |

### S7 Trinkgeld oder Auskunft („Ich gebe ihm zwei Gold.“ / I52 „One gold for this afternoon?“)

| V | Erlebnis | Stolperstein |
|---|---|---|
| V1 | Direkte Zahlung nur mit N6, sonst `#pay`. I52 wird zum Feilschgebot gegen den Lektionspreis. | Ohne N6 bleibt der Bruch von heute. |
| V2 | Trinkgeld sofort. I52 als `propose`: Volker **darf ablehnen**, und das Gold bleibt. Das ist die beste NSC-Handlungsmacht. | Ob Trinkgeld oder Angebot vorliegt, entscheidet der Planner. |
| V3 | Trinkgeld sofort | Prosa „copper“ wird heute als Gold gebunden (Fehler). |
| V4 | mit N1 sofort, Frageform als Vorabzustimmung; ohne N1 Karte | – |
| V5 | sofort, ohne Karte | Der NSC kann bezahltes Geld nicht ablehnen. Eine Bestechung, die die Wache verweigert, ist trotzdem gebucht: neue Divergenz. |

### S10 „Ich verkaufe die Felle, kaufe ein Seil und nehme ein Zimmer.“

| V | Erlebnis | Stolperstein |
|---|---|---|
| V1 | sechs Planner-Schritte mit drei `go` | Für ein günstiges Modell ist das viel. Zeit und PULSE zwischen Läden sind offen. |
| V2 | je Ortsschritt netto und atomar | „alle oder keiner“: Fehlt das Zimmer, kommt eine Rückfrage, also eine Zusatznachricht. |
| V3 | ein Tag mit drei Einträgen | Deckt der Tag nur zwei Teile ab, bleibt der dritte offen. |
| V4 | Felle und Seil, wenn projiziert; Zimmer im Folgezug | – |
| V5 | Teilerfolg mit festem Grund je Zeile („hier vermietet niemand“). **Ehrlich und ohne Rückfrage.** | Der Satz setzt mehrere Läden voraus, also Ortswechsel. |

### S13 „Der alte Kartograf hat eine seltsame Karte.“ / Anfertigung beim Schmied

| V | Erlebnis | Stolperstein |
|---|---|---|
| V1 | Die Karte bekommt ihren Engine-Preis erst im **Folgezug**; der Kartograf darf jetzt keine Zahl sagen. | Das bricht den Gesprächsfluss. Die Seltenheitsformel wirkt willkürlich. |
| V2 | Der Kartograf nennt 40, der Extractor erfasst es einmal, Kauf im Folgezug. Anfertigung als Vertrag mit fälligem Posten. **Am rundesten.** | Extractor-Treue |
| V3 | Der Kartograf nennt 40, kreativ und ohne Band, bindet sofort | Tag-Treue; ein Unikat mit Mechanik nur über einen Typ |
| V4 | wie heute (Erzählzeile `stock:1`); für die Anfertigung nur ein Andockpunkt | – |
| V5 | nur wenn der Kartograf Archetyp `curio` mit freiem Wochenslot ist, sonst **abgelehnt** | Die Prosa hat die Karte, die Engine lehnt ab. Der schlechteste Rollenspielmoment aller Varianten. |

### Übrige Szenarien kurz

- **S2 (B07):** V1, V5 und V2 (N2) lösen B07 strukturell über SKU bzw. `goods`. V3 löst es über den Typ, V4 über eine einmalige Klasse, die aber eine Regex bleibt. Rudds Räucheraal, Käse und Salzfleisch sind in V1 und V5 nicht kaufbar (V1: 3/8). Das bedeutet weniger Welt.
- **S3 (T88/L61):** Alle Engine-Varianten geben 123 statt 37/39/42 (zugunsten der Spielerin) und 4 statt 7 (zu ihren Ungunsten). Bleibt die Erzählung bei 37, liest die Spielerin 37 und bekommt 123: angenehm, aber Prosa ≠ Buch. V3 macht aus 37/42 ein offenes Gebot.
- **S4 (L14):** Engine-zuerst nur mit `go{trade}` beim ersten Gang, siehe Q1. V3 lehnt 8/14/22/10 ab. V4 zeigt „erzählt 8 g“.
- **S8:** überall unverändert gut (13/13 heute). V2 baut auch diesen funktionierenden Weg um, ohne Spielergewinn.
- **S9:** Gold- und Gegenstandsgeschenk symmetrisch sofort in V2, V3 und V5; in V1 und V4 nur mit N6/N1.
- **S11:** Die Thekensperre (`counter.js:69-74`) entfällt in V1, V2, V4 und V5. V3 behält sie, ein Spielärgernis.
- **S12:** Eigentum am Objekt löst B03/L71 überall gleich. In V2 und V4 ist das per Probe belegt.
- **S14:** gleicher Mechanismus und gleiche Preise in V1, V2, V5 (und V4 über `quoteBook`). V3 bucht Freitext nach der Erzählung, UI davor.
- **S15:** V1 und V5 vollständig vor der Erzählung, also swipe-fest. V2, V3 und V4 haben Antwortbuchungen pro Swipe, also Swipe-Feilschen.
- **S16:** V2 (Posten mit `due`, Vertragsarten), V1 und V5 (Inhaltszeilen) sind gut. V3 braucht je Ware eine Referenz. V4 hat kein Regionalmodell und kaum Listenpreise ab Rang D.

---

## 4. Punkte (1–5, 5 = am besten für das Produkt)

Bei `modellaufrufe` und `kontext_tokens` heißt 5 = wenigste bzw. kleinste, bei `sonderfaelle` 5 = wenigste, bei `migration_integration` 5 = geringster Aufwand. Die Gewichtung meines Blickwinkels steht in der Begründung, nicht in den Punkten.

| Kriterium | V1 | V2 | V3 | V4 | V5 |
|---|---|---|---|---|---|
| zuverlaessigkeit_buchungen | 4 | 4 | 2 | 3 | 5 |
| komplexitaet_wartbarkeit | 3 | 3 | 3 | 2 | 4 |
| sonderfaelle | 3 | 3 | 2 | 2 | 4 |
| modellaufrufe | 4 | 4 | 3 | 3 | 5 |
| kontext_tokens | 4 | 4 | 4 | 2 | 5 |
| geschwindigkeit | 4 | 4 | 3 | 3 | 5 |
| spielerkomfort | 4 | 4 | 2 | 3 | 4 |
| erzaehlerische_freiheit | 2 | 4 | 5 | 4 | 1 |
| erweiterbarkeit | 4 | 5 | 3 | 2 | 4 |
| ui_freitext_zusammenspiel | 5 | 5 | 3 | 4 | 5 |
| migration_integration | 3 | 1 | 3 | 5 | 2 |

**Gewichtung J1:** Spielerkomfort und Erzählfreiheit zählen doppelt, Zuverlässigkeit ist Untergrenze (kein P-Fehler lässt sich verrechnen, R6 §5.2). Daraus folgt die Rangfolge V2 > V1 > V5 > V4 > V3.
- V5 liegt vor V4, weil V5 die meisten Pflichtszenarien für die Spielerin tatsächlich in einer Nachricht erledigt; V4 ändert das Spielerlebnis kaum.
- V3 liegt zuletzt, weil die gemessene Preistreue den Hauptvorteil (Freiheit) in häufige Ablehnungen und Swipes verwandelt.

---

## 5. Tödliche Schwäche je Variante

- **V1:** Was nicht im Fenster steht, existiert nicht. Spontane Händlerangebote, Lokalkolorit (Rudd 3/8) und erzählte Unikate werden unkaufbar oder um einen Zug verzögert. Erzählnamen fallen weg. Beim Erstkontakt hängt alles an einer neuen Typisierung durch ein günstiges Modell.
- **V2:** Der größte Umbau aller Goldpfade, einschließlich der funktionierenden Gilde, Beute und Kapitulation. Das birgt ein Alles-oder-nichts-Risiko. Der zweite Buchungszeitpunkt hängt weiter an Extractor-Befunden; ohne N2/N6 schrumpft der Spielergewinn auf „heutige Angebote, umbenannt“.
- **V3:** Steht und fällt mit Tag- und Preistreue günstiger Erzähler. Gemessen sind 41 % bzw. 55 % im Band ohne Preisführer, und 6 von 9 Antworten hatten keinen Inline-Block. Im Fehlfall gibt es technische Ablehnungszeilen und Swipes, also einen Reparaturmechanismus.
- **V4:** Ändert das Spielerlebnis dort nicht, wo es heute wehtut: Erstbesuch L14, L77, Karte ohne N1, englische CLARIFY-Zeilen, die Wortheuristik der Zustimmung (~700 Zeilen). Der Code wächst.
- **V5:** Handel wird ein Automat. Die Erzählung darf keine Ware erfinden und keinen Preis setzen. Feilschen ist ein Tageswurf, NSC können Geld nicht ablehnen, ein Unikat außerhalb `curio` wird abgelehnt. Das widerspricht ENT-481 und dem Wesen eines LLM-Rollenspiels.

---

## 6. Beste Übernahmen zwischen den Varianten (Pfropfungen)

Reihenfolge nach Nutzen für die Spielerin bei geringem Risiko.

1. **Eigentum als Fold-Ableitung** (V2 E2, V4 P2/P6): Übergabe an eine Person überträgt das Eigentum, Ablegen nicht. Belegt sind 5.017/5.017 grün, B03 abgelehnt und L71 Eigentum bei der Schreiberin. Sofort übernehmbar, unabhängig von der Architektur.
2. **Preisherkunftsregel aus V2:** Die Engine-Zahl gilt, wo der Inhalt eine Regel hat (Ausrüstung, Tränke, Ankauf 75/50 %, Kanon). Die Erzählerzahl gilt nur dort, einmal erfasst und nie überschrieben. Das folgt den P7-Daten (§2).
3. **`quoteBook` aus V4 als erster Schritt:** eine Projektion für Planner, Erzähler, Extractor und UI. Das sind 39 Prototypzeilen, und S1, S3 und S14 werden bei bekannten Händlern sofort zu einem Zug. Das ist der risikoärmste Einstieg in V1/V2.
4. **Typisiertes Gewerbe statt dreier Wortlisten** (V1 `go{trade}`/`person.trade`, V2 N6, V5 `trader`). Nur so ist der Erstkontakt überhaupt erreichbar. Es muss gemessen werden (§7).
5. **Erzählnamen behalten** (V2 `deal.named`, V4 `label`) statt sie zu verwerfen (V1). Der Katalog zeigt „River Blade (gewöhnlicher Dolch)“, die Spielerin darf den Erzählnamen benutzen.
6. **Feilschen hybrid:** V1s swipe-fester Wurf je Spielernachricht liefert die geheime Schmerzgrenze. Der Erzähler darf im Korridor (V2 N5 / V4-Band) frei antworten; jede genannte Zahl ab der Schmerzgrenze bindet. Damit bleibt Feilschen Gespräch, ohne Swipe-Feilschen.
7. **Direkte Zahlung bei wörtlichem Betrag und anwesendem Empfänger** (V2 N3, V3 K4, V5 U3, V1 N6, V4 N1): Trinkgeld und Goldgeschenk ohne `#pay`. Dazu kommt **V2s `propose`/`answer` für bedingte Zahlungen**, also Bestechung und „Ein Gold für den Nachmittag?“: Der NSC darf ablehnen.
8. **Stille Vorabzustimmung mit Blindgrenze** (V3 K5, V5 U3) für Käufe ohne bekannten Preis. „Ich nehme ein Abendessen“ bucht im selben Zug, was die Wirtin nennt, bis zu einer kleinen Grenze. Der Pfad existiert in A0 schon (`any_price`/`max_gold`, `world.js:5475`). So wird L77 natürlich gelöst, ohne Preistabelle fürs Gasthaus.
9. **Spielwirkung für Mahlzeit und Überfahrt** (V5 `well_fed`, Ticket verbraucht `go`): Spielspaß und eine sinnvolle Kopplung von Zahlung und Reise.
10. **Kurzmodus als Wahl der Spielerin** (V5): Quittung plus ein Satz für Routine, auf Wunsch abschaltbar. Erzwungen wird er nicht.
11. **Kopf = Posten als Prüfinvariante** (V2 E1, auf II-B und dem Batch belegt): Jede Goldänderung lässt sich einem Vorgang zuordnen. Das ist die Nachvollziehbarkeit, die der Auftrag verlangt, als billiger Prüfer und nicht als Umbau.
12. **Teilerfolg mit festem Grund je Zeile** (V5 S10) statt „alle oder keiner“ mit Rückfrage (V2). Das bedeutet keine Zusatznachricht.
13. **Thekensperre entfernen** (V1, V2, V4, V5; `counter.js:69-74`): ein kleiner, eigenständiger Fix.
14. **Querlücke schließen (Q5):** Die UI-Auswahl als natürlicher deutscher Satz bzw. verborgene typisierte Auswahl statt englischem Label. Systemzeilen sollten in Spielsprache stehen.

**Empfohlenes Zusammenspiel [Wertung]:**
- *Kern:* V1-Fenster bzw. V2-stehende Verträge für mechanische Standardware.
- *Für Erzähltes:* V2-Vertragsmodell und Preisherkunft für erzählte Ware, Dienste und NSC-Antworten.
- *Einstieg:* V4s `quoteBook` und das Eigentum als risikoarmer erster Schritt.
- *Option:* V5-Kurzmodus als Option.
- *Nicht übernehmen:* V3s Inline-Tag.

---

## 7. Kernfragen, die nur ein Experiment klären kann

1. **Preistreue mit Vorgabe:** Übernimmt ein günstiger Zielerzähler Engine-Preise aus dem Block wörtlich und in Gold, wenn sie als **Stückpreis** formatiert sind (Q4)?
   - Basis ohne Vorgabe: 41 % bzw. 55 %.
   - Schwelle ≥ 90 %, getrennt nach Ausrüstung, Tränken, Ankauf und Diensten.
   - Davon hängen V1, V2, V4 und V5 (Prosa = Buch) und V3 (Bindung) ab.
2. **Typisierung beim Erstkontakt:** Setzen günstige Planner bzw. Extractor `go{trade}`/`person.trade` für frei erzählte Händler zuverlässig? Gemeint sind L14-Schmied, Rudd, Gildenschreiberin, Gasthaus, Kartograf.
   - Schwelle ≥ 90 %.
   - Davon hängt ab, ob Engine-zuerst den Erstbesuch erreicht.
3. **Zeilenwahl aus natürlicher Sprache:** Wählt der Planner die richtige Zeilen-ID bzw. SKU? Getestet werden deutsche Eingabe gegen englischen Katalog („Heiltrank“), Erzählnamen („River Blade“), „das ganze Los“, Mengen und Teilmengen.
   - Ziel ≥ 95 % richtig, **0 P-Fehlbuchungen**.
4. **Zuordnung der NSC-Antwort (zweiter Buchungszeitpunkt):** Ordnet der Extractor Zusage, Ablehnung und Gegenangebot genau einem offenen Vertrag zu (V2 E5)?
   - Schwelle ≥ 90 %, sonst gilt die Rückfallregel „NSC-Antwort wird nur Vorschlag“.
5. **Spielerurteil im Blindvergleich:** dieselben Szenen (S1, S5, S6, S13) mit voller Erzählung + Engine-Zahlen (V1/V2-Mischung) gegen Kurzmodus mit Quittung (V5). Was empfinden Testspieler als „gutes RPG-Handelssystem“? Gemessen werden Unterbrechungen, Frust bei „führe ich nicht“ und Wunsch nach Szene.
6. **Feilschgefühl:** reiner Tageswurf (V1/V5) gegen Wurf-Schmerzgrenze plus freie Erzählerantwort im Korridor. Gemessen werden wahrgenommene Fairness, Häufigkeit von Swipe-Feilschen und Prosa-Buch-Abweichung.
7. **Katalogabdeckung mit Nutzerwerten** (V1 X2, V5 X1): Welcher Anteil der natürlich geäußerten Kaufwünsche landet auf einer Zeile?
   - Demo: 20/25, Rudd 3/8.
   - Abbruch unter 70–80 %.
8. **Direktbuchung und NSC-Ablehnung:** Wie oft erzählt der Erzähler eine Ablehnung, nachdem eine Zahlung bereits gebucht ist (Bestechung, I52-artige Szenen)? Gibt es den Unterschied zwischen `give` und `propose` überhaupt in natürlichen Eingaben?
9. **Blindgrenze/Vorabzustimmung:** Ärgert es Spielerinnen, wenn ein Kauf ohne vorher gesehenen Preis gebucht wird (S1 zu 26, Rahmen bis 40; Abendessen)? Und wie hoch muss die Grenze sein, damit L77 ohne Zusatznachricht gelöst wird?
10. **Nur falls V3 weiterverfolgt wird:** die Tag-Präsenz auf dem Zielmodell. Erwartung ≥ 95 % bei genanntem Preis; unter 90 % wird abgebrochen (V3 E1).

---

## 8. Geprüfte Dateien

- Notizen: `r1` … `r8` (vollständig bzw. Kernabschnitte).
- Entwürfe: `d_V1` … `d_V5` (vollständig).
- Proben:

  | Variante | Dateien |
  |---|---|
  | V1 | `probe_V1/out_cov.txt`, `out_p1_s1_alchemist.txt`, `out_p5_revision.txt` |
  | V2 | `probe_V2/e2_full_current.log` |
  | V3 | `probe_V3/out_p7_corpus_band.txt`, `out_p7b_wideband.txt`, `p7_corpus_band.mjs`, `out_p2_originals.txt`, `p2_originals.mjs` |
  | V4 | `probe_V4/out_p1_visibility.txt`, `out_tierK_v4_owner2.txt` |
  | V5 | `probe_V5/tools/v5_probe.out` |
