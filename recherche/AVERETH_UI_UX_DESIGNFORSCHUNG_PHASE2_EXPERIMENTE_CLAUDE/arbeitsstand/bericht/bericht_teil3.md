## 3. Neue Recherche

Vier Stränge, jeweils mit externen Quellen und mit Gegenprüfung im Code von .289 und SillyTavern 1.19.1: Kampfbühne und Animation, Präsentation der Erzählung, Karte/Erstellung/Bücher, lokale Medien und Vollbild in ST. Insgesamt rund 270 Quellen; die wichtigsten stehen in Anhang 9.4. Hier nur, was die Gestaltung wirklich verändert.

### 3.1 Kampfbühne und Animation

**Avereths Animationsvokabular ist klein, vollständig gebucht – und kennt kein Verfehlen.** Jede Kampfaktion steht als Record in `enc.log` bzw. `outcome.recorded`: Runde, Akteur, Art (attack, skill, move, sprint, flee, hold, sidestep, item, surrender_offer), Ziel, Kosten mit Vorher/Nachher, Treffer mit `hp_before`, `hp_after`, `absorbed`, `crit`, `defeated`, Bewegungen mit Bandkette. Daraus folgt ein Dutzend Cue-Arten: Ausfall/Zauber, Projektil, Einschlag, Barriere, Resistenz, Deckung, Besiegt, Hinterhalt-Krit, Heilung, Bandwechsel, Sprint/Flucht, Halten, Kapitulation. **Eine „Verfehlt“- oder „Ausgewichen“-Animation darf es nicht geben, solange die Engine so etwas nicht bucht.**

Die Muster, die sich in der Recherche als richtig für Avereth erwiesen haben:

| Muster | Vorbild | Übertragung |
|---|---|---|
| **Endzustand zuerst (FLIP)** | Paul Lewis, „FLIP your animations“ | Der DOM zeigt sofort den gefalteten Endzustand; die Animation spielt nur rückwärts aus den Vorher-Werten hinein. Bricht sie ab oder wird übersprungen, stimmt die Anzeige trotzdem. |
| **Replay ohne Nebenwirkung** | Fowler, Event Sourcing; Nystrom, Engine/UI-Trennung | `foldChat` ist das Replay, der Abspieler das stumme Gateway. Animiert wird nur die Erstwiedergabe neuer Records; bei Laden, Swipe, Edit nur der Endzustand. |
| **Hit-Stop nach Wucht, gedeckelt** | Smash (Hitlag), Sakurai | Halte-Segment 50–160 ms nach `final/max_hp`. Gibt Gewicht ohne Assets. |
| **Shake sparsam** | Eiserloh (GDC 2016); Gegenvortrag „Don't Juice It“ | Nur der Bühnencontainer, höchstens 4–6 px, nur bei großem Schaden, Krit, Besiegt. |
| **Klarheit vor Spektakel** | Into the Breach (Justin Ma) | Vorschau nur aus Engine-Trockenläufen. Gegnerabsichten nur, wenn die Engine eine wahrnehmbare Absicht bucht; im Register heißt das: nur starke Angriffe ankündigen (KAMPF-04), keine Absicht in jedem Zug (ENT-19). |
| **Zielpfeil, Absichtssymbol** | Slay the Spire | Ein irreführendes Signal ist schlechter als keines. |
| **Reihen statt Raster** | Darkest Dungeon | Engster Verwandter der Bänder. Unterschied: Avereths Band ist ein Abstand **zu Alaric**, kein fester Platz. |
| **Puppenspiel statt Frame-Animation** | Battle Brothers | Gleiten, Zucken, Kippen genügt. Für ein Hobbyprojekt der realistische Weg. |
| **Bewegungsprofile** | MDN prefers-reduced-motion, WCAG 2.3.1 | Drei Profile: Voll, Ruhig, Aus. Höchstens drei Blitze pro Sekunde. Information nie nur in Bewegung. |

**Technik:** Web Animations API (`element.animate`, `finished`, `finish()`, `updatePlaybackRate`) als Rückgrat ohne Bibliothek; ein einziges Canvas für Partikel mit Leerlauf-Stopp; Spritesheets per CSS `steps()` erst, wenn Assets da sind. Freie Assets: Kenney (CC0, ohne Namensnennung), game-icons.net (CC BY 3.0), 0x72 und LPC für Pixel-Sprites.

**Zwei harte Befunde für die Oberfläche:**
- Ein **Kampf in einer einzigen Nachricht** ist nach dem Falten kein `s.encounter` mehr. Eine Bühne muss ihn aus den Zug-Events darstellen, wie es `combatSituation` für die Musik schon tut – sonst sieht sie die häufigsten Kämpfe nie.
- **Ziel-Eindeutigkeit ist getestet** (`hud10_target.test.js`): Bei genau einem Gegner darf die Wahl des Skills allein das Ziel setzen, bei zweien muss der Spieler sichtbar wählen. Das ist das Abnahmemuster für jede neue Kampfoberfläche. Der Prototyp verhält sich genau so.

### 3.2 Präsentation der Erzählung

**Heute gibt es keinen sichtbaren Stream.** In deinem Profil ist Streaming aus (ENT-256: „beschlossen, im Profil nicht aktiv“). In User30 liefen alle 208 Modellanfragen ohne Stream. Der erste Text erscheint deshalb mit der fertigen Erzählung, im Median rund 27 s nach dem Senden (86 Züge). Für jede Bühnenidee heißt das: Die Wartezeit ist heute lang und leer, und genau dort kann die Bühne gebuchte Ergebnisse zeigen. Würdest du Streaming einschalten, käme der Text ungefähr im Lesetempo: Stilles Lesen liegt bei etwa 240–260 Wörtern pro Minute (Brysbaert 2019, 190 Studien), der Anbieter lieferte in User23 umgerechnet 5–14 Wörter pro Sekunde (gemessen ohne Stream). Bremsen brächte also nichts. Eine Nutzerstudie mit 297 Teilnehmenden (arXiv 2504.20365) fand 600 Wörter/min am angenehmsten; rückwärts oder zufällig erscheinender Text schnitt deutlich schlechter ab. Die oft genannten „4–6 s bis zum ersten Token“ sind eine Hypothese aus dem .283-Bericht, nicht gemessen.

**SillyTavern-Smooth-Streaming verzögert die Pipeline** (nur relevant, wenn Streaming an ist). Laut Quelltext (`sse-stream.js`) wartet es 20 ms je Zeichen, 500 ms nach Satzende. Bei etwa 1.300 Zeichen ergibt das mindestens rund 37 s Anzeigedauer; der Weltabgleich beginnt bis zu rund 20 s später. Für Avereth sollte es aus bleiben; eine Diagnose könnte darauf hinweisen. (Rechnung aus dem Quelltext, nicht gemessen.)

**Untertitel taugen nicht für Prosa.** Untertitelnormen (BBC, Netflix) erlauben 2 Zeilen mit 38–42 Zeichen bei 15–20 Zeichen/s. 300 Wörter Prosa wären rund 22 Untertitel und 85–115 s fest getakteter Text. Mein Prototyp hat die Untertitel-Variante trotzdem gebaut (Bild 23) – und bestätigt das Ergebnis: Sie fühlt sich nach Visual Novel an, aber sie zerhackt die Erzählung.

Was stattdessen trägt:

| Form | Vorbild | Wofür in Avereth |
|---|---|---|
| **Lesespalte**, wächst nach unten, Farbe nur für Interaktives | Disco Elysium, Sunless Skies, Roadwarden | Standard. Die Mitte von Vision B ist im Kern eine solche Spalte. |
| **Zugblock „Marke → Ergebnis → Prosa“** | Hidden Door („Commit to outcomes before prose“) | Das gebuchte Ergebnis füllt die Wartezeit bis zur Erzählung (heute im Median rund 27 s). Avereth bucht ohnehin vor der Erzählung. |
| **Leseanker am Zuganfang** statt Mitscrollen | Game Accessibility Guidelines | Einmal zum Zuganfang rollen, dann nicht mehr nachziehen; „▼ weiter“-Pille. |
| **Bühnenseite (ADV), vom Spieler geblättert** | Ren'Py ADV | Nur als Kino-Modus für Kampf und große Szenen, nie Standard. |
| **Doppelseite (NVL)** | Ren'Py NVL, Pentiment | Chronik und Rückblick. |
| **Stichwort-Links** aus Spielerwissen | Tyranny „lore links“, Glint Words | Über den `MessageFormatter`-Hook von ST 1.19.1, nur in der Anzeige; `mes` und Prompt bleiben unverändert. |
| **Ehrliche Fassungsanzeige** | AI Dungeon (Retry-Zähler) | „Fassung 2/3 · gebuchtes Ergebnis unverändert“ beim Swipe. |

**Neue Idee mit großer Wirkung:** *Entwurf vormerken während des Weltabgleichs.* Die für den Überflieger spürbarste Wartezeit (Weltabgleich: in User30 im Median 15 s, bei Ankünften 17 s; in User20 23,5 s) wird zur Planungszeit. Senden bleibt gesperrt und manuell, mit Neuprüfung gegen `base_revision`. Braucht eine fachliche Freigabe der Sperrregel.

### 3.3 Karte, Erstellung und Bücher

**Karte.**
- **Topologisch, nicht geografisch.** Ernest Adams und die U-Bahn-Pläne: Wenn nur Verbindungen zählen, zeigt ein Netz sie klarer als eine Landkarte. Avereths Daten sind topologisch (Ortsbaum, bekannte Wege, Dungeonabschnitte). Eine gemalte Kulisse darunter wäre eine Weltaussage (Sunless Sea: „internally coherent“, nicht maßstäblich) und braucht eine Weltmodellentscheidung.
- **Wissen als Belohnung.** 80 Days hat anfangs alle Routen gezeigt – „simply wasn't fun“. Avereths `place.reported` mit Quelle (erzählt, Karte, Gerücht, schriftlich) ist genau das Gegenmodell. Jeder neue Ort kann ein kurzer Entdeckungsmoment mit Quellsiegel sein.
- **Die Karte als Reiseprotokoll.** Sorcery! (Ingold: „the single best design decision“). Eine Tintenspur der tatsächlich gegangenen Wege wäre ehrlich und schön. Die Daten dafür liegen aber nicht fertig vor: `place.visited` hält nur den ersten Besuch fest und fehlt an den meisten Orten (in User30 an 36 von 44, auch an der Gildenhalle). Die Spur müsste aus den bestätigten Ankünften (`createSceneHistory`) und der Uhr abgeleitet werden. Eine Entfernung zeigt sie nicht, weil die Reisezeit pauschal ist (15/60 min, ENT-424).
- **Stufenzoom mit Beschriftung je Stufe.** Stamen über Breath of the Wild. Die Stufen sind Avereths Ortsarten (Reich, Gebiet, Siedlung, Ort, Dungeon, Ebene).
- **Dungeonkarte im Darkest-Dungeon-Stil.** Fackel als Standort, Kachelkette, Symbole nur für Bekanntes. Nicht übernehmen: das Gesamtlayout mit unbekannten Räumen (verrät die Länge der Ebene).

**Charaktererstellung.** Die Startwerte sind fest (alle 5, je +1 auf zwei Lieblingswerte der Klasse), Name und Herkunft auch (`campaign_start.json`: Alaric Red). Wählbar sind nur Klasse und zwei von sechs Startskills. Daraus folgt: kein Würfelritual, kein Punktekauf. Übertragbar sind Archetypkarten (Disco Elysium), ein „Vorschlag“-Knopf (Solasta) und die sichere Vorschau aus `deriveCharacter`. Nicht übertragbar: eine Vorschau künftiger Klassen (Pathfinder WotR) – Avereths Entwicklung entsteht aus Taten, jede Zukunftsvorschau wäre erfunden.

**Der wichtigste Einzelbefund dieses Strangs:** Avereth hat ein **kanonisches System**. `rules_text.json`, `system.0`: „The System is Alaric's private, neutral, computer-like RPG interface“. Es antwortet nur aus bekanntem Zustand, sonst „UNKNOWN or NOT TRACKED“; Systembefehle kosten keine Spielzeit. Statusfenster im Stil von Solo Leveling sind in dieser Welt also **diegetisch richtig** – die Oberfläche ist das System. Avereths Werte STR, VIT, AGI, INT, PER, WIL und die 5 Punkte pro Stufe entsprechen fast genau Solo Leveling. Daraus wird in Kapitel 4 eine Leitidee.

**Aufstieg und Bücher.** Feier nach Seltenheit dosieren: Stufenaufstieg klein, P-Stufe und Skill-Evolution mittel, Rang F→E und Klassenwahl groß. Nur Gebuchtes zeigen, immer überspringbar. Für Entwicklungsangebote eine „Warum“-Zeile aus `growth.evidence.why`. Für Lernziele und Passive ein „Kabinett“ nach dem Thought Cabinet (Disco Elysium), aber ohne neue Regeln. Für den Handel ein zweispaltiges Kontor (Divinity: Original Sin 2), aber ohne Waage-Knopf und ohne Rabattstern – Preise erzeugt nur die Engine.

### 3.4 Lokale Medien und Vollbild in SillyTavern

**Medienbestand:** 123 Dateien, 787 MiB – 97 Hintergründe, 15 Musikstücke, 11 Ambient-Spuren. Zwölf Bildpaare sind byte-gleich; es gibt also 85 verschiedene Motive (Markt und Straße sind dasselbe Bild). Gilde, Markt, Gasthaus und Dungeon sind gut abgedeckt. **Es fehlen** Figuren, Porträts, Gegnerbilder, Icons, Effekt-Sprites, Geräuscheffekte, Stinger sowie eigene Kampf- und Lagerkulissen. Genau dort hätte eine Bühne den größten Hebel.

**Die Bildwahl ist schon richtig gebaut:** eine neunstufige, deterministische Kette in `background.js`, nur aus bestätigten Zuständen. Jede Bühne sollte genau dieses Bild wiederverwenden, statt selbst zu wählen. Der Prototyp tut das, wenn du über „Eigene Medien“ deinen Medienordner lädst.

**Vollbild in ST – die wichtigste technische Leitplanke:**
- Ein **Spiegel-Overlay** (eigene Nachrichtenliste, Nachbau von Swipe, Edit, Revision, HUD) ist teuer (L–XL) und riskant.
- Ein **Rahmen um das echte `#sheld`** ist mittel aufwendig und risikoarm: `body.av-game`, Rahmenelemente im z-index-Band 1000–1999, das echte Chatfenster wird per CSS in die Mitte gesetzt.
- **`#sheld` nie mit `display:none` verstecken.** Die Erzähler-Wiederherstellung prüft „beschäftigt“ über `#mes_stop.offsetParent`; ST bricht mit Escape nur ab, wenn `#mes_stop` sichtbar ist. Versteckt man das Chatfenster, drohen stille Doppelgenerierungen.
- Die **Kampfauswahl ist an die letzte Kampfnachricht im Chat gebunden.** Eine Bühne braucht genau einen kleinen Eingriff: eine Auswahl-API im Composer (`select({skill, target, band, aim})`), damit es weiter nur einen Entwurf und einen Sendepfad gibt.

**Zwei Lecks, die die Recherche gefunden hat:**
1. Im **Prototyp-Export** gab `combatView` Stufe, Rang, Körperbau und Modell jedes Gegners heraus. Angezeigt wurde davon nichts, aber die Figurenwahl nutzte Körperbau und Modell. **Korrigiert:** Die Felder sind entfernt, die Figurenart kommt aus der Personenkarte, verborgene Gegner und Gegner in voller Deckung erscheinen nicht.
2. Im **Produkt-HUD** filtern die Zeilen „Visible · not in the fight yet“ (`hud.js` 326–334) nur nach Band und Tod, nicht nach `scene.concealed` und voller Deckung – anders als `fight_help.js`. Das ist ein möglicher Wissensleck im Produkt. Nicht geändert, nur berichtet.
