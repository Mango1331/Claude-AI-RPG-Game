## 5. Experimente – auch die gescheiterten

Jedes Experiment lief isoliert im Ordner dieses Berichts, ohne Modellaufruf. „Gelungen“ heißt: Es funktioniert auf echten Daten und ist im Prototyp bedienbar. „Gescheitert“ heißt: Der Ansatz wurde verworfen oder eine Annahme war falsch.

### 5.1 Übersicht

| Nr. | Experiment | Ergebnis |
|---|---|---|
| X1 | Engine im Browser ohne SillyTavern | **gelungen** |
| X2 | Vorberechneter Entscheidungsbaum | **gescheitert**, durch X1 ersetzt |
| X3 | Freitext ohne Planer über den alten Textinterpreter | **gescheitert** |
| X4 | Aufzeichnung folgen oder echt neu buchen | **gelungen**, nach einer Korrektur |
| X5 | Kampfbühne auf Bändern mit Choreografie | **gelungen**, nach drei Korrekturen |
| X6 | Flächenzauber mit Vorschau der Getroffenen | **gelungen** |
| X7 | Niederlage und Sieg als große Momente | **gelungen** |
| X8 | Reisezeit als „Untergrenze“ | **gescheitert**, Aussage korrigiert |
| X9 | Atlas mit allen Wegen gleichzeitig | **gescheitert**, vereinfacht |
| X10 | Aufbruch über den Atlas | **gelungen**, zeigt FP-03 |
| X11 | Dungeonkarte | **gelungen** |
| X12 | Handel mit Mengenwahl | **gelungen** |
| X13 | „Wo steht das?“ – Textbeleg in der Erzählung | **gelungen** |
| X14 | Systembefehle als Systemfenster | **gelungen** |
| X15 | Aufstiegszeremonie mit Vorschau | **gelungen**, mit Lücke |
| X16 | Klassenwahl als Schwelle | **gelungen** (Fixture) |
| X17 | Grafische Charaktererstellung | **gelungen**, Namensfeld korrigiert |
| X18 | Bücher und Chronik | **gelungen**, Chronik zu langsam |
| X19 | Fünf Präsentationsvarianten im Vergleich | **gemischt** |
| X20 | 760 px | **eingeschränkt brauchbar** |
| X21 | Eigene Medien laden | **gelungen** |
| X22 | Wissenslecks im eigenen Prototyp | **gefunden und korrigiert** |

### 5.2 Die Experimente im Einzelnen

**X1 – Engine im Browser (gelungen).** Die unveränderte Engine .289 samt Inhalten wird mit esbuild zu einem klassischen Skript gebündelt (1,8 MB) und läuft per Doppelklick aus dem Dateisystem. Dazu kommen 14 Spielstände aus User30 und den Fixtures (2,0 MB). Bis zur Bedienbarkeit vergehen rund 200–230 ms, die Faltung eines Spielstands mit 199 Nachrichten dauert 20–35 ms. Gebucht wird über genau den Pfad, den das HUD benutzt: `prepareGenerationAsync` mit einer `avereth_action_input`-Nachricht. **Bedeutung über den Prototyp hinaus:** Die Engine ist vom Host sauber genug getrennt, um ohne SillyTavern zu falten und zu buchen. Für einen späteren eigenen Client ist das eine gute Nachricht; Persistenz, Generierung und Revision fehlen dort natürlich.

**X2 – Vorberechneter Entscheidungsbaum (gescheitert).** Der erste Ansatz war, in Node für jede Szene die möglichen Züge vorzurechnen und als JSON auszuliefern. Das explodiert schon nach zwei Kampfrunden (vier Ziele × fünf Fähigkeiten × Bewegungen), und jeder Zweig braucht eine eigene Faltung. Verworfen zugunsten von X1, das beliebig viele Zweige live rechnet.

**X3 – Freitext ohne Planer (gescheitert).** Versuch, getippten Text direkt über den alten Textinterpreter (`playerTurn` aus `engine.js`) zu buchen. Die Ergebnisse wichen vom Produktpfad ab, weil Interceptor-Schritte und Revisionslogik fehlen. Ergebnis: Nur der HUD-Pfad ist produktgleich. **Freitext braucht im Spiel den Planer**, also einen Modellaufruf. Der Prototyp lässt deshalb als Freitext nur die aufgezeichnete Eingabe zu (Schaltfläche „⟳ aufgezeichnete Eingabe“) und sagt das offen.

**X4 – Aufzeichnung folgen oder neu buchen (gelungen nach Korrektur).** Wählst du dasselbe wie der Spieler damals, spielt der Prototyp die echte Erzählung und den echten Weltabgleich ab. Wählst du etwas anderes, bucht die Engine echt neu; Erzählung und Weltabgleich bleiben offen und sind so markiert. Der erste Vergleich war zu grob: „nur das Zimmer“ wurde als „Zimmer und Bad“ erkannt. Jetzt werden auch Positionen, Mengen und Heimlichkeit verglichen.

**X5 – Kampfbühne (gelungen nach drei Korrekturen).** Gegner stehen nach ihrem Band zu Alaric (Nahkampf, kurz, mittel, weit), Alaric links. Fähigkeit wählen → gültige Ziele leuchten (Engine-Prüfung) → Ziel anklicken → Vorschau mit Kosten und dem englischen Satz, den das HUD senden würde → Ausführen. Danach spielt die Bühne die gebuchten Records ab: Sprints, Zauberflug, Einschlag, Schadenszahlen, Balken, Fallen (Bilder 03–05). „Zug abspielen“ wiederholt ohne Buchung.
Gescheitert war zunächst zweierlei. Figuren im selben Band standen übereinander und waren nicht mehr klickbar. Und sprintende Gegner blieben an ihrer alten Stelle stehen. Danach gab es einen Mindestabstand je Band und das Ziel der Bewegung aus dem Endzustand. Die Jury hat in Bild 04 trotzdem noch überlappende Namensschilder gefunden („Goblin D / in B“, „mittelmittel“): Der Mindestabstand verteilte Gegner desselben Bands entlang der Distanzachse, und das liest sich als „näher“ oder „weiter“. Die dritte Korrektur staffelt Gleichstand jetzt in die Tiefe: eine vordere und eine hintere Reihe, die hintere kleiner und mit dem Namensschild oben; die Bandbeschriftung steht nur einmal je Band. Dieselbe Regel gilt jetzt auf der Ortsbühne: Ein Gegner mit gebuchtem Band steht dort nach diesem Band in der Tiefe. Vorher stand das Skelett auf LONG in Bild 02 groß im Vordergrund. **Lehre:** Die x-Achse ist Distanz und nichts anderes. Ohne Abstände zwischen Gegnern (die Engine kennt im Solokampf keine) muss die Bühne Gleichstand in der Tiefe auflösen, ohne eine Reihenfolge zu behaupten. *Nachtrag nach der Registersichtung:* Bei einer Party machte die Bühne jede Flucht still zum gemeinsamen Rückzug. Die Engine bietet beide getrennt an, und die Fluchtregel bleibt unverändert (ENT-372). Jetzt übernimmt die Bühne genau die gewählte Aktion. Außerdem rückten bei vier Goblins in einem Band die äußeren Figuren über die Grenze in die Nachbarzelle. Das zeigte eine Lage, die die Engine im Solokampf nicht kennt (ENT-307, ENT-455). Jetzt bleiben alle Figuren innerhalb ihrer Bandzelle. *Nachtrag nach der Gegenprüfung:* Die Bühne kannte nur eine Aktion je Zug. Kanon §5 erlaubt aber eine Haupt- und eine Nebenaktion in frei gewählter Reihenfolge, und das Produkt-HUD bietet dafür eine eigene Nebenaktionswahl (`action_composer.js`). Jetzt erscheint unter einem gewählten Angriff die Zeile „Nebenaktion: keine · Ausweichen · Näher gehen · Zurückweichen“ mit dem Schalter „zuerst/danach“. Die Bühne setzt daraus dieselbe Phase zusammen wie das HUD, und die Engine prüft sie als Ganzes. Die Klickprüfung bucht Angriff plus Ausweichen und findet beide Records in der gewählten Reihenfolge (Bild 03 zeigt die Zeile). Nicht gebaut sind Nebenaktions-Fähigkeiten und das eigene Schrittziel neben einem Flächenangriff.

**X6 – Flächenzauber (gelungen).** Arcane Wave lässt sich auf eine Figur oder auf ein Band zielen. Die getroffenen Gegner zeigt die Engine vorab (`validateActionSelection` → `preview.targets`), nicht die Oberfläche (Bild 06). In Runde 2 trifft die Welle auf das Nahkampfband alle vier Goblins.

**X7 – Niederlage und Sieg (gelungen).** Am Spielstand von Runde 2 führen Ausweichen, Fliehen und Zurückweichen zu Alarics Tod (der Spieler wählte damals die Welle) – der Prototyp zeigt „GEFALLEN“ mit Neustart (Bild 08). Flame Lance auf den Gallery Warden gewinnt wie in der Aufzeichnung den Bosskampf: Sieg, Stufe 7, Beute (Bild 07). Beides sind echte Buchungen der Engine, keine Inszenierung. *Nachtrag nach der Gegenprüfung:* Die Siegkarte verlangte zuerst einen Klick auf „Weiter“, bevor Szene, Handel oder Rast wieder bedienbar waren. Das ist eine Pflicht-Fortsetzung, die der Kanon ausschließt (§10). Jetzt kehrt die Szene sofort zurück. Das Ergebnis steht als Banner nur über der Bühnenfläche, fängt keine Klicks ab und verschwindet nach neun Sekunden; die Klickprüfung prüft das. Außerdem markierte die Zugleiste jeden Kämpfer außer Alaric als Gegner, im Partykampf also auch Gefährten. Sie folgt jetzt der Kampfseite der Engine. Diese zweite Korrektur ist nur im Code geprüft, denn keine Aufzeichnung enthält einen Partykampf.

**X8 – Reisezeit als „Untergrenze“ (gescheitert).** Der Atlas zeigte zuerst „≥ 60 min Untergrenze“. Die unabhängige Prüfung (FP-02) ergab: Ein PULSE-Halt bucht die halbe Pauschale, und Alaric kommt nicht an. „Mindestens“ war also falsch. Jetzt steht dort „Reise · Pauschale 60 min“ mit dem Hinweis, dass es keine Distanz und keine Ankunftszeit ist. Ein guter Beleg dafür, dass schon eine Zahl auf einer Karte eine Behauptung ist.

**X9 – Atlas mit allen Wegen (gescheitert, vereinfacht).** Der erste Atlas zog von Alarics Standort Linien zu jedem erreichbaren Ziel. Das ergab ein Spinnennetz – genau das „spaghetti-maze“, das 80 Days beschreibt. Jetzt leuchten erreichbare Orte nur auf, und erst das gewählte Ziel bekommt einen Weg. Die Legende ist einklappbar (Bild 11). **Offen bleibt:** Ein radialer Baum wird trotz Kennzeichnung als Geografie gelesen. Für den Atlas ist ein klar schematisches Layout (Ebenen, Zoomstufen, Ortspfad) ehrlicher als ein „schöner“ Baum.

**X10 – Aufbruch über den Atlas (gelungen).** Klick auf ein Ziel, „Aufbrechen“, optional „ungesehen bleiben“. Wählt man das aufgezeichnete Ziel, folgt der Prototyp der Aufzeichnung bis nach Hollowbrook. Bei einem neuen Ziel bucht die Engine den Aufbruch (`turn.begun`, `cmd.interpreted`, `cmd.resolved`, `pulse.rolled`, `outcome.recorded`), aber **der Ort ändert sich nicht**: Die Ankunft bucht erst der Weltabgleich nach der Erzählung. Der Prototyp sagt das in der Phasenleiste und in einer Meldung (Bild 14). Das ist FP-03 im Kleinen. *Nachtrag nach der Registersichtung:* Der Haken „ungesehen bleiben“ blieb nach dem Aufbruch gesetzt, und jeder weitere Aufbruch, auch über Hotspots und Layout A+, ging dann heimlich los. Das wäre Dauerschleichen, das ENT-39 ausschließt. Jetzt gilt der Haken wie im Produkt nur für den einen Aufbruch.

**X11 – Dungeonkarte (gelungen).** Aus `dungeonMapModel`: Ebenen, Abschnitte, Notizen, und für Unerkundetes gestrichelte Stummel, die erst die Engine beim Betreten auswürfelt (Bild 13).

**X12 – Handel mit Mengenwahl (gelungen).** Im Gasthaus: nur das Zimmer, Menge 1 → „I buy 1 × room for the night from innkeeper, broad woman for 15 gold in total.“ → Münzen −15 (Bild 09). Die bedingte dritte Position lehnt die Engine ab. In der Gildenhalle lehnt sie die Fibel ab: „Gesamtpreis 80 gold übersteigt dein Guthaben.“ Jede Summe und jede Ablehnung kommt aus `tradeDraft`, nicht aus der Oberfläche.

**X13 – „Wo steht das?“ (gelungen).** Am Markt sind beide Gebote des Händlers nicht bindend („the bid does not bind“). Ein Klick markiert die Stelle in der Erzählung, auf die sich das Angebot stützt: „Thirty-seven gold for all of it …“ (Bild 10). So wird sichtbar, warum ein genannter Preis nicht kaufbar ist.
Dabei fiel ein **echter Befund** auf: In Nachricht 197 tippte der Spieler „deal … accept 39 gold“. Die Erzählung beschreibt den Verkauf, die Engine bucht „Verkauf nicht erfolgt“. Erzählung und Buchung widersprechen sich. Für FP-06 ist das die beste Illustration: Eine Oberfläche, die nur der Prosa glaubt, würde einen Verkauf anzeigen, den es nicht gibt.

**X14 – Systembefehle (gelungen).** Rast, Punkte verteilen, Anlegen, Ablegen, Benutzen laufen als `#rest`, `#assign`, `#equip`, `#unequip`, `#use`, `#drop` mit exakter Objekt-ID. Die Engine bucht ohne Erzählung und liefert ein Systemfenster zurück; der Prototyp legt es wie der Host als Panel-Nachricht ab. „Rast bis Tagesanbruch“ im Gastzimmer ergibt genau die Aufzeichnung: 790 Minuten, HP 23→100. *Nachtrag nach der Faktenprüfung:* Meine Rastauswahl hatte eigene Dauern („4 Stunden“). Jetzt bietet sie dieselben Voreinstellungen wie das Produkt: 30 min, 1 h, 2 h, bis Tagesanbruch, bis zum Morgen. Bei einer Rast im Freien zeigte die Bühne außerdem ein flackerndes Feuer, obwohl kein Feuer gebucht war (ENT-388). Jetzt erscheint dort nur ein ruhiges Rastlicht.

**X15 – Aufstiegszeremonie (gelungen, mit Lücke).** Freie Punkte mit + und − verteilen, Vorschau der abgeleiteten Werte live aus `deriveCharacter` (5 Punkte auf INT und WIL: MP +32, MDEF +1), dann `#assign int 3 wil 2` (Bild 15). **Lücke:** Die Zugkarte der Engine (`turnChanges`) zeigt nach `#assign` nichts. Eine Zeremonie hat danach kein gebuchtes „vorher → nachher“, das sie zeigen könnte. Kleiner Befund, Kandidat für später. **Achtung, Entscheidungsbezug:** Diese Verteilfläche widerspricht ENT-40. Nach deinem User21-Feedback wurde die integrierte Verteilfläche in .277 entfernt; erhalten blieben nur `#assign`, Punktestand und Hinweis. Wieder eingeführt wird sie laut Register „nur nach ausdrücklicher Nutzerentscheidung“. Im Prototyp ist der Stepper deshalb nur ein Experiment: Er prüft, ob eine Zeremonie mit Live-Vorschau dein damaliges Urteil ändert. Wenn nicht, bleibt es bei `#assign` (Kapitel 8). *Nachtrag nach der Registersichtung:* Die Verteilfläche ließ sich auch im Kampf öffnen, obwohl die Engine dort nicht verteilt (ENT-356, ENT-357). Jetzt ist der Knopf im Kampf gesperrt und nennt den Grund. Der Code liest dafür `growthModel.calm`. In den aufgezeichneten Kämpfen gab es keine freien Punkte, deshalb ist das nur im Code geprüft, nicht im Ablauf gezeigt.

**X16 – Klassenwahl (gelungen mit Fixture).** In User30 gab es keine Klassenwahl, daher eine markierte Fixture. Annahme von „Spellweaver's Insight“ bucht `class.evolved` und `decision.closed` (Bild 16).

**X17 – Charaktererstellung (gelungen, korrigiert).** Klasse wählen, zwei von sechs Startskills wählen, Werte live aus dem echten Erstellungsablauf (Bild 28). Der erste Entwurf hatte ein Namensfeld mit dem Hinweis, den Namen übernehme die Engine aus dem Gespräch. **Das war falsch:** Der Name ist in `campaign_start.json` fest gesetzt (Alaric Red). Jetzt zeigt der Prototyp ihn fest an; eine Namenswahl wäre eine Kanonänderung.

**X18 – Bücher (gelungen, Chronik zu langsam).** Charakter, Inventar, Chronik, Personen, Aufträge öffnen in je rund 260 ms (Bilder 18–22). Die Chronik braucht 520–615 ms, weil sie jeden Zug einzeln faltet, um Wissen nicht zurückzuschreiben. Im Produkt liefert `projection.turns()` dasselbe ohne Neuberechnung.

**X19 – Präsentationsvarianten (gemischt).** Über den Designschalter (⚙) lassen sich Layout und Erzählform am selben Spielstand umstellen:

| Variante | Eindruck | Urteil |
|---|---|---|
| **Hybrid** (Rahmen + Bühne + Spalte) | Wirkt wie ein Spiel, alles in Reichweite. Die Erzählspalte nimmt der Bühne Fläche. | stärkste Grundform |
| **Erzählbühne mit Untertiteln** (Bild 23) | Visual-Novel-Gefühl, sehr filmisch. Bei 200–400 Wörtern aber zerhackt und klickintensiv. | nur als Kino-Modus |
| **Modusbildschirme** (Bild 24) | Im Kampf sehr stark: Bühne groß, nur das Nötige. Für Stadt und Handel zu karg. | stark für Kampf |
| **Layout A+** (Bild 25) | Funktional, bekannt, wenig Spielgefühl. | Vergleichsmaßstab |
| **Erzählung als Buch** (Bild 26) | Schön zu lesen, aber die Bühne verschwindet. | für Chronik/Rückblick |
| **Erzählung aus** | Überraschend brauchbar für schnelles HUD-Spiel: Bühne und Zugkarte genügen. Aber Such-, Jagd- und Fährtenergebnisse stehen nur in der Prosa (ENT-446) und gehen hier verloren. | als Option für Überflieger, nur mit erstem Absatz |

**X20 – 760 px (eingeschränkt).** Mit Reitern für Charakter, Szene und Seite funktioniert der Rahmen, aber die Bühne wird eng (Bild 27). Als Rückfall für schmale Fenster reicht es.

**X21 – Eigene Medien (gelungen).** Über „Eigene Medien“ lässt sich ein lokaler Avereth-Medienordner wählen. Hintergrund, Musik und Ambient wählt dann die Medienlogik der Engine (`chooseBackground`, `audioChoice`, `trackFile`), dieselbe wie im Spiel. Ohne Ordner zeigen die Prototypen gezeichnete Platzhalter.

**X22 – Wissenslecks im eigenen Prototyp (gefunden und korrigiert).**
- `combatView` exportierte Stufe, Rang, Körperbau und Modell der Gegner; die Figurenwahl nutzte Körperbau und Modell. → entfernt; die Art kommt aus der Personenkarte; Verborgene und Gegner in voller Deckung erscheinen nicht.
- Das Personenbuch zeigte Berufe nach der laxen Regel. → jetzt die strenge Regel aus `hint_slot.js` (nur öffentlich oder Alaric bekannt).
- Das Inventar zeigte rohe Objekt-IDs. → „Stück 1/4“; die ID steht nur noch im Tooltip und im gesendeten Befehl.
- *Nachtrag nach der Gegenprüfung der Registersichtung:* Die strenge Rollenregel galt nur im Personenbuch. Szene, Figurenwahl und Handelsfenster übernahmen den Beruf ungefiltert aus `peopleModel`. → `views.mjs` setzt jetzt für alle Personen die strenge Regel, die Engine-Datei ist neu gebaut (ENT-144). In allen 14 Aufzeichnungen gibt es an keiner Nachricht einen Unterschied zwischen beiden Regeln; das Leck ist also bisher nur möglich, nicht beobachtet. Das gilt genauso für das Produkt (7.4).
- *Nach der dritten Gegenprüfung:* Bühne, Personenspalte und Kampfvorbereitung nahmen Personen ungefiltert aus `peopleModel`. Verborgene Gegner und Gegner in voller Deckung wären dort erschienen, nur die laufende Kampfbühne filterte sie. → `views.mjs` filtert jetzt überall `scene.concealed` und volle Deckung, auch in der Zugleiste. In den Aufzeichnungen war nur Alaric selbst je verborgen; das Leck war also möglich, aber nicht beobachtet. Das Produkt hat dieselbe Lücke (7.4).
- *Ebenfalls nach der dritten Gegenprüfung:* Die Kampfbühne kürzte jedes Engine-Label vor der ersten Klammer. Dort stehen aber Pflichthinweise: beim Return Stone „trägt nur Alaric“ (ENT-345), beim Sprint „ganzer Zug, zwei Bänder“, beim Ausweichen „−25 % Distanzschaden“. → Sie stehen jetzt als zweite Zeile am Knopf und in „Gewählt“. Die Flucht-Taste wählte im Partykampf den gemeinsamen Rückzug, weil die Engine ihn zuerst anbietet. → Sie wählt jetzt die Einzelflucht, und die Markierung folgt dem Engine-Schlüssel statt der Art. Das Inventar zeigt den Benutzen-Knopf und den Hinweis der Engine jetzt wie das HUD (sofort oder als erzählter Zug), und das Charakterbuch nennt Lernziele mit ihrem Label statt mit der internen ID.
- *Ebenfalls nach der Gegenprüfung:* Der Atlas markierte Gildenhallen mit einer Lilie (⚜), die Kulisse der Halle trug ein rotes und ein blaues Banner. ENT-278 legt das Gildenzeichen aber fest: Schwert und Stab gekreuzt hinter rundem Schild, Bronze auf Dunkelgrün. Atlas, Legende und Kulisse zeigen jetzt eine vereinfachte Form genau dieses Zeichens. Ein Platzhalter in fremder Wappenform hätte sich leicht festgesetzt.
- *Ebenfalls nach der Gegenprüfung:* Der Knopf „Einladen“ an einer Person hatte keine Wirkung. Jetzt sendet er wie das Produkt `#party invite <id>`. Die Engine verlangt dafür eine Entscheidung der Person durch das Modell (`party_decision`). Der Prototyp sagt das offen und bucht nichts, statt eine Antwort zu erfinden.
- *Ebenfalls nach der Gegenprüfung:* Das Handelsfenster zeigte rohe Objekt-IDs unter den Waren. → Die ID steht jetzt im Tooltip. Sichtbar wird sie nur, wenn zwei Zeilen gleich heißen und sonst nicht zu unterscheiden wären (Bilder 09–10 neu aufgenommen).
- *Nachtrag nach der Registersichtung:* Der Zielknopf an einem Auftrag erschien für jedes Auftragsziel, auch für einen Ort, den Alaric noch nicht kennt. → jetzt nur für bekannte Orte oder angebotene Wege, wie im Produkt (`hub.js`). Ein reservierter Fundort bleibt so verborgen (ENT-174, ENT-177, ENT-219).
- Ein Rest bleibt bewusst: Die Prototypen enthalten die vollständigen aufgezeichneten Chats, also auch Verborgenes und den rng-Seed. Für deine eigene Aufzeichnung ist das harmlos – SillyTavern hat denselben Chat im Browser. Angezeigt wird nur, was die Ansichtsmodelle freigeben.

**Historischer Befund am Rand:** In der Aufzeichnung stehen englische Aktionssätze mit deutschen Kartenbeschriftungen, etwa „I head for Weiter nach charcoal-burner's hut.“ (Nachrichten 21, 25, 85, 87, 91). .289 hat das bereits behoben (`action_text.js`, Kommentar „User30 .289 (B4, C30-10)“). Neue Prototypzüge erzeugen korrekte englische Sätze.
