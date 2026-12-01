# Avereth .281 – unabhängiger GPT-Diffreview Etappe 5 (Handel, Besitz, Benutzen)

**01.12.2026 · Ausgang `a98e8fcc7d5725eb922f9c7bae3b1532be7e44e8` · Etappe 5 `ddd544fd4fc41981abc574d3c072f312002f6f4c` · punktueller Quellabgleich am ursprünglichen Etappe-9-Commit `091d9cf94bb053e8b0a508eb63deaf8589338933`.**

[Etappendiff](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/a98e8fcc7d5725eb922f9c7bae3b1532be7e44e8...ddd544fd4fc41981abc574d3c072f312002f6f4c) · [Implementierungsprotokoll am ursprünglichen Etappe-5-Stand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ddd544fd4fc41981abc574d3c072f312002f6f4c/avereth-engine/docs/BUILD_281_ETAPPEN.md) · [Gesamtauftrag](AVERETH_281_OPUS_GESAMTAUFTRAG_KONSOLIDIERTE_IMPLEMENTIERUNG.md) · [Wirtschaftsreview und Nutzerentscheidungen](AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [GPT Etappe 1](AVERETH_281_GPT_ETAPPE_01_DIFFREVIEW.md) · [GPT Etappe 2](AVERETH_281_GPT_ETAPPE_02_DIFFREVIEW.md) · [GPT Etappe 3](AVERETH_281_GPT_ETAPPE_03_DIFFREVIEW.md) · [GPT Etappe 4](AVERETH_281_GPT_ETAPPE_04_DIFFREVIEW.md).

## 0. Unabhängigkeit und Ergebnis

Claudes interner Gegenreview 1–9 und dessen Korrekturdiff wurden nicht gelesen. Reviewbasis: ursprünglicher Etappendiff (25 Dateien), beauftragter Umfang, Etappenprotokoll, einschlägige Produktpfade, tatsächliche neue Regressionstests und Registerentscheidungen ENT-354, 355, 358–363, 365, 368. Main bei Reviewbeginn `bed84e1205320b1c0a0861c2cb8a742557185bde`; aktiver Entwicklungs-HEAD `1f8f09d65542ffb37893896ee37ae769b8abd387` (Etappe 10). Die ursprünglichen Etappen-Commits bleiben die Vergleichsgrundlage. Keine eigene Produktimplementierung, kein neuer Beschluss, kein Registerwrite, keine Freigabe und keine zusätzlichen Provideranfragen.

**Ergebnis:** Architektur und wesentlichen Besitzstand beibehalten. Gemeinsames useItem, Handelsgrenze mit Positionsstatus, Münzleser, beiderseitiger Begleiterhandel und gemeinsame Munitionsquelle sind notwendige Verbesserungen. Acht Restbefundgruppen E5-01–08. Insbesondere doppelte Benutzung, Bestandserzeugung und falsche Autorisierung in zusammengefassten Handelspositionen vor Freigabe am finalen Produkt gezielt nachprüfen. Nicht alle statischen oder isolierten Proben sind bereits vollständige Host-/Runtime-Reproduktionen. Kein erneuter Wirtschaftsumbau, keine neue Balance, kein zusätzlicher Modellaufruf.

**Eigene Proben:** JavaScript-Funktionsblöcke aus gepinntem Quelltext in isoliertem JS ausgeführt (kein vollständiger Node-Checkout). Importbindungen, synthetische Zustände und Probegrenzen jeweils unten genannt; kein realer Spieler-/ST-Lauf. Isoliert Originalfunktionen statt neu implementierter Ersatzlogik ausgeführt, soweit die jeweilige Probe reicht. Keine Behauptung, alle 25 Dateien vollständig auf jede denkbare Regression geprüft zu haben. Gemeldete Node- und Replayzahlen sind Berichte des Implementierers.

## 1. Besitzstand und Abnahme

| Beauftragter Bereich | Einordnung |
|---|---|
| B1/B15/S2/B13, ENT-358 | useItem gemeinsam, normale Trankwirkung statt wirkungsloser Verbrauch, positive Mengen, direkte TAKE-Bestätigung, Steine nach Erzählerantwort bleiben erhalten. E5-01/02. |
| B2/S5, ENT-359 | Exakte Bruchteile und Dezimal-/Tausenderbeträge der Hauptproben korrigiert, ein Geldleser. E5-05. |
| B3/B4/B5/B16/S4, ENT-354/360 | Keine unspezifische Annahme mit leeren lines, explizite Menge vor Pronomen, Teilkauf bleibt offen, gemeinsame supply-Prüfung. E5-03/07/08. |
| U4, ENT-361 | Drei Zustände für Preisgrenze, Dubletten im Preiszitat mit Anker, kein any_price bei unbewiesener Grenze im freien buy-Pfad, min_cp an bookSale. Bekannte Zielort-/Gruppierungsschnittstelle unten. |
| B6, ENT-362 | heldAmmo/ammoSpent gemeinsam aus Vorlagen und tatsächlichen Objektstapeln; Kampfsnapshot, Welt-Skillnutzung und Verbrauch. Neue zusätzliche Munitionsregeln nicht verlangen. |
| B8, ENT-363 | Direkter TAKE von anwesender Leiche, ferne und lebende Halter gesperrt. Bedingter Zugriff noch E5-02. |
| U1/U2/S6/S1, ENT-365 | Geldübergabe und Verkaufsevidenz verbessert, tote Zweige entfernt; kein Schutz allein durch gemeinsamen Gegenstandsnamen. E5-06. |
| I2, ENT-355 | Beide Begleiterbörsen, konkrete Ware oder Template, Käuferdeckung, kein autonomes Einkaufen. E5-04. |

Berichtet von Opus: r281_use_ammo 5, r281_money 3, r281_trade 6 Tests rot auf 502b4c76/grün auf Kandidat, Schutzlauf 175 Dateien 2051/2051, UI-Handelstests 81/81, Invariantenkorpus 44 Chats und Mutationen; Modern-Replay/volle Suite für Etappe 14. GPT hat die neuen Testfälle im Diff geprüft, diese Läufe nicht selbst ausgeführt. Die Teständerungen zu Losgröße, expliziten Paketpositionen, offenem Rest und Versionen sind in der Etappennotiz begründet. Keine vollständige unabhängige Laufzeitabnahme durch dieses Review.

Vertrag delta-1.20 (object.new.qty mindestens 1), cmd-1.10 (Notiz zu offer.accept lines); Versionsanhebung Engine/Narrator erst Etappe 14. Die Regel zur fehlenden versionsübergreifenden Save-Migrationspflicht bleibt bestehen; gleiche-Build-Fold/Revision muss funktionieren.

## 2. Unabhängige Restbefunde

### GPT-281-E5-01 – Fallback-TAKE kann denselben Gegenstand zweimal verbrauchen [hoch, isolierte Buchungsprobe]

world.js:2345–2358, 2458–2492: der Fallback eines bare expected.taken speichert die ID in takenByStep. Der generische takenNow-Pfad filtert auf aktuelle Halterschaft, die direkte takenByStep-Auswahl nicht. useItem (commands.js:722ff.) prüft am Eingang nicht, dass die übergebene Sache noch gehalten wird; direkter Handler macht das davor, der bedingte Pfad kann es übergehen. domain.js:210–216 lässt die qty eines vollständig verbrauchten Objekts stehen und setzt dessen holder.consumed.

Eigene Probe: originale bedingte USE-Schleife aus world.js, Original-useItem, Original-useOf/profileOf/restoreOf und domain.applyDomainEvent mit util.clone/hash32. Synthetischer Zustand, ein nichtmagischer generischer Verbrauchsgegenstand (qty=1, use consumable, Testprofil ohne Sonderwirkung), ein bestätigter TAKE und die diesem Schritt zugeordnete Fallback-ID; zwei USE-Conditionals mit qty=1. Sonderstein-/Sondereffekt-Helfer als null-Stubs für ausdrücklich nicht passende Kategorie, Namens-/Statusfunktionen im nicht genutzten Pfad werfend. Die erzeugten Events:

- object.created obj.x
- object.consumed obj.x; cmd.completed seq 2 ok true
- object.consumed obj.x; cmd.completed seq 3 ok true

Das ist eine tatsächlich ausgeführte isolierte Buchung, kein Beweis, wie oft der Planner diesen Plan erzeugt. Die neue mechanische Replay-Invariante würde das doppelte object.consumed erkennen; sie ersetzt keine Live-Buchungsgrenze. Bei Restorativen kann derselbe Fehler zusätzlichen Ressourcengewinn ermöglichen, diese konkrete Wirkung nicht separat reproduziert. Direkt-/bedingt-use an konkretem aktuellem Besitz und verbleibender Menge prüfen; kein zweiter Handler, Stein-/Kampfgrenzen erhalten. Probe auch Teilstapel, voller Ressourcenwert, Tool und mehrere legitime Verwendungen. ENT-358.

### GPT-281-E5-02 – TAKE/USE kennt noch nicht durchgehend den tatsächlichen Gegenstand und die autorisierte Menge [hoch, statischer Pfad]

commands.js:1396ff. speichert takeQty nur bei ausdrücklich mehr als einer Einheit. world.js:2354 nutzt es für den Fallback, objectNew:3715–3769 prüft nur positive ganze Delta-Menge; bei PC-Holder gewährt irgendein TAKE oder gather die Berechtigung und übernimmt d.qty. objectMove:3780–3869 prüft tatsächliche Objektmenge und Orts-/Halterbedingungen, für lose Dinge aber nur irgendein auth.take, außerhalb des speziellen Lagerpfads keine eindeutige TAKE-ID/Mengenbindung; für tote Halter gilt zusätzlich Anwesenheit und irgendein TAKE. Die verbindliche TAKE-Menge ist deshalb weder im object.new noch im generischen object.move überall die Obergrenze. Beispiel: TAKE zwei Pfeile, object.new qty zehn; positiver Bestand ist noch keine Spielerautorisierung.

Außerdem world.js:2476: ist genau eine ID übrig und gibt es nur einen TAKE-Namen, wird sie ohne sameGoods gewählt. Eine neu geschriebene object.new mit PC-Holder und irgendeinem TAKE bekommt source.how taken, auch wenn sie eine andere Sache ist. Der USE kann damit falsch zugeordnet werden. Bei mehreren bestätigten neuen TAKEs ohne Deltas erzeugt die Fallbackbedingung 2345 nur dann einen Gegenstand, wenn noch *kein* Erwerb im selben Reply gebucht wurde; die zweite Bestätigung hat dann möglicherweise keine eigene ID. Letzteres ist möglicher konservativer Spielablaufrest, nicht gleichrangig mit falschem Besitz.

Keine vollständige applyWorld-Probe für diese Varianten ausgeführt. Schutztests: unterschiedliche Gegenstände, TAKE von genau zwei aus größerem Stapel (direkt, object.new, object.move, anwesende Leiche), keine anderen Dinge und keine zusätzlichen Einheiten, getrennte freiwillige NPC-Gabe, legitime Beschreibung/Umbenennung, zwei unterschiedliche TAKEs, gescheiterte Übernahme, Halt, erreichbare vs. ferne Leiche. Keine neue Namens-Sonderliste, keine neue Lootmechanik, strengere System-TAKE-Grenzen beibehalten. ENT-358/363/368; zusammen mit E5-01 an derselben Autoritätsgrenze.

### GPT-281-E5-03 – Vorabgruppierung kann fremde oder spätere Verkaufsschritte vereinnahmen [hoch, Zuordnungsprobe + statische Buchungsfolge]

commands.js:146–165 tradeTarget sammelt alle ordered sell steps für covered, ohne die weiteren Schritte auf denselben Käufer, inquiry, needs oder bereits erreichten Ort/Handlung zu begrenzen. commandSequence:2267–2300 ordnet diese Gruppen vor jeder Handlung zu; 2350–2400 ruft für die erste erreichte Gruppe offer.accept mit dem Gruppenkommando auf, bevor spätere Schritte ihren eigenen Halt-/Needs-Schutz erreichen. acceptBid:481–502 verkauft das bezeichnete Gesamtlos. Die floor-Prüfung gilt für das Gruppenkommando, nicht nachweislich für alle Bedingungen anderer zusammengefasster Schritte.

Isolierte Probe originaler tradeTarget-Funktionsblock, tradeObject/offerLocationWhy/purchaseLines des Produktmoduls; present als äquivalente Szenenmitgliedschaft für die lebenden synthetischen Testpersonen. Bid Doran: obj.a Fänge ×2 und obj.b Häute ×2, Gesamtpreis 50. Schritt 1 sell Fänge ×2 to Doran. Schritt 3 sell Häute ×2 to anderer Käufer, needs Schritt 2. tradeTarget für Schritt 1 liefert {offer:bid.1,lines:null} (gesamtes Los). Dasselbe bei Schritt 2 GO und Schritt 3 to Doran. Nicht selbst als vollständigen Lauf mit gebuchter Reiseunterbrechung ausgeführt. Der tatsächliche Aufrufpfad belegt, warum ein späterer Halt allein zu spät kommen kann. Der neue Log-Check kontrolliert decision.opened hinter Halt und spätere resolved resolutions, nicht automatisch bereits in Schritt 1 vorweggenommene Waren.

Nur gemeinsame, tatsächlich autorisierte Positionen der gleichen Transaktion zusammenfassen. Explizite Käufer, Mengen, Preisgrenzen und notwendige Reihenfolge erhalten. Schutzprobe: unterschiedliche Händler, inquiry/needs, Fahrt mit Halt zwischen Positionen, ausdrückliche zusammengehörige Annahme eines echten Gesamtloses, unterschiedlich bepreiste Einzelpositionen. Keine neue allgemeine Handelsgruppierungsarchitektur. ENT-354/360/361/349; mit GPT Etappe 2 koordinieren.

### GPT-281-E5-04 – Gemeinsamer Kauf kann mehr Template-Ware aus Begleiterinventar übertragen als vorhanden [hoch, isolierte Buchungsprobe]

trade.js:374–379 companionTemplate prüft je Position gegen dieselbe aktuelle Template-Menge. bookPurchase:523–555 prüft doppelte physische Objekt-IDs, aggregiert aber den Gesamtbedarf desselben Templates über carried nicht. state.js:88–91 addItem löscht einen nichtpositiven Restbestand; ein negativer Zwischenstand wird im gefalteten Sheet damit verdeckt.

Eigene Probe am Original-bookPurchase, pickLines, pricePositions, companionTemplate, purchaseQuantityLimit, closeLines; Original-rulesetOf/trainingOfferWhy für Nichtdienstleistung, Original-domain.applyDomainEvent für Angebot/Transaktion, Original-state.sheetOf/addItem und einfache coin.changed-Reducerzuweisung. Nicht genutzte Abhängigkeiten der Buchungsfunktion als bei Aufruf werfende Stubs. Synthetischer lebender anwesender Begleiter mit 3 Template-Pfeilen und 10 cp; PC 0 Pfeile und 100 cp. Angebot l1 und l2, je 2 Arrow für 4 cp. Beide Positionen gewählt. Ergebnis: bookPurchase erfolgreich (8 cp), PC 4 Pfeile und 92 cp, Begleiter 0 Pfeile und 18 cp. Je zweimal item.changed -2/+2. Die Münzen bleiben erhalten, ein Pfeil entsteht zusätzlich. Keine End-to-End-Extractorprobe; diese Grenze muss eine doppelte Zuordnung auch dann ablehnen, wenn sie in einer gültig geformten Angebotsliste ankommt. Neue Replay-Invariante prüft den zweiten negativen Delta gegen Vorbestand und kann den Fehler im Prüflauf finden, nicht im Live-Handler verhindern.

Gesamtbedarf je konkretem Template/Objekt vor irgendeiner Buchung aggregieren; korrekte mehrere Positionen und mehrere unterschiedliche Quellen erhalten, bei fehlendem Bestand nichts buchen. Kein autonomes Einkaufen, keine Änderung an Partyansprüchen. ENT-355/360.

### GPT-281-E5-05 – Unvollständig gelesene Zahlen werden weiterhin verifiziert [mittel bis hoch, Funktionsprobe]

economy.js: SMALL, cleanView, runBefore, rational/coinEvidence; finance_evidence.js moneyLiteral. Gepinnte Module isoliert mit Original-Importbindungen (currency 10 Kupfer/Silber, 10 Silber/Gold):

| Text | coinEvidence.cp | moneyLiteral |
|---|---:|---|
| half a silver | 5 | verified 5 |
| 1,200 copper | 1200 | verified 1200 |
| 2.5 silver | 25 | verified 25 |
| a silver and a half | 15 | verified 15 |
| 2.25 silver | null | incomplete |
| two thousand five hundred copper | 500 | verified 500 |
| minus five copper | 5 | verified 5 |
| -5 copper | 5 | verified 5 |
| 9007199254740993 copper | 9007199254740992 | verified gerundeter Wert |

Der reader nimmt beim nicht verstandenen thousand nur den folgenden Teil, negative Vorzeichen/Minuswort bleiben außerhalb des erkannten Laufs; safe integer wird nicht überall am Lesergebnis erzwungen. Keine vollständige Buchung dieser extremen Beträge nachgewiesen. Relevanz: gemeinsam genutzte Geldautorität, nicht jede seltene Schreibform nachrüsten. Unvollständige Zahl oder unsichere Ganzzahldarstellung nie als vollständiger Geldbetrag bestätigen; auch gemischte Währungen, erlaubte Brüche und Einheiten schützen. Negative Beträge nicht als positiven Zahlungseingang auslegen. Nicht darstellbare Brüche bleiben incomplete. ENT-359; keine neue Währung oder Preise.

### GPT-281-E5-06 – Lokaler Betrag allein belegt keine tatsächlich erfolgte Übergabe [hoch, Evidenzprobe]

world.js:3019–3058 giftFree, PROMISED_OR_PAST:303, finance_evidence.js:131–155 clauseOf. Mit phase transferred/relation independent verlangt giftFree verifizierten Betrag und prüft das negative Muster nur in der Klausel des Geldes. Typisierte Phase und wörtlicher Betrag genügen dann u.U. ohne positiven Übergabebeleg. Original-moneyLiteral/clauseOf und der originalen Regex isoliert ausgeführt, bei allen Sätzen money quote "five copper", Währungsregeln wie oben:

| Prosa | Betrag verifiziert | notNow |
|---|---|---|
| Tam will give Alaric five copper tomorrow. | 5 | true |
| Tam will give Alaric a gift: five copper tomorrow. | 5 | false |
| Tam did not give Alaric five copper. | 5 | false |
| Tam says, "Five copper," and walks away. | 5 | false |
| "I will pay you for your work," Tam says, and presses five copper into Alaric's hand. | 5 | false (legitim) |

Kein eigener vollständiger giftFree-/applyWorld-Lauf, falsche Gutschrift nicht als tatsächlich im Spiel aufgetreten ausgeben. Bei passendem anwesenden Nichtbegleiter und ohne sonstigen Konflikt bleibt der Pfad für falsch getypte Übergaben offen. Der Doppelpunkt trennt sogar die unmittelbare Zukunftsaussage ab; Negation und bloßer Preis ohne Übergabe waren schon im Ausgangspfad nicht lückenlos gebunden. Gezielte Proben typisiert + echte zeitliche Übergabeevidenz, reale Zahlung nach vorherigem Versprechen, verneinte/geplante/berichtete Zahlung, getrenntes Geschenk, Verkaufspreis, Gildenlohn und fremde Börse. Gemeinsame Quellenursache mit E4-01–03/ENT-309/314/365, keine zweite globale Wortliste oder pauschale Ablehnung. 

### GPT-281-E5-07 – Derselbe Preis mit zusätzlicher Position kann verkauften Bestand zurücksetzen [hoch, isolierter Angebotsabgleich]

world.js:4107–4120 same/same.every/closeLines; domain.js:218–232; trade.js:342–358 lotLeft/purchaseQuantityLimit. Das Kriterium für unverändertes Angebot gilt über alle neuen Zeilen gegen jedes gefundene Angebot. Wiederholung einer unveränderten Zeile zusammen mit einer neuen unabhängigen Zeile besteht diese Prüfung nicht; die alte Zeile wird repriced geschlossen und die neue Zeile trägt nicht ihren sold-Wert.

Isolierte Probe: ursprünglicher world.js-Funktionsblock ab const same bis unmittelbar vor Anzeigeobjektbindung; Original-closeLines, domain.applyDomainEvent, purchaseQuantityLimit; openOffers/Article-Vergleich als einfache Testadapter (exakt gleiche gewöhnliche Warenbezeichnung, keine mehrdeutigen Artikel; für diese Eingaben gleiches Ergebnis wie sameArticle). Synthetisches offer.o, water flask qty=3 price_cp=9 sold=2, kein physischer Objektlink, Bestand vor Wiederholung 1. Identische Zeile allein: return/keine Neubepreisung. Identische Zeile plus Brot: emit offer.closed status repriced, Ausführung erreicht Neuerzeugung. Berechnung der neuen Flaschenzeile ohne sold: Kaufgrenze 3. Keine vollständige World-Neuerzeugung/erneuter Kauf selbst ausgeführt; die danach unverändert vorhandene Neuerzeugung baut lines ohne sold. Wiederholte Darstellung in anderer Gruppierung darf nicht als neue Lieferung zählen. Identität, Preis und Restbestand je unveränderter Position erhalten; tatsächliche Neubepreisung eines Restloses und neuer belegter Bestand bleiben möglich. Physische Objektbindung begrenzt diese Wirkung, betrifft primär ungebundene Angebote. ENT-354/360.

### GPT-281-E5-08 – Ausgewählte IDs des Planners sind nicht immer ausdrückliche Spielerauswahl [hoch, isolierte Evidenzprüfung]

commands.js:1739ff. verweigert Preisliste ohne c.lines; trade.js: selectionWhy/acceptanceWhy: die Abgleichprüfung lässt ausgewählte IDs passieren, wenn der Spielertext keine eindeutige Warenreferenz ergibt. Isoliert Original-acceptanceWhy für Angebot mit water flask und bread, c.quote "Deal, I'll take it.", lines ["l1","l2"] → null (kein Hinderungsgrund). Das ist kein nachgewiesener vollständiger Kauf im Host; die anschließende neue Prüfung auf leere lines greift hier aber nicht, und bookPurchase prüft die gegebenen IDs, nicht die tatsächliche Wahl. Die ursprüngliche B3-Probe mit fehlenden IDs reicht nicht aus. Das legitime echte Gesamtpaket mit ausdrücklicher Gesamtpreisbindung und eindeutigem Annahmebezug bleibt erlaubt; ein Preisblatt erhält diese Bedeutung nicht aus bloßen IDs des Modells. HUD-seitig ausdrücklich gewählte Zeilen und natürlicher eindeutiger Einzelkauf bleiben direkt, keine zusätzliche generelle Bestätigungsrunde. ENT-354/360, mit E5-03/07 gemeinsam prüfen.

## 3. Bewusste Zurückstellungen und offene Abnahme

- Im Etappenprotokoll bereits offen (keine neuen GPT-Fehlerkennungen dafür): U3 unverändert; teilweise gekaufte Lose in Planner-/Erzählerprojektion zeigen ursprüngliche Menge; Zielort-Vorabkauf max_cp ohne Wortbeleg; Skill/Return Stone aus demselben Reply benötigen späteren eigenen Zug, neue Steinregel nicht eigenmächtig festlegen; pcLine-Pfeile; Begleiter können getragene Ausrüstung nicht als Angebot verkaufen; Legacy-Privatauftragsdoppelbuchung, Angebotsablauf (nicht beauftragt), Gildenmanual als unbegrenzter Bestand. Letzteres nicht mit unberechtigtem gewöhnlichem Restocking gleichsetzen.
- Preisgrenze: Die neue provenNumber-Prüfung liegt nach der direkten Zuordnung eines bestehenden Angebots/Gebots. Vorgruppierte Befehle laufen direkt in offer.accept, dort begrenzt die numerische Grenze, die fehlende Evidenz wird aber nicht in jedem Fall an derselben Stelle geprüft. interpret.js meldet fehlende price_evidence als Hint; vollständiger Runtime-Gegenbeleg für einen falsch gebuchten Preis steht aus. Mit E5-03/08 und dem bereits bekannten Zielortrest gezielt prüfen, kein zusätzlicher eigenständiger Patchauftrag.
- B6: Standardpfeile im Template und exakt benannter Objektmunition über heldAmmo/ammoSpent ist sinnvoll; typisierte Munitionserkennung und Sonderfälle laufender Begegnungen erst bei konkretem Beleg. Kein ungefragtes Umbenennen aller Pfeilvarianten, keine neue Geometrie, keine neue Munitionseinheit.
- Das Replay-Protokoll vermerkt erwartete b19-Differenzen durch offen gebliebene Manualpositionen. GPT hat keine erneute historische Kompatibilitätsabnahme beauftragt. Sinnvolle Mechanikregressionen und aktuelle neue Kampagne mit Save/Reload/Revision in der finalen Abnahme prüfen.
- Punktueller Byteabgleich mit ursprünglichem Etappe-9-Commit vor Claudes internem Review: die Funktionsblöcke ownTakes/conditional use, giftFree, Angebotswiederholung vor displayedWare, tradeTarget, useItem, companionTemplate/closeLines und bookPurchase sind gleich. economy.js und finance_evidence.js als Datei gleich. objectNew/objectMove-Abschnitt hat andere Änderungen; E5-02 dort nicht als bis Etappe 9 vollständig nachgewiesen ausgeben. Keine Aussage zu späteren Korrekturen.

## 4. Restzuordnung

E5-01/02 gemeinsam als konkrete Erwerbs-/Verbrauchsautorität, E5-03/07/08 als tatsächliche Auswahl, Transaktionsidentität, Reihenfolge und verbleibender Bestand, E5-04 als aggregierter Besitzbedarf an derselben Handelsgrenze. E5-05/06 als Geldbetrag- und Übergabeautorität, mit den Quellenbefunden aus Etappe 4 abgestimmt. Etappe 6 und 7 (Ausrüstungsprofil, Lernen) erst unabhängig prüfen. Keine neue Balance, keine Prozentarchitektur, kein Engine-Shop, keine neue Kauf-/Besitzarchitektur, kein flächendeckender Parserausbau. Nach unabhängiger Etappe 9 mit internem Gegenreview und finalem Produkt vergleichen; nur bestätigte verbleibende Ursachen konsolidieren. Kein zusätzlicher Produkt-, Register- oder Kanonauftrag, keine persönliche Testfreigabe durch diesen Bericht.
