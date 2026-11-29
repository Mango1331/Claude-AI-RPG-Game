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


---

## 7. Unabhängiger GPT-Gegenreview (29.11.2026)

**Bewertung:** GO für die fachliche Vorbereitung der Bedienpakete, noch keine Implementierungsfreigabe. User20 läuft weiter auf .270 (`5ae062b9`). Die folgenden Präzisierungen haben bei Widersprüchen Vorrang vor den ursprünglichen Entwurfsaussagen. Das private Gesprächsprotokoll und private Bilder bleiben außerhalb des Repositories.

### 7.1 Bestätigt und korrigiert

| Aussage | Ergebnis / Fundstelle auf .270 |
|---|---|
| HUD, Gildenbrett, Kampf, Handel, Party, Rast und Bodenobjekte existieren | Bestätigt: `hud.js`, `action_composer.js`, `action_input.js`, `ui_trade.js`, `ui_party.js`. Take… erzeugt einen Freitextentwurf (hud.js Z. 226), keine typisierte TAKE-Buchung. |
| Bekannte Wege: maximal acht besuchte lokale Orte, im Dungeon letzter Raum | Bestätigt: `known_routes.js` Z. 7–14. Kein vollständiges Reiseangebot. |
| #go ohne Planner | Bestätigt: `runtime.js` Z. 921–925, bisher auf knownRoutes beschränkt. |
| HUD-Auswahl mit Rollenspiel ohne Planner, gemischter Modus mit Planner | Bestätigt: `runtime.js` Z. 904–909, 935–938; `planner.js` Z. 395. Auswahl und Revision sind am Spielerzug gebunden. Andere erforderliche Helfer (z. B. NPC-Zustimmung) entfallen dadurch nicht automatisch. |
| Reiseauswahl ist bereits typisiert / erzeugt nur Entwurf | Falsch für den Bestand: `action_input.js` Z. 82–92 enthält kein go; `action_composer.js` Z. 84–99 sendet #go unmittelbar. Rast, Party und bestimmte Bestätigungen senden ebenfalls direkt (Z. 121–125, 70–75, 145–151, 355–364). Entwurf vor Senden ist neue UX-Vorgabe, kein bestehender Zustand. |
| Alle Katalogorte sind erreichbare Ziele | Falsch: `catalog.js` Z. 89–151 begrenzt die Anzeige, `place_book.js` trennt Existenz/Bekanntheit/Anzeige/Erreichbarkeit. knownPlace schließt widerlegte Berichte aus. |
| Offener PULSE erzwingt immer einen Halt | Falsch als Aussage über die beobachtete Wirkung: Phase 1 zählt 7 von 16 offenen GO-Schritten am Ziel. `pulse.js` Z. 395 verlangt einen Halt, wenn das Ereignis passt; .181/.270-Fallback bleibt unverändert. Kein zusätzlicher Halt durch die UI. |
| Reisezeit ausschließlich aus Erzählung | Unvollständig: `world.js` Z. 2191–2196 setzt auch Mindestzeiten; `rules.json` enthält Obergrenzen, keine verbindlichen Entfernungen. |
| Partyverwaltung immer mit Modellaufruf | Falsch: `party_actions.js` unterscheidet Entscheidungen von Verwaltung. Einladung/Taktik können eine party_decision benötigen; diese Autonomie darf nicht durch Klick ersetzt werden. |
| Quick Replies ohne JS-API | Falsch: [ST global.d.ts mit QuickReplyApi](https://github.com/SillyTavern/SillyTavern/blob/release/public/global.d.ts); eigene revisionsgebundene Bedienfläche bleibt vorzuziehen. |
| Function Calling immer +1 Aufruf | Falsch: [offizielle API](https://docs.sillytavern.app/for-contributors/function-calling/) kennt auch stealth ohne Folgegeneration und Modellzüge ohne Toolcall. Für Avereth trotzdem unnötig. |
| ST 1.19.1 Sicherheitskorrektur | Bestätigt: [Release](https://github.com/SillyTavern/SillyTavern/releases/tag/1.19.1), [Advisory](https://github.com/SillyTavern/SillyTavern/security/advisories/GHSA-ggcp-mvjr-63cp). Betroffen bis 1.19.0. Separat zeitnah mit Mockprovider abnehmen; kein ungeprüfter Profilwechsel. |
| ST-Extension-/Popup-/Formatierungs-API, Hintergründe, Dynamic Audio, Expressions, Timelines | Grundsätzlich geeignete bzw. vorhandene ST-Funktionen, siehe §2 und §6. Konkrete Integration in Avereth, MessageFormatter statt display_text, Hintergrund-Sperre und Timelines-Kompatibilität sind nicht im Browser abgenommen. Keine Umstellung auf Verdacht. |
| Community-Tracker / allgemeine Überlegenheit von Avereth | Kein zweiter modellgeschriebener Zustand. RPG Companion ist eingestellt; genaue Aufruffrequenz anderer Tracker und ein Vergleich mit sämtlichen ST-Erweiterungen nicht ausreichend belegt. Nur Darstellungsideen übernehmen. |

Produktfundstellen: [eingefrorener .270-Code](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/5ae062b93819102ac056a87f4a4e15c6f1f6749c/avereth-engine/src). Keine eigene Ausführung von Browser-Smokes oder Providerproben im Gegenreview.

### 7.2 Fachentwurf UI-1: Wege & Ziele

- Eine gemeinsame, rein lesende Quelle für Zieloptionen (Arbeitstitel `travelOptions(state, content)`) auf dem bestehenden Ortsbuch. Katalog, routePlaces, bekannte exitsFrom, sectionStep/sectionExits, journeyReady, gespeicherte Reiseanker, bekannte Auftrags- und Intentziele sind Quellen, nicht automatisch Erlaubnisse. Kein neuer Ortszustand.
- Unterschied zwischen bekannt, angezeigt, erreichbar und zugänglich erhalten. Nur Spielerwissen, keine verborgenen Räume, Gegner oder widerlegten Berichte. Bekannte Ziele mit offenen Voraussetzungen ggf. deaktiviert mit bekanntem Grund; ein Ziel vor einem verschlossenen Tor bleibt möglich. Rangfolge und Suche/Mehr sind Darstellung, keine mechanische Begrenzung.
- #go für bekannte IDs und Reiseauswahl teilen die Zulässigkeitsregeln; nicht auf die ersten 6–8 sichtbaren Optionen begrenzen. Das native #go bleibt als Kontrollkanal. Freitext bleibt vollständig verfügbar, insbesondere für neue/mehrdeutige Orte und Suche.
- Gruppen: Unterwegs (Fortsetzen, Umkehren, Rückweg zum Abstecherhalt), Hier, Ausgänge, Weiter weg. Echte Fortsetzung nutzt journey.continue, wo diese vorhandene Mechanik zutrifft; sonst GO zum tatsächlichen Ziel. Keine automatische Questfortsetzung. Kein erfundener Rückweg.
- Reisetypen explizit unterscheiden: zum bekannten Ort/zum Tor, eintreten, hinaus, nächster erlaubter unbekannter Dungeonabschnitt. Insbesondere am Tor ist GO zur Wurzel nicht dasselbe wie Reise zum Tor; die vorhandene Handler-Semantik darf nicht versehentlich Eintritt autorisieren. Unbekannte Abschnitte über die vorhandene Abschnittsmechanik, keine vorab erzeugten IDs.
- Neuer typisierter go-Auswahltyp im vorhandenen action_input/Composer, mit stabiler ID, Revision, Ziel/Bewegungsart und optionaler bestehender stealth-manner. Vor Sendung erneut prüfen. Kein neuer Buchungspfad. Kein Parser-Sonderfall, der freie Eingaben umdeutet.
- Auswahl erzeugt Chip/Entwurf; erst ausdrückliches Senden löst einen Zug aus. Default für neue Reiseauswahl: hud_roleplay (Text ist Rollenspiel); hud_free wählbar. Letzteres nutzt den vorhandenen HOST HUD SELECTION-Bindingpfad. Exakte IDs und Bewegungsart erhalten; keine Doppel-GOs, keine stillen Ziel-/Eintrittswechsel, keine fehlenden Konditionen. Bestehende Planner-Fassung (G1) nicht allgemein optimieren. Falls eine kleine Binding-Anpassung nötig ist, separat begründen; kein neuer allgemeiner Prompt.
- Gebühr erst am tatsächlich erreichten Tor über den vorhandenen Angebots-/Zahlungspfad. Kein vorausbezahlter Eintritt bei Abreise. Party-Anzeige unterscheidet folgende, wartende und noch nicht zustimmende Begleiter. Keine neue Zustimmung durch UI. Leise Annäherung nutzt bestehende Detection bei tatsächlicher Ankunft; kein garantierter Stealth.
- PULSE-Neutralität: Auswahl, Vorschau, Öffnen/Schließen des Panels, Abbruch und ungültiger/veralteter Entwurf erzeugen keine Buchungen, Zeit, Würfe, Counts oder Providerrequests. Reguläre Reise läuft durch denselben Handler und dieselben Ausschlüsse/Regionen. Ein mögliches Fenster je Zug, deterministischer Wurf (Seed/Turn/Tag, pulse.js Z. 68–69), keine Prozentzahl oder Vorab-Ergebnisanzeige. Vergleich Freitext/Typed setzt denselben normalisierten autorisierten Befehlsumfang und Startzustand voraus. Ankunft bleibt bestätigt nach Narration (Kanon §2); Reisehalt .181/.269/.270 unverändert.
- Bei Kampf/pending encounter, Tod, Erstellungsphase, laufender Generation, unvollständigem Weltabgleich, ungültigem Fold oder ausstehendem Save keine unzulässige Reise. Historische Panels sind Ansicht, kein eigener aktiver Composer. ST-Swipes/Reload/Chatwechsel/Edit schützen alte gebuchte Züge.

### 7.3 HUD und weitere Bedienflächen

- Ein zentraler aktueller Aktionsbereich oberhalb der Texteingabe; Kampf hat Vorrang. Historisches HUD bleibt Anzeige des damaligen Zustands. Keine Doppelpanels; zunächst kompakte Einzeiler, maximal etwa 6–8 primäre Aktionen, weitere per Mehr/Suche; ein offenes Hauptpanel. Bekannte gesperrte Aktionen bei Bedarf mit Grund, nicht nur verstecken. Tastatur, Fokus, schmale Fenster, klare Labels statt Roh-IDs. Bestehende Bedienung nicht unnötig in einem Patch komplett umbauen.
- Zugkarte: **Spieler- und Antwortrecord gemeinsam** auswerten, nicht nur Antwortdelta. Vorher/nachher vergleichen und gebuchte Ursachen zuordnen: Ort, Zeit, HP/MP/STA, Münzen, Gegenstände, NPC-Anwesenheit, Aufträge, Hinweise. Pending/fehlgeschlagen/archivierte Revision von bestätigt unterscheiden. Technische Ablehnungen nur in Details; spielrelevante Refusal sichtbar. Keine zweite Zustandsbank, keine neuen Modellprompts.
- Aufträge: Ziel, Nachweis, Abgabe/Aufgabe (letztere bestätigen), Frist. Nur tatsächliche Engine-Reife und Zugang. Gildenbrett nach Rang filtern, angenommenen Auftrag zum Reisepanel führen.
- Inventar: Ausrüsten, vergleichen, benutzen, geben, ablegen, verkaufen; IDs/Mengen/Empfänger und vorhandene Besitz-/Handelsregeln, keine zusätzlichen Buchungswege. Umgebung: Take, untersuchen, öffnen, Hindernis überwinden nur soweit vorhandene Aktion eindeutig. Unklare Aktion als Freitextentwurf.
- NPCs/Party: ansprechen, Arbeit/Handel erfragen, einladen, Folgen/Warten, Zustand/Taktik/Ansprüche. Dialogentwürfe statt erzwungener NPC-Reaktion. Nur dem Spieler bekanntes Wissen, keine verborgenen Gedanken oder nicht beobachtete Positionen. Versprechen als beobachtete Fakten/Threads, nicht als garantierte Wahrheit.
- Rast: bis Morgen/Dämmerung über bestehende engine-time-/pause-Regeln; pauseSafety nur als bekannte qualitative Warnung. Kein separater Würfelbutton. Dungeon-Karte später rein aus bekannten Abschnitten/Verbindungen (SVG, keine versteckten Gegner, nur erkennbare unerkundete Wege). Skills/Attributpunkte und Lernwege über vorhandene Regeln, kein erneuter interaktiver Stat-Assign-Umbau ohne Bedarf.

### 7.4 Hintergrundbilder (separat, rein kosmetisch)

Zuordnung in vorgeschlagener Reihenfolge: exakter Ort → passender übergeordneter Ort → Dungeon (Tor/Innen getrennt) → bekannte Ortsfunktion (Gilde/Taverne/Laden) → Reisehalt/unterwegs → Ortsart/Siedlungsgröße → Standard. Elternbild darf nicht einen spezifischen Tor-/Innenwechsel verdecken; genaue Vorrangregel in der Abnahme prüfen. Reisehalte können seit .270 site sein und sind nicht automatisch Innenräume. Nachtvariante nur wenn vorhanden, sonst Tages-/Standardbild.

- Kanonische Lore-ID darf kampagnenübergreifend belegt werden, generierte Orts-ID zusätzlich mit Kampagnenidentität. Einstellungen/Dateien lokal; keine privaten Bilddateien, Zuordnungen oder Profilpfade im öffentlichen Repo. Kein Bild-Upload in Modellprompts.
- Nur aus bestätigtem aktivem Zustand aktualisieren, auch Chatwechsel/Reload/Swipe/Tag-Nacht-Wechsel; nicht aus Zielentwurf, nicht aus inaktiver Historie. Chat-Sperre und manuellen Hintergrundvorrang respektieren. Exakte vorhandene Asset-ID/Dateiname prüfen, nicht auf unscharfe /bg-Suche vertrauen. Fehlende Datei: sicherer Fallback oder keine Änderung. Keine Profiländerung außerhalb ausdrücklicher Nutzeraktion.
- Abnahme: Wechsel, Sperre, manuelle Auswahl, fehlende Datei, Kampagnenwechsel und gleicher Tag/Nacht-Zustand; kein zusätzlicher Providerrequest oder Spielevent.
- §5a Startliste bleibt Vorschlag. Keine TTS; Dynamic Audio zunächst zurückgestellt. Keine Bildgenerierung im Spielzug.

## 8. Entscheidungsvorlage und Vorbereitung parallel zu User20

> **Aktive Planung:** Paketzuschnitt, Reihenfolge und Abnahme aller UI-Pakete stehen seit dem 29.11.2026 im [UI-Masterplan](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) mit den Entscheidungen D1–D11. Die folgende Tabelle ist der Stand der Vorbereitung.
>
> **Folgearbeit UI-01:** Den Prototyp mit Designsystem, Layout A/B, Wege & Ziele, Zugkarte und Hintergrund, Screenshots im echten ST und die UI-0-Prüfung auf ST 1.19.1 enthält [AVERETH_UI01_DESIGNSYSTEM_UND_BEDIENKONZEPT.md](AVERETH_UI01_DESIGNSYSTEM_UND_BEDIENKONZEPT.md). Freigegeben ist damit nichts.

**Verbindlicher Rahmen:** .270 bleibt während User20 unverändert; Architektur A, Ankunftsregel/Kanon §2, PULSE und G1 bleiben wie beschlossen. Buttons für Mechanik erwünscht, Freitext für freies Rollenspiel verfügbar, Hintergrundbilder erwünscht, keine Sprachausgabe. Keine Zusatzpflichtaufrufe. Dieser Dokumentationscommit gibt keinen Patch frei.

| Paket | Vorgeschlagener Umfang | Reihenfolge / Status |
|---|---|---|
| UI-0 | ST 1.19.1 isoliert gegen unveränderte .270 abnehmen, Rendering/Speichern/Edit/Swipe, Sicherheitsupdate | unabhängig, zeitnah; erst gesonderte Freigabe, kein persönliches Profil anfassen |
| UI-1 | Wege & Ziele, typisierter GO, gemeinsamer Zielvalidator, Fortsetzung/Tor/Eintritt, optional Stealth, Eingabemodi | erstes fachliches Paket; Entwurf §7.2, Freigabe offen |
| UI-2 | Zugkarte aus beiden Records, zentraler Aktionsbereich/Entlastung | danach; rein Anzeige/UX, Umfang noch abstimmen |
| UI-3 | Aufträge/Gildenbrett, Inventar, Rasten, Umgebung | in kleine fachliche Pakete teilen |
| UI-4 | lokale Hintergrundzuordnung | unabhängig, kann vorgezogen werden; keine Bilder im Repo |
| UI-5 | Dungeon-Karte und Orientierung | später |
| UI-6 | Gesprächs-/Partyflächen, NPC-Tiefe | mit weiterem NPC-Ausbau koordinieren |

**Vor UI-1 zu entscheiden (GPT-Empfehlung, nicht bereits verbindlich):**
1. Entwurf plus bewusstes Senden für neue Reisebuttons; bestehende Bestätigungsbuttons im ersten Patch unverändert lassen, damit nicht alle UI-Pfade zugleich migriert werden. Systembefehle weiterhin bewusst direkt nutzbar.
2. Zielgruppen und kompakte Darstellung nach §7.2; keine künstliche Begrenzung des nativen #go auf sichtbare Liste. Separate Option für bekannte Blockade vs. tatsächlich nicht erreichbares Ziel.
3. hud_roleplay als Default nur der neuen Reiseauswahl; gemischter Modus optional. Keine allgemeine Umstellung von Kampf/Handel oder bestehender Nutzerpräferenz.
4. Tor erreichen, eintreten und Gebühr akzeptieren getrennt. Folgen/Warten nur anhand etablierter Partyentscheidung; Stealth optional.
5. Kein Host-Formatter-Wechsel und kein HUD-Gesamtredesign in UI-1. Entscheidung über Hintergrund-Manuellvorrang und Elternbild-Fallback in UI-4.
6. User20-Befunde zuerst in die Prioritäten einordnen; kein neuer Build allein wegen Dokumentvorbereitung.

**Abnahmeentwurf UI-1 (vor späterer Umsetzung gemeinsam festlegen):**
- Offline dieselben autorisierten Befehle mit gleicher Ausgangslage und Seed per Freitext-Mockplanner / #go / typisiertem GO: gleiche mechanische Events (abgesehen von Eingabemetadaten), gleiche PULSE-Entscheidung, kein Planner für hud_roleplay. hud_free mit Zusatzhandlung und Konditional am Ziel; Konflikt/Duplikat/Änderung der Auswahl ablehnen.
- Bekannt/berichtet/widerlegt, besuchte Orte, mehrere Städte, Wildnis, offener und geschlossener PULSE, Rückweg und Abstecher, unbekannter Abschnitt, Tor/Gebühr/geschlossene Passage, Party mit wartenden/folgenden Gefährten, Stealth, keine Teleportation.
- Wahl/Vorschau/Abbruch/ungültiger Entwurf: keine Spieländerung, kein Zusatzaufruf; doppelte Sendung, Chatwechsel, veralteter Entwurf, Edit/Swipe/Reload und Save-Barriere prüfen.
- Volle Node-Suite, historische und moderne Replays ohne unbegründete Abweichungen; isolierte ST-Smokes mit Mockprovider für reale UI, Auswahlbinding, native Speicherung und Revision. Keine natürlichen Providerproben ohne separate Freigabe.
- Spätere persönliche Messung: Nutzung der Reisebuttons vs. Freitext, tatsächlich vermiedene Planner-Aufrufe/Repairs, Wartezeit, räumliche Divergenzen sowie Bedienaufwand. Keine Erfolgsgarantie für Narrator/Extractor. Automatisierte reine Freitextserien profitieren nicht ohne angepassten Testtreiber.

**Nächster Schritt:** Entwurfs-/Abnahmematrix zu UI-1 mit Claude abstimmen; wenn nötig Zielquellen und Handler read-only präzisieren. Während des laufenden User20 keine Implementierung, keine neue Version, kein Branch/Profilwechsel und keine Providerkosten. Nach Nutzerentscheidung kann das begrenzte Paket unabhängig von späteren HUD-Ausbaustufen umgesetzt werden. Kein weiterer allgemeiner Architekturumbau.
