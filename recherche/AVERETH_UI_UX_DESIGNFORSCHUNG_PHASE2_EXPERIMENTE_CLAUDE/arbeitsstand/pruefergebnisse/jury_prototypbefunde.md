## 5. Experimente – auch die gescheiterten

Jedes Experiment lief isoliert im Ordner dieses Berichts, ohne Modellaufruf. „Gelungen“ heißt: Es funktioniert auf echten Daten und ist im Prototyp bedienbar. „Gescheitert“ heißt: Der Ansatz wurde verworfen oder eine Annahme war falsch.

### 5.1 Übersicht

| Nr. | Experiment | Ergebnis |
|---|---|---|
| X1 | Engine im Browser ohne SillyTavern | **gelungen** |
| X2 | Vorberechneter Entscheidungsbaum | **gescheitert**, durch X1 ersetzt |
| X3 | Freitext ohne Planer über den alten Textinterpreter | **gescheitert** |
| X4 | Aufzeichnung folgen oder echt neu buchen | **gelungen**, nach einer Korrektur |
| X5 | Kampfbühne auf Bändern mit Choreografie | **gelungen**, nach zwei Korrekturen |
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

**X5 – Kampfbühne (gelungen nach zwei Korrekturen).** Gegner stehen nach ihrem Band zu Alaric (Nahkampf, kurz, mittel, weit), Alaric links. Fähigkeit wählen → gültige Ziele leuchten (Engine-Prüfung) → Ziel anklicken → Vorschau mit Kosten und dem englischen Satz, den das HUD senden würde → Ausführen. Danach spielt die Bühne die gebuchten Records ab: Sprints, Zauberflug, Einschlag, Schadenszahlen, Balken, Fallen (Bilder 03–05). „Zug abspielen“ wiederholt ohne Buchung.
Gescheitert war zunächst zweierlei. Figuren im selben Band standen übereinander und waren nicht mehr klickbar. Und sprintende Gegner blieben an ihrer alten Stelle stehen. Jetzt gibt es einen Mindestabstand je Band und das Ziel der Bewegung aus dem Endzustand. **Lehre:** Ohne Abstände zwischen Gegnern (die Engine kennt im Solokampf keine) muss die Bühne Gleichstand im Band grafisch auflösen, ohne eine Reihenfolge zu behaupten.

**X6 – Flächenzauber (gelungen).** Arcane Wave lässt sich auf eine Figur oder auf ein Band zielen. Die getroffenen Gegner zeigt die Engine vorab (`validateActionSelection` → `preview.targets`), nicht die Oberfläche (Bild 06). In Runde 2 trifft die Welle auf das Nahkampfband alle vier Goblins.

**X7 – Niederlage und Sieg (gelungen).** Am Spielstand von Runde 2 führen Ausweichen, Fliehen und Zurückweichen zu Alarics Tod (der Spieler wählte damals die Welle) – der Prototyp zeigt „GEFALLEN“ mit Neustart (Bild 08). Flame Lance auf den Gallery Warden gewinnt wie in der Aufzeichnung den Bosskampf: Sieg, Stufe 7, Beute (Bild 07). Beides sind echte Buchungen der Engine, keine Inszenierung.

**X8 – Reisezeit als „Untergrenze“ (gescheitert).** Der Atlas zeigte zuerst „≥ 60 min Untergrenze“. Die unabhängige Prüfung (FP-02) ergab: Ein PULSE-Halt bucht die halbe Pauschale, und Alaric kommt nicht an. „Mindestens“ war also falsch. Jetzt steht dort „Reise · Pauschale 60 min“ mit dem Hinweis, dass es keine Distanz und keine Ankunftszeit ist. Ein guter Beleg dafür, dass schon eine Zahl auf einer Karte eine Behauptung ist.

**X9 – Atlas mit allen Wegen (gescheitert, vereinfacht).** Der erste Atlas zog von Alarics Standort Linien zu jedem erreichbaren Ziel. Das ergab ein Spinnennetz – genau das „spaghetti-maze“, das 80 Days beschreibt. Jetzt leuchten erreichbare Orte nur auf, und erst das gewählte Ziel bekommt einen Weg. Die Legende ist einklappbar (Bild 11). **Offen bleibt:** Ein radialer Baum wird trotz Kennzeichnung als Geografie gelesen. Für den Atlas ist ein klar schematisches Layout (Ebenen, Zoomstufen, Ortspfad) ehrlicher als ein „schöner“ Baum.

**X10 – Aufbruch über den Atlas (gelungen).** Klick auf ein Ziel, „Aufbrechen“, optional „ungesehen bleiben“. Wählt man das aufgezeichnete Ziel, folgt der Prototyp der Aufzeichnung bis nach Hollowbrook. Bei einem neuen Ziel bucht die Engine den Aufbruch (`turn.begun`, `cmd.interpreted`, `cmd.resolved`, `pulse.rolled`, `outcome.recorded`), aber **der Ort ändert sich nicht**: Die Ankunft bucht erst der Weltabgleich nach der Erzählung. Der Prototyp sagt das in der Phasenleiste und in einer Meldung (Bild 14). Das ist FP-03 im Kleinen.

**X11 – Dungeonkarte (gelungen).** Aus `dungeonMapModel`: Ebenen, Abschnitte, Notizen, und für Unerkundetes gestrichelte Stummel, die erst die Engine beim Betreten auswürfelt (Bild 13).

**X12 – Handel mit Mengenwahl (gelungen).** Im Gasthaus: nur das Zimmer, Menge 1 → „I buy 1 × room for the night from innkeeper, broad woman for 15 gold in total.“ → Münzen −15 (Bild 09). Die bedingte dritte Position lehnt die Engine ab. In der Gildenhalle lehnt sie die Fibel ab: „Gesamtpreis 80 gold übersteigt dein Guthaben.“ Jede Summe und jede Ablehnung kommt aus `tradeDraft`, nicht aus der Oberfläche.

**X13 – „Wo steht das?“ (gelungen).** Am Markt sind beide Gebote des Händlers nicht bindend („the bid does not bind“). Ein Klick markiert die Stelle in der Erzählung, auf die sich das Angebot stützt: „Thirty-seven gold for all of it …“ (Bild 10). So wird sichtbar, warum ein genannter Preis nicht kaufbar ist.
Dabei fiel ein **echter Befund** auf: In Nachricht 197 tippte der Spieler „deal … accept 39 gold“. Die Erzählung beschreibt den Verkauf, die Engine bucht „Verkauf nicht erfolgt“. Erzählung und Buchung widersprechen sich. Für FP-06 ist das die beste Illustration: Eine Oberfläche, die nur der Prosa glaubt, würde einen Verkauf anzeigen, den es nicht gibt.

**X14 – Systembefehle (gelungen).** Rast, Punkte verteilen, Anlegen, Ablegen, Benutzen laufen als `#rest`, `#assign`, `#equip`, `#unequip`, `#use`, `#drop` mit exakter Objekt-ID. Die Engine bucht ohne Erzählung und liefert ein Systemfenster zurück; der Prototyp legt es wie der Host als Panel-Nachricht ab. „Rast bis Tagesanbruch“ im Gastzimmer ergibt genau die Aufzeichnung: 790 Minuten, HP 23→100.

**X15 – Aufstiegszeremonie (gelungen, mit Lücke).** Freie Punkte mit + und − verteilen, Vorschau der abgeleiteten Werte live aus `deriveCharacter` (5 Punkte auf INT und WIL: MP +32, MDEF +1), dann `#assign int 3 wil 2` (Bild 15). **Lücke:** Die Zugkarte der Engine (`turnChanges`) zeigt nach `#assign` nichts. Eine Zeremonie hat danach kein gebuchtes „vorher → nachher“, das sie zeigen könnte. Kleiner Befund, Kandidat für später.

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
| **Erzählung aus** | Überraschend brauchbar für schnelles HUD-Spiel: Bühne und Zugkarte genügen. | als Option für Überflieger |

**X20 – 760 px (eingeschränkt).** Mit Reitern für Charakter, Szene und Seite funktioniert der Rahmen, aber die Bühne wird eng (Bild 27). Für deinen Bildschirm ist das nachrangig; als Rückfall reicht es.

**X21 – Eigene Medien (gelungen).** Über „Eigene Medien“ lässt sich ein lokaler Avereth-Medienordner wählen. Hintergrund, Musik und Ambient wählt dann die Medienlogik der Engine (`chooseBackground`, `audioChoice`, `trackFile`), dieselbe wie im Spiel. Ohne Ordner zeigen die Prototypen gezeichnete Platzhalter.

**X22 – Wissenslecks im eigenen Prototyp (gefunden und korrigiert).**
- `combatView` exportierte Stufe, Rang, Körperbau und Modell der Gegner; die Figurenwahl nutzte Körperbau und Modell. → entfernt; die Art kommt aus der Personenkarte; Verborgene und Gegner in voller Deckung erscheinen nicht.
- Das Personenbuch zeigte Berufe nach der laxen Regel. → jetzt die strenge Regel aus `hint_slot.js` (nur öffentlich oder Alaric bekannt).
- Das Inventar zeigte rohe Objekt-IDs. → „Stück 1/4“; die ID steht nur noch im Tooltip und im gesendeten Befehl.
- Ein Rest bleibt bewusst: Die Prototypen enthalten die vollständigen aufgezeichneten Chats, also auch Verborgenes und den rng-Seed. Für deine eigene Aufzeichnung ist das harmlos – SillyTavern hat denselben Chat im Browser. Angezeigt wird nur, was die Ansichtsmodelle freigeben.

**Historischer Befund am Rand:** In der Aufzeichnung stehen englische Aktionssätze mit deutschen Kartenbeschriftungen, etwa „I head for Weiter nach charcoal-burner's hut.“ (Nachrichten 21, 25, 85, 87, 91). .289 hat das bereits behoben (`action_text.js`, Kommentar „User30 .289 (B4, C30-10)“). Neue Prototypzüge erzeugen korrekte englische Sätze.
## 6. Bewertung der Prototypen

### 6.1 Was du ausprobieren kannst

`prototypen/index.html` öffnen (Doppelklick genügt). Von dort führen Kacheln zu 14 Spielständen. Alles läuft lokal, ohne Modellaufruf, ohne Speichern: Jeder Prototypzug lebt nur im Browser-Tab, Neuladen setzt zurück.

| Szene | Herkunft (Chat bis Nachricht) | Was sich dort lohnt |
|---|---|---|
| Gildenhalle | User30, bis Nachricht 13 | Brett lesen, Auftrag annehmen, Fibel kaufen wollen (wird abgelehnt), Atlas (M), Rast |
| Goblins in Sicht | User30, bis Nachricht 41 | „Kampf beginnen“, Fähigkeit 2, Goblin C anklicken, Enter – Choreografie ansehen |
| Kampf, Runde 2 | User30, bis Nachricht 43 | Arcane Wave aufs Nahkampfband (wie damals) oder Ausweichen (tödlich) |
| Stufe 4 | User30, bis Nachricht 47 | Aufstieg verteilen mit Live-Vorschau |
| Gasthaus | User30, bis Nachricht 59 | Nur das Zimmer kaufen statt Zimmer und Bad |
| Gastzimmer | User30, bis Nachricht 65 | Rast bis Tagesanbruch (folgt der Aufzeichnung) |
| Catacombs Teil 3 | User30, bis Nachricht 89 | Dungeonkarte, Unerkundetes |
| Gallery Warden | User30, bis Nachricht 95 | Bosskampf mit Sieg |
| Aufbruch | User30, bis Nachricht 107 | Atlas, Ziel wählen, Aufbrechen |
| Hart & Hide I/II | User30, bis Nachricht 193 bzw. 197 | Nicht bindende Gebote, „Wo steht das?“ |
| Endstand | User30, bis Nachricht 199 | Alle Bücher (C, I, J, P, Q) |
| Mit Gefährten | Engine-Fixture | Partydarstellung (in User30 gab es keine Gefährten) |
| Rang E: Klassenwahl | Engine-Fixture | Klassenwahl annehmen (User30 endete auf Stufe 13, Rang F) |
| Charaktererstellung | Engine-Erstellungsablauf | Klasse und zwei Startskills |

Tasten: 1–8 Aktionsleiste · Enter ausführen · Esc abbrechen · C I J P Q M für die Bücher und den Atlas · ⚙ Designschalter (Layout, Erzählform, Hintergrund, Animation, Dichte).

### 6.2 Bilder

| | |
|---|---|
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/01_szene_gildenhalle.jpg) **01** Szene: Rahmen, Bühne mit Hotspots, Erzählspalte, Aktionsleiste | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/02_szene_katakombe.jpg) **02** Dungeon: Kulisse, Ausgänge, Kartenzugang |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/03_kampf_zielwahl_vorschau.jpg) **03** Kampf: Fähigkeit gewählt, gültige Ziele, Engine-Prüfung, Satz fürs HUD | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/04_kampf_choreografie.jpg) **04** Choreografie aus gebuchten Records |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/05_kampf_zugergebnis.jpg) **05** Nach dem Zug: Kampfverlauf mit Rechenweg | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/06_kampf_flaechenvorschau.jpg) **06** Flächenzauber: Getroffene laut Engine |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/07_kampf_sieg.jpg) **07** Sieg mit Stufe und Beute | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/08_kampf_gefallen.jpg) **08** Niederlage |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/09_handel_gasthaus_menge.jpg) **09** Handel mit Mengenwahl | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/10_handel_markt_textbeleg.jpg) **10** Nicht bindendes Gebot, Textbeleg markiert |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/11_atlas_reich_ziel.jpg) **11** Atlas: Ziel gewählt, nur dieser Weg | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/13_atlas_dungeon.jpg) **13** Dungeonkarte |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/14_zug_phasen_reise.jpg) **14** Zugphasen: gebucht, Erzählung und Weltabgleich offen | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/15_aufstieg_zeremonie.jpg) **15** Aufstieg mit Live-Vorschau |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/16_klassenwahl.jpg) **16** Klassenwahl (Fixture) | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/17_rast.jpg) **17** Rast |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/20_buch_chronik.jpg) **20** Chronik | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/19_buch_inventar.jpg) **19** Inventar |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/23_variante_vn_untertitel.jpg) **23** Erzählbühne mit Untertiteln | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/24_variante_modus_kampf.jpg) **24** Modusbildschirm Kampf |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/25_variante_a_plus.jpg) **25** Layout A+ | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/28_charaktererstellung.jpg) **28** Charaktererstellung |

Alle 29 Aufnahmen liegen in `bilder/`.

### 6.3 Bewertung nach Bereichen

Das ist mein Urteil aus dem Bauen und Durchspielen, **kein Nutzertest**. Dein eigenes Urteil am eigenen Bildschirm zählt mehr.

| Bereich | Spielgefühl | Übersicht | Klarheit der Handlung | Klickaufwand | Korrektheit | Gesamturteil |
|---|---|---|---|---|---|---|
| **Kampfbühne** | hoch – erstmals ein sichtbarer Kampf | gut | sehr gut: gültige Ziele leuchten, Vorschau mit Kosten | 2–3 Klicks, Doppelklick 1 | Engine prüft jede Wahl | **überzeugend** |
| **Flächenzauber** | hoch | gut | sehr gut: Getroffene vorab | 3 Klicks | Engine-Vorschau | **überzeugend** |
| **Sieg/Niederlage** | hoch | gut | gut | 0 | gebucht | **überzeugend** |
| **Szene mit Hotspots** | mittel–hoch | gut | gut | 1 | Hotspots aus Engine-Optionen | **überzeugend, braucht Assets** |
| **Handel** | mittel | gut | sehr gut: Bindung sichtbar | 2–3 | `tradeDraft` | **überzeugend** |
| **Textbeleg** | niedrig (Werkzeug) | gut | sehr gut | 1 | Belegspannen der Engine | **überzeugend als Komfort** |
| **Aufstieg** | mittel | gut | gut | 5–10 | Vorschau aus Formeln | **gut, Zugkarte fehlt** |
| **Klassenwahl** | hoch | gut | gut | 1 | gebucht | **überzeugend** |
| **Rast** | mittel (Nachtfall-Animation) | gut | gut | 2 | Systembefehl | **gut** |
| **Atlas** | mittel | mittel | gut nach X9 | 2–3 | Ortswissen echt, Lage Demo | **brauchbar, Layout offen** |
| **Dungeonkarte** | mittel | gut | gut | 1 | `dungeonMapModel` | **gut** |
| **Bücher** | mittel | sehr gut | gut | 1 | Ansichtsmodelle | **gut** |
| **Chronik** | mittel–hoch | gut | gut | 1 | zugweise gefaltet | **gut, zu langsam** |
| **Zugphasen** | – | gut | sehr gut | 0 | ehrlich offen | **notwendig** |
| **Charaktererstellung** | mittel | gut | gut | 3–4 | echter Ablauf | **gut** |
| **Erzählung als Untertitel** | hoch kurz, niedrig lang | schlecht | schlecht | viele | – | **nur Kino-Modus** |

**Was mich am meisten überzeugt hat:** die Kampfbühne mit Engine-Prüfung. Zum ersten Mal sieht man, wo die Gegner stehen, wen man treffen kann und was es kostet – und trotzdem behauptet die Oberfläche nichts, was die Engine nicht gebucht hat.

**Was am wenigsten überzeugt hat:** der radiale Atlas. Er sieht nach Karte aus, ist aber keine. Hier ist die ehrlichere Form (Ortspfad, Ebenen, Liste mit Siegeln) wahrscheinlich die bessere.

**Was sich als unverzichtbar herausstellte:** die Phasenleiste. Ohne sie wirkt jede gebuchte, aber noch nicht erzählte Änderung wie ein Fehler.

### 6.4 Was echt ist und was Demo

| Element | Quelle |
|---|---|
| Werte, Balken, Münzen, Uhr, Ort | Engine: Faltung des Chats, `statusModel` |
| Personen, Rollen, Handlungen | Engine: `peopleModel` (strenge Rollenregel) |
| Kampf: Gegner, HP, Bänder, Fähigkeiten, Kosten, gültige Ziele, Flächenvorschau | Engine: `availableActions`, `validateActionSelection`, Kampfzustand gefiltert |
| Kampfverlauf, Schaden, Sieg, Tod | Engine: `outcome.recorded` |
| Handel: Positionen, Summen, Bindung, Ablehnungen | Engine: `tradeDraft`, `offerRows` |
| Wege, Ziele, Atlas-Ortswissen, Dungeonkarte | Engine: `travelOptions`, `knownPlace`, `dungeonMapModel` |
| Aufstiegsvorschau, Angebote, Klassenwahl | Engine: `deriveCharacter`, `growthModel`, `development.accept` |
| Systemfenster (Rast usw.) | Engine: Systembefehle |
| Englische Aktionssätze | Engine: `naturalText` |
| Erzählung und Weltabgleich bei gleicher Wahl | Aufzeichnung User30 |
| Erzählung und Weltabgleich bei anderer Wahl | **offen** (bräuchte Modell) |
| Bühnenbilder, Silhouetten, Effekte | **Demo** (ersetzbar durch eigene Medien) |
| Lage der Orte im Atlas | **Demo** (Engine kennt keine Koordinaten) |
| Party- und Rang-E-Szenen | **Fixture** aus den Engine-Testdaten |

### 6.5 Messwerte und Tests

- **Laden bis bedienbar:** 205–229 ms (4 Spielstände, Chromium).
- **Faltung:** 8–35 ms je Spielstand (13 bis 199 Nachrichten).
- **Bücher:** rund 260 ms; Chronik 520–615 ms.
- **Automatische Klickprüfung:** 18 Abläufe in Playwright (Kampfbeginn, Fläche, Tod, Boss, Handel, Markt, Aufstieg, Klassenwahl, zwei Rasten, zwei Atlasreisen, Dungeonkarte, Bücher, Auftrag, Varianten, 760 px, Erstellung). Alle bestanden, 0 Konsolenfehler.
- **Modellaufrufe:** 0. Der Prototyp ersetzt den Modellzugang durch eine Funktion, die jeden Aufruf ablehnt und protokolliert.

### 6.6 Was nicht gebaut wurde

- **Swipe, Edit, Neu laden, Revision:** Die Prototypen haben keinen Chatverlauf zum Bearbeiten. P6 ist nur zur Hälfte abgedeckt (Phasen und Vortippen ja).
- **Freitext:** braucht den Planer (X3).
- **Echte Sprites, Porträts, Klänge:** keine Assets vorhanden; Silhouetten sind Platzhalter.
- **Beute-Stapel, Mehrfachauswahl, Verkaufsfilter:** nur das Grundinventar.
- **Sitzungsrückkehr („Wo war ich?“):** nur als Idee.
- **Einbau in SillyTavern:** bewusst nicht. Der nächste technische Schritt wäre ein Rahmen-Experiment in der ST-Sandbox (Kapitel 7).
