# Was tatsächlich im Erzählzug ankommt

Maßstab ist der [Produktbaum .293](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c6940e92d779ca91fb9ed93b2af1813688634d8e/avereth-engine). Die Prüfung unterscheidet den bestätigten Zustand, seine Darstellung und den Text, den die Engine für den Erzähler bereitstellt. Ein Textbeleg beweist keine Befolgung durch ein Sprachmodell. Alle neuen Beispiele sind Entwürfe.

## 1 · Atlas und Bühne

[.292-Übernahme](../AVERETH_ATLAS/UEBERNAHME.md) · [Autorenbestand](../AVERETH_ATLAS/quelle/binden.py) · [Felder 3C](../AVERETH_WELTERWEITERUNG_PHASE_3C/gebiete) · [Datenabgleich und Archivprobe](labor/bestand.txt)

| Bestand | Was .293 tatsächlich nutzt | Fehlendes Bindeglied |
|---|---|---|
| Kontinent, fünf Mächte und zwei Randgebiete | Sieben feste Kartenbezüge. Öffentliche Übersicht, besuchsabhängige Landesblätter. Bühnenort, Ortswissen und bereisbare Ziele kommen aus der Kampagne. | Kein Vollverzeichnis im Erzählzug. Die beiden Randgebiete bleiben eigene Blätter ohne neuen Großmachtstatus. |
| 98 Landschaften, 392 Teilgebiete | Alle 392 nach ID, Namen, Habitattext und Typ im Produkt wiedergefunden. Geometrie, Gewässer und Wege sind kartografisch nutzbar. | `tools/atlas/bake.py` entfernt u. a. `life`, `risk` und `visibility`. `familie` kommt schon bei `binden.py` nicht als solches mit. Die Gefahr ist keine Kampftabelle. |
| 42 Städte, 65 Dörfer, 132 Viertel | `content/lore.json` enthält acht benannte Ortsdatensätze, drei Startstädte und fünf Herrschaftsorte. `seedPlaces` und tatsächliche Spielereignisse liefern den Ortsbestand. Ashbridge, Alderwatch, Glassmere, Asterhall und Blackgate haben bereits feste Eigenarten. Alltag nach Größe und Zeit sowie Ankunftsvarianten ergänzen den Ort. | Ein gezeichneter Stadtplan liefert weder Bewohner noch Erreichbarkeit. Ohne festen Abgleich kann der Erzähler weitere Siedlungen oder widersprüchliche Viertel vorschlagen. |
| 578 vorbereitete Anlaufstellen, 53 weitere `site`-Punkte | Teils Institution, Richtungszeichen, Wohnraum oder Schauplatz. 18 Schmiede-, 46 Gasthaus-, 28 Markt- und 12 Gildensymbole. | Symbol und Kurzbeschreibung reichen für einen Ortshinweis, die realen Betriebsbedingungen fehlen. Kein automatischer Warenbestand. |
| 33 D-, 26 R-, 30 H- und 39 F-Ziele | Drei ausgearbeitete Dungeonwurzeln in `lore.json`. Weitere echte Dungeons können aus gespielten Gegebenheiten etabliert werden. | Aus 33 Kartenzielen folgen weder 33 aktive Dungeons noch 30 sofort betretbare Restziele. Gleichnamigkeit, Rechtsstatus, Einlass, Tiefe und vorhandene Historie einzeln prüfen. |
| Organische Orte, Ziele und Reise | `atlas-model.js` und `world/projection.js` lesen den aktiven Stand. Eindeutige Namen im Elternbereich, Gildenrolle, Kartenbezug der Dungeonwurzel, sonst lokale Ergänzung oder gröbere Zuordnung. Bekannte Eskortenstrecke verlangt belegten Weg und bekannte Stationen. | Projektionsschlüssel wie `local-6` sind flüchtig. Sie dürfen nie den persistenten Ort identifizieren. Eine größere Landschaft ist kein Beweis für Aufenthalt in ihrem gefährlichsten Viertel. |
| Bühne IV Plus, Atelier, Handel | Sichtbare Figuren, Status, bekannte Handlungsoptionen, getragene Gegenstände, Kampfergebnis und Geschäft stammen aus den jeweiligen Produktmodellen. | Grafikstil, Figurenvariante, Regietempo, Zoom, Filter, gewählte Kartenansicht und Vorschaubilder erfordern keine Rückmeldung ans Modell. |

### Ein Weg durch den echten Spielstand

[U33, 83 Nachrichten und 654 Ereignisse](../../testrun_10b/user-20261215-024428-290/REVIEW.md). 14 Eingabegrenzen der .290-Kampagne mit .293 über `src/host.js → turnBlock` neu gefaltet, keine gemeldeten Fold-Fehler oder -Fehlschläge. Nullbasierter Index nach JSONL-Kopf, Begrüßung zählt mit. Keine neuen Modelltexte. Die Auswertung trennt den momentanen Ort vor Abschluss der Erzählung vom Ziel in der autorisierten Handlung.

| Index | Was die Engine schon weiß | Was die Grafik damit macht |
|---|---|---|
| 5 | Öffentlicher Weg vor Ashbridge | `dusk-04`, ausreichend genau für die Landschaft |
| 11 | Gildenhalle, Aufbruch zum alten Steinbruchweg, 60 min gebuchte Wegzeit, Wolf 1–1 am Ziel und Wildschwein 4–7 im Umland | Gilde `town.stadt_bild.at3`. Die Wegzeit stammt aus dem Reisemodell. |
| 13 | Steinbruchweg als tatsächlicher Ort im Umland | eigener lokaler Marker. Keine Koordinate für ein bestimmtes 3C-Habitat ableiten. |
| 25 → 27 → 29 | Halle → Tor von Mossback → Abschnitt 1 von Ebene 1 | Gildenmarker, dann zweimal derselbe Dungeoneingang. Innerer Stand über `living`. |
| 71 → 77 → 79 | Marktviertel → Betrieb mit Stoßzahn- und Fellschild → Schmiede | Viertel `town.stadt_bild.2`, dann `local-4` und `local-6`. `shopKind` erkennt `loot` und `smith`. |

**Wesentlicher Befund.** `src/context.js` liefert bereits WHERE, Bewegung und ggf. Zeit, Ankunftspersonen, Siedlungsleben, charakteristische Angaben bei passenden Gelegenheiten und im Freien ggf. `AREA LEVELS`. Außerhalb des Kampfes sammelt es Populationen am aktuellen Habitat, an autorisierten Zielen und in aktiven Jagdgebieten, derzeit die ersten sechs. Der Zielbezug funktioniert hier schon. Das scheitert erst bei fehlender Zuordnung oder wenn viele lokale Populationen den Zielhinweis verdrängen. Keine allgemeine Ziel-Lore per Kartenklick. Bei einem Halt unterwegs bleibt der Ankunftstext bedingt.

## 2 · Ein einziger Weg von der Karte in die Welt

**Empfehlung zur späteren Integration.** Aus der Autorenquelle beim Paketbau einen kompakten, versionierten Ortsindex ableiten. Die Engine braucht ID, Elternbezug, öffentliche Namen und Aliasse, Siedlungsbezug, Landschaft, erlaubte Kurzmerkmale und ggf. referenziertes Fachprofil. Keine WebP-Dateien, Pfade, Beispielstände, Bewohnerlisten oder fertigen Kampagnenobjekte. Laufzeit nach ID und nach normalisiertem Namen innerhalb des richtigen Elternbereichs. Die Ansicht darf auch nach geschlossenem Atlas funktionieren.

1. Zuerst aktive Orts-ID, bestätigte Historie und vorhandene feste Bindung prüfen. Danach einen eindeutigen Kandidaten aus Art, Elternort und Name oder freigegebenem Alias suchen. Bei Mehrdeutigkeit auf den gesicherten Elternort zurückfallen. Keine Koordinatenraten, kein Zusammenlegen aufgrund ähnlicher Ausstattung. Bindung nur am echten bestehenden Ortsereignis, im Altspiel bei gesicherter Identität additiv. Bei Widerspruch Altbestand bewahren und redaktionell prüfen.
2. Vier Fragen getrennt beantworten. **Existiert es?** aus Redaktion und bestätigtem Bestand. **Was gilt gerade?** aus Fold, Personen, Populationen und Instanzen. **Wer weiß was?** aus öffentlicher Übersicht, tatsächlicher Entdeckung, Zeugen und Gerüchten. **Was kann Alaric jetzt tun?** aus Reise-, Interaktions- und Angebotsprüfung. Ein Schild auf der Karte beantwortet nur die ersten Fragen teilweise.
3. Erste und zweite Ebene bleiben fest. Ein neues „Dorf hinter dem Berg“ zuerst im festen Bestand auflösen, sonst als unbestätigte Aussage behandeln. Lokaler Hof im bestehenden Gebiet, benannter Jagdplatz, Werkstatt und Person können auf 3/4 organisch entstehen. Ein alter organischer Steinbruchweg bleibt erhalten. Keine neue Stadt, kein neuer Atlasbezirk und keine Reise allein durch einen Extractor-Treffer.
4. Bei Annäherung nur wahrnehmbare Umgebung oder ausdrücklich bekanntes Ziel liefern. Beim tatsächlichen Eintritt die Ortsstimme aktualisieren. Bei `go after`, verweigerter Bewegung, Wegwahl, Halt oder Fremdführung bleibt der Unterschied zwischen Absicht und Ankunft bestehen. Keine Durchquerungspflicht aller Blätter. Ein neu etablierter Ort braucht weder separaten Kartenspeicher noch nachträgliche Migration alter Events.
5. Lesereihenfolge bei konkurrierenden Aussagen ist aktuelle Buchung und lebende Identität, belegte Kampagnengeschichte, redaktioneller Rahmen, dann freie lokale Farbe. Bei Konflikten mit Kanon oder Schutzregeln keine automatische Neudeutung. Wurde eine Werkstatt nachweislich zerstört, bleibt ihre Ruine an derselben Adresse.

## 3 · Der Schmied am Osttor

[Handelsübernahme](../AVERETH_HANDEL_291/UEBERNAHME.md). In .291–293 greifen mehrere Teile ineinander. `settlement.js` erkennt erreichbares Alltagsgewerbe und bevorzugt bereits etablierte Betriebe. Tagsüber wird gewöhnliches Gewerbe passender Größe ohne zusätzliches Suchspiel gefunden. `counter.js → shopKind` verlangt eine bekannte passende Rolle oder einen belegten Händler mit eindeutiger Spezialisierung. Wache, Lehrling, ausgeschiedener Händler oder widersprüchliche Rollen sind kein Inhaberbeweis. `counterQuotes` liest den Angebotsstand. `runtime.js → localTradePanel` vergleicht Buchungen, Richtung, Angebot und Summe. Wenn die lokale Abwicklung greift, gibt es keinen Erzähler im selben Vorgang. Ein offener PULSE-Anlass oder eine Sonderabrede kann den Gesprächsweg erforderlich machen.

**Pilot Flint & Bell**, Ashbridge, `town.stadt_bild.at9` unter `town.stadt_bild.4`, „Schmiedehof am Osttor“. So könnte es sich spielen.

- Ein bereits bekannter Betrieb hat Vorrang. Bei einer offenen Suche nach einem Schmied am Osttor darf der Erzähler bei plausibler Entdeckung Flint & Bell beschreiben. Aus der Werkstatt dringt der Rhythmus zweier verschieden schwerer Hämmer. Ein Lehrling stellt einen Korb Brückennägel neben die Tür. Ein guter Wiedererkennungspunkt, noch kein Preis.
- Bei eindeutiger Ortsbindung den bestehenden Deskriptor `trade:smith` bereitstellen. Erst ein belegter anwesender Verkäufer und die übliche Handelsprüfung eröffnen passende Lose. Der Lehrling kann den Meister holen. Ob er kommt, entscheidet die Szene. Der U33-Schmied mit gekreuztem Hammer und Zange bleibt eigenständig, solange ein tatsächlicher Identitätsbeleg fehlt.
- Ein Meister kann bekannt sein, obwohl sein Hof geschlossen ist. Ein Auftrag für ein individuelles Werkstück bleibt Gespräch. Eine bereits gekaufte Position ist verbraucht. Geld, Besitz, Herkunft und Angebotsrest sind maßgeblich. Eine knappe Rückschau nur bei Anschlussfrage oder sichtbarer Folge der Übergabe. Kein zweiter Bezahlvorgang in der Erzählung.
- Dasselbe Prinzip für Copper Kettle als Gasthaus oder White Ward als möglichen Behandlungsort. Bestehende bezahlte Unterkunft und Rast, Unterricht und Lernfortschritt, zugesagte und erhaltene Behandlung unterscheiden. Ein Name allein beweist weder Heilung noch Lehrbefugnis.

Regionale Färbung zuerst an bestehende Warenfamilien binden. Gerber in Ashbridge interessieren sich für Material, ein Werkhof im Dominion für passendes bestehendes Werkzeug, eine Werkstatt in Caelreth zeigt einen Fokus in regionaler Fassung. Keine stille Preisprämie für einen anderen Namen. ENT-486 mit gerundeten 75 % für Monsterressourcen und abgerundeten 50 % für gewöhnliche Waren und Ausrüstung, Mindestwert und Kaufpreisgrenze erhalten. Erneuerung ausverkaufter Standardlose nach 24 Spielstunden am selben Betrieb berücksichtigen. Keine Auffüllung durch Reinzoomen, Verkäuferwechsel im Text oder Teilverkauf.

## 4 · Heldenatelier im ausgelieferten Produkt

[Freigabe und tatsächliche ST-Abnahme](../AVERETH_WERKSTATT_CHARAKTER/UEBERNAHME.md) · [neue Offline-Probe](labor/atelier.mjs) · [Messprotokoll](labor/atelier.txt). Der bereits abgenommene Stand c6940e92 hat laut Release-Profil 5.128/5.128 bestanden, einschließlich der bereinigten Handels-Replays. Hier wurde das Release-Profil nicht neu ausgeführt. Eine bestandene Replay-Prüfung besagt noch nichts über die Übereinstimmung zweier verschiedener Leser eines Zustands.

`src/ui/stage/atelier/model.js` liest Status, Inventar und Entwicklung. `project` nutzt `previewOutfit`, `allocation` die Punkteprüfung. `app.js` delegiert Lernen, Entwicklung und weitere Handlungen an bestehende Bedienelemente. `history.js` verdichtet die aktiven Ereignisse für das Buch. Die Erzählung hat einen anderen Weg über `host.turnBlock`, `engine.turnContext` und `context.js`. Alle Proben auf dem mitgelieferten Produktkorpus `tests/ui/fixtures/scenarios.json.gz → s10_charakter`. Das ist eine reproduzierbare Prüfkampagne. Das unabhängige menschliche Spielarchiv für den Orts- und Handelsbefund ist U33.

| Auslöser | Gemessene Übermittlung | Schluss |
|---|---|---|
| Skillstein u45 | `skill.defined` und `skill.learned`. `ACTIVATES` und `NEW SKILL` benennen Rimed Aegis Ward, Herkunft und Effekt. | Quelle und neue Fähigkeit werden auseinandergehalten. Kein Lernen allein durch ein Bild oder den Besitz. |
| Ausrüstung im erzählten Zug u47 | `item.equipped`, getragener feiner E-Stab in der Statuszeile, `EQUIPS` mit MATK 10 → 20 | Guter Anlass für eine Reaktion in genau diesem Zug. |
| Skillentwicklung u83 | `skill.evolved`, Flame Lance → Ascendant Flame Lance, P5 erhalten. Aktionszeile und `EVOLVED SKILL` wiederholen die Entwicklung. | Altname ist Historie. Kein zweiter verfügbarer Spruch. Wiederholung auf Ersatz und Wirkung kürzbar. |
| Klassenentwicklung u85 und u87 | `class.evolved`. Spellweaver's Insight, MATK +8 und arkane MP-Kosten −8 %. u85 Aktionsbeleg und eigene Bestätigung, u87 Klassenname und aktives Merkmal weiterhin vorhanden. | Wirkung dauerhaft korrekt im untersuchten Block. Wahlangebot allein verleiht sie nicht. |
| Echte Atelierbestätigung auf Kopie am Ende | Mit `#outfit` zurück zum Starterstab und Rüstung abgelegt. Zwei `item.equipped` im selben Beleg, keine Änderung durch Anprobe. Nach JSON-Rundlauf exakt der vorgesehene Bestand. | Der nächste normale Block führt die aktuelle Kleidung und den Stab. Keine garantierte Rückschau auf den abgelegten Gegenstand. |
| Direkt danach `#assign` | Zwei `stat.assigned`, INT 46 → 48, VIT 25 → 26, maximale HP 285 → 290, maximale MP 472 → 488. | Zahlen stehen im Folgeblock. Eine dramatische Verwandlung aus drei verteilten Punkten wäre unbegründet. |
| Ruhige Szene und gezielte Nachfrage | „I wait.“ ohne vollständige Skillliste. Bei „I examine Ascendant Flame Lance.“ erscheinen Namen und P-Stufen einschließlich P5. | `pcLine` schaltet bei Erschaffung, Kampf, Kampfergebnis oder Benennung um. Kein fortlaufendes PP- oder Trainingsprotokoll. Passiva werden mit ihrer Wirkung gelesen, ein Waffenangriff separat vom erlernten Skill. |

**Proficiency im menschlichen Archiv.** Als separate Gegenprobe erschienen alle fünf PC-Zuwächse von U33 in den vier zugehörigen Kampfabschlussblöcken (Index 15, 33, 47, 59). Der Block 47 enthält sowohl Arcane Wave +18 PP als auch Basic Attack +18 PP. Der Text bittet ausdrücklich um höchstens beiläufige Erwähnung. Alle blieben auf P1. Die [letzten vier Zeilen des Protokolls](labor/bestand.txt) zeigen Buchung und übermittelten Ausschnitt.

Beide neuen Bestätigungen liefen über `prepareGenerationAsync` als lokale Panels ohne Modell, Zug oder Zeitfortschritt. Die Probe belegt das Falten, Entfernen der beiden jüngsten Befehle und die erneute Kontextbildung bei neutralem Folgeinput. Sie simuliert keine neue Antwort in ST. Insbesondere wäre es falsch, aus dem erzeugbaren Kontext eines Panels auf eine tatsächlich gesendete Nachricht zu schließen. Eine PC-Proficiency-Beförderung außerhalb der gemessenen Skillentwicklung wurde nicht eigens ausgelöst.

**Konkrete Abweichung, zuerst bearbeiten.** Derselbe Zustand zeigt im Atelier `Proven` und im Engine-Text `Guild Novice`. `guild.promoted` steht auf Nachrichtenindex 26. `atelierModel` nimmt `s.guild.membership.rank` bevorzugt, `pcLine` liest `truth(state,'pc','guild_rank')[0]`. Später einen gemeinsamen Leser mit Mitgliedschaft vor älterem Fakt und Rückfall für Altstände verwenden. Auch weitere aktuelle Faktenzeilen auf konkurrierenden Rang prüfen. Historisch korrektes „damals Novice“ und Kenntnis eines abwesenden NPC bleiben unangetastet. Regression vor und nach Beförderung, Rücknahme, Save/Reload und ohne Mitgliedschaft. Das ist ein Befund zur Anzeige und zum Narrator, keine Änderung der Questentwicklung.

**Was überhaupt noch fehlt.** Bei bestätigtem Wechsel im Panel kennt der nächste Erzähler den Endzustand, aber nicht verlässlich die Bedeutung des Wechsels. Wenn der Spieler beim ersten Erzählen daran anknüpft oder ein sichtbar relevantes Stück wechselt, aus den bereits gebuchten PC-Ereignissen seit der letzten tatsächlichen Storyantwort höchstens eine kurze Zeile ableiten. A → B → A ergibt nichts. Ablehnung, Vorschau, gescheiterte Transaktion, verlorener Swipe, Gegenstände eines Begleiters und reine PP-Zuwächse sind ausgeschlossen. Die vorhandene Bestätigung im selben Zug hat Vorrang. Ein bestätigter Wechsel berechtigt keinen Fremden, Klasse oder Zahlen zu erkennen. So könnte der private Engine-Hinweis beim Blick auf den Stab lauten.

> Since the last scene Alaric put away the ashwood staff and now carries his starter staff equipped. His robes are off. No new purchase.

Kein „bereits erzählt“-Flag speichern. Bei Edit, Swipe und Regenerate aus dem jeweiligen aktiven Ast zum Eingabezeitpunkt neu ableiten. Eine einfache Rückfrage nach einem Skill kann den betreffenden Effekt statt aller Skillbeschreibungen erhalten. Anzeige eines Effekts und Autorisierung zum Einsatz bleiben getrennt.

## 5 · Was bleibt von Ossen?

Am Ende der Prüfkampagne stehen 46 Erinnerungen bei Zug 42. Bei neutraler Eingabe bleibt der Tod des früheren Begleiters Ossen als harter Fakt erhalten. Die konkrete Vorratsfrage vor den Katakomben taucht bei passender Ansprache als Episode aus Zug 8 wieder auf, die Anmeldung für 20 Gold bei entsprechendem Anlass aus Zug 5. Frühere Spielerworte bleiben frühere Worte. Der Buchungsbeleg wird dadurch nicht ersetzt.

**Gegenprobe „How did Ossen die?“** Die Kampferinnerung aus Zug 39 nennt Ossen als gefallen im Kampf gegen den Ossuary Lord. Am Prüfpunkt steht der Tod fest, die Kampfzeile selbst fehlt im isolierten Engine-Text. Die letzten vier Züge werden als Chatverlauf vorausgesetzt. Erhöht man allein den Zugzähler um 5, 50 oder 500, holt derselbe Abruf die Zeile aus dem Gedächtnis. In allen vier Fällen erscheint zusätzlich noch ein offener Faden um die frühere Aufteilung der Arbeit. Der Tod schließt eine historische Verpflichtung nicht automatisch ab. Er verbietet eine aktuelle Verabredung mit dem Toten. Aus „im Kampf gegen“ folgt auch kein sicher belegter letzter Schlag.

Das ist eine kontrollierte Schwellenprobe ohne neue Erinnerungen, keine 500-Züge-Langzeitkampagne. `retrieveRelevant` berücksichtigt aktuell anwesende oder benannte Personen, Beziehung, Szene, Anfrage, Quellen und Relevanz, höchstens drei Spielerepisoden, anfänglich ein Viertel des Budgets mit Mindestwert. Danach entscheidet die Kontextpackung. Erstbegegnungen liegen auf Personenprofilen. Verdeckte Fakten werden nicht allgemein ausgerollt. Bei Gesprächsgedächtnis, Gerüchten, privaten Erinnerungen und NPC-Zeugen die jeweilige Quelle erhalten.

**Urteil.** Für konkrete Rückfragen und Zustandskontinuität trägt das bestehende Gedächtnis im Test. Schwachstellen sind veraltete offene Fäden und die Annahme eines intakten jüngsten Chatfensters. Bei gezielter Nachfrage zuerst den letzten belegten Wendepunkt mit derselben Person und passender Folge prüfen. Jüngste Episode nur übergehen, wenn die betreffende Nachricht tatsächlich im gesendeten Verlauf bleibt. Tote, Abwesende und erledigte Vorgänge vor der Formulierung des offenen Fadens abgleichen. Relevante Schuld ggf. als vergangene Zusage markieren, keine automatischen Erben. Im nächsten Test die Erinnerung unter konkurrierenden ähnlich benannten Personen, langem Abstand mit echten neuen Einträgen und abgeschnittenem Verlauf erneut prüfen.

**Kein zweiter Gedächtnisweg.** Persönliches Buch, Höhepunkte, Schatzbuch, Favoriten, Sternbild, Übungsbild, Sortierung und Vergleich bleiben lokale Lesarten. Wenn eine Information nur dort sichtbar ist, die fehlende ursprüngliche Buchung oder die Auswahl des bestehenden Gedächtnisses untersuchen. Niemals den gerenderten Buchtext, persönliche Markierungen oder die ganze Chronik in den Kontext kopieren.

Reproduktion aus diesem Ordner mit Node 24.22.1 wie in [Teil 1](01_KAMPF_UND_DUNGEONS.md).

```sh
node labor/atelier.mjs "$P" | diff -u labor/atelier.txt -
```

### Zusätzliche Lastprobe zum Abruf

[Messprogramm](labor/abruf.mjs) · [Messwerte](labor/abruf.csv). Die erste Schwellenprobe hält den Erinnerungsbestand konstant. In dieser zweiten Probe bleibt der synthetische Zugabstand konstant und der Bestand wächst. Auf einer Kopie wurden alte Alltagsäußerungen mit einem Preisbezug oder konkurrierende Nennungen von Ossens Schild ergänzt. Die Inhalte sind ausdrücklich keine gespielte Kampagne. Frage jeweils „How did Ossen die?“. Sechs Warmläufe, danach 30 Messungen je Fall mit Node 24.22.1, kein Browser, kein Fold im Messintervall, kein Promptversand. Gemessen wurde der vollständige `turnContext` auf dem vorbereiteten Zustand. Die Bytegröße erfasst nur das zusätzlich serialisierte Erinnerungsfeld.

| Zusätzliche Episoden | Zusatzbytes | Engine-Zeichen | Median | p95 |
|---|---:|---:|---:|---:|
| 0 | 0 | 9.349 | 3,45 ms | 4,69 ms |
| 100 Alltag | 30.580 | 9.349 | 4,93 ms | 7,27 ms |
| 1.000 Alltag | 307.780 | 9.349 | 14,47 ms | 34,59 ms |
| 1.000 mit Ossen | 317.780 | 9.347 | 13,66 ms | 69,64 ms |
| 3.000 Alltag | 926.776 | 10.388 | 34,17 ms | 41,32 ms |

In allen fünf Fällen blieben Status und wichtige Kampferinnerung im Text. Das begrenzte Textbudget schützt vor großen Zuwächsen im Prompt. Die lokale Arbeit steigt trotzdem. Die höheren Perzentile schwanken mit der Umgebung. Aus diesem Versuch folgt weder eine harte Leistungsgrenze noch eine Aussage über echte Jahre Spielzeit. Später gegen gewachsene Chatarchive mit mehr Personen, vielen Orten, abgeschlossenem Handel und langen Kämpfen messen. Kosten für Fold, Retrieval, World Info und tatsächliche Ausgabe getrennt erfassen.

**Konsequenz.** Regionale Konstanten außerhalb der Ereignisfolge einmal laden. Nur das aufgelöste Profil und tatsächlich veränderte Individuen benötigen Arbeit im Zug. Keine zusätzliche Chronikdurchsuchung. Erst bei messbarem Bedarf einen verwerfbaren Index für Orte und Beteiligte des bereits gefalteten Zustands nutzen. Bei geänderter Revision, geänderter Kampagne, neuem Inhaltsstand oder gewechselter Perspektive darf kein alter Treffer übernommen werden. Vergleich mit dem vollständigen Abruf auch bei Edit, Swipe, Neugenerierung und Rückkehr in einen anderen Chat.

```sh
node labor/abruf.mjs "$P"
```

Die letzten beiden Spalten sind Messwerte und werden bei einer Wiederholung abweichen.
