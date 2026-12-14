## 7. Empfehlungen

Alles in diesem Kapitel ist ein **Vorschlag**. Ob und wann etwas ins Produkt kommt, entscheidest du (Kapitel 8). Bis dahin gelten D1, F3, ENT-310, ENT-40 und die übrigen Festlegungen unverändert.

### 7.1 Kurz gesagt

1. **Zielbild:** das „Avereth-Proszenium“ aus Kapitel 4.4. Rahmen B mit fünf Konstanten, darin eine Wechselbühne neben einer festen Lesespalte, rechts ein Fokusflügel als Listen-Zwilling der Bühne, dazu die Bücher. Kampf, Handel, Reise und Rast sind Bühnenbilder im selben Rahmen, keine getrennten Oberflächen.
2. **Kein Umweg über A+.** Ich revidiere meine Phase-1-Empfehlung. Ein Rahmen um das echte ST-Chatfenster ist technisch machbar und risikoarm (Kapitel 3.4). A+ bleibt als Rückfall für schmale Fenster, nicht als Zwischenstufe.
3. **Die Kampfbühne ist der größte Hebel** und zugleich am besten vorbereitet. Fast alle Daten liefert die Engine schon (Records, Bänder, Vorschau, Zielprüfung). Sie braucht deine Entscheidung zu F3 und ENT-310 und eine kleine Auswahl-API im Composer.
4. **Vor jedem Produktschritt: Spielersicht-Modelle.** Das Leck im heutigen Produkt (Kapitel 3.4) und die Lecks in meinem eigenen Prototyp (X22) zeigen: Ohne eigene, gefilterte Modelle je Fläche verrät jede neue Oberfläche früher oder später Verborgenes.
5. **Die Zugphasen gehören sichtbar in den Rahmen.** Ohne sie wirkt jede gebuchte, aber noch nicht erzählte Änderung wie ein Fehler.

### 7.2 Was heute geht – und was später Mechanik braucht

| Baustein | Mit heutigen Engine-Daten | Braucht eine kleine lesende Engine-Funktion | Braucht neue Mechanik oder eine Weltmodellentscheidung |
|---|---|---|---|
| Rahmen, Werte, Party, Ziel, Wirkungen | ✓ (`statusModel`, `questsModel`) | | |
| Zugphasen-Leiste | ✓ (`action_status`, settled-Regel in `turn_changes`) | | |
| Kampfbühne Solo (Bänder relativ zu Alaric) und Party (7-Punkt-Linie) | ✓ Solo gebaut; Party: Daten vorhanden (`combatLine`), im Prototyp nicht gezeichnet | | Paarabstände im Solokampf (P03, erst nach Klärung der Bewegungsregeln, ENT-307); Ankündigung starker Angriffe (KAMPF-04). Absichtssymbole in jedem Zug sind verworfen (ENT-19) |
| Zielwahl per Klick, Reichweite, Flächenvorschau | ✓ (`validateActionSelection`, gebaut) | Auswahl-API im Composer (ST-seitig, keine Mechanik) | |
| Kampfvignette für Ein-Zug-Kämpfe | ✓ (`enc.log`, Kampf aktiv nach dem Zug ja/nein) | | |
| Szene mit Hotspots und Figuren | ✓ (`travelOptions`, Personenaktionen, Brett, Rast) | einheitliche Rollenregel (strenge Regel aus `hint_slot.js` für alle Flächen) | feste Bühnenanker für Lore-Orte |
| Handel mit Mengen, Bindung, Textbeleg | ✓ (`tradeDraft`, gebaut) | | Warenkorb über mehrere Angebote (heute eine Auswahl je Nachricht) |
| Rast mit Zeitraffer | ✓ (`#rest`, gebaut) | Vorschau „bei voller Dauer: HP/MP/STA“ mit derselben Formel wie die Erholung | Wachplan als gebuchter Wert |
| Atlas als Wissensbuch mit Quellsiegeln | ✓ (`knownPlace`, `travelOptions`) | | eine gemalte Regionalkarte nur als Kulisse. Wege nach Wegstufe statt Kilometer (ENT-199), keine festen Reisedauern auf der Karte (ENT-220). Entfernungsklassen hast du verworfen, „keine Atlasarbeit“ (ENT-424) |
| Dungeon-Seitenschnitt | ✓ (`dungeonMapModel`) | | Raumdaten (Ausgänge nach Seite, Größe, Licht) |
| Chronik je Zug mit damaligem Wissen | ✓ (gebaut) | Zwischenspeicher je Zug (heute 520–615 ms) | |
| Aufstiegszeremonie in drei Stufen | ✓ (Level-, Skill-, Rang- und Klassenereignisse) | Zugkarte nach `#assign` (heute leer, X15) | |
| Klärungsrückfragen als Knöpfe | | Kandidaten-IDs in den Rückfragen der Handler (heute nur Text) | |
| Stichwort-Links in der Erzählung | ✓ (Spielerwissen, ST-MessageFormatter) | | |
| Sitzungsrückkehr („Wo war ich?“): letzter Zug, Ort, Ziel, offene Angebote als Programmheft-Seite ohne Modellaufruf | ✓ (Chronik, `questsModel`, letzter Zug) | | |
| Sprechblasen mit Sprecher | | | Sprecherbelegung für wörtliche Rede |
| Erzählung als Kino-Modus | ✓ (reine Ansicht) | | |
| Figuren, Porträts, Klänge | Assets nötig (CC0 oder eigene) | | |

### 7.3 Vorgeschlagene Reihenfolge

Das ist eine Reihenfolge für **Forschung und Entscheidung**, keine Implementierungsfreigabe.

**Schritt 0 – Du probierst die Prototypen aus.** `prototypen/index.html` öffnen, die Szenen durchspielen, die Varianten über ⚙ umschalten. Deine Eindrücke entscheiden die Fragen in Kapitel 8 besser als jeder Bericht.

**Schritt 1 – zweite Prototyprunde, isoliert wie diese.**
- **Abspiel-Harness mit echten Zeiten:** Wartezeit bis zur Erzählung (heute ohne Streaming im Median rund 27 s), wahlweise ein Stream im gemessenen Anbietertempo, Weltabgleich mit der gemessenen Verzögerung (User30: Median 15 s). Erst damit lassen sich Lesespalte, Vortippen, „Tinte trocknet“ und das Hinterherhinken der Bühne wirklich erleben.
- **Bühnenregie als reine Funktion mit Tabellentests,** dazu Kampfvignette und Schwellenzustand bei Reisen.
- **Stil-A/B am selben Kampf, vor deinen echten Hintergründen** (mit deinem Medienordner, X21): Scherenschnitt mit Lichtkegel, CSS-Token, Pixel-Sprites (CC0). Erst danach Assets sammeln. Die Kunst-Jury rechnet damit, dass Pixelfiguren vor den gemalten Hintergründen aufgeklebt wirken; das sollte der Test zeigen, nicht ein Bericht.
- **Messgrößen:** Modellaufrufe (Soll 0), Bühnenumbauten je Zug (Soll ≤ 1), Höhenwechsel während des Lesens (Soll 0), Zeit bis zur nächsten Aktion, Klicks je Zug.

**Schritt 2 – Rahmen-Experiment in der ST-Sandbox.** Ein markierter Sandbox-Build, nie deine Spielinstallation:
- der Rahmen um das echte `#sheld` (nie `display:none`);
- die Composer-Auswahl-API;
- ein Spielabend mit Mock-Modell, um Swipe, Bearbeiten, Stop und Doppelgenerierung zu prüfen.

**Möglicher Zwischenschritt – was auch ohne Bruch von D1 ginge** (Vorschlag der Architektur-Jury). Einige Bausteine bringen schon in Layout A etwas und verbauen nichts:
- Spielersicht-Modelle mit Whitelist und Invarianztests;
- der Zugphasen-Chip an der Statuszeile;
- Zeremonien und Bücher als ST-Popup (braucht deine Antwort auf E9);
- die Kampfbühne als Darstellung in der letzten Kampfnachricht. Das wäre F3-konform. Anklickbare Figuren statt der heutigen Zielknöpfe brauchen aber eine Neufassung von ENT-310 (E2).

Jeder dieser Bausteine wandert später unverändert in den Rahmen. Ob du diesen Weg willst oder lieber direkt über E1 entscheidest, ist offen.

**Schritt 3 – Produkt, nach deinen Entscheidungen zu D1 und F3.** In dieser Reihenfolge, weil jede Stufe für sich spielbar bleibt:
1. Spielersicht-Modelle mit Whitelist und Invarianztests, als Grundlage für alles Weitere;
2. Rahmen mit Zugphasen;
3. Kampfbühne als einzige Kampfsteuerung;
4. Bücher (Charakter, Inventar, Personen, Chronik);
5. Atlas als Buch;
6. Szenenbühne mit Hotspots;
7. Zeremonien;
8. Assets und Klang.

**Langfristig – eigener Client.** Kein Engine-Umbau nötig: Die Prototypen laufen schon heute ohne ST, nur mit Engine und Chat. Wer in ST sauber trennt (Modell, Regie, Ansicht, kleine Brücke), baut damit gleichzeitig am Client.

### 7.4 Befunde für die Produktpflege

Diese Punkte sind beim Forschen aufgefallen. Sie sind **nicht** behoben (keine Produktänderungen in diesem Auftrag) und gehören in eine normale Produktrunde, falls du sie dort haben willst:

- **Leck im heutigen HUD:** In `hud.js` (Zeilen 326–334) erscheint unter „Visible · not in the fight yet“ auch, wer verdeckt ist oder in voller Deckung steht.
- **Dasselbe Leck in `peopleModel`:** Die Personenkarten (`people.js`, genutzt von `hub.js`) lesen nur `scene.present` und filtern weder `scene.concealed` noch volle Deckung. `atmosphere.js` filtert dagegen. Eine ungesehen eingetroffene Gruppe stünde als Personenkarte da. In User30 kam das nicht vor (nur Alaric selbst war je verborgen), möglich ist es.
- **Uneinheitliche Rollenregel:** `people.js`, `panes.js` und `hud.js` lesen den Beruf ungefiltert; nur `hint_slot.js` beachtet „öffentlich oder bekannt“ (FP-01). In den 14 Aufzeichnungen weicht an keiner Nachricht die laxe von der strengen Regel ab; auch das ist also möglich, aber nicht beobachtet.
- **Weitere Projektionslecks:** `knowledgeOf` gibt `claim.truth` heraus; der rng-Seed liegt im gefalteten Zustand; `s.places` enthält unbekannte Orte (FP-01). Für die heutige Oberfläche harmlos, für jede neue Fläche eine Falle.
- **Historische Smoke-Modi:** `people275` und `line279` laufen seit 02.12.2026 nicht mehr und sind nirgends als veraltet markiert (FP-08).
- **Zugkarte nach `#assign`** ist leer (X15).
- **Erzählung und Buchung widersprechen sich** in User30, Nachricht 197–198 (Verkauf erzählt, nicht gebucht). Das ist kein UI-Fehler, aber ein gutes Testbeispiel für Handel.

### 7.5 Was ich nicht empfehle

- **A+ als produktive Zwischenstufe.** Doppelter Umbau, wenig Spielgefühl (X19).
- **Erzählung als Untertitel oder VN-Leseband als Standard.** Zerhackt Prosa, kostet Klicks (X19, V2). Als Kino-Modus für Kampf und Zeremonien ja.
- **Ein Kampfbildschirm für jeden Kampf.** In User30 endeten 10 von 13 Kämpfen im selben Zug (V4, nachgezählt).
- **Den Atlas als Dauerfläche** oder mit Distanzen und Ankunftszeiten. Die Engine kennt weder Koordinaten noch Reisedauern (FP-02, X8, X9).
- **Bühnenpositionen, die wie Raumwahrheit aussehen.** Nur Bänder und die Partylinie sind räumlich wahr.
- **Sprites oder Porträts sammeln, bevor der Stil entschieden ist.**
- **P03 oder andere Mechanik vorziehen, nur damit die Bühne schöner wird.** Die Bühne zeigt, was die Engine bucht, nicht umgekehrt.
- **Generative Bilder im Spiel.** Weder nötig noch gewünscht. Die vorhandenen 85 Motive plus Silhouetten tragen eine Bühne.
