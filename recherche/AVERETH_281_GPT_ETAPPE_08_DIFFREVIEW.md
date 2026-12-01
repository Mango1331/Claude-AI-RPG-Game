# Avereth .281 – unabhängiger GPT-Diffreview Etappe 8 (F5a, Erzählerkontext)

**01.12.2026 · Ausgang `e2de7f9daadde89133f674e40c5ebcf5525f52d7` · Etappe 8 `65286c807214ffaa32a12d0b80e12e3dc558e40e` · punktueller Quellabgleich am ursprünglichen Etappe-9-Commit `091d9cf94bb053e8b0a508eb63deaf8589338933`.**

[Etappendiff](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/e2de7f9daadde89133f674e40c5ebcf5525f52d7...65286c807214ffaa32a12d0b80e12e3dc558e40e) · [Implementierungsprotokoll am ursprünglichen Etappe-8-Stand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/65286c807214ffaa32a12d0b80e12e3dc558e40e/avereth-engine/docs/BUILD_281_ETAPPEN.md) · [Messblatt und Daten](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/65286c807214ffaa32a12d0b80e12e3dc558e40e/avereth-engine/docs/build281/e8_kontext) · [Gesamtauftrag](AVERETH_281_OPUS_GESAMTAUFTRAG_KONSOLIDIERTE_IMPLEMENTIERUNG.md) · [Fachplan F](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md) · [GPT Etappe 1](AVERETH_281_GPT_ETAPPE_01_DIFFREVIEW.md) · [GPT Etappe 2](AVERETH_281_GPT_ETAPPE_02_DIFFREVIEW.md) · [GPT Etappe 3](AVERETH_281_GPT_ETAPPE_03_DIFFREVIEW.md) · [GPT Etappe 4](AVERETH_281_GPT_ETAPPE_04_DIFFREVIEW.md) · [GPT Etappe 5](AVERETH_281_GPT_ETAPPE_05_DIFFREVIEW.md) · [GPT Etappe 6](AVERETH_281_GPT_ETAPPE_06_DIFFREVIEW.md) · [GPT Etappe 7](AVERETH_281_GPT_ETAPPE_07_DIFFREVIEW.md).

## 0. Unabhängigkeit und Ergebnis

Claudes interner Gegenreview 1–9 und dessen Korrekturdiff wurden nicht gelesen. Reviewbasis: ursprünglicher Etappendiff (23 Dateien), Auftrag, Fachplan F §3.1–3.8, einschlägige bestätigte Registerentscheidungen ENT-322/324/331/332/341/343/352, Produktpfade, Testassertionen, Messblatt und drei archivierte A/B-JSONs. Main zu Reviewbeginn `47c2866c6c69134a284e5eb78485e59151cd18f2`, Entwicklungs-HEAD `5cfdca91693d55cf1301e58338379c8c7b95f436` (Etappe 11). F5b erst im nächsten eigenständigen Review behandeln. Keine eigene Produktimplementierung, kein neuer Beschluss, kein Registerwrite, keine Freigabe und keine zusätzlichen Provideranfragen.

**Ergebnis:** Register P/R/S/K, separate Kontingente, Personenauswahl und 2.400 flexible Tokens als ersten Messkandidaten beibehalten. Sieben Befundgruppen E8-01–07, davon E8-03 bereits ausdrücklich dokumentierter Rückfallrest; E8-W1 Mess-/Abnahmevorbehalt. Primär fehlen semantische Autoritäts-/Perspektivgrenzen VOR der eigentlichen Paketierung. Keine zweite Kontextarchitektur, keine pauschale Erhöhung auf 3.200, kein künstliches Kürzen notwendiger Felder, keine zusätzlichen Modellaufrufe. 2.400 ist eine Empfehlung zum bestätigten Kandidaten, keine Freigabe des persönlichen ST-Profils.

**Prüfgrenze:** Keine eigene vollständige Node-/Korpus-/Hostmessung, kein tatsächlicher ST-Prompt, kein Provideraufruf. Eigene isolierte JS-Proben führen die angegebenen Originalfunktionen und -Quellblöcke aus gepinntem Code mit synthetischen Testzuständen aus, mit kontrollierten Import-/Displayadaptern. Keine Aussage über die Häufigkeit im natürlichen Spiel oder eine tatsächlich vom Modell bewirkte Folgebuchung. Drei Mess-JSONs selbst gelesen und deren Aggregate mit dem Bericht abgeglichen; keine Wiederholung der 1.070 Turns. Quell-/Testbelege sind unten getrennt.

## 1. Besitzstand und Messung

- Register (45 Quellen), Ausgabereihenfolge daraus, P nie durch packPlan verdrängt; R, S/K, Profilauswahl getrennt. Unregistrierte Quelle wird im v2-Packer behalten und diagnostiziert. Die Tests prüfen bekannte Quellnamen und Kappenmetadaten.
- Personenindex spart die bisherige Volltextgenerierung für sämtliche abwesenden Kandidaten; Auswahl nach Name/Ort/Salience statt Volltext für alle. Nicht mit Gesamtzeit des Kontextbaus gleichsetzen.
- Neue Handelsdarstellung, Restbestand, Pfeilsummen, tatsächliche Levelinstanz, lokale Begegnung, getrennte Regel-/Vertragsdaten sind sinnvoll.
- W14: ungenutzte sharedHistory-Felder entfernt; ownFled als tatsächlich geschützte Information richtigerweise erhalten.
- Switch standardmäßig an, eigener contextBudget 2400; legacy budget 1400 bleibt, bisherige Historien-/ST-Providergrenzen nicht ungefragt verändern.
- Kein zusätzlicher Provideraufruf, keine neue Ereigniswahrheit. F5a ist Projektion.

Die archivierten A/B-Aggregate auf 1.070 Turns ergeben:

| Kennzahl | Alt 1400 (502b4c76) | V2 1400 | V2 2400 | V2 3200 |
|---|---:|---:|---:|---:|
| geschätzte Tokens Mittel | 1567 | 2005 | 2318 | 2524 |
| Median | 1524 | 1972 | 2260 | 2477 |
| p95 | 2034 | 2620 | 3054 | 3322 |
| Max | 3043 | 3408 | 4278 | 4605 |
| Überlaufzüge (jeweilige Budgetdefinition) | 237 | 0 | 0 | 0 |
| P-Richtwert-Warnungen | 0 (alte Definition) | 352 | 352 | 352 |
| M-S Turnindikator | 378/378 | 378/378 | 378/378 | 378/378 |
| M-K KNOWN PEOPLE außerhalb Kampf | 100/183 | 148/148 | 148/148 | 148/148 |
| M-K Einträge | 114/356 | 293/293 | 293/293 | 293/293 |
| M-E RELEVANT | 216/1046 | 1046/1046 | 1046/1046 | 1046/1046 |
| LORE geliefert | 242 | 949 | 969 | 969 |

M-Sem laut Bericht: 75/86 alt, 76/86 Switch aus auf Etappe 8, 86/86 v2; 22 geskriptete Lagen, in v2 vollständig. M-P 298 Vergleiche bereits erzeugter Pflichtfeld-Quellen in 22 Lagen, keine gekürzt bei flex/rules=0. M-L laut Bericht: npcContinuity auf vorhandenem Korpus 0,13–0,22 ms statt 0,54–0,94; Skalenprobe 417 Personen/4034 Erinnerungen 6,2–8,1 ms statt 442–460 ms; selectPeople 7,0–11,2 ms. Nicht selbst gemessen, kein realer 5.000-Nachrichten-Hostlauf. World-Info-Audit laut Bericht bytegleich auf 34 V3-Fixtures, nicht eigene Abnahme.

Berichtete Tests: 82 Kontext-/Narratorblock-Testdateien 1089/1089, r281_* 100/100, Zusatztreffer 20/20. Neue r281_context_register (12), r281_context_people (9), r281_context_semantic (2). Gruppen nicht als disjunkte Gesamtsumme addieren. Vertragsversionen unverändert (extract-5.30, delta-1.20, cmd-1.10, board-5.5, plan-c0.3); Engine-/Narratorversion erst Etappe 14.

**Budgetempfehlung:** 2400 als erster Kandidat bleibt sinnvoll. Gegen 1400 weniger Szenendatenentfälle, gegen 3200 nur 4 zusätzliche nichtkämpferische Kürzungen laut Messbericht, +206 Tokens im Mittel, kein zusätzlicher nachgewiesener semantischer Nutzen. Rund +750 geschätzte Blocktokens im Mittel gegenüber alt, beabsichtigt für relevante Informationen. Konservatives Fenster 32768, Output 4096, Eingabe-Richtwert 24000 unverifiziert beibehalten. Geschätzter mittlerer Gesamtinput um 12200 im Bericht ist KEIN Hostnachweis und kein Maximalwert. Kein /v1/plan, keine neue Tarif-/Modellprüfung oder Profiländerung. Erst echte Gesamtpromptmessung nach ENT-341/343.

## 2. Unabhängige Restbefunde

### GPT-281-E8-01 – Pflichtangaben können vor packPlan entfallen [hoch, Quellblockprobe + statischer Befund]

context.js:936ff. add und context_sources.js packPlan garantieren die Übergabe der erzeugten P-Abschnitte, nicht die Vollständigkeit ihrer tatsächlichen Felder. Mehrere vorherige Begrenzungen bleiben.

Eigene Probe: Original-Korrekturquellblock const located bis vor systemQuery aus gepinntem context.js ausgeführt, add sammelt erzeugten Abschnitt. Input sechs synthetische, aber typengetreue Korrekturzeilen: HUD-Modus, vorheriger nicht ausgeführter Plan, bezahlte Zahlung, unterbrochene Rast, nicht erneut zu zahlender Gildenlohn, nicht zu öffnender versperrter Gegenstand. Ausgabe nur erste vier, die letzten beiden fehlen; zusätzlich slice(0,400) je Text. host.js turnBlock:286ff. stellt tatsächlich mehrere solche aktuellen Schutztexte vor prev.corrections. Der P-Packer kann den Verlust nicht erkennen. Kein behaupteter realer Schaden in dieser künstlichen Sequenz.

pcLine:112ff. stellt Carried/Coin nur bei items=true dar. Unveränderte ITEM_RE-Weiche bei buildContext:969ff. enthält keine Lern-/Trinkhandlung und berücksichtigt nicht konsequent die gebuchte Objekt-/Lernreferenz. Original-Weiche isoliert mit mode story, situations leer, kein itemhaltiger letzter Reply:
- "I study the Primer of Ward." → false
- "Do I still have the Primer of Mend?" → false
- "I drink the healing potion." → false
- "I inspect the pack." / "I take the book." → true.
Nicht jede dieser Nachrichten wird in der Praxis ohne andere situations-/outcome-Zeilen gebaut; die betroffene Carried-Weiche selbst ist nachgewiesen. An einem tatsächlichen Ziel/aktueller Handlung relevante Lern-/Besitzreferenz schützen, nicht immer ganzes Inventar hinzufügen.

Statisch: harte aktuelle Fakten werden vor add auf sechs begrenzt (context.js:1135ff.); bei npcFight enthält quests nur Titel, detour/quests_aside ebenfalls kompakt ohne vollständige Status-/Payoutdaten (1145ff.). pcIdentityFor in optionalem present/named ist laut Fachplan F §3.3.2 eigentlich ein geschütztes Namensfeld; nicht für jede benötigte Person bei Erzeugung/Packen gesichert. Die Testgröße "298" zählt wiederholte Feld→Quellenvergleiche; ein schon in BIG fehlender Abschnitt wird übersprungen (r281_context_semantic M-P).

Nicht sämtliche historischen Fakten oder alle Korrekturen unbesehen als Pflicht stufen. Wirklich aktuelle mechanisch notwendige Fakten vor Vorfilter/Kappung separieren und verdichten ohne Bedeutungsverlust. Jede tatsächliche Kürzung als solche diagnostizieren; gezielte Schutzproben mit gemischten Aktionen/mehreren Korrekturen, relevanter Lernquelle ohne Item-Stichwort, gefestigtem Queststatus und aktuellem Namenswissen. Keine zusätzliche Modellfrage. ENT-331/332/352/356.

### GPT-281-E8-02 – Handelsprojektion widerspricht der Buchungsautorität [hoch, Funktionsprobe]

context.js:860–918 leftText/tradeHere. Positiv: angebotener Bestand aus purchaseQuantityLimit und konkretem Objekt, Preise aus linePrice. Bei bids wird pauschal offer.price_cp als "for all of it, one package" ausgegeben, auch bei einzelnen festen Positionspreisen; keine Prüfung gegen heldUnits/bidSale. Bei Entscheidungen gewinnt any_price vor numerischem max_cp in der Anzeige, entgegen ENT-361. Die Projektion nennt zudem bei konkreter Ware nur "the one shown here" statt ihrer ID; gleichnamige konkrete Stücke/Zeilen bleiben dadurch schwer unterscheidbar (statisch).

Probe mit Original-tradeHere/leftText, Original-trade.purchaseQuantityLimit/offerLocationWhy/linePrice/bidSale/heldUnits und util.normText; einfache Displayadapter für eindeutige Händleridentität, keine gear-/Lernprofilzeilen, Original-hallOf. Synthetischer Zustand:
- Kaufentscheidung bread max_cp 6 und any_price true → "at any price (his own words)".
- Aktuelles bid.1, Fangs ×2 zu 10 cp und Pelt ×1 zu 6 cp, total 16, beide gehalten → "16 cp for all of it, one package". Original-bidSale für l1 akzeptiert 10 cp.
- Noch status:open bid.2 auf obj.sold, jetzt beim Händler statt beim PC → "12 cp for all of it, one package". Original-bidSale weist es als stale zurück.
Keine tatsächliche Falschbuchung durch Erzähler oder Spieler nachgewiesen; der Kontext stellt gerade in einer P-Quelle falsche Autoritätsinformationen dar. Begleiterbestand/dead-seller/Ortsgrenzen bei gemeinsamer Abnahme ergänzen, nicht gesondert behauptet.

Gemeinsame gültige Handelsauswahl-, Paket-, Restmengen-/Besitz- und Preisgrenzen in Text und Buchung verwenden. Mit E5-03/07/08 und ENT-354/360/361 zusammenführen, keine zweite Preismechanik.

### GPT-281-E8-03 – Fallback-Schalter verliert mechanisch benötigte Angaben [hoch, ausdrücklich dokumentierter Rest]

Auftrag Etappe 8 fordert Rückfall auf altes Packverfahren "ohne Verlust mechanisch notwendiger Angaben". context.js:1124ff. erzeugt trade_open ausschließlich plan2; Legacy RECORDED GOODS nur im Gear-Kontext, höchstens acht Positionen und mit anderen Orts-/Sichtbarkeitskriterien; vorherige legacy Prioritäts-/Kappengrenzen gelten weiter. M-Sem dokumentiert 76/86 beim Switch aus gegenüber 86/86 v2, u.a. Preisgrenze, getrennte Handelspositionen, Paket, Gildenmanualpreis, Lernquelle, Partybedingungen. Nicht alle 10 fehlenden Testfakten sind zwingend neue Regressionen gegenüber alt, wohl aber Abweichung vom ausdrücklich beauftragten sicheren Fallback. Bericht benennt dieses Verhalten selbst, nicht doppelt als unbekannten Defekt beauftragen.

Der Switch soll Packverfahren wechseln, nicht die mechanische Faktenbasis. Notwendige P-Daten auch im Fallback erhalten, während alte Anordnung/optionale Kürzungen möglich bleiben. Bytegleichheit des Altblocks darf keine widersprechende Sicherheit erzwingen. Mit E8-01/02 und den P-/Perspektivproben zusammen prüfen. ENT-331/352.

### GPT-281-E8-04 – Lokaler Begegnungsblock nutzt den gesamten Slot statt der örtlich gefilterten IDs [hoch, isolierte Originalprobe]

living.js:326ff. openEncountersAt liefert pro Slot ids: met, nicht erledigt/expired, nicht in der Szene, tatsächlich an diesem Ort. Neuer Kontextpfad contextLines:1262ff. rendert encounterRoster(s,o.slot), das lediglich expired herausfiltert (365ff.), nicht die lokale ids-Auswahl. Text "they stand in this part, apart from him" widerspricht dadurch den enthaltenen andernorts stehenden Individuen. Dead/fled-Angabe kann als Historie sinnvoll sein, ist aber keine aktuelle lokale Gegnerreferenz.

Original-DONE/resolved/slotMet/expiredOf/standsAt/openEncountersAt und encounterRoster isoliert; livingOf Adapter liefert konkreten Dungeon. Synthetischer Slot mit:
- mon.a alive 12 HP in room.a;
- mon.b alive 7 HP in room.b (left.at);
- mon.c dead 0 HP in room.a;
- mon.old expired in room.a.
PC in room.a, sonst niemand present. openEncountersAt liefert ids=[mon.a]. Aufruf wie contextLines mit slot gibt mon.a alive 12 HP; mon.b alive last seen at room.b 7 HP; mon.c dead 0 HP. mon.old korrekt ausgeschlossen.
Keine zusätzliche Begegnung oder Wiederbelebung selbst gebucht. Tatsächlicher widersprüchlicher Referenztext reproduziert. Das ebenfalls ältere aheadEvents verwendet an einer Stelle die Slot-Darstellung; diese nicht ungeprüft ändern, sondern für lokale vs. historische Roster unterscheiden. Schutzprobe split roster, abgegangene/gelöste/expired Individuen, deferred floor und tatsächlicher aktueller encounter. E3/ENT-346/347/349/352, keine neue Geometrie.

### GPT-281-E8-05 – Deklarierte Wissensperspektive wird nicht durch alle Quellpfade umgesetzt [hoch, isolierte Projektion]

knowledge.js selectPeople/knownLabel korrekt für die Auswahl bekannter Namen, aber context.js whereLines:1530ff. setzt an NOT HERE aktuell entity.at an (nicht belegtes letztes Wissen). witnessed:985ff. liest aktuelle nicht-sekrete Status-/Plan-/Wohnort-Fakten, nicht notwendigerweise vom PC wahrgenommene. anyLabel/propText verwenden tatsächlichen Namen, etwa beim P-Faktenblock; retrievalQuery/nameOf und interlocutorScores gewichten weiterhin tatsächliche Namen. Teilweise geerbter Bestand; F5a erklärt die Perspektive vor Auswahl als Schutz und soll sie gerade nicht still umgehen.

Probe: Original-selectPeople, personIndex, witnessed, propText, playerLabel, whereLines; echte util-/knowledge-Funktionen; Displayadapter für placeName und leere unbetroffene Reise-/Schwellenpfade. Synthetischer PC in Inn, Doran bekannt unter Doran, zuletzt dort bei Minute 300 gesehen, aktuell entity.at secret (place known unknown, "Hidden Ravine"). Ausgabe:
- Auswahl npc.d als named + notHere, bekannter Name Doran (richtig).
- witnessed.place: last witnessed at Inn (minute 300, historical) (richtig).
- WHERE: "NOT HERE — Doran (Hidden Ravine)" (aktueller unbekannter Ort wird unqualifiziert eingeblendet).
- Nicht-sekreter späterer Wohnort-Fakt ohne Wissenseintrag beim PC → witnessed.facts "residence: Hidden Ravine".
- Anwesende Wache npc.u mit name Nerissa, known_name "", Beschreibung silent guard und hartem public status injured: Original-propText "Nerissa status injured"; playerLabel "the silent guard". Faktenfilter enthält dieses Subjekt über scene.present, ohne dass das Namenswissen aus der Personenprojektion geprüft wird.

Die Wahrheit im Erzählerkontext ist nicht verboten; klar als verborgenes Erzählerwissen gekennzeichnete Weltfakten sind erforderlich. Keine bewiesene tatsächliche Offenbarung durch ein Modell. Problem ist die falsche Perspektivmarkierung und der damit mögliche Übersprung ins Spieler-/NPC-Wissen. known_name-Filter/letztes belegtes Wissen auch in P, Recall und Bezugsauswahl nutzen; echte versteckte Mechanik klar kennzeichnen. F5b darf dafür keine pauschale Entfernung der für Identitätsauflösung nötigen Welt-IDs in P/X vornehmen. ENT-314/332/352 und F §3.5.

### GPT-281-E8-06 – Personenauswahl garantiert keine tatsächlich gelieferte Identität [mittel bis hoch, Auswahl-/Packerprobe]

selectPeople:1010ff. wählt named aus den ersten drei Übereinstimmungen, markiert sie taken und nimmt sie aus npcContinuity, bevor Kontextkappe/Budget greifen. packPlan kann einen ganzen named-Eintrag verwerfen, es gibt keinen Kurzstufen-Fallback. NOT HERE greift nur bei Wortlänge >=4 und slice(0,3); kein sicherer Name/ID-Schutz für jede tatsächlich referenzierte Person. Die S-Szene wird teils nach Relevanz geordnet, aber context.js:1022ff. erzeugt weiterhin volle Karten für jede anwesende Person (auch companions mit eigener Kurzzeile), bevor das Budget auswählt. Diagnostik people beschreibt die Auswahl, nicht die letztlich gelieferte Stufe.

Original-selectPeople-Probe wie E8-05 für "Where is Tam?" (bekannte abwesende Person, known_name Tam) → named:Tam, notHere:[]; Original-packPlan-Probe mit einem synthetischen NAMED-Eintrag (839 geschätzte Tokens, Kappe 600, budget 2400) → gesamte Quelle dropped source_cap. Dies demonstriert die bedingte Lücke in der Schnittstelle; kein vollständiger natürlicher Kontextfall, in dem gerade Tam eine 839-Token-Karte erhielt. Auch mehrere bekannte Personen bzw. vorhandenes knappes K-Kontingent können den Effekt auslösen.

Bei der gemeinsamen Auswahl mechanisch/situativ benötigte Identität und klare Abwesenheit als geschützte kurze Basis sichern; volle Karte erst nach lieferbarer Darstellungsstufe; keine doppelte Vollausgabe, echte Kürzungen auf Quellen-/Personenebene diagnostizieren. Keine neue Namens-/Aliasauflösung in F5a erfinden; F5b gesondert prüfen. ENT-332/352 und F §3.3.4.

### GPT-281-E8-07 – Kappen, Quoten und Entfalldiagnose sind noch nicht vollständig abgesichert [mittel, Packer-/Vorfilterprobe]

context_sources.js: packPlan garantiert sämtliche S-Quellen mit Gewicht 3 als core, auch wenn sie das gesamte flexible Budget überschreiten. capRoom nur bei List-Quellen, kappe.entries wird nicht als Limit ausgewertet; atomic wird nur nachträglich diagnostiziert. buildContext filtert Regeln schon vor add (1230ff.), retrieveRelevant/pickLore/privateRecall ebenso vor dem registrierten Packer; dort verworfene Kandidaten erscheinen nicht als packPlan.dropped. An manchen Stellen sind Kappen bewusst Richtwerte, insbesondere P. Diese Probe fordert keine Kürzung von mechanisch notwendigen Angaben.

Original-packPlan/estimateTokens, synthetische Sections:
- talk, Budget 400 (ST-Eingabeminimum), header 6 Tokens, roster 50 kurze Einträge, 405 Tokens (roster-Kappe 250), kleine Kontinuitätsliste: core wird komplett behalten, flexible=405, continuity=0, mandatory.over=false. overCap meldet roster, aber das M-T-Kriterium "Überlauf nur mit Pflichtfeldwarnung" ist nicht erfüllt. Normale K-Quote kann durch garantierten S-Sockel entfallen. Kein Beleg für solch eine Szene im natürlichen Korpus; 1070er Daten enthalten keine v2-Überlaufzüge.
- present mit 25 kurzen Einträgen, Tokens 22, Registerkappe entries 12, budget 2400: alle 25 behalten, kein Entfall/overCap. Die Metadaten allein begrenzen die Anzahl nicht.
- Original-Regelvorfilter mit tatsächlichem content/narrator.json, situations trade, rulesBudget=0: trade-Regel ist 61 geschätzte Tokens, es wird kein rules-Abschnitt erzeugt. Das kann bei ausdrücklich leerem Regelkontingent beabsichtigt sein; es ist aber ein Entfall vor packPlan ohne Diagnose. Bei größerer kumulierter Regelmenge tritt die gleiche Vorfilterung auf.

Kappen als Richtwert oder harte Grenze je tatsächlich geschütztem Feld bewusst definieren, keine pauschalen Kürzungen. Garantierter S-Sockel braucht klare Überlaufdiagnose und darf nicht still eine zugesagte Kontinuitätsquote als erfüllt darstellen. Entfalldiagnose muss vorgelagerte legitime Filter/kappenabhängige Verluste auseinanderhalten; kein großes Ranking-Refactoring. Für langfristige Kappen relevante Listen vor Volltext und mit abgestuften Darstellungen begrenzen. E8-01/06 gemeinsam prüfen. ENT-331/332/341.

## 3. E8-W1 – Mess- und Abnahmegrenzen (kein zusätzlicher Pflichtpatch)

Messungen zeigen echten Fortschritt für die gemessene Menge und rechtfertigen den 2400er Kandidaten; nicht als vollständigen semantischen oder Hostnachweis ausgeben:
- measureTurn M-S nutzt npcIds aus Text-Substring und bei Begleitern nur has('companions'), nicht jede Person und jedes benötigte Detail. Beispielsweise kann eine ID in einer längeren ID vorkommen; kein eigener Fehlerfall im Korpus nachgewiesen. M-K ist Anteil erzeugter Kandidatenzüge mit irgendeiner KNOWN PEOPLE-Ausgabe, der Nenner 183→148 ändert sich durch neue Personenauswahl; M-E nur irgendein RELEVANT-Abschnitt. Kein Beweis, dass 100% aller relevanten Weltfakten oder Personen geliefert sind.
- M-Sem ist sinnvoller Fortschritt: 86 konkrete Textmuster in 22 Situationen. Prüft nur vorhandene Textstellen, keine vollständigen Negativbedingungen (korrekte Person/Ort, nicht zusätzlich unerlaubte Fakten, falscher Preis oder konkurrierender Widerspruch). E8-01–06 ergänzen gezielte Negativvarianten; kein großer zusätzlicher Korpus nötig. M-P bei fehlender BIG-Quelle skip; 298 Vergleiche nicht 298 unterschiedliche Pflichtfelder.
- M-L positive Skalenprobe für npcContinuity/selectPeople. Im buildContext verbleiben interlocutorScores, arrivalPeople, npcCard und sharedHistory mit weiteren Vollscans je anwesender Person, diagnostics.describe durchsucht alle Entitäten je Abschnitt; Gesamtaufwand nicht aus M-L allein ableitbar. Kein echter 5000er Hostlauf; "≤50 ms" vorläufig nur auf den isolierten Skalenversuch beziehen.
- Geschätzte Engine-Tokens, kein tatsächlicher Tokenizer-/Provider-/World-Info-Gesamtprompt, kein Schluss von Mittelwert auf maximale Eingabe. F5b/Hostmessung und natürlicher Test stehen noch aus.

Bereits offene Entscheidungen, keine neue Freigabe: GEAR MARKET (≈786 Tokens) als Pflichtregel, führt laut Bericht zu 193 Entfällen anderer Regeltexte, sieben Regelüberläufen; Sozialorientierung 180/270 als Diagnose, max 341; tatsächlicher Providerrahmen und M-W/M-R/M-N; no natural validation. Der 800er Regelhaushalt nicht blind erhöhen. Bindende Regelbedeutungen (z.B. DungeonWork/Questkomplikation) und gebuchte P-Fakten bei späterer Entscheidung erhalten. 2.400 nicht aufgrund dieser isolierten Befunde weiter aufblasen.

## 4. Restzuordnung und Freigabegrenze

Punktueller Byteabgleich mit ursprünglichem Etappe-9-Commit vor Claudes interner Gegenreviewkorrektur: knowledge.js und living.js vollständig identisch; context_sources.js packPlan, context.js leftText/tradeHere, whereLines, Korrekturblock, retrievalItems und packV2 in den verglichenen Funktionsabschnitten identisch. Keine pauschale Gleichheit der sonstigen Dateien oder Aussage zu späteren Korrekturen.

E8-01/03/07 gemeinsam als tatsächliche Pflichtfeld- und Entfallgrenze; E8-02 mit E5 Handelsautorität; E8-04 mit E3/ENT-352; E8-05/06 mit E4 und der separaten F5b-Perspektiv-/Identitätsprüfung. E8-W1 als Abnahmepräzisierung, nicht als neue Vollmessung. E8-03 nicht doppelt als unbekannter Rest beauftragen. F5a-Architektur beibehalten, keine neue Modellkaskade, keine ST-Profil-/Budgetfreigabe. Etappe 9 zuerst unabhängig prüfen; danach Gegenreview und tatsächlichen Endcode vergleichen, nur noch bestätigte verbleibende Ursachen konsolidieren.
