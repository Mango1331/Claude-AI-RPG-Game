# Avereth · Das Figurenkabinett

**Sichtungskandidat vom 19.12.2026** auf [experiment/figure-overhaul](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/figure-overhaul). Basis ist A0 [65b5d6212](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/65b5d6212d204c3098549ac965643cc2df69a528) mit Version `.322`. [45196ba68](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/45196ba6865d5080137e69155ee7241b42085534) enthält das gesamte Produktdelta. [36bc1ca8f](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/36bc1ca8fc72f9fe8caa601651b3796ad20b424c) ergänzt ausschließlich Sichtung und Messwerkzeuge. Vor Übernahme stehen eine unabhängige Gegenreview und die Nutzerentscheidung aus. A0 und die persönliche Installation blieben unverändert.

## Sichtung

[**Sichtung.html herunterladen**](https://github.com/Mango1331/Claude-AI-RPG-Game/raw/main/recherche/AVERETH_FIGUREN_OVERHAUL/Sichtung.html) und lokal in einem aktuellen Desktopbrowser öffnen. Die [einzelne Datei](Sichtung.html) enthält beide Produktstände, Kulissen, Klänge und vorab erzeugte, synthetische Kampfbelege. Kein Konto, Server oder API-Schlüssel erforderlich. Das Bestiarium enthält Spoiler zu späteren Begegnungen.

- **Bestiarium** beginnt mit dem Sturmgreif. Unter „Benannte Begegnungen“ lohnen sich die vier Geister, den Wolf The Split Ear und der Perlenrochen. „Alle drei Ränge“ stellt auch hypothetische Varianten dar. Für Details einen Rang auswählen und vergrößern.
- **Ensemble** zeigt die sechs Startausrüstungen und zehn öffentliche Rollen. Beim Bogen als Bewegung „Bogenschuss“ wählen. „Zwei Studien“ zeigt zwei Darsteller, Kreaturen oder Techniken nebeneinander.
- **Kampfprüfstand** spielt die Produktmodule für Kampfablauf, Figur, Kameraposition, Waffenanker, Treffer und Canvas-Effekte. „.322 und Neufassung“ nutzt denselben Beleg auf einer gemeinsamen Zeitachse. Die kürzere Fassung bleibt am Ende stehen. Wiedergabe pausieren, Zeitleiste ziehen oder auf 0,25× schalten. Ton wird erst nach Auswahl aktiviert. Besonders aussagekräftig sind Power Shot, Twin Shot mit Frost, Bell Catch, Wake Cut, Blind Angle, Folded Road und Forked Ember.
- Die Zielauswahl ersetzt das Kostüm auf der gebuchten Position. „Beleg“ behält die ursprüngliche Zahl an Zielen. Die größeren Gruppen füllen mit unbeteiligten Darstellern auf. „Zwei Studien“ nutzt rechts den Originaldarsteller der zweiten Technik. Manuelle Requisiten können absichtlich von der erforderlichen Waffe abweichen. Inkompatible Proben sind keine spielbaren Kombinationen. Vergleichbar sind der sichtbare Ablauf und die Treffer des Testbelegs, keine Werte einer realen Bossbegegnung.

[Figurenfilm](Figuren.mp4) · [Kampffilm](Kampf.mp4) · [Sturmgreif](Greif.jpg) · [Power Shot](Bogen.jpg) · [Forked Ember](Funkenflug.jpg) · [Gruppe](Gruppe.jpg) · [Runenbuch](Runenbuch.jpg)

Die Filme sind stumme, zeitlich abgetastete Auszüge in 1280 × 720 bei 20 Bildern/s. Sie dienen der Bewegungsbeurteilung. Die Laufzeitmessungen erfolgen separat.

## Katalog und Bildsprache

Der [vollständige Katalog](Katalog.json) enthält 303 Einträge mit 292 verschiedenen Artbezeichnungen einschließlich Aliasen, freien Beispielen und 16 benannten Begegnungen. Diese Zahlen sind keine Anzahl eigenständiger Monster. 64 Modellschlüssel decken die bekannten Formen ab. Dazu kommt eine anonyme, bewegliche Schleiergestalt. Bei unbekannter Art errät die Darstellung keine verborgene Anatomie. Die Bestandsaufnahme in [catalogue.mjs](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/36bc1ca8f/avereth-engine/tools/figures/catalogue.mjs) liest die Anker, Aliasnamen und Habitate aus `monsters.json`, regionale Profile der Atlasorte, die festen Dungeons und Formationen aus den Regionalentwürfen. `anchors`, `sources` und `roles` im Katalog dienen ausschließlich der Prüfung.

Die scharf geschnittenen Farbflächen, Lichtkanten und dunklen Konturen führen die weiterentwickelte Bühne aus Experiment IV fort. Die alten gemalten Bögen hatten feinere Felltexturen. Der neue Schnitt priorisiert die erkennbare Aktion, die Ausrichtung und lesbare Gliedmaßen auch bei kleinen Figuren. Viele Arten teilen Proportionen, Bewegungsphasen und Schmuck. Eine regionale Färbung, Zeichnung oder Silhouette kann mehrere Namen abdecken.

| Körperfamilie | Schlüssel | Normal | Elite | Boss |
|---|---:|---|---|---|
| Zweibeiner | 14 | Kostüme, Waffen, Kiefer und Schädel | Schulterkamm und geschliffener Stein | Häuptlingsschmuck, Knochenkranz oder Schamanenkristalle |
| Grotte und Geister | 4 | Schale, Kern, Schwingkörper | Panzerzier, Kernglanz | Kristallfächer, Glocken, Tropfen, Blätter oder Schlacke |
| Huftiere | 8 | Hufe, Hals, Geweih oder Hauer | Schabracke, Narben und Kamm | Astkrone, Eisgrat oder Hörner |
| Raubtiere | 7 | Pfoten, Schnauze, Mähne, Schweif | Goldbesatz, Schulter- oder Halsschmuck | Strahlenmähne oder Hornpanzer |
| Kleinwild | 3 | Ohren, Bart und Schwanz | Halsband und kleiner Grat | gestaffelter Kopfschmuck |
| Flügelvierbeiner | 2 | Feder- oder Hautflügel | Schulterpanzer | Strahlenfächer |
| Panzer und Amphibien | 5 | Schuppen, Platten oder geduckte Haltung | Kehlband und Kamm | Dornenschale oder Baumkrone |
| Gliederfüßer | 6 | Beinpaare, Scheren und Stachel | Doppelsporn | gespreizte Panzerstacheln |
| Schlangen und Würmer | 3 | fünf gekettete Segmente | Doppelsporn | Speichenkrone |
| Wasserwesen | 5 | Flossen, Ruder und Schweif | Perlmuttgrat | Flossenkrone oder Perlenbogen |
| Flugwesen | 6 | Feder-, Haut- und Insektenflügel | Perlmuttgrat | Leuchtfächer |
| Steinriese | 1 | schwebende Gelenksegmente | Goldkamm | Hornkrone |

Die Ränge sind als Formvarianten für jede Familie vorhanden. Ausschließlich das sichtbare Individuum liefert über seine Kampffassung oder sein Engine-Profil den Rang. Ein Titel vergibt keinen Rang. Ist der ursprüngliche Text nach einem Reload nicht verfügbar, kann der bereits sichtbare Name eines eingestuften Wesens sein Kostüm wiederfinden. Ein Begleiter im Gefolge eines Bosses übernimmt dessen Rang nicht. Ein besiegter Gegner kann für seine letzte Reaktion die sichtbare Vorfassung behalten. Der aktuelle Verbergungsfilter bleibt wirksam.

## Produkt und Baukasten

- `portraits.js` projiziert die sichtbare Identität und die getragene Ausrüstung. `cast-types.js` wählt aus öffentlicher Art oder Anzeige einen Modellschlüssel. `cast-fauna.js`, `cast-art.js`, `cast-mantle.js` und die bestehenden Figurenteile verwenden lokale SVG-Koordinaten. Beleg oder Freitext werden nicht zu SVG-Markup. `rig-fauna.js` und `rig-motion.js` liefern lokale Bewegungsphasen an die bestehende, auf 48 Clips begrenzte Animation. Der Rang gehört zum Clip- und Kostümschlüssel. Der Regler für reduzierte Bewegung und das Limit gleichzeitiger Ruheanimationen bleiben wirksam.
- Auswahl, Erkundung, Kampfaufnahme, Heldenansicht, Gespräche, Handel und Reise verwenden die gemeinsame Zeichenfunktion. Auf Reisen dürfen sichtbare, lebende, folgende Kreaturen dieselbe Projektion verwenden. Es entsteht keine neue Rekrutierungsregel. Die sieben ersetzten Bögen für Figuren, Wildtiere und Dorfrollen sowie die alte numerische Motivauswahl sind entfernt. Historische Vergleiche beziehen diese Bilder aus dem alten Commit. Karten, Kulissen, Gegenstandsbilder und Spielstände bleiben erhalten.
- Die sechs Startstile sind **Bell Ward** mit Schild und Glockenfang, **Long Measure** mit weitem Nachziehen der Klinge, **Waybinder** mit aufgeklapptem Runenbuch und Seitenfalte, **Kiln Walker** mit Stab und gegenläufigen Feuervögeln, **Blindside** mit federndem Richtungswechsel und **Reedwatch** mit tiefem Auszug. Die freie Hand am Buch zeichnet Zeichen, der Lichtursprung sitzt am Buch beziehungsweise an der Stabspitze. Die bisherigen ausgearbeiteten Gesten bleiben insbesondere bei Klingenfächern, Schutzlinsen und Donnerstein erhalten.
- Beim Bogenschuss wechselt der Pfeil vom Handgelenk an die Sehne. Die Freigabe übergibt beide Enden des Schafts per SVG-Matrix an die Flugkurve. Schneller Schuss, Zielen, Kraftzug, tiefer und hoher Auszug sowie Folgeschuss teilen dieselbe Gelenklösung. Frostsplitter, Widerhaken und Durchschlag verwenden die tatsächlich benannte Sorte am Beleg. Eine weitere Entnahme und ein zweiter Flug setzen einen weiteren bestätigten Treffer im Mehrfachbeleg voraus. Die zwei neuen synthetisierten Klänge für Nocke und Schildrand liegen in derselben lokalen Audiobank.
- Die Projektion `motionOf` liest Mechanikmerkmale wie Angriffsart, Reichweite, Munitionsbedarf, Fläche, Schutz und Positionswechsel. `recipeFor` wählt daraus und aus dem sichtbaren Werkzeug eine Familie und gegebenenfalls eine feste Variante. `rig-accents.js` liefert Ganzkörperposen, `combat-fx-accents.js` ergänzt die vorhandenen Bausteine für Flug, Licht, Kontakt und Nachhall. Ein Schildfang erzeugt keinen Gegenschlag. Ein bestätigter Weg bestimmt den tatsächlichen Ortswechsel. Es gibt keine neuen Würfe, Kosten, Statuseinträge, Modellanfragen oder Wartebedingungen.
- Die Galerie enthält 61 statische Skilldefinitionen einschließlich Waffen, früherer Klassen und Verbrauchsgegenstände, vier dynamisch definierte und erlernte Beispiele, drei Munitionsvarianten und vier Bewegungs- oder Schutzabläufe. Die Testfigur darf für den Prüfstand ältere Techniken lernen. `orderedPhase` und die bestehenden Kampfprojektionen liefern die Belege. Die Galerie ändert damit keine Verfügbarkeit im Spiel.

### Eine Kreatur ergänzen

1. Die öffentliche Art und ihre Singular- und Pluralformen in `cast-types.js` einer Körperform zuordnen. Bei gleichem Bau reichen häufig ein Motiv in `cast-fauna.js` und eine Materialregel in `cast-mantle.js`. Die Erkennung spezifischer Formen muss vor einem allgemeineren Ausdruck greifen.
2. Für einen neuen Körper Gelenknamen innerhalb einer Figur eindeutig halten, die Standlinie im lokalen 160 × 200-Raum beachten und Anfangs-, Kontakt- und Endpose einschließlich Rückkehr definieren. Für den Rang jeweils einen unterschiedlichen Umriss und die Bewegung des Kamms prüfen. Ein fest benanntes Individuum nur über seinen sichtbaren Namen ergänzen.
3. Den Katalogtest für alle Ränge, die Porträttests für Sichtbarkeit und die tatsächlich betroffenen Gesten ausführen. Im Prüfstand Ruhe, Anlauf, Treffer, Fall, beide Blickrichtungen, eine schmale Ansicht und eine gemischte Gruppe sichten. Die Szene darf nur gebuchte Kontakte darstellen.


## Abnahme und Grenzen

| Prüfung | Ergebnis |
|---|---|
| Gezielte Produktprüfungen | 26/26 Figuren und Porträts, anschließend 114/114 in 25 betroffenen Dateien und 51/51 in neun direkt betroffenen Dateien. Die Sätze überschneiden sich. Entwicklungsfehler bei der unbekannten Form und ein doppelter Bezeichner für Schaft und Pfeil sind behoben. |
| [Release](release.json) | Einmalig am sauberen `45196ba68`, 1.241/1.241 aus 179 Dateien, 180,076 s. Keine Ausnahmen, Abbrüche oder übersprungenen Tests. |
| [Isoliertes SillyTavern](ST.json) | Einmalig `campaign_current`, ST 1.19.1, 81/81 in 206 s, null Seitenfehler, 63 lokale Mock-Anfragen. Der Bericht weist `dirty: true` aus. Während des Hostlaufs wurden ausschließlich die separaten Werkzeuge unter `tools/figures/` bearbeitet. Das ausgelieferte Produkt ist bytegleich mit dem Release-Kandidaten. |
| [Browser](Browser.json) | 304 Auswahlen mit Aliasen und Ersatzform × drei Ränge, 16 Darsteller, 72 Abläufe mit 61 belegten Treffern, 72 Vergleiche mit .322, drei Doppelansichten und eine gemischte Szene mit elf Figuren. Pause, Zeitleiste, Neustart und Zeitlupe geprüft. Breiten 1360, 720 und 390 px ohne horizontalen Seitenüberlauf. Keine Seitenfehler. |

Die Browserprüfung kontrolliert unter anderem sichtbare SVG-Geometrie, Ruheanimationen und Phasen bis nach dem Kontakt. Eine vollständige ästhetische Einzelabnahme jeder Kombination steht dem Nutzer offen. Der verwaltete Chromium sperrt direkte `file://`-Navigation. Die Datei lief unverändert über einen lokalen Ein-Datei-Server mit gesperrten Nebenanfragen. Das ist kein Nachweis für die lokalen Sicherheitsregeln jedes Browsers. Sehr große Gruppen können in kleinen Teilfenstern überlappen. Für die individuelle Prüfung empfiehlt sich die Einzelansicht. Die Filme stammen aus derselben Produktfassung vor einer rein technischen Anpassung der Kulissenreferenzen und der Anordnung der Galerieregler.

## Testinstallation

[Archiv des geprüften Commits](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/45196ba6865d5080137e69155ee7241b42085534.zip) entpacken und den enthaltenen Ordner `avereth-engine` vollständig in das Erweiterungsverzeichnis einer separaten ST-Testinstanz übernehmen. Alternativ enthält das ausgelieferte kompakte `Avereth-Figuren.zip` den lauffähigen Ordner direkt. Dessen SHA-256 lautet `98c8ca6fc5770c67b6548eac3e03efee2a19c3b904075dc23f457ed727a9fb7c`. Das kompakte Paket lässt sich im Repository-Stamm wie folgt erzeugen.

```bash
git archive --format=zip -o Avereth-Figuren.zip 45196ba6865d5080137e69155ee7241b42085534 \
  avereth-engine/{README.md,src,content,index.js,style.css,manifest.json,regex,lorebook,presets,schemas,package.json}
```

ST für den Test beenden, den bisherigen Erweiterungsordner separat sichern, `data/<user>/extensions/avereth-engine/` durch den Testordner ersetzen, ST starten und die Seite vollständig neu laden. Die `manifest.json` liegt direkt in `avereth-engine/`. Der Versionsstring bleibt `.322`. Keine Änderung an Preset, Lorebook, Regex-Konfiguration, Medienpaket oder Spielstand erforderlich. Für die Sichtung allein genügt die HTML-Datei.


## Performance

[Messdaten](Messung.json) aus Linux x86-64, AMD EPYC 9V74, CPU-Quote von vier Kernen, 16 GiB Speicherlimit, Node 24.22.1, Chromium 156.0.8078.79, 1280 × 800. ANGLE meldete Vulkan über **SwiftShader**. Keine zusätzliche CPU-Drosselung. Die Werte beschreiben den Headless-Lauf im Container. Eine separate GPU-Auslastung, ein Durchschnittslaptop und eine mehrstündige Spielsitzung sind damit nicht gemessen.

Die Reise lief mit zwei Begleitern im Bühnenlabor. Für die Kämpfe lädt jede Revision ihre eigene Produktbühne auf einer leeren Seite mit Kampf-CSS. Der Duellbeleg ist Flame Lance gegen einen Wolf. Die anderen Belege sind Arcane Wave gegen zwei Ziele mit verschiedenen Kostümen, einschließlich Elite und Boss. Mehr Figuren sind Statisten. Auf 450 ms Aufwärmzeit folgen etwa 3,15 s pro Kampfszene, bei der Reise etwa 2,5 s. Gemessen sind Abstände von Browser-Animationsframes. Layout und Stil sind CDP-Summen je Kampf. Modellzeit und die Berechnung des vorab erzeugten Belegs sind ausgeschlossen.

| Szene | FPS .322 → neu | p95 ms .322 → neu | Aufbau ms .322 → neu | Layout + Stil ms .322 → neu |
|---|---:|---:|---:|---:|
| Gruppenreise | 47,7 → 55,2 | 33,3 → 16,8 | 1.678 → 1.684 bis sichtbar | – |
| Duell | 57,5 → 51,5 | 16,8 → 33,3 | 14,4 → 22,7 | 164 → 178 |
| Drei Figuren | 56,8 → 56,5 | 16,8 → 16,8 | 14,3 → 17,3 | 130 → 191 |
| Sechs Figuren | 56,5 → 55,4 | 16,8 → 16,8 | 17,4 → 23,1 | 186 → 394 |
| Elf Figuren | 57,8 → 56,8 | 16,8 → 16,8 | 36,8 → 28,2 | 159 → 185 |

Beim Aufbau ist der synchrone Aufruf einschließlich erstem Zeichnen angegeben. Die Reisezahl enthält die feste Vorbereitungsphase des Labors und die Beobachtung per Selektor. Sie lässt keine Aussage zur tatsächlichen Reisezeit zu. Der erste Messversuch mit manuell entfernter Hostoberfläche wurde wegen aktiver Beobachter in beiden Fassungen verworfen. Der gültige Lauf entlädt diese Seite vor dem Kampf vollständig.

**Der teuerste Gruppenfall liegt am aktuellen Ruhelimit.** Bei sechs Figuren sind jetzt sechs Gelenkmodelle im DOM, zuvor waren es zwei. Die gemeinsame Ruhebewegung und das Abtasten der Gelenke kosten dort sichtbar mehr Stil- und Layoutzeit. Bei elf Figuren pausieren unbeteiligte Körper bereits. Die gemessenen Bildraten der drei Gruppen unterscheiden sich um höchstens 1,1 FPS. Die Maxima der neuen Szenen liegen dennoch zwischen 83 und 183 ms. Für mehr Figuren sollte die bestehende Begrenzung erhalten bleiben. Der Aufwand hängt stärker von der Zahl aktiver Gelenke ab als von der Länge des Katalogs.

Nach 120 raschen Wechseln zwischen den vier Kampfszenen bleiben in beiden Fällen nach erzwungener Speicherbereinigung sieben DOM-Knoten, null registrierte Listener und null Animationen im Messdokument. Der JS-Heap entwickelt sich von 5,55 auf 5,83 MiB beziehungsweise 6,03 auf 6,41 MiB. Das spricht für einen kleinen zusätzlichen Arbeitsbestand. Die Messung erfasst weder sämtliche nativen Bildspeicher noch unbegrenzte Laufzeit. Den sieben entfernten Bildbögen mit zusammen rund 13,5 MiB stehen rund 104 KiB zusätzliche Audiodaten und die Vektor- und Bewegungsvorschriften gegenüber.


Der erste Duelllauf enthielt einen Ausreißer von 183,3 ms. In der [gezielten Nachprüfung](Duelle.json) lief die Neufassung zuerst. Drei Duelle pro Stand ergaben 55,6 / 56,2 / 56,5 FPS gegenüber 57,5 / 57,1 / 53,7 FPS. Damit beträgt die Differenz der Mediane 0,9 FPS, der Median des p95 ist in beiden Reihen 16,8 ms. Ein dauerhafter Einbruch um 6 FPS ließ sich nicht reproduzieren. Auch bei der Reise kehrt sich der Unterschied mit der Reihenfolge um. Aus diesen kurzen Reihen lässt sich kein verlässlicher Geschwindigkeitsgewinn ableiten.

### Reproduktion für die Gegenreview

Der [letzte Werkzeugstand eae07486c](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/eae07486c83cbdcdc78b4c630d1b35ea83227795/avereth-engine/tools/figures) trennt die beiden Messdokumente und enthält den umgekehrten Duellvergleich. Seit dem geprüften Produktcommit liegen sämtliche Änderungen in fünf Dateien dieses Werkzeugordners. Keine neuen Laufzeitabhängigkeiten. Die Erzeugung nutzt esbuild 0.25.12 aus dem Suchpfad, für den Browser die vorhandene Playwright-Einrichtung des Projekts und für die optionalen Filme FFmpeg.

```bash
# Experimentbranch, ab Repository-Stamm
mkdir -p /tmp/av-322 /tmp/av-sichtung
git archive 65b5d6212d204c3098549ac965643cc2df69a528 avereth-engine | tar -x -C /tmp/av-322
cd avereth-engine
node tools/figures/build.mjs /tmp/av-sichtung /tmp/av-322/avereth-engine
node tools/figures/verify.mjs /tmp/av-sichtung --record
node tools/figures/measure.mjs /tmp/av-sichtung /tmp/av-322/avereth-engine
node tools/figures/measure.mjs /tmp/av-sichtung /tmp/av-322/avereth-engine --duels
```

Der Hauptprüfsatz lief über `npm run test:quick -- stage_iv_ stage_recipes.test stage_combat stage_look_rig.test stage_rig stage_portraits stage_resident.test stage_living_browser.test stage_interlude.test stage_voyage stage_sfx.test`. Den Abschluss bildeten `npm run --silent test:release -- --json` und `AVERETH_ST_SANDBOX=/workspace/render-host npm run smoke:st:isolated` im isolierten Cloud-Testverzeichnis. Für die persönliche Sichtung sind diese Läufe entbehrlich.
