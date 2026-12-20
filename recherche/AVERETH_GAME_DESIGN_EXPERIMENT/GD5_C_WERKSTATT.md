# Fachplan C · Was lasse ich aus dem Fund machen?

> **Prüfstand 20.12.2026 · [ENT-526](../../ideenregister/REGISTER.md#ent-526)** · C1 B und C2 B. Fine F/E mit einem Material, Anrechnung bis 30 %, einmaliger Zahlung und 24 Stunden Fertigungszeit. Übergabe an Werkstatt oder besetzter Gilde, bei Tod auch örtliche Verwahrung. Ausfall vor Fälligkeit führt zur Rückgabe. [Integration und Nachweise](GD5_INTEGRATION.md). Die folgenden Alternativen dokumentieren den ursprünglichen Plan. Neue Detailwerte sind vorläufig.

**Spielziel.** Ein einzelner brauchbarer Fund macht einen Besuch beim passenden Handwerker interessant. Wer heute aufbrechen will, nimmt das verfügbare Schwert. Wer Geld braucht, verkauft den Zahn. Wer eine bestimmte Kampfweise verfolgt, bestellt gezielt und erfährt, wann er das Stück wirklich abholen kann.

[GD3 Werkstatt](GD3_WERKSTATT.md) · [Gegenprobe](GD4_GEGENPROBE_CE.md) · [Muster und Rast](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/1e58486da34563a2b53debbc863cf427452ebb69/avereth-engine/tools/gd/rest/material.json) · [Ausrüstungsplan §§ 3–6](../AVERETH_AUSRUESTUNGSFORSCHUNG/09_FACHPLAN.md) · [Handel §6](../AVERETH_HANDELSARCHITEKTUR/11_FACHPLAN_IMPLEMENTIERUNG.md) · [ENT-181](../../ideenregister/REGISTER.md#ent-181) · [ENT-497](../../ideenregister/REGISTER.md#ent-497)

## Eine Werkbank, drei Wege

> **Ein Wolfszahn · F**<br>
> Verkauf hier und jetzt · 2 G.<br>
> Regal · heute mitnehmen, vorhandene Ausführung und voller Preis laut Theke.<br>
> Anfertigung · Rampart, +2 ATK bei Nahkontakt · 300 G abzüglich 2 G Material · 298 G zu zahlen · vereinbarter Termin morgen.<br>
> **Andere Verwendung** · passende Rüstung oder Pfeilspitzen beim befugten Anbieter.

Beispiel aus dem Versuchsrahmen, kein freigegebener Einheitspreis. Die Anzeige vergleicht dieselbe Stückzahl und das tatsächliche aktuelle Regal. Fehlt ein Käufer, steht dort „hier kein Gebot“. Ein Richtwert ist keine Zusage. Materialwert ist entgangener Verkaufserlös und Anrechnung auf den Preis zugleich, keine zweite Bargeldzahlung. Ein Motiv wie der gespaltene Hauer auf der Parierstange kann allein ein Grund für das Stück sein, sofern die Herkunft genau so belegt ist.

**Entscheidende Versuchsergebnisse.** Drei Zähne für dasselbe Schwert ließen im F-Versuch exakt denselben Endsaldo wie ein Zahn und zwei Verkäufe. In E waren es zwei Gold Unterschied. Bei gleicher Qualität gewann die Anfertigung 275 gegenüber 269 von 288 Fällen, fünf der sechs zusätzlichen Siege lagen in derselben L24-Situation. First Blood brachte am Schwert im Hinterhalt denselben mittleren Eröffnungsschaden wie Rampart und im offenen Kontakt keinen entsprechenden Vorteil. Kein Dreiteileeinstieg, keine Garantie überlegener Werte, keine zwei nur verschieden beschrifteten Pflichtmuster.

**Neue Gegenprobe mit einem echten zweiten Nutzen.** [Ausführung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/1e58486da34563a2b53debbc863cf427452ebb69/avereth-engine/tools/gd/rest/material.mjs) im vorhandenen GD3-Labor mit echter Ausrüstung, HUD-Kosten, Kampf und Refold. Pro Aufbau derselbe Wolf, dasselbe Schwertmodell, Seed 410. Zahn für Rampart oder Fell für Second Wind. Der Preis und der Materialeinsatz unterscheiden sich. Die alte Laborwartezeit in der Werkstatt ist eine Kontrollbedingung. Sie präjudiziert R nicht.

| L / Gegner | Muster und Preis | STA nach Anlegen / nach zehn Minuten Feldrast | erster Schaden | echte Angriffe | STA am Ende mit Rast |
|---|---|---|---:|---:|---:|
| 6 / 9 | Zahn 298 G | 100 / 100 | 36 | 3 | 85 |
| 6 / 9 | Fell 327 G | 100 / 108 | 34 | 4 | 88 |
| 18 / 21 | Zahn 724 G | 100 / 100 | 70 | 3 | 85 |
| 18 / 21 | Fell 776 G | 100 / 108 | 68 | 4 | 88 |

Alle acht Verläufe einschließlich der sofortigen Kämpfe endeten siegreich. Das zusätzliche Maximum ist zunächst leer. Bei 5 STA je Quick Slash passen dann rechnerisch 21 statt 20 Anwendungen in den erholten Vorrat. Im Versuch blieb nach dem längeren Kampf ein Vorteil von gerade drei STA. Die Alternative ist erklärbar, ihre Attraktivität über mehrere Jagden bleibt offen. Der nächste gezielte Vergleich sollte ein langes Ziel mit teurer Technik und ein kurzes mit knapper Zeit gegenüberstellen. Keine undifferenzierte Effektverstärkung.

## C1 · Aus einem belegten Material wird ein Angebot

1. **Eingang.** `src/v4/loot.js:lootEvents, lootStackOf` und `special_rewards.js:specialReward` liefern gewöhnliches Gut bzw. Einzelbelohnung. Nur wirklich verfügbares eigenes Gut, positive freie ganze Menge, passende Materialdefinition, Rang und Profil. `trade.js:tradeObject, heldUnits`, bestehende Eigentums-, Verkaufs-, Verwahr- und Questbindungen prüfen. Kein Zugriff auf ausgeliehene, bereits verkaufte, in einer bestätigten Transaktion gebundene oder vom Auftraggeber verwahrte Teile. Eine unverbindliche Projektion verbraucht nichts.
2. **Stapel.** Bei zusammengeführten Beuteteilen zählt die engste gemeinsame, tatsächlich nachweisbare Materialklasse mit Rang. Art nur übernehmen, wenn der reale Stapelschlüssel sie durchgehend garantiert. Niemals den letzten `source.foe` auf alle Einheiten übertragen. Beim Split atomar `{stackId,lotId,material,rank,qty,proofScope}` in Verwahrung überführen und freie Menge senken. Ein zusammengelegtes Altlos ohne ausreichenden Beleg erlaubt keine besondere Behauptung. Bei unklarer Materialklasse kein Rezept. Ein Fehler dabei sperrt nicht automatisch den regulären Verkauf.
3. **Einzelstück.** Besonderes Material hat `{serial,sourceEvent,foeId,anchorOrSlot,rank,owner,consumedBy}`. Abgleich mit einmaliger Belohnung, tatsächlichem Empfänger, ggf. belegter Übertragung und bestehender Einheit. Der Fund aus B behält seine Quelle auch bei späterer Übergabe. Ein bloßer Name, syntaktisch plausible ID, leere Beuteliste oder normales Teil eines Elitegegners erzeugt keine Trophäe. Einzelstücke nicht in anonyme Stapel mischen. Die Trophäe eröffnet mehr kompatible Entwürfe oder eine erkennbare Herkunft, keine zweite Elitebelohnung.
4. **Anbieter.** `trade_input.js:tradePartners, counterOffers, tradeDraft` mit `v4/counter.js:marketOf, counterQuotes, lineLocked, ankaufGold` und `trade.js:offerLocationWhy`. Tatsächlich erreichbarer, williger Fachmann am richtigen Ort, passende Werkstatt und Qualitätsgrenze. Öffnung aus R bzw. Siedlung. In `v4/fe_market.js:workshopQuotes` existieren bereits fertige, begrenzte Marktstücke. Diese bleiben sofort verfügbare Ware. Eine neue Zeilenart `commission` nutzt dasselbe Angebotsbuch. Ihre Bestätigung erzeugt den Anspruch.
5. **Auswahl.** Ein Datensatz je Muster mit `{id,version,partClasses,proofScope,bases,slots,ranks,qualities,effectIds,trade,units,duration,appearance}`. Schnittmenge aus Material, Handwerk, erlaubter Profilbasis, Qualitäts- und Effektbudget. Bei fehlender Schnittmenge Grund nennen. Keine freie Texteingabe von Preisen, Effekten, Rängen oder Mengen. Start mit einem Teil je Auftrag, einem Effekt je Profil und wenigen erprobten Paaren. Regel für ein anderes Material bleibt in Daten. Keine pauschale Exklusivität des gewöhnlichen Teils.

| Familie | Konkreter Unterschied | Verarbeitung |
|---|---|---|
| Schwert, Dolch, Bogen | Kontaktkraft oder STA-Reserve je Material. First Blood vor allem als Distanzalternative für echten Hinterhalt. | `gearOfferProfile` und Pool `martial_weapon`, keine neue Initiative oder garantierte Überraschung. |
| Magischer Fokus | Ember Lance stärkt die passende Technik, Scholar’s Stitch spart je nach Rundung MP bei Arcane. | Tatsächliche Kosten vor/nach Wahl anzeigen, einschließlich wirkungsloser Rundung. |
| Rüstung, Schild | Bridge Guard bei Kontakt oder Breakwater unter HP-Schwelle, ggf. passender Widerstand. | Basis und Slot prüfen. Das Kontakt-Kettenhemd wurde in F/E mit 196/553 G und Refold geprüft. Kein Übertragen eines unzulässigen Rüstungseffekts auf den Schild. |
| Pfeile | etwa durchdringende Spitze oder Frost gemäß Sortenkatalog | `v4/ammo.js:ammoProfile, arrowChoices`. Echte Stückzahl, Sortenschlüssel und Verbrauch. |
| Köcher | Kapazität oder passender Sorteneffekt | `quiverProfile, quiverCapacity, quiverView`. Tragbares Stück und geladener Inhalt separat, kein kostenloses Füllen. |

`gear.js:indexGear` prüft Definitionen, `passives.js:effectErrors, qualityBudget` die Effekte. `mintGear` hat bereits einen eng validierten Musterpfad für das F/E-Marktexperiment. Für Aufträge die explizite Beziehung **Rezept → zulässige Basis → Effekt aus Katalog** ergänzen. Das Labor überschrieb am Geburtszeitpunkt die Zufallsauswahl. Im Ziel gibt es einen kontrollierten Aufruf mit gewähltem validiertem Muster, niemals nachträgliches Überschreiben des erzeugten Profils oder eine Öffnung der Sondermuster für alle Waren. Reines Betrachten und Anlegen erzeugt nichts. `v4/items.js:wareKey, priceOf, gearRetailPrice, priceAudit` bleiben zuständig. Für spätere Ränge erst eigene freigegebene Budgets, Wirkung und Preisprüfung hinzufügen. Keine Sets, aktiven Gegenstandsaktionen oder Spielerwerkstatt in diesem Auftrag.

## C2 · Bestellung, Geld und Eigentum

**Widerspruch auflösen.** Im Labor wurden sechs offene Ansprüche durch neuen Preis und sechs durch explizites Ablehnen geschlossen. Die als angenommen gespeicherte Fassung überstand 12/12, verlangt aber die Zahlung erst beim Abholen. Ein zwischenzeitlicher Kauf ließ nur 185 der benötigten 298 G. Der Handelsplan §6 sieht Zahlung bei Wahl und ein früh gebundenes Stück vor, ENT-181 schützt vor einem magisch fertigen Stück bei frühem Ausfall. **Vorschlag** bei Annahme Profil, Eigentumsanspruch und Objekt-ID fest reservieren. Als nutzbarer Gegenstand entsteht es erst bei belegter Fertigstellung. Die Thekenzeile endet mit Annahme und kann den Auftrag nicht mehr widerrufen.

| Zeitpunkt | Autoritative Transaktion |
|---|---|
| Vorschau | Snapshot von Anbieter, Ort, Materialidentität und freier Menge, Muster, endgültigem Profil samt Herkunft, Stückzahl, Kalkulation, Dauer, Abhol- und Ausfallbedingungen. Auswahl mit Revisionsbezug. Keine Entnahme, kein zukünftiger Zufallswurf. |
| Annahme | Am aktuellen Zustand vollständig neu validieren. `offer.closed` mit accepted, `coinMove` und `transaction.completed` über vereinbarten Betrag, Material in getrennte Verwahrung, neu `order.accepted`. Erst auf Kopie prüfen, gemeinsam committen. Kein zusätzlicher allgemeiner Warenkauf. |
| In Arbeit | Neuer dauerhafter Datensatz `orders[id]` mit Käufer, Hersteller und verantwortlicher Werkstatt, Ort, Quellzeile, Materiallosen, Profilversion und -snapshot, reservierter Ausgabe-ID, Einheiten, Preis, bezahlt, Startminute, Sollminute, Konditionen, Status, Revision und Referenzen. ID unabhängig von Angebot, Gegenstandsname und Uhr. |
| Fällig | Bei relevanter Abfrage aus Weltzeit und belegten Ausfällen projizieren. Beim nächsten bindenden Kontakt Ereignisse chronologisch auswerten. Nur bei abgeschlossener Arbeit `order.ready`, verwahrtes Teil verbrauchen und genau eine Ausgabe in Werkstattverwahrung erzeugen. Bei einem Stapel nur einmal die vereinbarte Stückzahl. |
| Abholen | Bekannter Abholort, gültige Gegenstelle, berechtigter Empfänger, tatsächliche Öffnung. `order.collected` und bestehender Objekttransfer in einer Buchung. Im Vorauszahlungsfall null Gold. Kein Erzeugen einer zweiten Ware über `bookPurchase`. |
| Danach | Endgültigen Beleg kompakt erhalten. Neue Offerte, neues Tagesbrett, Tod, Preisänderung und Abholung an zweiter Stelle können den geschlossenen Anspruch nicht reaktivieren. |

**Preiswahl für die Probe.** Produktpreis pro Einheit aus tatsächlichem Profil und Markt mal Stückzahl. GD3 rechnete höchstens 30 % des Gesamtpreises und höchstens den Materialwert an, für Lose auf volle Stückpreise abgerundet. Ein vorläufiges Vergleichsmodell, kein beschlossener Rabatt. Je Angebot Basis, Qualitätsstufe, Aufschlag, Materialanrechnung, Endbetrag, bereits gezahlt und Rest anzeigen. Geld in gültigen ganzen Einheiten. Bei abweichendem Preis, Menge, neuer Zeile oder anderem Muster neu vorlegen. `pricePositions` und die bestehenden Zustimmungsprüfungen benutzen. Verbindlichkeit erst mit aktiver Annahme von genau dieser Variante. Keine implizite Zustimmung durch „Was würde das kosten?“. Beim Wiederverkauf belegte Preisbasis mitführen, kein Selbstverkaufskreislauf.

## C3 · Späte Rückkehr und Ausfall

**Kein passives Werkstattsimulationssystem.** Zeit ist die Kampagnenuhr. Die 1440 Minuten aus GD3 sind ein Testwert. Eine bei 18:40 begonnene Arbeit kann morgen 18:40 fällig sein und erst beim nächsten Besuch abgeholt werden. Fertig um 19:00 bedeutet bei geschlossener Theke Abholung ab nächster echter Öffnung. Keine verdeckte Verpflichtung zum Schlafen in der Werkstatt. Reisen, Jagd, tatsächliche Rast und Praxis lassen dieselbe Uhr fortschreiten. Unterbrechung zählt nur bis zum Schnitt. Fälligkeit allein verteilt weder Geld noch Ausrüstung.

| Was geschah? | Vorschlag für die verbindliche Klausel |
|---|---|
| Nur geschlossen, verreist, vorübergehend unerreichbar | Bestehender Anspruch bleibt. Nächsten belegten Zugang oder zuständige Stelle zeigen. Keine Verlustfrist und kein zweiter Auftrag. |
| Belegter Tod oder dauerhafter Ausfall vor Fertigstellung | `order.interrupted` mit tatsächlicher Ereignisminute. Arbeit anhalten. Freiwillige, gleichwertige Übernahme beim erreichbaren Partner ohne zweite Zahlung oder Abwicklung über vereinbarte Verwahrstelle. |
| Ausfall nach Fertigstellung | Bereits zustehendes Stück samt Herkunft durch autorisierten Verwahrer übergeben. Weder Ersatzproduktion noch Erstattung zusätzlich. |
| Nicht mehr erfüllbare Arbeit | Vorher vereinbarte Rückgabe des vorhandenen Materials bzw. belegten Teilstücks und des nicht verdienten Preisanteils gegen Abschluss des Anspruchs. Keine automatische Rückzahlung allein durch Tod. |
| Ausfall und Termin in derselben Minute | Ereignisreihenfolge entscheidet. Wenn Fertigstellung bis dahin nicht eindeutig belegbar ist, Anspruch sichern und Ausfall klären. Keine zwei Ausgänge. |

Für den Einstieg nur Anbieter mit **vorab bestimmter** örtlicher Verwahrstelle und belegtem Zugang zulassen. Einem nicht schließbaren Privatversprechen keine Investition anvertrauen. Bei pauschaler Vorzahlung bis zum Fertigbeleg den gesamten Betrag als rückabwickelbar führen, solange es keine verbuchten Teilstufen gibt. Keine erfundenen Zwischenkosten. Bei Ausfall Entscheidung des Spielers, tatsächliche Herausgabe am Ort, Gegenbuchung über dieselbe Geldkette mit Quelltransaktion. `order.transferred` ersetzt Zuständigkeit am selben Auftrag, hält Restdauer und Profil fest, entzieht dem alten Hersteller jede Verfügung. `order.returned` ist terminal und schließt Fertigung und Abholung aus. Leistung und Ware bei der Abwicklung gegenseitig ausschließen. Wird auch die benannte Stelle unerreichbar, vor Annahme benannten institutionellen Nachfolger verwenden. Ohne gesicherte Kette keine neue Bestellung.

## Bedienung und Abnahme

`gear_view.js:gearComparison, compareEffects` und `items.js:equipmentComparison` zeigen echte Slotänderung, entfallende Boni, betroffene Handlungen und aktuellen statt theoretisch garantierten Nutzen. `gear.js:equipmentEvent, gearLimits, limitResources` und `native_actions.js:previewOutfit, OUTFIT_SLOTS` behalten die Anlegeprüfung. „Nur abholen“ immer separat möglich. „Abholen und anlegen“ nur mit passender ausdrücklicher Wahl und vollständig gültiger Kombination. Kein stiller Tausch, Auffüllen oder Entladen. Bei 19 von 20 Pfeilen und einem Zehnerlos „Einer passt, neun bleiben im Gepäck“. Abholen allein lädt keinen. Verbrauch und Bergung weiter über den Munitionspfad. D erhält Praxis nur für den tatsächlich eingesetzten Gegenstand, A wertet Kontakt zum Angriffszeitpunkt aus.

Atlas nennt bekannte Werkstatt, Abholzeit und aktuellen Auftrag. HUD und Freitext referenzieren denselben Datensatz und `tradeDraft`. Erzähler darf Aussehen, Preis und belegte Zusage wiedergeben. `world.js:applyWorld` akzeptiert kein Nachschieben eines abweichenden Stücks aus Prosa, keinen zweiten `service.granted`-Ersatz und keine unbestätigte Bepreisung. Save liest den eingefrorenen Zustand. Ältere Käufe bleiben Käufe. Keine Aufträge aus alten Gesprächsangeboten rekonstruieren. Reload, Revision und erneutes Generieren dürfen nur den erhaltenen Ereignisstand ergeben.

| Freigabepaket | Messbare Abnahme |
|---|---|
| C1 · Beratung | Ein berechtigtes Teil eröffnet mindestens eine verständliche Wahl bei den vorgesehenen Beispielmaterialien. Zwei Einsatzlagen mit verschiedener Wirkung zeigen. Null Preis-, Bestands- oder Würfeländerungen beim Durchsehen. Gefälschte Trophäe, illegales Muster, falscher Beruf, Auftragssache, Mischstapel und unzureichender Rang geprüft. |
| C2 + C3 · nur gemeinsam mit echtem Einsatz | Die zwölf Konfliktfälle mit Preiswechsel und Ablehnung erneut. Je einmal bei Tod vor, genau bei und nach Termin, Materialsplit, Doppelklick, ungedeckter Zahlung, Übernahme, Originalhersteller zurück, Reisehalt und Altangebot. Für jede angenommene Bestellung genau ein erreichbarer Endweg zur Leistung oder Abwicklung. Keine Doppelzahlung oder Duplikate. |
| Über Systeme | Jagd B → Stapel teilen → ein Teil verkaufen → anderes bestellen → Feldrast R mit Schnitt → neu laden → abholen → ausrüsten → Kampf → PP und Refold. Separat Kettenhemd und 19+10 Pfeile mit Bergung. Geldkette fehlerfrei, Eingangsmenge gleich frei plus verwahrt plus tatsächlich verbraucht/verkauft, Profil identisch, eine Ausgabe. |

**Offene Wahl C1.** A reine Varianten nach Material ohne Herkunft. B ein belegtes Material plus besondere, eng passende Auswahl und Herkunft für echte Trophäen. C die besten Effekte nur über seltene Trophäen anbieten. **B** lässt das Regal attraktiv, verlangt jedoch saubere Einzelidentitäten.

**Offene Wahl C2.** A wie im Labor Restzahlung bei Abholung mit dauerhaftem Anspruch und möglicher Geldlücke. B voller vereinbarter Betrag bei Bestellung mit ausdrücklicher Wahl zwischen gesicherter Abwicklung und gleichwertiger Übernahme bei Ausfall. C Teilzahlung mit einzeln verbuchten Arbeitsschritten. **B** passt zum bestehenden Handelsplan, bindet das Geld früher. Ohne zugesicherte Ausfalllösung nur C1 freigeben. Eigene Herstellung und Verzauberung bleiben spätere Entscheidungen.
