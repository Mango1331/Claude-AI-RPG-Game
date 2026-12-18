# GPT-Gegenreview · Creative Playground „Nachtfalter“ · 18.12.2026

**Urteil:** sehr guter, ergebnisoffener Kreativauftrag; keine unveränderte Produktübernahme. Besonders Weltglas/Schauglas, Zaubereffekte und die drehbare Gegenstandsansicht eröffnen neue Möglichkeiten. Der Nutzen der alternativen Ganzkörper-Kampfbühnen ist geringer; die freigegebene .307-Bühne bleibt die Basis. Persönliche Stilwahl offen.

## Prüfgrundlage

- [Sichtung und Originalbericht](README.md), [sechs Originaleinblicke](Einblicke.jpg), [Offline-HTML](Sichtung.html), [Quellstand 05f8753c](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/05f8753c45cefebc9a5cf30574e8f4e68d988554/avereth-engine/tools/creative_playground). Remote-HEAD des Experimentierbranches bestätigt. A0 .307 ddcf289b unverändert; die laufende Claude-Korrektur ist getrennt. main bc275e9c vor Review.
- Diff gegen .307: ausschließlich 17 neue Dateien unter tools/creative_playground (2.428 Zeilen), keine Produktdatei geändert. main enthält Bericht, HTML und Bildcollage, keine Spielintegration.
- Selbst geprüft: komplette Bildcollage visuell, Exportstruktur und eingebettete Studiendaten, gebündelte JavaScript-Syntax per Node, relevante Architektur-, Regie-, Atlas-, FX-, Figuren-, Porträt-, Objekt- und Interaktionspfade. Der 6,35-MB-Export umfasst 7/13/4/7 Kartenentitäten, 18 öffentliche Adressen, einen Reiseabschnitt mit zwei Punkten und zwei Kampfbelege. Keine externen script/link-Referenzen im Export.
- Codex dokumentiert positive Offline-Playwright-Prüfung einschließlich Umschalten, Favoritenexport, 18 Adressen, Übergängen, Mobilbreite und fehlenden externen Anfragen. Eigene Wiederholung versucht, aber der vorhandene Chromium-Starter verweist auf ein fehlendes Binary. Deshalb keine unabhängige Laufzeit-/Ton-/Animations- oder FPS-Abnahme; Bildurteil aus Originalstandbildern und Regiebeurteilung aus Code. Keine neue Modellanfrage.

## 1. Gestalterischer Ertrag und Empfehlung

| Idee | Mehrwert | Empfehlung |
|---|---|---|
| Weltglas/Relief, beleuchtete Miniaturstädte | Hoch; unmittelbares Weltgefühl, räumliche Orientierung und eigener Charakter | Optionaler Atlasstil, nicht neuer Kartenkern |
| Ebenenübergang am Zielpunkt, Straßenverlauf, Laterne/Zwischenhalt | Hoch; verknüpft bestehende Reiseinformation mit visueller Reise | Zuerst selektiv auf bestehendem Atlas entwickeln |
| Schauglas mit Ladenfassaden und Schild | Sehr hoch; Orte/Adressen bekommen Identität statt bloßer Listen | Favorit für späteres Atlas-/Orts-UI-Paket; Klick zur realen Ortsbuchung, nicht zweite Ortsansicht |
| Zauberschrift: Kreis, Flugform, Spektrum, Nachhall | Sehr hoch; kombinierbare VFX statt je Skill komplett neue Animation | In vorhandene .307-Kampfpartitur und FX-Bausteine übertragen |
| Mondsee/Scherenschnitt, Magier/Wolf/Kronenhirsch | Künstlerisch eigenständig, aber enger Anwendungsbereich | Stilideen und Boss-Silhouetten sichern; keine zweite globale Kampfbühne |
| Neris: Mimik, Blick, Mantel, Schmuck | Hoch als zukünftige NPC-/Dialogimmersion | Kleines separates Porträtkonzept mit wiederverwendbaren Figurenparametern erst bei Bedarf |
| Interaktive Brosche/Explosionsansicht | Hoch für besondere Ausrüstung, Reliquien und Crafting | Später mit Ausrüstungs-/Handwerkererweiterung verbinden, optionaler Inspect-Modus |

Der visuelle Zusammenhang (Falter von Karte über Gildenfenster/NPC bis Schmuckdetail) ist ein echter kreativer Mehrwert, nicht nur weitere Partikel. Die beiden alternativen Kampfstile sind bewusst illustrativ/geometrisch. Für gewöhnliche Kämpfe, Klassen- und Ausrüstungsvielfalt sowie große Gruppen ist die etablierte .307-Bühne geeigneter; das ist eine GPT-Empfehlung, die persönliche Stilfreigabe bleibt beim Nutzer.

## 2. Prüfbedingungen für selektive Produktübernahme

### CP-GPT-01 · Atlas / Reise (höchster praktischer Mehrwert)

`build.mjs` verwendet echte Atlasprojektion und öffentliche Stadtadressen, kopiert jedoch genau eine Fixture und vier fest ausgewählte Blätter (Welt → Duskreach → Ashbridge March → Ashbridge). `atlas.js` arbeitet mit statischem active-Pfad und festem city-/hall-Fokus. Die Miniaturgebäude entstehen deterministisch als freie Illustration; sie sind keine tatsächlichen Gebäudekoordinaten. route() interpoliert zwischen genau zwei Punkten, die Buildprüfung setzt dies voraus; noch kein allgemeiner Straßen-/Waldweg-/Mehrsegment-Renderer. Der bestätigte archivierte Halt wird bewusst getrennt, ohne erfundenen PULSE-Kartenpunkt.

**Folge:** Atlas IV bleibt einzige Navigation und Orts-/Reiseautorität. Relief oder Schauglas als zuschaltbare Darstellung derselben dynamischen Projektion. Bei Ebenenwechsel das wirklich gewählte Gebiet/Viertel als Zentrum erhalten, Nachbargebiete wie in Atlas IV weiterhin auswählbar, keine fixierte Ashbridge-Route. Adressen und Entdeckungsstand aus echten Daten, illustrative Fassaden nicht als neue Orte behandeln. Auf Produktion echte mehrsegmentige Route über vorhandene Geometrie, kein Fortschrittsversprechen vor gebuchtem Zustand. Animationen überspringbar/kurz, Kontrast von Pins und Grenzen wichtiger als Deko. Ein Schauglas soll bekannte Adressen visuell erklären und auf ihre existierende Ortsaktion verweisen. Wetter an Zustand koppeln oder ausdrücklich dekorativ lassen; keine erfundene mechanische Information. Keine neue parallele Atlasstruktur.

### CP-GPT-02 · Magie / Kampffiguren

`spells.js` und `magic.js` trennen Farbe, Kreis, Flugform und Nachklang (4×4×4×4 visuelle Kombinationen; nicht 256 neue Skills). `reference.js` zeigt den bestehenden .307-Renderer mit zwei vorhandenen Duellgalerie-Belegen; alternative Bühne übernimmt Kontaktzeit/Zielreihenfolge und Resultattexte dieser Belege. Die neuen Körper sind aber spezifische prozedurale Canvas-Zeichnungen mit festgelegten Magier-, Wolf- und Hirschposen und Positionswerten, kein erweiterbares allgemeines Körper-/Gear-/Klassensystem. Boss ist freie Lichtstudie ohne Spielwerte.

**Folge:** primär FX-Ideen übernehmen, nicht `players.js` als zweite Figurenarchitektur. VFX an vorhandene Skill-/Elementdaten und echte Kontaktpunkte binden; Darstellung darf Treffer, Reichweite, Ziele, Verfehlen, Ressourcen oder Ergebnis nicht interpretieren/ändern. Visuelle Stärke nach Rang und tatsächlicher Fähigkeit staffeln: einfache F-Zauber übersichtlich halten; aufwendige Runen, Eklipsen und Bossinszenierung für passende seltene/hochrangige Fähigkeiten. AOE/Gruppe lesbar halten, sparsame Kamera, reduzierte Bewegung. Scherenschnitt ggf. für besondere Szenen/Chronik statt universeller Ersatz. Kein neues vollständiges Kampf- oder Renderingprojekt.

### CP-GPT-03 · NPC-Porträts und besondere Items (Zukunft)

`voice.js`: drei fest geschriebene Sätze, künstlich modellierte Mund-/Blickbewegung, kein TTS oder allgemeines Lippensynchronisationssystem. Neris ist freie Illustration, kein neuer kanonischer NPC. Sinnvoll als optionales Porträt beim aktiven Gespräch, mit wiederverwendbaren Körper-/Gesicht-/Kleidungsbausteinen, Emotion aus verfügbarem Kontext; kein zusätzlicher LLM-Aufruf nur für Animation. Keine Pflicht für jeden NPC und keinen dauerhaften parallelen Animationsloop.
`jewel.js`: eigene räumliche Projektion, explodierbare Komponenten, sortierte Tiefenflächen; keine vollständige 3D-Engine, Tiefensortierung an flachen Winkeln begrenzt. Als seltener Inspect-Effekt sehr überzeugend, nicht für jedes Gel oder jeden normalen Dolch einzeln per Hand zeichnen. Erst nach fachlicher Gear-/Crafting-Entscheidung mit generischen Komponenten verbinden, keine mechanischen Buffs aus der Studie ableiten.

### CP-GPT-04 · Performance und Grenzen

Positiv: gemeinsamer .307-Bildtakt, eine zentrale Draw-Schleife für die jeweils aktive Szene, Pausen/Seek-Funktion, einige gecachte Hintergründe, keine laufenden Modellaufrufe und standalone statt Eingriff in ST. Gute modulare Trennung für ein Experiment. Canvas 1440×900, Licht-/Gradient-/Pfadberechnungen und viele detailreiche Zeichenoperationen pro Bild; vollständiges Neurendern auf jeder Animationsframe sowie Aufbau zusätzlicher Canvas-Layer bei Variantenwechseln. Keine quantifizierte FPS-/Framezeit-/Speicherprüfung für die produktive Bühne, keine Mehrspieler-/Schlachtenskalierung. Offline-/Interaktionstest ist keine Performanceabnahme. Neue Darstellungen im bestehenden .307-Lifecycle halten, nur aktive Szene animieren, statische Ebenen cachen, bei versteckter Bühne stoppen, Effektbudget und reduzierte Bewegung; auf echter Hardware gezielt vergleichen statt pauschal neue Renderer oder riesige Testmatrix. Hauptsächlich Desktop relevant. Export bleibt in diesem einen Forschungsordner; keine Kopien und keine Pflicht zur Installation.

## 3. Abschluss / priorisierter Folgeschritt

1. Nutzer sichtet [Offline-HTML](Sichtung.html), wählt Favoriten. Die dokumentierte Favoritenfunktion erlaubt lokalen Rücksprung/Text-Export; keine Übertragung aus der Datei.
2. Falls gewünscht, auf neuestem A0 **kleines selektives Atlas-/VFX-Paket**: zuerst zielzentrierter Ebenenwechsel, reale Routenanimation/Schauglas und neue modulare Zauber-Nachklänge auf .307. Keine ungeprüfte Übernahme des kompletten Playground-Branches; kein Eingriff in laufende Claude-Korrekturen.
3. Porträt und besonderes Item-Inspect als spätere, eigenständige Ideen. Sie sind wertvoll, erzwingen jetzt aber weder neues Dialogsystem noch Crafting-/Ausrüstungsarchitektur.
4. Bei Umsetzung ein gezielter Browser-/Performancecheck für die neuen Pfade; keine Release-/ST-Suite für reine weitere Sichtungsdemos. Erst Produktintegration nach persönlicher Auswahl und technischer Gegenprüfung.

**Status:** GPT-positiv für den abgeschlossenen Kreativauftrag als Studie. Keine Produktfreigabe, keine Kanonentscheidung, keine Integration oder Branchlöschung. Keine zusätzlichen Pflichtkorrekturen am reinen Offline-Playground; die genannten Grenzen gelten beim Übergang ins Produkt.
