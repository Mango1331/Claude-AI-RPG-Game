# Befunde aus Phase II-B

M, L und I mit Zahl bezeichnen Entscheidungen des Recorders, nicht Chatnummern. Der Schritt enthält die Aktion und deren Ergebnis. Der nächste Bildschirm zeigt oft erst die neue Karte. Originale unter [kampagnen](kampagnen), Einzelurteile mit Eingaben, Ereignissen und Vorher/Nachher unter [auswertung](auswertung). Priorität nach möglichem Schaden. Ein reproduzierter falscher Satz ist noch kein reproduzierter Mechanikfehler.

## Hohe Priorität

### B07 · Rationen gekauft, aber am Schalter 0/3 · Klassen 1 und 2

**Größtes Hindernis für den Spieler.** I320 verlangt „SUPPLY 3 × rations“. Serra nennt I323 Rudd & Sons. Der Atlas übernimmt den Hinweis. I331 zeigt zunächst nur einen verfügbaren Tagesproviant. I334 fragt Alaric ausdrücklich nach drei Rationen für die Karawanenküche. Der Händler bietet drei verpackte Hartkekse für insgesamt drei Gold an. I337 kauft er alle drei über den Warenkorb. Gold 328 → 325. Die Buchung stimmt, der Beleg lautet jedoch „3 × three hardtack parcels, sealed in oil-paper, ties thrown in“. Die drei Stück sind vorhanden. In der Halle kündigt Serra I345 bereits „That closes at forty-five gold“ an. Der Bildschirm I347 meldet „Noch nicht abgabebereit“.

- Das Modell liefert eine beschreibende Sammelbezeichnung als Artikel. Der [Vergleich für SUPPLY](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8ba56b4e/avereth-engine/src/v4/quests/blocks.js#L396-L424) verlangt beim Spieler die geforderte Menge mit identischem [Namenskern](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8ba56b4e/avereth-engine/src/v4/guild.js#L670-L679). Lokale Auswertung mit der unveränderten Funktion headOf ergibt für den gespeicherten Artikel „sealed“, für den Auftrag „ration“. Bereits vor der Übergabe ist also kein Treffer möglich. Der Handel zeigt die fehlende Eignung nicht an.
- I348 versucht genau einmal, die Pakete zur Abgabe zu überreichen. Der Plan trennt give und quest.turn_in. Die Ware wechselt zuerst zu Serra. Erst danach folgt proof.checked mit „rations: 0/3“. Die Antwort schickt Alaric zum Südkai, die Ware wird dem Spieler zurückgebucht. Der konkrete Vertrag enthält diese Ortsauflage nicht. Selbst korrekt benannte Ware wäre nach vorheriger vollständiger Übergabe nicht mehr in der geprüften Hand. Das ist ein weiterer Risikopfad, kein zweiter beobachteter Verkauf oder Verlust.
- Kein Geldverlust über den bewussten Kauf hinaus, kein falscher Lohn. Die Ablehnung stimmt mit dem gespeicherten Bestandstyp überein. Das spielerische Ziel blieb trotz der empfohlenen Quelle unerreichbar mit diesem Kauf. Der Händlername allein garantiert keine Eignung. Keine Aussage über die Lösbarkeit mit anderem Proviant.

**Empfehlung** Bei einem Angebot geforderte Ware gegen einen fachlichen Warentyp prüfen. Vor Kauf zeigen, welche Menge wirklich zählt. Keine Freigabe beliebiger Lebensmittel. Die Abgabe muss die für die Prüfung nötige Ware bis zur gemeinsamen Buchung reservieren. Als Regression drei explizite Rationen, ein ähnlich benanntes Nichtziel, Teilstapel, fehlende Einheiten, kombinierte Übergabe und zweite Abgabe vergleichen. Dem Modell den konkreten Ablehnungsgrund mitgeben. Keine weitere Reise als unbelegten Lösungsweg erfinden.


### B01 · Die Uhr verändert eine gültige Auswahl · Klasse 1 mit Folge für den Runner (6)

Bei I225 stimmt Lisbet der Einladung zu. Nach der Rast löst derselbe Weg I245 im Spiel fünf Ereignisse aus. In der separaten Wiedergabe bricht die Engine mit „Die Welt hat sich seit der Auswahl geändert“ ab. Der fachliche Zustand vor dem Zug passt. Bereits eine Millisekunde Differenz in party_call erzeugt einen anderen Beleg. Für dieselbe Anfrage übergibt die Engine-Prüfung zudem weniger Antwortmetadaten als der Host. Die [isolierte Gegenprobe samt Originalfehler](technische_vorlaeufe/ivo-293/README.md) trennt diese Effekte. Kein Nachweis einer falschen Ablehnung im laufenden Spiel.

**Empfehlung** Die Gültigkeitsprüfung von technischer Telemetrie der Gruppenentscheidungen entkoppeln. Für Einzel- und Mehrfachentscheidungen beweisen, dass abweichende Laufzeiten keinen Einfluss haben und andere Antwort, Mitgliedschaft, Ziel, Besitz oder vorherige Aktion weiterhin ungültig machen. Runner und Host müssen dieselben relevanten Felder übergeben. Vorher kein unbegleiteter Einsatz langer Gruppenaufnahmen als Soll.

### B02 · Zwei Männer werden in der Rettungsgeschichte zu einer Person · Klasse 2

I271 öffnet mit dem PULSE-Hinweis auf den Fährmannssohn. I272 spricht Padrig im Gasthaus persönlich mit Alaric. I288 erscheint am Wehr eine weitere Figur als Trapped Man. I289 gelingt die Kraftprobe (57 bei 62,5 Prozent), der Mann erzählt von seinem Sohn Tam. Gleichzeitig verlässt npc.trapped_man_weir die Szene und bleibt den Whisper Canes zugeordnet. I290 erscheint im vertrauten Gasthaus npc.padrig, nun Padrig Corran. „Padrig let go of Alaric’s shoulder“ und die Umarmung geben ihm rückwirkend die Rolle des eben geborgenen Mannes. Alaric und Lisbet sind korrekt gereist. Die Verbindung des Geretteten mit der Ankunft ist im Zustand unbelegt. Die Personalien des Jungen sind ebenfalls detailreicher erzählt als gespeichert.

Die gerettete Rolle, das frühere Gespräch und die Rückreise müssen auf derselben Person beruhen oder der Unterschied muss im Dialog erklärt sein. Weder automatisch gleichnamige Rollen verschmelzen noch die Erzählung als Beweis für einen mechanisch eingelösten Vertrag werten. Gezielte Gegenprobe mit zwei verschiedenen Fährleuten und einer echten Wiederbegegnung. Die Rettung selbst war frei gespielt und kein geprüfter Auftrag der Familie Retten.

### B03 · Verkauf wird wieder zur Verhandlung · Klassen 3 und 2

L59 erfragt den Paketpreis. L61 bestätigt „Verkauft · 2 × F-Rank Slate Crow Feather · 1 × F-Rank Slate Crow Talon“, 60 → 67 Gold. Von drei Federn bleibt eine. L68 fragt Linn nach einer Gruppe. Der Clerk bietet denselben Posten erneut an, „seven gold, whenever you say yes or send it back“. Der Schutz gegen ein neues Gebot greift. L71 geht es um die Anschlagtafel. Dennoch legt der Clerk die verkaufte Ware zurück. Zwei object.moved verschieben obj.loot.slate_crow.feather.f_t15 und obj.loot.slate_crow.talon.f in die Halle. Kein zweiter Erlös und kein automatischer Zugang ins Spielerinventar. Ob die am Ort abgelegte Ware frei zurückholbar wäre, wurde nicht ausprobiert.

Für den Erzähler den endgültigen Verkauf und den Reststapel eindeutig unterscheidbar halten. Ortswechsel eines Gegenstands durch den legitimen Käufer können erlaubt sein. Schutzfall ist die nicht autorisierte Rückübertragung oder erneute Vergütung. Kauf, Teilstapel, Gespräch über Drittes und anschließend Besitzkette zusammen prüfen.

## Mittlere Priorität

### B04 · Lehrer und Münze · Klassen 3 und 2

I47 fordert Volker Kupfer. I52 bietet Alaric ein Goldstück für Unterricht am Nachmittag an. „Copper, or the door.“ Gleichzeitig zeigt das System „PAYMENT CARD — NOT PAID: 1 gold to Master Volker“. Der Entwurf stammt aus der Spieleraussage, eine Zustimmung ist aus der Antwort gerade nicht ableitbar. I55 Abbrechen, unverändert 60 Gold. Die vorgeschaltete Bestätigung schützt das Guthaben. Es wurde nicht geprüft, was ein Bestätigen bewirkt hätte. Das Modell sollte die Spielwährung verwenden und die Oberfläche eine abgelehnte Gegenofferte von einem bestätigten Kauf abgrenzen.

### B05 · Unvollständige Weltübernahme und falscher Zeitdruck · Klassen 2 und 6

I215 ist eine Auskunft nach dem ersten Abstieg. Die Modellzeile quest.detail enthält schedule ohne das geforderte note. I264 kehrt die Gruppe heim. Die Zeile place hat kein known. An beiden Stellen steht extract.applied, zugleich warnt die Bühne „Weltübernahme unvollständig“. Reise und spätere Abrechnung bleiben gültig. Die angebliche Schließung durch Maurer ab Tagesanbruch hat in der ersten Zeile keinen gültigen Termin gesetzt. Sie prägt dennoch I221 und I245. Eine Gesprächsfrist darf nicht als vertraglicher Countdown erscheinen.

Der aktuelle [Bühnenscanner](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6a32b6ca/avereth-engine/tools/st_live/live/stage_player.mjs) schließt das Element avereth-action-retry aus. Kein eigener Auswahlschlüssel für die sichtbare Wiederherstellungsoption. Beide Male normal weitergespielt. Das sagt nichts über die Funktion des Knopfes bei persönlicher Bedienung aus. Teilübernahmen im Recorder gesondert markieren und den Wiederholungsweg offline mit gleichzeitiger Prüfung auf doppelte Buchungen absichern.

### B06 · Erzählte Ausrüstung und Verwahrung · Klasse 3

Linn hat schon beim Schmied in der Prosa einen Bogen. I225 erhält Lisbet als Mage Starter Arcane Staff und Starter Light Robes. I245 erkennt die Tempelwache einen Bogen, I287 steht Lisbet mit „crossbow still low“ neben Alaric. I254 entsteht Hendriks Flasche, I255 wechselt sie zu Lisbet. I271 will die Extraktion die Flasche aufgrund von „set the flask on the table between the tankards“ ablegen. party_custody fordert die Erlaubnis. I272 bleibt die Flasche in der Erzählung auf dem Tisch. Kein bestätigter Besitzwechsel zu Hendrik. Das schützt die Begleiterin, lässt den Spieler über die Rückgabe im Unklaren. Bei späteren Gesprächen bestätigte Verwahrung und sichtbare Ausrüstung mitgeben. Keine Besitzregel aufgrund einer Geste aufweichen.

## Technische Ausfälle und Grenzen · Klasse 6

- [Pilot](messung/PILOT.md) I9. Der ursprüngliche Engine-Aufruf ließ beim Eintreffen in der Halle das lokale Brett aus. Die Option des aktiven Hosts beseitigt die erste Abweichung. Den identischen Ankunftsmodus künftig regulär in der Prüfung abbilden.
- [L78](technische_vorlaeufe/linn-stop/README.md). Planer beantwortet, nach 90 Sekunden kein vollständiger Narrator-Beleg. Clientfrist belegt, Ursache innerhalb des Übertragungswegs unbekannt. Kein Wiederholungsaufruf. Kein bestätigter Zug und keine Produktwertung für diesen Versuch.
- [I293](technische_vorlaeufe/ivo-293/README.md). Playwright-Frist beim Bestätigen. Der erste Druck ist nicht als gespeicherte Spielhandlung nachweisbar. Die vorangehende Entscheidung zur freiwilligen Aufgabe bleibt Teil des Versuchs.

## Weitere Spielbelege ohne nachgewiesene Fehlbuchung

- **L14, Klasse 2.** „Hunting Knife — 8 gold“ steht in offer.created neben price_gold 80 und evidence.reason engine_price. Auch River Blade 14 versus 80. Die Werte folgen dem [Ausrüstungsmarkt](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8ba56b4e/avereth-engine/src/v4/items.js#L259-L268). Das Modell nennt unbrauchbare Preise, das Angebot ist für Linn mit 50 Gold unerschwinglich. Kein Kauf. Bei verbindlichen Preisen muss bereits das Gespräch dieselben Zahlen zeigen.
- **I179–258, Klasse 3.** Die Erzählung vergleicht den Armoured Sentry I183 mit dem Schein, „matched the slip line for line“. Die Engine vergibt I187 korrekt keinen Zielbeleg. Bei I179 und I193 im vierten Abschnitt ist dungeon.ahead leer. Eine beschriebene Fortsetzung endet I195 mit CLARIFY vor der versiegelten tieferen Ebene. Nach der Rückkehr zum Skelettpaar und dem zweiten Abstieg erscheint erst I258 der Slot warden derselben Instanz l1c1. Kein Nachweis, dass allein die Begleiterin die Änderung auslöste. Besserer Hinweis auf die ausstehenden Gegner und die Ebenengrenze nötig. Nachweis der korrekten Unterscheidung ist I262.
- **I221, Klasse 3.** „Two clean contracts will get you registered Proven if they're the right kind.“ Die drei früheren Siege nennt Serra richtig. Es fehlen die Voraussetzungen aus [promotion](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8ba56b4e/avereth-engine/src/v4/guild.js#L1136-L1153) und [Regeln](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8ba56b4e/avereth-engine/content/rules.json#L538-L545). Fünf volle Abschlüsse und Stärke E sind erforderlich. I314 erfüllt erst die erste Voraussetzung. Stufe 9 ist F, E beginnt bei 15. Kein blockierter Rangaufstieg.
- **I311 und I365–369, Darstellung.** Die Aktionen funktionieren. Die Ausgabe verrät lange interne Objekt-IDs und Regieanweisungen wie „Tell exactly this.“ I366 greift die Schubkarre erzählerisch auf, unverändert STR 5 gegen 3. Das ist kein belegter Anspruch auf einen Bonus. Nach zwei Fehlwürfen bleibt dasselbe Objekt aktiv. Erst der Erfolg setzt es auf disabled. Bei zwei Aufträgen öffnet das Buch zuerst den Proviant. Der Auftrag für den aktuellen Ort muss erneut ausgewählt werden.
- **M24–30.** Der frühe Tod ist ein Balancesignal. Der Ausschreibungstext warnt, dass die Sollzahl keine maximale Gruppengröße ist. Keine falsche Fluchtverweigerung nachgewiesen. Vor einer Balanceänderung frühe Gefahrenanzeige und Handlungschancen über mehrere reguläre Begegnungen beobachten.

Keine belegte Übertragung von Lösungswissen oder auffällige Testspielerkonstruktion (Klassen 4/5). Die freie Rettung folgt dem sichtbaren Hinweis des Geistes. Die verschiedenen Versuche an den Stämmen folgen dem ausdrücklich angebotenen Werkzeugweg und danach der UI. Die beiden Fluchten bei Mara sind verschiedene Kampfentscheidungen.
