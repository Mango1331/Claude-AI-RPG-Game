# SillyTavern-UI und HUD: Reisen und weitere Bedienflächen (29.11.2026)

Grundlagen:
- Produktstand .270 ([5ae062b9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5ae062b93819102ac056a87f4a4e15c6f1f6749c)) und die offizielle SillyTavern-Doku.
- SillyTavern-Releases bis 1.19.1; unsere Smokes laufen auf 1.19.0 (`7e8663cd`).
- Community-Erweiterungen.

Diese Analyse ersetzt die gelöschte Craft-Notiz. Sie ist ein Entwurf ohne Produktänderung.

**Leitfrage:** Welche Eingaben kann der Spieler per Klick eindeutig machen, sodass Planner, Narrator und Extractor weniger raten müssen? Kanon, Architektur A und die Ankunftsregel bleiben dabei unverändert.

## Nutzerentscheidung (29.11.2026)

- **Buttons und HUD für Mechanik sind erwünscht**, solange sie nicht überfluten. Sie beseitigen den Spalt zwischen Formulierung und Engine.
- **Freitext bleibt frei für Rollenspiel und Immersion.** Kein Zwang zu Buttons; Freitext ohne Auswahl läuft weiter über den Planner.
- **Hintergrundbilder je Ort: ja.**
- **Sprachausgabe (TTS): nein.**

Daraus folgen diese Leitregeln für alle weiteren Flächen:
1. **Nur wo handlungsfähig.** Ein Button erscheint nur, wenn die Aktion hier und jetzt möglich ist. „Abgeben“ gibt es nur in der Halle bei bereitem Auftrag, im Kampf ersetzt das Kampfpanel alles andere.
2. **Zugeklappt mit Einzeiler.** Jede Gruppe zeigt eine Zusammenfassung; höchstens 6–8 Buttons sichtbar, der Rest unter „mehr“; immer nur ein Panel offen.
3. **Nichts doppelt.** Was das HUD zeigt, wiederholt das Panel nicht; das Panel zeigt Handlungen, das HUD Zustand.
4. **Nie automatisch senden.** Ein Klick legt einen Entwurf an (Chip); gesendet wird bewusst.
5. **Begleittext ist standardmäßig Rollenspiel** („Auswahl + Rollenspiel“): Die Auswahl ist die Handlung, der Text nur Farbe. „Text auch als Handlung“ bleibt wählbar.

## Kurzfassung

1. **Wir sind bei der Bedienung weiter als jede SillyTavern-Erweiterung.**
   - Vorhanden sind HUD, Gildenbrett, Kampfauswahl, Handel, Party, Rasten und „Bekannte Wege“.
   - Diese Eingaben laufen über eine geprüfte HUD-Auswahl (`action_input`) mit Revisionsschutz.
   - Community-Tracker wie RPG Companion lassen dagegen das Modell den Zustand schreiben, in der Antwort oder per Zusatzaufruf.
2. **Der größte Hebel ist ein Reisepanel „Wege & Ziele“.**
   - Es ersetzt „Bekannte Wege“, also nur besuchte Orte derselben Stadt und höchstens 8.
   - Angeboten werden alle Orte, die schon der Planner-Katalog kennt: Ausgänge, Stadt, Gildenhalle, bekannt durch Bericht, Auftrags- und Zielorte, laufende Reise, Rückweg, Dungeon.
   - Der Klick erzeugt einen exakten GO auf denselben Handler. PULSE, Zeit, Party, Tor und Gebühr, Abstecher und Reisehalt gelten unverändert.
   - Im Modus „Auswahl + Rollenspiel“ entfällt der Planner-Aufruf.
3. **Danach: eine Karte „Was hat sich geändert“ je Zug** sowie Aktionen für Aufträge, Inventar und Gespräch. Alles ist deterministisch aus gebuchten Ereignissen abgeleitet; es kommt kein Modellaufruf hinzu.
4. **Eingebaute SillyTavern-Funktionen sind für uns vor allem Atmosphäre:**
   - Hintergründe per Ort sind gewünscht; Ambient-Ton über Dynamic Audio wäre optional. Sprachausgabe ist abgelehnt.
   - Quick Replies, Function Calling, LLM-Ausdrücke und Community-Tracker sind nicht sinnvoll, weil sie Kosten, Doppelzustand oder Abhängigkeit bringen.

## 1. Was wir schon haben (.270)

| Fläche | Inhalt | Eingabeweg |
|---|---|---|
| HUD in der Antwort (`hud.js`, aufklappbar) | **Charakter:** Stufe, HP/MP/STA, Werte, Ausrüstung, Mitgeführtes, Münzen, Effekte, Passive, Skills mit Details.<br>**Welt:** Zeit, Ort, bekannte Gefahr und Population, Wetter, Dungeon-Ebene/-Zyklus, **Ausgänge nur im Dungeon**, Anwesende mit Wahrnehmung, Am Boden, Kampf, Aufträge, Ziele, Fristen, Hinweise hier, Spuren, Journal, „Known here“. Dazu die Party-Zeile. | Anzeige. „Take…“ erzeugt einen editierbaren Entwurf, nichts wird gesendet. |
| Gildenbrett-Karten | Aufträge mit Details | Button „Annehmen“ (`quest.accept`) |
| Kampf-HUD und Steuerung | Ziele, Skills mit Reichweite und Kosten, Haupt- und Nebenaktion, Richtung, Flucht, Ausweichen, Kapitulation, Verhandlung | HUD-Auswahl (`attack`, `skill`, `move`, `phase`, `flee`, `surrender` …) |
| Handel (`ui_trade.js`) | Sortiment erfragen, Gebot erfragen, Paketgebot, Kaufen/Verkaufen, Bestätigen | HUD-Auswahl (`trade.ask`/`trade.accept`) oder freier Entwurf |
| Party (`ui_party.js`) | Anwesende einladen, Taktik anfragen, Gefährten fragen | `#party …`; die Entscheidung trifft ein `party_decision`-Aufruf |
| Rasten | 30 min / 1 h / 2 h / eigene Dauer | `#rest` (nativ) |
| **Bekannte Wege** (`known_routes.js`) | höchstens 8 schon **besuchte** Orte **derselben Stadt**; im Dungeon nur der letzte Raum | `#go <id>`: der GO-Handler direkt, ohne Planner |
| Befehle | `#status #sheet #inventory #quests #journal #map #audit #log #help #equip #rest #party #go` | deterministischer Kontrollkanal |
| Zugpanel | UNDERSTOOD, ENGINE REFUSED, NOT ARRIVED | Anzeige |

**Zwei Eingabemodi gibt es schon** (`action_input`):
- **„Auswahl + Rollenspiel“** (`hud_roleplay`): Die Engine führt genau die Auswahl aus, der Text ist nur Farbe. Es gibt **keinen Planner-Aufruf**.
- **„Auswahl und Text gemeinsam“** (`hud_free`): Der Planner bekommt die Auswahl als `HOST HUD SELECTION` und bindet sie. Weitere Handlungen im Text plant er dazu.

Beide prüfen die Revision: „Die Welt hat sich seit der Auswahl geändert“. Die Auswahl ist am Spielerzug gespeichert, also swipe-fest.

## 2. Was SillyTavern selbst anbietet

| Angebot | Was es kann | Für uns | Kosten |
|---|---|---|---|
| Extension-API (`getContext`, Events, `chatMetadata`, Templates mit DOMPurify, `generate_interceptor`) | nutzen wir bereits | Basis von allem | – |
| **MessageFormatter** (neu in 1.19.0) | formt Nachrichteninhalt vor oder nach Regex/Markdown, vor DOMPurify | Möglicher sauberer Weg für Panels und Karten statt `display_text`; zu prüfen | – |
| Popup-API (`Popup`, `POPUP_TYPE`, eigene Buttons und Eingaben) und Toasts | modale Dialoge | Bestätigungen mit Bedingungen: Gebühr, Gefährten, leise gehen | – |
| Slash-Commands (`SlashCommandParser.addCommandObject`) | eigene Befehle, auch in STscript | Alias für `#go` usw. möglich, nicht nötig | – |
| Quick Replies und STscript (`/buttons`, `/popup`, `/input`) | Buttonleiste über der Eingabe; Steuerung nur per Slash-Command, **keine JS-API** | Unser Aktionsbereich kann mehr und ist revisionsgebunden. Nicht verwenden, nur ggf. als persönliche Abkürzung. | ohne `/gen` gratis |
| Function Calling (`registerFunctionTool`) | das Modell ruft Werkzeuge auf | Nicht verwenden: Jede Runde ist ein weiterer Modellaufruf; unser Planner und die Engine decken das ab. | +1 Aufruf je Runde |
| Character Expressions (Sprites) und Visual-Novel-Modus | Sprite je Gefühl. Klassifikation **lokal** (rund 100 MB Modell, gratis) oder per **Haupt-LLM** (Aufruf je Antwort). | Nur begrenzt sinnvoll: Sprites hängen an der ST-Figur, bei uns also an der Narrator-Karte, nicht an NPCs (Einschätzung) | lokal gratis, LLM kostet |
| **Hintergründe** (`/bg`, `/lockbg` je Chat) | Hintergrundbild wechseln | **Ja:** Ortsart → Hintergrund (Stadt, Gildenhalle, Taverne, Straße, Wald, Dungeon, Nacht). Rein deterministisch. Automatik pro Ort gibt es in ST nicht; die Erweiterung müsste es auslösen. | – |
| **Dynamic Audio** (installierbar) | Musik, **Ambient passend zum Hintergrund-Dateinamen** | **Ja:** folgt automatisch, wenn wir den Hintergrund setzen | – |
| **TTS** | kostenlose Anbieter: Edge, Kokoro (im Browser), Silero, System; Option „Only narrate quotes“ | **Abgelehnt** (Nutzerentscheidung 29.11.) | gratis bis Anbieterpreis |
| Bildgenerierung (`/sd`, `/imagine`) | Bilder | Nicht für den Spielfluss: Meist erzeugt erst das Haupt-LLM den Prompt, dazu kommt der Bildanbieter. | +1 Aufruf plus Bild |
| Timelines (offiziell, deterministisch) | Graph aus Chat, Zweigen und Swipes | Für Tester interessant; mit unserem Ereignisfold ungetestet | – |
| UI: Custom CSS, Themes, MovingUI | Layout | Unser Stylesheet reicht | – |

**Hinweis zu SillyTavern 1.19.1** (Patch vom 19. November):
- Er schließt eine Lücke, über die `<style>`-Blöcke in Nachrichten Skripte ausführen konnten.
- Unsere Smokes laufen noch auf 1.19.0.
- Vor einem Wechsel deines Profils sollten die Smokes auf 1.19.1 laufen. Dein Profil ändere ich nicht.

**Community-Erweiterungen:**
- **RPG Companion** ist eingestellt („DEPRECATED“) und steht unter AGPL. Er hat zwei Modi: Tracker-Block in der Hauptantwort oder ein zusätzlicher Aufruf je Update. Daten speichert er je Swipe.
- **kaldigo Tracker** und **Guided Generations** (Quick-Reply-Set, braucht LALib) arbeiten ebenfalls über Generationsaufrufe.
- Gemeinsames Muster: Seitenpanel mit Werten, Infobox (Zeit, Wetter, Ort), Anwesende mit Gedanken, Inventarlisten.
- Für Avereth sind sie **nicht parallel installieren**. Das ergäbe einen zweiten, vom Modell geschriebenen Zustand plus zusätzliche Prompt-Injektionen; der Narrator bekäme widersprüchliche Fakten. Übernehmen lässt sich nur die **Darstellungsidee** (Infobox, Anwesende), gespeist aus unseren Ereignissen.

## 3. Reisen: das Panel „Wege & Ziele“

### 3.1 Warum hier der Hebel liegt

**Planner-Fehler (Phase 1):**
- Der fehlende GO ist mit 12 von 27 Fehlern der häufigste Planner-Fehler.
- Im jüngsten Band betrifft er 4 der 6 Fehler.
- Dazu kommen „lokal statt Wechsel“ (User18 T36, Wächter in BRepeat04) und falsche Zielidentitäten.

**Bisheriger Klickweg:**
- Den Klickweg gibt es (`#go`), aber er ist eng: nur besuchte Orte derselben Stadt.
- Der Dungeon-Eingang, die Nachbarstadt, ein nur gehörter Ort und der Rückweg nach einem Abstecher fehlen.

**Was der Planner schon sieht:**
- Ein viel größeres Ortsangebot sieht er bereits: `catalogPlaces` (Eltern, Kinder, Geschwister, Stadt, Gildenhalle, Städte des Reichs, im Spiel entstandene Orte, Ausgänge, Orte vom Hörensagen), dazu `routePlaces` (besuchte Rückwege) und `journeyReady`.
- **Grundsatz:** Was der Planner als Ziel wählen darf, soll der Spieler auch anklicken können, aus derselben Funktion. `#go` prüft gegen genau diese Menge statt gegen `knownRoutes`.

### 3.2 So könnte es aussehen

Das Panel sitzt im Aktionsbereich über der Eingabe, wie heute „Rasten“ und „Bekannte Wege“:

```text
▾ Wege & Ziele                         Tag 2 · 17:40 (Abend) · Party: Dann, Sera (folgen)
  Unterwegs
   [▶ Weiter nach Mossback Warrens]   laufende Reise · Abstecher beendet
   [↩ Zurück zur Gabelung]            Rückweg
  Hier – Alderwatch, Marktplatz
   [Gildenhalle]      besucht         [Harguns Laden]  besucht
   [Ausrüster]        gehört (Schreiber) · nicht besucht
  Ausgänge (Dungeon: Old Crown Catacombs, Ebene 1)
   [Abschnitt 2]  bekannt     [Treppe nach oben → Kapelle]  Ausgang
  Weiter weg
   [Old Crown Catacombs]  Auftrag „Ebene 1 säubern“ · Tor: 2 Silber Eintritt ⚠
   [Ashbridge]            Stadt im Reich · zuletzt ca. 3 h 20 min
  Optionen: (·) mit Rollenspieltext  ( ) Text auch als Handlung  [ ] leise gehen
```

**Ein Klick legt nur einen Entwurf an:** Ein Chip „Ziel: Old Crown Catacombs“ und optionaler Text im Eingabefeld, so wie heute Handel und Kampf. Gesendet wird erst mit „Aktion senden“. Bedingungen fragt vorher ein kleiner Dialog (Popup-API) ab:
- „2 Silber Eintritt zahlen?“;
- „Dann und Sera kommen mit“;
- „Leise?“

### 3.3 Herkunft jeder Zeile (keine neue Ortsarchitektur)

| Gruppe | Quelle im Code | Regel |
|---|---|---|
| Unterwegs | `journeyReady`, `scene.approaching`/`approaching_at` (.269), Reisehalt (.181/.270 `transit`) | „Weiter …“ = `journey.continue` bzw. GO zum Ziel; „Zurück …“ = GO zum Startort des Abstechers |
| Hier | `catalogPlaces` + `routePlaces` (Stadt, Kinder, Geschwister, besuchte Rückwege, Orte vom Hörensagen) | Ein widerlegter Bericht (`known: 'false'`) erscheint nie |
| Ausgänge | `exitsFrom` (nur bekannte, nie versteckte), Tor/Wurzel des Dungeons | Räume anderer Dungeons erscheinen nie; Gate-Regel wie im Handler |
| Weiter weg | Städte des Reichs, Dungeons (`nearDungeons`), Auftragsziele (`q.hunt.at`, `q.clear.dungeon`), Ziele (`intents`) | keine Orte einer dritten Stadt, die der Katalog nicht kennt |
| Hinweise | `gateCheck` (Gebühr, Gruppengröße, geschlossen), `following`/Party-Modus, Tageszeit, frühere Reisedauer aus `time.advanced` (Grund „travel“) vor dem Eintreffen | nur Bekanntes; keine Wahrscheinlichkeiten |

### 3.4 Was dabei zu bedenken ist

| Thema | Verhalten | Begründung |
|---|---|---|
| **PULSE** | Unverändert. Der Klick ist derselbe GO-Befehl; der Handler würfelt das eine Fenster des Zuges (`pulseBegin`/`pulseLeg`/`pulseFinish`) mit Region, Tageszeit und Zähler. **Keine Chance anzeigen.** Höchstens „über Land – unterwegs kann etwas geschehen“, wie es die THE-ROAD-Zeile dem Narrator ohnehin sagt. | Kein Meta-Wissen, kein Auswürfeln durch Zielwahl |
| **Reroll-Schutz** | Der Wurf hängt am Spielerzug: Swipe oder Neugenerieren würfelt nicht neu, gleiche Eingabe gibt denselben Wert (.269). Eine andere Auswahl ist ein anderer Zug, wie bei Freitext. | Kein neuer Exploit gegenüber heute |
| **Offenes Fenster unterwegs** | Die Narration hält an. Das Panel zeigt danach „Weiter nach …“ und „Umkehren“. Der Haltort folgt der Regel aus .270 (G2). | Unterbrechungen bleiben Narrationssache |
| **Ankunft** | Kanon §2 bleibt: Gebucht wird erst die bestätigte Ankunft. Der Klick macht nur das Ziel eindeutig (ID statt Wortlaut). | Architektur A |
| **Zeit** | Reisezeit kommt weiter aus der Narration, begrenzt (120 min lokal, 720 min unbekannter Ort, 7 Tage Reise). Anzeige nur „zuletzt ca. …“ aus der Historie, keine Zusage. | Keine erfundene Distanz |
| **Party** | Wer folgt, kommt mit; wer wartet, bleibt. Begleiter eines Geleitauftrags kommen über die Reiselast (`JOURNEY PACING`). Der Dialog zeigt „kommt mit“. Eine Zustimmungsfrage („Kommst du mit?“) bleibt Freitext oder Party-Panel. | Spielerhoheit, keine Zustimmung durch Klick |
| **Tor, Gebühr, Zugang** | Ein Tor mit Bedingungen wird Zwischenziel: zuerst das Tor, Eintritt erst mit ausdrücklicher Zustimmung (Dialog). Bekannte Blockaden ausgegraut mit Grund; unbekannte entscheidet der Handler wie heute. | Zustimmung nur ausdrücklich |
| **Dungeon** | Nur bekannte Ausgänge und das Tor. „Ins Unbekannte“ nur, wo die Topologie einen unerkundeten Weg kennt. Populationen werden erst bei bestätigter Ankunft aufgedeckt. | Dungeon-Slots und Schwellen bleiben |
| **Leise gehen** | Option „leise“ = GO mit Schleich-Art. Die Entdeckung prüft die Engine nach der Ankunft. | wie Freitext „I sneak …“ |
| **Gesperrte Lagen** | Kampf, angekündigter Angriff, Verhandlung, tot, Erzählung läuft: Panel gesperrt mit Grund (wie heute) | – |
| **Mehrteilige Absicht** | „Zum Markt und das Fell verkaufen“: Modus „Text auch als Handlung“. Der Planner bindet die Reise-Auswahl und plant den Verkauf dazu. Verkauf am Ziel bleibt ein Konditional der Ankunft. | vorhandener `hud_free`-Weg |
| **Gesprächsziel** | „Ich suche ihn“: Eine Person als Ziel ist kein Ort. Nur wenn ihr Aufenthalt bekannt ist (`knownRouteTarget` kann Bewohner auflösen), erscheint ihr Ort mit „dort: Madge“. | keine Ortsfindung durch Klick |
| **Swipe/Reload** | Die Auswahl hängt am Spielerzug (`action_input` + Hash). Text und Auswahl werden gegeneinander geprüft. | vorhanden |

### 3.5 Entlastung der drei Modellrollen

| Rolle | Heute bei Reisen | Mit „Wege & Ziele“ |
|---|---|---|
| **Planner** | muss aus „I visit …“, „walk up to …“, „in the morning I walk back …“ GO, Ziel und Art erraten (häufigster Fehler) | Bei „Auswahl + Rollenspiel“ **kein Aufruf**: eine Wartezeit und ein Fehlerweg weniger. Bei „Text als Handlung“ bindet er nur noch die Zusatzhandlungen. |
| **Narrator** | bekommt die GOES-/THE-ROAD-Zeilen; das Ziel ist oft `{new}`-Wortlaut | dieselben Zeilen mit Ziel-ID, Namen und Torbedingung; weniger Raum für erfundene Ziele |
| **Extractor** | muss die Ankunft dem gemeinten Ort zuordnen; `{new}`-Ziele führen zu Ortsduplikaten oder Ablehnungen | Ankunft am bekannten Ziel ist eindeutig (`expected.<seq>.arrived`). G2/G3 greifen wie in .270. |

**Grenzen:**
- Automatisierte Serien tippen Freitext; dort gibt es keinen Effekt.
- Orte, die erst die Narration erfindet (der Ausrüster „zwei Straßen weiter“), sind beim ersten Mal noch kein Ziel.
- Freitext bleibt immer möglich; das Panel ist ein Angebot, kein Zwang.

## 4. Weitere Bereiche

| # | Bereich | Vorschlag | Quelle | Entlastet | Aufwand |
|---|---|---|---|---|---|
| A | **Zugkarte „Was hat sich geändert“** | Unter jeder Antwort, aufklappbar: Ort, Zeit (+Minuten), Münzen, Gegenstände, wer kam und ging, Auftragsstatus, neue Hinweise, abgelehnte Meldungen mit Kurzgrund. Ergänzt das Zugpanel. | gebuchte Ereignisse der Antwort | Spieler und Reviews: Ursachen ohne `#audit` sichtbar | klein |
| B | **Aufträge** | Je aktivem Auftrag: [Zum Ziel] (→ Reisepanel), [Abgeben] (nur in der Halle und wenn bereit), [Aufgeben] mit Bestätigung. Fristen deutlich. | `quest.turn_in`/`quest.abandon`, Auftragsziele | Planner (Abgabe/Aufgabe eindeutig) | klein |
| C | **Inventar** | Mitgeführtes mit [Anlegen] [Benutzen] [Geben an …] [Ablegen]; Verkaufen führt in den Handel. Geben nur an Anwesende. | `#equip`, Auswahl `use`, Befehle `give`/`drop` | Planner (Objekt-ID statt Name), Extractor (kein Besitzraten) | mittel |
| D | **Anwesende und Gespräch** | Infobox im Stil der Community-Tracker, aber aus unseren Daten: Name, Rolle, Wahrnehmung, bekannte Fakten, offene Versprechen. Buttons erzeugen nur **Entwürfe** („Ich frage Madge nach …“) mit eindeutigem Szenen-Handle. | `present`, Fakten, Threads | Planner (Personenidentität), Narrator (Versprechen sichtbar) | mittel |
| E | **Rasten erweitern** | „bis zum Morgen“ und „bis Tagesanbruch“; Hinweis „unsicherer Ort“ aus `pauseSafety`, ohne Chance. Ob eine Rast am Reichs-Halt sinnvoll ist, wäre zu prüfen. | `#rest`, PULSE-Pause | Planner, PULSE-Pause bleibt | klein |
| F | **Dungeon-Karte** | `#map` als kleine Grafik der bekannten Abschnitte und Wege (SVG im Panel) mit anklickbaren Ausgängen; Unbekanntes bleibt verborgen | `mapText`/`exitsFrom` | Spieler-Orientierung, Reisepanel | mittel |
| G | **Hintergrund je Ort (gewünscht)** | Ortsart, Tags und Tageszeit → ST-Hintergrund (`/bg`). Ein Wechsel nur bei `scene.moved` oder einem Tageszeitwechsel, nur wenn die Datei existiert, und nie gegen eine Chat-Sperre (`/lockbg`). Die Bilder liefert ein optionales Paket, das du selbst installierst; die Engine ändert dein Profil nicht. Dynamic Audio könnte später folgen. | `scene.moved`, Ort-Tags, Tageszeit | – | klein, Bilder nötig |
| H | **Kampf** | Vorhanden und dicht. Höchstens die Wurfkarte (Code-Würfel) direkt im Zugpanel statt nur `#audit` | Kampfereignisse | – | klein |
| I | **Gildenbrett** | Vorhanden. Ergänzen: [Zum Ziel] auf angenommenen Karten (→ Reisepanel) | Auftragsziele | Planner | klein |

**Nicht vorgeschlagen:**
- Spielerwürfe per Button: Unsere Proben würfelt die Engine; ein Button wäre nur Kosmetik.
- Zusätzliche Generationsaufrufe für Anzeigen.
- Vom Modell befüllte Tracker.
- Function Calling.
- Bildgenerierung im Zug.

## 5. Vorschlag zur Reihenfolge

Nur nach Nutzerfreigabe. Vorher kommen der GPT-Review von .270 und der nächste Spieltest.

1. **Reisepanel „Wege & Ziele“.**
   - Eine Funktion `travelOptions(state, content)` aus `catalogPlaces`/`routePlaces`/`exitsFrom`/`journeyReady`/Aufträgen.
   - Eine HUD-Auswahl `go` (mit `leise`, Begleittext-Modus).
   - `#go` prüft gegen dieselbe Menge.
   - Abnahme:
     - jede angebotene Option läuft durch den GO-Handler ohne „unknown place“;
     - nie ein versteckter Ausgang, ein widerlegter Bericht oder ein Raum eines anderen Dungeons;
     - PULSE-Wurf identisch zu Freitext-GO desselben Ziels;
     - Swipe/Reload stabil;
     - Replays unverändert, weil reine Eingabefläche.
2. **Zugkarte „Was hat sich geändert“** (Idee A): reine Anzeige aus Ereignissen.
3. **Aufträge, Rasten, Gildenbrett** (B, E, I): kleine Anschlüsse an das Reisepanel.
4. Hintergrund je Ort (G): klein und unabhängig, kann auch früher kommen.
5. Später: Inventar (C), Gesprächsentwürfe (D), Dungeon-Karte (F).

**Messgröße für den Nutzen:** Im nächsten persönlichen Spieltest zählen,
- wie oft das Panel genutzt wird;
- wie viele Bewegungsabsichten noch als Freitext kommen;
- wie viele davon der Planner verfehlt (Vergleich: Phase-1-Klassen).

## 5a. Hintergrundbilder: eigene Bilder, Zuordnung, Startliste

**Bilder sind frei wählbar.**
- SillyTavern-Hintergründe sind gewöhnliche Bilddateien im Hintergrundordner deines ST-Profils (Upload über das Hintergrundmenü).
- Vorgegeben ist nichts. Am besten 16:9 (etwa 1920×1080), eher dunkel oder ruhig, damit der Text lesbar bleibt.

**Privat, aber nie ins Repository.**
- Das Repository ist öffentlich. Bilder gehören nur in den lokalen ST-Ordner, nie in `main` oder den Produktbranch.
- Die Engine kennt nur Dateinamen und eine Zuordnung.
- Am unkompliziertesten sind eigene KI-Bilder, eigene Fotos oder frei lizenzierte Bilder.

**Zuordnung (Vorschlag, rein kosmetisch, ohne Spielwirkung).** Die erste passende Stufe gewinnt:
1. **Eigenes Bild für genau diesen Ort.** Per HUD-Button „Bild für diesen Ort“, gespeichert lokal in den Erweiterungseinstellungen. Lore-Orte wie Alderwatch, die Gildenhalle oder die Old Crown Catacombs haben feste IDs; ihr Bild gilt dann in jeder Kampagne.
2. **Dungeon:** eigenes Bild je Dungeon, sonst „Dungeon allgemein“; Tor und Innen getrennt.
3. **Gildenhalle.**
4. **Ortsart:**
   - Großstadt, Stadt, Dorf (`settlementSize`);
   - Viertel/Straße (`district`);
   - Ort in der Stadt, Innenraum (`site`/`interior`);
   - Wildnis (`wilderness`);
   - unterwegs/Reisehalt (Reich).
5. **Standard.**

Zu jeder Stufe ist eine Nachtfassung möglich (`…_night`), gewählt nach der Tageszeit der Engine.

**Startliste (12 Bilder):**

| Datei | Wofür |
|---|---|
| `avereth_city_day` / `avereth_city_night` | Stadt |
| `avereth_village` | Dorf |
| `avereth_street` | Viertel, Gasse, Markt |
| `avereth_interior` | Laden, Taverne, Innenraum allgemein |
| `avereth_guildhall` | Gildenhalle |
| `avereth_road_day` / `avereth_road_night` | unterwegs, Reisehalt |
| `avereth_wild` | Wald, Wildnis |
| `avereth_dungeon_gate` | Dungeontor |
| `avereth_dungeon` | Dungeon innen |
| `avereth_default` | Rückfall |

Danach nach Lust eigene Bilder für Lieblingsorte ergänzen, zum Beispiel Mossback Warrens oder Harguns Laden.

## 6. Quellen

- SillyTavern-Doku:
  - [Extensions schreiben](https://docs.sillytavern.app/for-contributors/writing-extensions/)
  - [STscript und Quick Replies](https://docs.sillytavern.app/usage/st-script/)
  - [Function Calling](https://docs.sillytavern.app/for-contributors/function-calling/)
  - [Character Expressions](https://docs.sillytavern.app/extensions/expression-images/)
  - [TTS](https://docs.sillytavern.app/extensions/tts/)
  - [Dynamic Audio](https://docs.sillytavern.app/extensions/dynamic-audio/)
  - [Bildgenerierung](https://docs.sillytavern.app/extensions/stable-diffusion/)
  - [Extension-Index](https://docs.sillytavern.app/extensions/)
  - [Releases](https://github.com/SillyTavern/SillyTavern/releases)
- Community:
  - [RPG Companion](https://github.com/SpicyMarinara/rpg-companion-sillytavern)
  - [kaldigo Tracker](https://github.com/kaldigo/SillyTavern-Tracker)
  - [Guided Generations](https://github.com/Samueras/Guided-Generations)
  - [Timelines](https://github.com/SillyTavern/SillyTavern-Timelines)
  - [LALib](https://github.com/LenAnderson/SillyTavern-LALib)
- Avereth-Code (.270):
  - `src/hud.js`, `src/action_composer.js`, `src/action_input.js`, `src/ui_party.js`, `src/ui_trade.js`;
  - `src/v4/known_routes.js`, `src/v4/catalog.js` (`catalogPlaces`, `routePlaces`, `journeyReady`), `src/v4/commands.js` (GO-Handler), `src/v4/pulse.js`, `src/v4/runtime.js` (`#go`-Pfad, `hud_roleplay`/`hud_free`), `src/v4/planner.js` (`HOST HUD SELECTION`);
  - [Phase 1](AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md) und [.270](AVERETH_270_G2G3_SZENENAUTORITAET_ABNAHME.md).
