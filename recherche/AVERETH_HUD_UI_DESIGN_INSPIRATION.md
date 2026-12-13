# Avereth – HUD-/UI-Design: Ideensammlung und Inspiration

**13.12.2026 · Vorbereitendes Gespräch zwischen Nutzer und GPT während User30 (.288), Zwischenstand 01 bis Level 10.** Kein technischer Fachplan, keine Produktimplementierung, keine neue Freigabe. Referenz: Experiment `a4274641`, Dokumentationsstand vor diesem Papier `caa30159`.

## 1. Auftragshaltung für die spätere Designforschung

Der Nutzer bestätigt: **Nur die bereits im Designkatalog festgelegten Ziele sind als Muss vorzugeben; alle nachfolgenden Ideen sind unverbindliche Inspiration.** Claude darf sie ausprobieren, kombinieren, abwandeln, ersetzen oder weglassen, je nachdem, was schöner, verständlicher und im tatsächlichen Spiel besser funktioniert. Auch eigene, bislang nicht diskutierte Konzepte sind erwünscht. Keine Pflicht, alle Vorschläge abzudecken, keine vorgegebene Optik, keine feste Panelposition oder verpflichtende Featureliste. Die GPT-Favoriten sind keine Nutzerpriorisierung.

Claude soll in einem später gesondert erteilten Auftrag als Game-UI-/UX-Designer und kreativer Konzeptentwickler arbeiten, nicht als Produktentwickler. Bestehende Bedienung und typische Spielabläufe beurteilen; verschiedene stimmige Gesamtkonzepte und visuelle Entwürfe sind willkommen, sofern sie einen Nutzen haben. Auswahl und Designfreigabe bleiben beim Nutzer. Bestehende verbindliche Spielregeln und Spielerhoheit gelten weiter; keine Mechanikänderung, neue Architektur, Providerkosten oder Produktimplementierung durch die Designforschung.

Leitbild als Inspiration, nicht Muss: Avereth fühlt sich zunehmend wie ein richtiges RPG mit zusätzlicher freier Texteingabe an, statt wie ein Chat mit angehängten Bedienfeldern. Das bestehende HUD ist bereits deutlich besser; perfektionieren statt aus Prinzip ersetzen. Freie Rollenspieleingabe bleibt möglich. Die UI soll Spieltiefe zugänglich machen, nicht auf vorgefertigte Optionen reduzieren.

Maßgeblich für Ziele und vorhandene Entscheidungen: [Kanon §9](../02_DESIGN_KANON.md#9-ui-und-technische-komfortprinzipien), [Design-/Ideenkatalog (generierte Ansicht)](../04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md), [gepflegtes Register](../ideenregister/register.json), [Roadmap Etappe 2a/2b](../07_ROADMAP_NACH_10B_ENTWURF.md#beschlossene-etappenfolge-ab-13122026). Vorgeschlagene Registereinträge werden durch dieses Papier nicht zu verbindlichen Zielen. Die gemeinsame Kampfgeometrie P03 ist ein eigener Fachplan; die UI darf sie visualisieren, nicht vorentscheiden.

## 2. Bestehender Ideenvorrat

Aus dem Register zusammengefasst, nicht als neue Liste von Aufträgen. Teilweise bereits vorhandene Funktionen sollen sinnvoll weiterentwickelt, nicht nochmals als unimplementiert behandelt werden.

| Kennung | Inspiration |
|---|---|
| UI-I1 | Schematische Welt- und Reisekarte; bekannte Orte und Verbindungen, hierarchische Stadt-/Gebietsansichten. |
| UI-I2 | Abenteuerjournal: Ziele, Zusagen, erlebte Ereignisse, offene und erledigte Fäden, Lebensbilanz. |
| UI-I3 | NPC-Verzeichnis: bekannte Personen, Rollen, gemeinsame Geschichte, letzter bekannter Aufenthaltsort. |
| UI-I4 | Bestiarium aus erworbenem Wissen; keine versteckte Arten-Datenbank oder Spoiler. |
| UI-I5 | Erweiterter Ausrüstungsvergleich aus vorhandenen Werten. |
| UI-I6 | Konfigurierbare HUDs, Anzeigeumfang und Informationsdichte. |
| UI-I7 / UI-19 | Bestehende Musik, Umgebungsgeräusche und automatische Orts-/Tageszeit-Hintergründe gestalterisch integrieren; keine Neuerfindung. |
| UI-I8 | Inventarsuche und Filter, gerade für lange Kampagnen. |
| UI-18 | Optionale grafische Charaktererstellung. |
| UI-03 | Ereignis-/Systemkarten: Quest bereit, Clear, Level-up, Tod. |
| UI-24 | Situationsabhängige Aktionspanels und verständliche Angebote. |
| UI-25 | Anklickbare Ziele bei echten Rückfragen. |
| UI-26 | Rang-, Gefahren- und Fortschrittsanzeige. |
| UI-28 | Dunkler, leicht transparenter Chathintergrund. |
| UI-01 / UI-04 / UI-06 / UI-07 | Bereits vorhandene Kampf-/Skillanzeige, Ziele, Dungeonkarte und Aktionsbereich als Ausgangspunkt. |

## 3. Jüngste Spielerbefunde

- [User28](../testrun_10b/user-20261212-025145-287/REVIEW.md): alte Hinweise füllen Reiseziele; bei Handel Einzelstücke ohne unnötige Mengenwahl, klare Zuordnung langer Namen, Alles-Option für Stapel; Flächenangriffe und Band-/Gegner-Anker besser verständlich machen; technische Texte aus sichtbarer Spielernachricht heraushalten; Angebotsanfrage bei Händlern statt erfundenem Lager. Vieles bereits in .287/.288 verbessert.
- [User29](../testrun_10b/user-20261212-092111-287/README.md): Komfort bei Passiven, Rast, Dienstleistungen, Bewegung, Ortsketten und Systemmeldungen; der große .288-Patch enthält bereits P23–P30, weitere Handels-/Bewegungskorrekturen und natürliche HUD-Spielersätze. Nicht als neue Reparaturpflicht wiederholen.
- [User30, Originalfeedback](../testrun_10b/user-20261213-083903-288/originals/feedback.txt) und [Zwischenreview](../testrun_10b/user-20261213-083903-288/REVIEW.md): HUD deutlich besser; Designfachplan hauptsächlich perfektionieren und gerne weitere coole Features mit kreativem Freiraum. U30-02: deutsche Weglabels wie „Weiter nach“, „Zum Tor“ oder „Zum Ausgang“ geraten in englische natürliche Spielersätze. Anzeige und Spielerwortlaut sinnvoll unterscheiden. Kein sofortiger Patch. User30 läuft weiter; weitere Befunde können vor der späteren Designfreigabe hinzukommen.

## 4. Externe Inspiration (keine Vorbilder zum Kopieren)

- [Roadwarden](https://store.steampowered.com/app/1155970/Roadwarden/): illustriertes textbasiertes RPG; Idee einer Verbindung von Szenenbild, Text, Karte, Zeit, Inventar und Journal.
- [Baldur’s Gate 3, UI-Entwicklungsupdate](https://baldursgate3.game/news/community-update-15-absolute-frenzy_49): anpassbare Hotbar, Tooltip- und Partyanzeige; Inspiration für Skills, Ausrüstungsvergleich und übersichtliche Aktionen.
- [Slay the Spire](https://slaythespire.wiki.gg/wiki/Mechanics) / [Intent-Symbole](https://slay-the-spire.fandom.com/wiki/Intent): rundenbasierte Kampflesbarkeit, Gegnerdarstellung, Symbole und Handlungsübersicht; Avereth übernimmt deshalb keine geheimen Gegnerabsichten oder Kartenmechanik.
- [Disco Elysium, Community-Guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3017444198): Charakter- und Skillidentität, RPG-Checks; als weitere Designreferenz für Journal und Erzählung untersuchen.
- [Guild Wars 2, UI](https://wiki.guildwars2.com/wiki/User_interface) / [dynamische Events](https://wiki.guildwars2.com/wiki/Event): situative Ereignisse, Kartenmarkierungen, Ziele und Eventassistent; Anregung für sichtbare PULSE-Ereignisse ohne neue Mechanik.

Die Links sind Ausgangspunkte für eigene visuelle Recherche durch Claude, keine vollständige Vergleichsstudie. Keine fremden Grafikassets übernehmen.

## 5. Freie neue Konzeptideen aus der Diskussion

### A – Dauerhaftes RPG-HUD und größere Spielfenster

Fester Orientierungspunkt für Porträt, Name, Rang, Level, HP/MP/STA/XP, Gold, Ort, Tageszeit und angehefteten Auftrag. Charakter, Inventar, Karte, Journal und Personen könnten als größere Fenster öffnen, ohne den Chat mit weiteren Karten zu füllen. Beispiel eines dunklen Fantasy-Rahmens mit dezenten Bronze-/Goldakzenten, klaren Ressourcenbalken und kleinen Symbolen. Ob Kopfzeile, Seitenleiste, ausklappbare Fläche oder andere Anordnung, bleibt offen.

### B – Skill- und Schnellzugriffsleiste

Illustrierte oder einheitlich symbolisierte Skills, z. B. Flame Lance, Arcane Wave, Basic Attack, Heiltrank und freier Favoritenplatz. Mouseover für bekannte Kosten, Reichweite, Effekte und Werte. Anheftbare Lieblingsaktionen und Gegenstände, optionale Tastaturkürzel. Außerhalb des Kampfes situationsabhängige Schnellaktionen wie Rast, Reise oder Inventar. Keine automatische Ausführung ungegewollter Handlungen; bestehende Entwurfs-/Bestätigungspfade bleiben fachlich maßgeblich.

### C – Visuelle Kampfarena

Abstrakte grafische Darstellung der tatsächlichen Kampfgeometrie: Gegner-/Party-Symbole oder Porträts, bekannte HP, Status, Initiative, Reichweiten, mögliche Ziele, Flächenmarkierungen und Bewegungsvorschau. Beispiel mit ENGAGED/CLOSE/MEDIUM/LONG lediglich illustrativ; neue gemeinsame Geometrie separat fachlich klären. Keine erfundenen paarweisen Positionen, keine unbekannten Gegner oder garantierten Treffer. Gegner direkt auswählen; festes Band und Gegner-Anker optisch unterscheidbar machen. Kann später Vorstufe einer animierten 2D-Oberfläche sein.

### D – Hierarchische Welt- und Stadtkarte

Welt → Königreich → Region → Stadt → bekannte Einrichtungen. Schematische bekannte Verbindungen, aktuelle Position, Reiseziele, Auftragsmarkierungen, Favoriten und eigene Kartennotizen; bei Bedarf Stadtansicht mit Gilde, Gasthaus und Händlern. Wachsende Karte statt immer längerer Wegeliste. Unbekannte Orte bleiben unbekannt, Anordnung ohne belegte geografische Lage als schematisch erkennen lassen. Dungeonkarte als vorhandene Inspiration. Kein Teleport und keine neue Reisegeometrie.

### E – Sichtbare Progression und besondere Momente

Level-up, Klassenentwicklung, Rangaufstieg, Passive, seltene Beute und Dungeonabschluss sollen sich besonders anfühlen: optional dezente kurze Animationen, Sounds, besondere Karten, goldene Rahmen, Auswahlfenster und Fortschrittsbalken. Keine neue Progression, automatische Rang-/Klassenwahl oder zusätzlicher Modellzug. Level 15, Power Rank E und Class Evolution gegebenenfalls getrennt darstellen, nicht einen automatischen Übergang behaupten. Visuelle Entwicklungslinien bereits erworbener Skills, keine erfundenen zukünftigen Fähigkeiten.

### F – Charakter- und Ausrüstungsfenster

Charakterporträt oder Figur, sichtbare vorhandene Ausrüstungsslots, Attribute, Kampfwerte, Fertigkeiten, Passive, Herkunft und bekannte Geschichte. Vergleich beim Anlegen: tatsächliche Änderungen verständlich darstellen, z. B. positive/negative Werte und Rarität. Begleiter könnten später dieselbe Designsprache nutzen. Keine zusätzlichen Slots oder Gegenstände allein aufgrund einer Skizze.

### G – Kleine Zusatzideen (frei kombinierbar)

| Idee | Möglicher Nutzen |
|---|---|
| Favorisierte Reiseziele | Häufig besuchte Orte schneller finden. |
| Händlerfenster | Kaufen, verkaufen, Dienste und bekannte Angebote klar darstellen. |
| Grafisches Gildenbrett | Vertragskarten mit Rang, Schwierigkeit und Belohnung, soweit bekannt. |
| Beutefenster | Bereits erhaltene Gegenstände nach einem Kampf gesammelt anzeigen; kein Autoloot. |
| Sammlung seltener Gegenstände | Besondere Waffen, Artefakte und Trophäen wiederfinden. |
| Persönliche Kartennotizen | Eigene Markierungen und Kommentare. |
| Kampagnenchronik | Wichtige Ereignisse als Lebensgeschichte Alarics. |
| Fortschrittsübersicht | Tatsächliche Boss-, Dungeon- und Gildenfortschritte; keine neuen Pflichtzähler. |
| Dynamische Uhr | Tageszeit und Sonnenstand visuell verdeutlichen. |
| Situative Ereignisanzeige | PULSE-Gefahren, Entdeckungen, Begegnungen unterscheiden. |
| Party-Porträts | Rang, bekannte HP und Zustände der Begleiter. |
| Dezente HUD-Animationen | XP, Ressourcen, Heilung und Goldzuwachs spürbar machen. |
| Würfelanimation | Optional bei tatsächlich ausgeführten Proben. |
| Tastaturkürzel | Karte, Inventar, Charakter und Skills direkt öffnen. |
| Visuelle Skill-Evolution | Bereits erworbene Entwicklungsstufen darstellen. |

### H – Optionale Anzeigeprofile

- **Immersion:** Erzählung und Atmosphäre im Vordergrund, wenige ständig sichtbare Werte.
- **Adventure:** ausgewogene RPG-Oberfläche, Ziele, Karte und Schnellaktionen.
- **Mechanics:** dichtere Spielinformationen, Kampfwerte und schnelle Bedienung.

Nur eine Idee für unterschiedliche Spielstile (natürliches Rollenspiel vs. mechaniklastiges Leveln), nicht drei verpflichtende Modi. Auch ein gutes adaptives Layout oder einfache Anzeigeeinstellungen können die bessere Lösung sein.

## 6. GPT-Favoriten (subjektiv, keine Vorgabe)

1. Interaktive Welt-/Stadtkarte.
2. Visuelle Kampfarena mit Skillleiste.
3. Einheitliches dauerhaftes RPG-HUD.
4. Besondere Progressionsdarstellung.
5. Charakter-/Ausrüstungsfenster.
6. Journal, NPC-Verzeichnis, Bestiarium.
7. Konfigurierbare HUD-Profile.
8. Gildenbrett und Händlerfenster.

Gewichtung nur nach möglichem Spielgefühl, nicht Aufwand, Kosten oder technischer Machbarkeit. Claude darf zu einer ganz anderen Auswahl kommen.

## 7. Langfristige Perspektive

Unverbindliches Endziel aus früherer Diskussion: eigenständiges 2D-RPG mit vorgefertigten Bildern, Animationen und visuellen Karten; ggf. festeren Städten und dynamisch entstehenden kleineren Orten. Keine laufende KI-Bild-/Videogenerierung für jede Aktion. Heute kann eine passende Designsprache entstehen, aber der aktuelle SillyTavern-Stand soll nicht für hypothetische spätere Anforderungen überbaut werden. Keine 2D-Implementierung beauftragt.

**Status:** Ideensammlung gesichert. Keine einzelne neue Funktion ausgewählt oder beschlossen. Keine Änderung am verbindlichen Kanon oder Registerstatus; das Register bleibt einzige gepflegte Entscheidungs-/Ideenquelle für spätere konkret übernommene Vorschläge. Der kommende Claude-Auftrag wird separat formuliert und gibt nur bestehende verbindliche Designziele als Muss vor. Keine Produktänderung.
