# Atlas II und Korrekturen der Spielbühne

**Reviewstand vom 16. Dezember 2026** · [Experiment 299, ab6611246](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/ab66112465f23bfad965ac9f0eea934becd03a2b/avereth-engine) · [Änderungen seit 14a7c81d](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/14a7c81dd2a6465e38875e9297a7c4c253ac9f86...ab66112465f23bfad965ac9f0eea934becd03a2b)

Die Fahrt von Alderwatch nach Matwick dauert im Beispiel **175 Spielminuten**. PULSE unterbricht sie nach 87 Minuten. Nach Speichern und Neuladen bleiben 88. Während der Erzählung bewegt sich der blaue Pfeil vorläufig. Der bestätigte Halt folgt dem Zeitbeleg der Engine.

[Film der Fahrt bis zum Halt im isolierten SillyTavern-Host](Reisefahrt.mp4) · [Messprotokoll des Hosttests](Host.json) · [Vorherige Sichtung](../README.md)

![Bühne mit Reise-Navi auf der Kronstraße](bilder/road.jpg)

## Kurze Sichtung

| Im Spiel | Was zu prüfen ist |
| --- | --- |
| [Start und Nachbargebiete](bilder/start.jpg) | „Mein Standort“ führt auf Ebene IV nach Bell Vale. Der Marker sitzt am Siedlungspunkt und zeigt „Vor Alderwatch“. Der Klick auf ein Nachbargebiet wechselt das Blatt. |
| [Bekanntes Ziel](bilder/target.jpg) und [Auftrag](bilder/quest.jpg) | „Reise planen“ verwendet ein erreichbares Angebot aus „Wege & Ziele“. Die Auswahl ist ein Entwurf. Erst „Aktion senden“ spielt den Zug. |
| [Halt](bilder/halt.jpg), [Restzeit](bilder/continue.jpg) und [Weiterreise](bilder/resume.jpg) | Das angehaltene Navi zeigt den gebuchten Anteil. Die nächste Fahrt beginnt auf dem zweiten Straßenabschnitt und läuft in Richtung der Kurve. |
| [Matwick](bilder/city.jpg) und [Herberge im Wagenanger](bilder/inn.jpg) | Die Stadt zeigt drei Viertel. Im ausgewählten Viertel sind die bekannten Adressen einzeln erreichbar. Seven Oars ist von der Stadtmitte aus mit fünf Minuten veranschlagt. |
| [Punkteentwurf](bilder/points.jpg) und [Vormerkung](bilder/reserved.jpg) | Die Werte ändern sich in der Vorschau. Die bestätigte Vormerkung lässt sich bis zur Freigabe zurücknehmen. |
| [Anprobe](bilder/gear.jpg) | Der direkte Klick auf einen getragenen Gegenstand zeigt nur die Ausrüstungsansicht. Verwerfen führt zurück zur Bühne. |
| [Reisegruppe](bilder/group.jpg) und [Kampfvormerkung](bilder/combat.jpg) | Bis zu vier sichtbare, mitreisende Begleiter laufen in zwei versetzten Reihen. Im Kampf bleibt die Wahl von Fähigkeit und Ziel bis zur erneuten ausdrücklichen Prüfung eine Notiz. |

Die beiden letzten Prüfstandbilder stammen aus dem lokalen Animationsprüfstand. Die Gruppenprobe ergänzt zwei synthetische Begleiter in einer Kopie von `s09_party`. Die übrigen Bilder und der Film zeigen die installierte Erweiterung im isolierten ST-Host mit lokalen Antworten.

## Bedienung und Sicherheit

- **AP-03 und UI-Anteil von AP-12.** Das Atelier hält den Entwurf bei Wechseln zwischen Generierung, Weltabgleich und Freigabe im selben Chat und bei gleichem Punktebudget. Ist das Budget verbraucht, wird Plus gesperrt. Minus und Teilverteilung bleiben möglich. Der zweite Prüfdialog entfällt.
- Während einer aktiven Sperre mit zugeordnetem Zug gibt es „Verbindlich vormerken“. Eine neue Eingabe am Entwurf löst die Vormerkung. Beim Entsperren müssen Nutzernachricht, zugehörige Antwort, Swipe, erfolgreicher vollständiger Weltabgleich, Punkte, Befehl und berechnete Werte zusammenpassen. Die Vormerkung wird vor dem Aufruf des bestehenden Composers verbraucht. Bei einer Abweichung gibt es keine Ausführung. Beim Schließen endet der Entwurf.
- **AP-04b.** Der direkte Weg über einen Ausrüstungsplatz öffnet die Anprobe im Atelier ohne zweite Inventarebene. Das normale Inventar bleibt über die Navigation erreichbar.
- **Kampf.** Das aktuelle Ziel muss wählbar, aktiv und sichtbar sein und seine Rolle und Bezeichnung behalten. Geprüft werden auch die in der Begegnung zugelassenen Fähigkeiten, Ressourcen und Pfeile. Eine übernommene Notiz durchläuft den vorhandenen Composer. Abbruch, Chatwechsel, Swipe, Regenerate und Bearbeitung lösen den vorhandenen Bühnen-Reset aus. Ein fehlgeschlagener oder unvollständiger Weltabgleich verwirft die Notiz.
- **AP-37.** Vorhandene Figuren, Animationen, Kampfsignale, Erfolgsmomente, Überspringen und Einstellungen bleiben erhalten. Die Kamera berücksichtigt die ganze Strecke beim Einzoomen. Ein längeres Richtungsfenster dämpft den Vorlauf bei Kurven und engen Kehren. Die Darstellung hält keinen Spielzug auf.

## Orte und Wissen

`navigationAddress` in `src/v4/geography.js` ordnet Kampagnenorte den vorhandenen Atlasadressen zu. Kampagnen-IDs bleiben die Schlüssel der Spielaktionen. Das Ortsbuch liefert freigegebene Ziele, Quest- und Abgabeorte an die Kartenprojektion. Startorte vor der Stadt verwenden das lokale Gebiet der Siedlung. Bei älteren Spielständen bleibt die bisherige Zuordnung über bekannte, eindeutige Namen und übergeordnete Gebiete als Anzeigehilfe erhalten.

Auf den Ebenen Kontinent, Land, Region und lokales Gebiet erscheint jeweils der passende Ausschnitt. Die Ebenen III und IV vergleichen gemeinsame Polygonkanten unter den sichtbaren Gebieten auch über Länder- und Regionsgrenzen hinweg. Bloßer Eckkontakt reicht nicht. Stadtviertel teilen nur innerhalb ihrer eigenen Stadt ein Koordinatensystem. Die Prüfung verwendet übereinstimmende Segmente der veröffentlichten Blätter. Anders unterteilte oder unsauber gezeichnete künftige Grenzen benötigen eine Anpassung.

**AP-17.** Die erste bestätigte Ankunft in einer kartierten Stadt erzeugt über `cityDirectory` reguläre Ortsereignisse. Der Start vor der Mauer zählt noch nicht als Eintritt. Viertel und öffentliche Dienste stehen als bekannt zur Verfügung, darunter Gilde, Herberge, Markt, Tempel, Versorgung, Heilung und Geschäfte. Entscheidend sind vorbereitete Kategorien und bei älteren Tafeln ausgewählte Symbole. Die bestehende Gilden-ID wird wiederverwendet. Der Stadtplan allein erzeugt keine Besuche, Händlerfiguren, Waren, Interaktionen oder Modellaufrufe und liefert kein eigenes PULSE-Motiv. Geheimorte und frei entdeckbare Adressen bleiben von dieser Bekanntmachung ausgenommen. Alte Belege werden nicht umgeschrieben. Ein fehlendes Verzeichnis entsteht beim nächsten entsprechenden Eintritt.

## Reisezeit und Weg

`tools/atlas/routes.mjs` erzeugt aus den veröffentlichten Tafeln `src/v4/routes_data.js`. Der Lauf ist reproduzierbar. Die 69 Straßen ergeben 166 in beide Richtungen nutzbare Abschnitte mit 16 gemeinsam belegten Übergängen und einem Index aus 1.455 Ortsankern. Der Generator verbindet die Tafeln an identisch belegten Punkten. Er erhält unbeschriftete Knicke und trennt Wege an Dungeoneinträgen. Der Routenindex enthält keine Kampagnendaten.

**Kalibrierung für dieses Experiment.** Die Karten liefern Formen, Anschlüsse und relative Lagen. Einen belastbaren realen Kilometermaßstab geben sie nicht vor. Die folgenden Werte sind bewusst gesetzte Spielparameter. Bildauflösung, Fenstergröße und Zoom gehen nicht in die Rechnung ein.

| Teilstrecke | Kartenmaß pro Modellkilometer | Tempo | Minimum |
| --- | ---: | ---: | ---: |
| Straße, Summe der Linienabschnitte einschließlich Kurven | 15 kontinentale Einheiten | 5 km/h | 10 Min. |
| Wildnis, Abstand der bekannten Anker | 15 kontinentale Einheiten | 3 km/h | 15 Min. |
| Stadtweg, lokale Anker und rechnerische Stadtmitte | 900 lokale Einheiten | 4 km/h | 5 Min. |

Ein typischer Straßenabschnitt von 75 Einheiten bleibt bei ungefähr einer Stunde. Jeder Abschnitt wird auf fünf Minuten gerundet und dann mindestens mit seinem Minimum berechnet. Stadtpläne mit 1.500 × 1.100 Einheiten haben einen eigenen Maßstab. Die Mitte bei 750/550 ist eine Rechenhilfe für Zu- und Abgänge. Es gibt keine erfundene Gassenlinie.

`routePlanner` in `src/v4/routes.js` berechnet für ein Menü einmal je Ausgangsort die zeitlich kürzesten bekannten Straßenverbindungen mit Dijkstra. Unbekannte Zwischenorte öffnen keine Abkürzungen. Die Suche erzeugt keine Ortsbesuche, Zwischenbuchungen oder eigenen PULSE-Würfe. Bei bekannten Endpunkten ohne belegte durchgehende Straße gibt es eine Distanzschätzung und die neutrale Wegskizze. Bei fehlenden Ankern bleiben 15 bzw. 60 Minuten als Rückfall. Dungeonbewegungen, Schwellen und Zugangskontrollen folgen den bisherigen Regeln.

`travelPlan` liefert Abschnitte, Modellstrecke, Gesamtzeit, bereits gebuchte Zeit und Restdauer. Atlas, Ortsbuch, Questziele, Reiseauswahl und Navi greifen auf diese Berechnung zurück. Die vorhandenen Befehls- und Weltpfade verwenden sie über `arrivalFloor` auch für Freitext, gekoppelte Wege und Fortsetzungen. Ein unbekanntes Suchziel erhält keine fiktive Straßenfolge.

Bei PULSE gilt für den Halt die abgerundete Hälfte der verbleibenden Dauer. Ein erzählter Halt kann einen anderen begrenzten Anteil buchen. Der Zeitbeleg enthält bei einer unterbrochenen bekannten Reise Ursprung, Ziel, Haltegebiet, Streckenkennung, Gesamtzeit und gebuchte Minuten. `scene.passage` wird beim Falten daraus wiederhergestellt. Eine Fortsetzung zieht den gebuchten Anteil ab. Ein vorher erreichter bekannter Zwischenort kostet nur den offenen Teil der entsprechenden Strecke. Ortswechsel lösen die Bindung. Ändert sich nach dem Halt der bekannte Weg, bleibt die gebuchte Zeit erhalten und das Navi verzichtet im Zweifel auf die Linie.

### Beispiele in Spielminuten

| Von vor Alderwatch, soweit nicht anders angegeben | Bisher | Jetzt | Grundlage |
| --- | ---: | ---: | --- |
| Gilde in Alderwatch → Pip & Pint | 15 | 5 | Zwei städtische Adressen |
| Pippin | 60 | 35 | Ein kurzer Abschnitt |
| Crownheart | 60 | 60 | Kronstraße |
| Matwick über Crownheart und Raft End | 60 | 175 | 60 + 55 + 60 einschließlich der Kurve |
| Matwick mit PULSE-Halt | 30 + 60 bei erneuter voller Pauschale | 87 + 88 | Dieselbe Fahrt nach Neuladen |
| Matwick mit erzähltem Stopp bei Minute 17 | 17 + 60 bei erneuter voller Pauschale | 17 + 158 | Keine doppelte Buchung |
| Glassmere über Pippin und Roofmarket | 60 | 215 | Vier Abschnitte über die Landesgrenze |
| Wildnis `vale-01b` | 60 | 390 | Schätzung aus bekannten Ankern, keine Straßenlinie |

Die Beispiele setzen die jeweils genannten bekannten Orte voraus. Die Zahlen sind ein Vorschlag für die gemeinsame Sichtung. Tagesetappen, Transportmittel, Höhenprofile und Wetter haben keine eigenen Parameter. Die Reisezeit hängt von der verfügbaren geografischen Grundlage ab. Eine später bekannte Straße kann die nächste Reise anders bepreisen.

### Was die Minimap zeigt

Beim Erzählen folgen Kamera und Pfeil der Folge bestätigter Straßenabschnitte. Der blaue Schweif ist als Simulation gekennzeichnet. Die Animation kann das Ziel allein durch Zeitablauf nicht erreichen. Beim Halt bestimmt der gebuchte Anteil den Straßenabschnitt und darin die anteilige Weglänge. Die Markierung ist eine angenäherte Stelle auf der Route. Maßgeblich für den tatsächlichen Ort bleibt das von der Engine gebuchte Gebiet. Übersicht, stiller Halt und Fortsetzung lesen dieselben Daten. Bei fehlender Geometrie, Stadtrundgängen und Dungeonbewegungen bleibt die neutrale Darstellung verfügbar.

## Prüfung und Messwerte

| Prüfung | Beobachtung |
| --- | --- |
| UI-Profil `npm run test:ui`, Node 24.22.1 | 500/500 bestanden, 91 Dateien in 188,7 s. 0 Fehler, Abbrüche, Skips oder TODOs. [Kurzprotokoll](UI.txt) |
| Isoliertes SillyTavern 1.19.1, Chromium, 1.550 × 940 | 11 von 11 Prüfungen bestanden. Kein unerwarteter Browserfehler und kein Testschlüssel im Browser. |
| Routenindex | Erneute Erzeugung mit `node tools/atlas/routes.mjs` lässt den Git-Stand unverändert. Die erzeugte Datei belegt 65.491 Bytes. |
| Ergänzende Strukturprobe | Alle 5.671 ungeordneten Paare der 107 Siedlungen bei vollständiger Testkenntnis hatten durchgehende Wege, positive und in beiden Richtungen gleiche Zeiten. 4.889 Paare lagen in unterschiedlichen Ländern. Alle aufeinanderfolgenden Straßenenden stimmten überein. |
| Verzeichnisprobe | 42 einzeln eingetragene Atlasstädte ergaben 132 Viertel und 244 öffentliche Dienstadressen im synthetischen Test. Beim zweiten Abruf entstanden keine weiteren Einträge. |
| Zusammengesetzter Freitextzug | Zwei explizite GO-Schritte nach Crownheart und weiter nach Matwick buchten 60 + 115 Minuten. Eine zusätzliche Zeitangabe von 200 Reiseminuten im Mock führte zu keiner Zusatzbuchung. |
| Unterbrechungen | Neue Tests für PULSE und erzählte Stopps einschließlich serialisiertem Chat, Neuladen, Zwischenort, Abstecher, Fortsetzung und Zeitbeleg. |
| Animation | Browserprüfung von Start, Zoom, Pfeil, Abbruch, Überspringen und Einstellungen. Geometrietest mit enger Kehre und identischen aufeinanderfolgenden Punkten. |

**Messung im echten Host.** `tools/st_live/stage_atlas2.mjs` läuft über den vorhandenen `runPlaytest`-Schutz in einer separaten, markierten ST-Kopie auf `82b64a45c34facbc98ff4b9f33c067d3ccab6a17`. Verwendet wurden ein lokaler Testchat und eine vorbereitete Kampagne mit bekannten Zwischenstationen und zwei freien Punkten. Nur die Testkopie erhält erzwungene PULSE-Fenster und lokale Antworten. Das Öffnen des Heldenateliers, die Teilverteilung, die direkte Anprobe, die Auswahl eines Abgabeorts und eines Reiseziels, der Blattwechsel von `vale-09c` nach `vale-07c` sowie Speichern und Neuladen am Halt wurden über den Host geprüft. Bei der zweiten Fahrt wurde eine während der Erzählung bestätigte Verteilung genau einmal als `#assign INT 1` ausgeführt. Die beiden Reisen lösten je einen lokalen Erzähler- und Weltabgleich-Aufruf aus. Keine kostenpflichtigen Modellaufrufe.

Im protokollierten Lauf dauerte der Weg vom Minimap-Klick bis zum lokalen Blatt **445 ms**. Der simulierte Pfeil wurde nach **1.202 ms** bzw. nach dem Neuladen nach **2.480 ms** beobachtet. Das sind einzelne End-to-End-Zeiten einschließlich Host, Browser und paralleler Testlast. Der Mock wurde zum Erfassen der Animation angehalten. Die Messung erlaubt keine Aussage zur Modelllatenz. Der Film stammt aus einem separaten erfolgreichen Durchlauf derselben Hostprobe. Die letzte Änderung nach `c191a5a05` betrifft ausschließlich die Synchronisation des lokalen Labortests.

**Lokale Rechenzeiten** in Millisekunden, 20 Aufwärm- und 150 Messdurchläufe mit `s09_party`, 28 Kampagnenorten und 16 Reiseoptionen. Einlesen der Tafeln und Browserdarstellung sind ausgenommen.

| Abfrage | Median | 95. Perzentil |
| --- | ---: | ---: |
| Einzelplan bis Crownheart | 0,018 | 0,066 |
| Reisemenü mit Zeitangaben | 0,314 | 0,596 |
| Atlasprojektion | 1,103 | 1,874 |
| Nachbarn von Bell Vale | 0,817 | 1,050 |

**Prüfgrenzen.** Zwei frühere UI-Läufe erreichten je 499/500. Beim ersten konnte ein simulierter Erzähl-Timer die Sperre nach Freigabe erneut öffnen. Beim zweiten brach der Prüfstand beim Szenenwechsel einen laufenden Modulabruf ab. Der Labortest beendet die simulierten Timer und wartet nun auf das Ende der Ladevorgänge. Im ersten ST-Versuch griff die Prüfung des bewegten Pfeils noch auf den stehenden Pfeil des Halts zu. Die Probe wartet jetzt explizit auf „simuliert“. Diese Wartebedingungen betreffen ausschließlich die Tests. Die Kampfprobe prüft Zielverlust, Ressourcen, Fähigkeit, Abbruch, manuelle Übernahme und fehlgeschlagenen Weltabgleich im Browser. Chatwechsel, Swipe und Regenerate wurden zusätzlich am gemeinsamen Reset-Pfad im Hostcode geprüft. Es gab keinen vollständigen manuellen Durchspieltest aller Kampfsituationen.

**Offene Balancefrage.** Der längste Weg im vollständig bekannten Testnetz dauerte 1.395 Minuten. Die Reichweite langer Reisen und der Sprung zwischen einer groben Schätzung und einer später vollständig bekannten Straße verdienen besondere Aufmerksamkeit. In Städten und Wildnis ohne Weglinie bleibt die genaue Gehstrecke unbestimmt. Das System modelliert keine tatsächliche Position zwischen zwei Belegen. Ausgelassen wurden historische Batchvergleiche, umfangreiche Altfallrekonstruktionen und eine persönliche Spielsitzung.

## Parallelstand und spätere Übernahme

Die Arbeiten basieren auf `4d271a3a` und `14a7c81d` in `experiment/299-living-stage`. Die Produktversion im Experiment bleibt `4.3.0-c.6.6.298`. Es gibt keine Übernahme in die Produktlinie und keine persönliche Spielfreigabe.

| Commit | Inhalt |
| --- | --- |
| `d8a7faa1b` | Punkte, Inventar, Kampfnotiz, Gruppe und Kurvenfahrt |
| `76e6e4c86` | Ortsindex, öffentliche Adressen, Grenzwechsel und Atlasaktionen |
| `afd3c71e6` | Routenindex, Zeitberechnung, Teilzeit und Fortsetzung |
| `07c452f25` | Mitlaufendes Navi, gespeicherter Halt und Weiterfahrt |
| `54eb3efdc` | Präziserer Startmarker, Dienstkategorien und Abschluss der Zugbindung |
| `c191a5a05` | Reproduzierbare isolierte ST-Probe |
| `ab6611246` | Synchronisation des Prüfstands beim Wechsel der Testszene |

Während der Arbeit rückte `experiment/211-openrouter-helper-single-runner` von `6a32b6ca8` auf [Claudes .300, Teil 1](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/911b8821dfcc2f606e1313fbd4b70260dd650a77) vor. Der Dateivergleich mit diesem Paket zeigt zwei gemeinsame Dateien.

- `src/v4/geography.js` erhält hier die Navigationszuordnung. Claudes `serviceWords` und `genericAddress` behandeln die Auflösung sprachlicher Adressen. Bei der späteren Integration die Ortsauflösung von AP-01 beibehalten und die Einträge des Stadtplans gegen ihre Ergebnisse prüfen.
- `src/v4/world.js` enthält hier die Abrechnung von Ankunft und Unterbrechung. Claudes Korrekturen betreffen die Zuordnung von Orten, lokalen Schritten und Unterkünften. Insbesondere einen frei beschriebenen Herbergsbesuch nach Bekanntmachung der Adresse und einen Halt vor der Stadt gemeinsam nachprüfen.

AP-01 und AP-07 wurden nicht parallel nachgebaut. Neue Questfamilien, Handel, Kampfsystem, Modellabläufe und Streaming blieben außerhalb des Experiments. Nach gemeinsamem Review erneut die Remote-Stände prüfen. Für eine spätere Übernahme die dann aktuellen Orts-, Unterkunfts-, Quest- und Reisefälle zusammen mit dem UI-Profil und der isolierten Hostprobe ausführen.
