# Avereth · Feinschliff I

**Engine 4.3.0-c.6.6.294** · [Produkt auf A0](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/3c8da461065d90bd7e0ddae98e71af212a1d96ba/avereth-engine) · [Komplettpaket für SillyTavern](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_FEINSCHLIFF_I/Avereth-294-ST.zip) · [Bestandsprüfung und offene Fragen](BESTAND.md) · [ENT-490](../../ideenregister/REGISTER.md#ent-490)

Der häufigste Anlass für eine Änderung war ein kleiner Bruch im Spielablauf. Nach der Inventarsuche verlor die Figur kurz ihre Bewegung. Beim Filtern des Angebots konnte ein Teil des bezahlten Betrags unsichtbar werden. Beim Schließen der großen Karte ging der Ausschnitt verloren. In allen drei Fällen genügte es, eine bestehende Ansicht gezielter zu aktualisieren oder wiederherzustellen.

[Ausgangsstand .293](../AVERETH_WERKSTATT_CHARAKTER/UEBERNAHME.md) · [Alle Produktänderungen](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/c6940e92d...3c8da4610) · [Anleitung auf A0](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/3c8da4610/avereth-engine/docs/BUEHNE_290.md)

## Lokal aktualisieren

1. [ZIP laden](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_FEINSCHLIFF_I/Avereth-294-ST.zip), SillyTavern schließen und den bisherigen Ordner `avereth-engine` einschließlich eigener Medien außerhalb von `extensions` sichern.
2. Den vollständigen gleichnamigen Ordner aus dem Archiv unter `SillyTavern/data/<Benutzer>/extensions/avereth-engine/` einsetzen. `manifest.json` und `index.js` liegen direkt darin. Nur eigene Medien zurückkopieren.
3. SillyTavern starten, mit **Strg+F5** neu laden und in der Erweiterungsverwaltung **4.3.0-c.6.6.294** prüfen. Von .293 aus bleiben Karte, Lorebook, Preset und Kampagne erhalten. Bei einer Ersteinrichtung der Anleitung `START-HIER.md` im Archiv folgen.

Das ZIP umfasst 103.251.501 Byte. SHA-256 ist `310e7ace6602dfc99742b58df326978146f55a69ed18b7f47ad42966e86122b2`. Die persönliche Installation war kein Testziel.

## Gestaltungsvergleich

### Figur und Klassenwahl

Die Form lässt sich vor der Auswahl erkennen. Alle sieben Miniaturen verwenden die Farben und den Kopf der tatsächlichen Figur. „Kurz“ hat eine gebogene Stirnpartie und eine klar freigestellte Schläfe. „Windzerzaust“ fällt in mehreren Strähnen nach hinten. „Wellen“ und „Haarknoten“ ergänzen eine offene und eine hochgesteckte Silhouette. Locken, hoher Zopf und Flechtzopf behalten ihre Form. Die fünf bisherigen Kennungen bleiben gültig. Ältere Figuren mit den beiden nachgezeichneten Frisuren erhalten beim Laden die neue Zeichnung.

| .293 · Warrior | .294 · Warrior |
|---|---|
| [![Klassenwahl mit Textknöpfen](abnahme/spiegel-vor.jpg)](abnahme/spiegel-vor.jpg) | [![Klassenwahl mit direkten Miniaturen](abnahme/spiegel-nach.jpg)](abnahme/spiegel-nach.jpg) |

![Die fünf bisherigen Frisuren in Kastanie und Silber](abnahme/hair-vor.jpg)
![Sieben Frisuren in Kastanie und Silber](abnahme/hair-nach.jpg)

[Wellen in der Nahansicht](abnahme/waves.jpg) · [Haarknoten bei 430 × 860](abnahme/pocket.jpg). Bei einem schmalen, geteilten ST-Fenster sind die unteren Optionen durch Scrollen erreichbar. Die Bühne verwendet weiter denselben Gelenkkopf, dieselbe Grundklasse und die Schablonen für tatsächlich getragenes Gerät.

### Cleave

Die gewählte Geste bleibt der breite fallende Hieb. Die frühe Probe mit gleich breitem Licht verdeckte das erste Ziel zu lange. Die übernommene Spur setzt schmal an der Klingenspitze an, öffnet sich über der Gruppe, zieht nach unten aus und gibt die Figuren nach dem Kontakt früher wieder frei. Es gibt keinen weiteren Angriff.

| .293 | .294 |
|---|---|
| ![Bisheriger Bogen](abnahme/cleave-vor.jpg) | ![Überarbeiteter Bogen](abnahme/cleave-nach.jpg) |

Die [Chromium-Vergleichsprobe](abnahme/vergleich.cjs) ruft die jeweiligen Produktfunktionen auf. Die sechs Bilder pro Seite von links oben bis rechts unten verwenden dieselben Griff-, Spitzen- und Zielpositionen. Die grauen Kreise sind Hilfsmarken. Die vollständige Kampfregie bleibt bei der gebuchten Ereignisfolge. Arcane Wave, Fan of Blades, Long Lunge, Ausweichen, Barriere und die [weiteren Gesten](../AVERETH_UI_EXPERIMENT_IV/BAUKASTEN.md) bleiben erhalten.

### Licht und Medien

Am nächtlichen Weg und im Wald steigen einzelne warme Lichtpunkte auf. In Schmiede und Abendmarkt sind sie bernsteinfarben, in Kristallhalle und Heiligtum kühl. Zwei kleine CSS-Animationen liegen seitlich über der Bildfläche. Sie laufen nur bei voller Bewegung ohne angeforderte Systemreduktion. Persönliche Bilder bleiben frei davon. Herkunft sind eigene CSS-Verläufe in `scenery.css` über den [bestehenden Bühnenmedien](../AVERETH_UI_EXPERIMENT_III/README.md). Die 34 Bilder und der Audiobestand bleiben unverändert. Kein weiterer Download oder eigener Skripttakt pro Bild.

Eine laufende Animation allein belegte noch keinen sichtbaren Effekt. Die erste Kontrollaufnahme war pixelgleich mit ausgeschalteter Bewegung. Nach Korrektur der Ebenenreihenfolge prüft der Browsertest zusätzlich den Bildunterschied bei angehaltener Animation.

## Bedienung

| Situation | Verhalten in .294 |
|---|---|
| [Gepäck](abnahme/quantity.jpg) und [Vor Ort](abnahme/ground.jpg) | Bei Stapeln stehen Minus, Menge, Plus, „Alle“ bzw. „Max.“ und die Aktion zusammen. Für Einzelstücke bleibt der direkte Weg erhalten. Nur ganze Stückzahlen von 1 bis zum Bestand und höchstens 9.999 pro Befehl sind zulässig. Die Bestätigung beim Fallenlassen nennt die Menge. Die vorhandenen Befehle `#drop` und `#take` buchen den Vorgang. |
| [Handel mit Monsterbeute](abnahme/korb.jpg) | „Warenkorb ansehen“ zeigt alle gewählten Positionen der Handelsrichtung einschließlich ausgefilterter Waren, Menge mal Einzelpreis und Zeilensumme. „Zurück zum Angebot“ kehrt zur Suche zurück. Erneutes Anklicken der aktiven Seite erhält den Korb, Wechsel der Richtung beginnt einen neuen. Eine ungültige Zeile blockiert den ganzen Abschluss, auch während andere Zeilen geändert werden. Preise und Nachfüllung sind unverändert. |
| [Großer Bestand](abnahme/bestand.jpg) | Suche und Auswahl im Gepäck erneuern nur den betroffenen Bereich. Das bestehende Figurenbild bleibt montiert. Anprobe, Einzelrücknahme und gemeinsame Prüfung über „Änderungen übernehmen“ bleiben erhalten. |
| [Atlas](abnahme/favorite.jpg) | Der Stern im Ortsbuch merkt eine bekannte Stelle. Favoriten im Ortsbaum und unter „Orte“ öffnen den aktuellen Ortseintrag. Eine Reise erfordert weiterhin eine eigene Handlung. Beim erneuten Öffnen am selben Ort kehren zulässiges Blatt, Modus und Ausschnitt zurück. Ein explizites Ziel hat Vorrang. Pfeiltasten verschieben die fokussierte, vergrößerte Karte. Strg+Mausrad bleibt dem Browser. |
| [Dungeon](abnahme/dungeon.jpg) | „1 von 1 bekannten Räumen besucht“ lässt weitere unbekannte Räume offen. Das Ortsbuch zeigt offen liegende, selbst abgelegte Stücke in besuchten Räumen des aktiven Dungeons. Verborgene, fremde, verpackte, im Besitz einer Figur befindliche oder wieder aufgenommene Stücke bleiben außen vor. |
| [Spielende](abnahme/abschied.jpg) | Ein Abschied ersetzt die technische Statusmeldung. Zum Nachlesen öffnen sich die Chronik oder der ST-Chat. Die Bühne bietet weder Kampf noch Rast an. Der Verlauf wird durch die Anzeige nicht verändert. |

Favoriten und Kamera sind Browserpräferenzen je Profil und Kampagnenstart. Sie werden nicht in einen exportierten Chat geschrieben. Ableger mit demselben Kampagnenstart im selben Profil können die Präferenzen gemeinsam nutzen. Ein Ort muss in der aktuellen Revision bekannt sein und zur gespeicherten Kennung, Ortsart, Bezeichnung und übergeordneten Stelle passen. Aus einem späteren Spielstand werden keine Namen oder Wege in einen früheren übernommen.

Beim ersten Standardaufruf lädt das geografische Kontinentbild parallel zu den Kartendaten. Die weiteren Bilder folgen bei Bedarf. Der Test zeichnet Erstaufruf und Wiederöffnungen auf. Die Messung im geteilten Testsystem ist kein belastbarer Geschwindigkeitsvergleich mit .293.

### Welche Bilder zeigen einen Testaufbau?

[Eigene Ablage](abnahme/ablage.jpg) und [Abschied](abnahme/abschied.jpg) zeigen die produktiven Ansichten [auf einer Kopie von `s06_dungeon`](abnahme/ansichten.cjs) mit ergänzten Testdaten. Beim Ablagetest liegen acht sichtbare Stücke Mondglas und ein verdeckter Stapel im selben Raum. Nur das Mondglas erscheint. Für den Abschied ist die Figur in der Kopie als gefallen markiert. Diese beiden Aufnahmen dokumentieren die Anzeige ohne tatsächlichen Tod einer Kampagne. Die übrigen Bildschirmfotos außer den beiden Grafikvergleichen stammen aus dem isolierten SillyTavern.

## Technische Abnahme

### Paketprüfung · 86 von 86 Prüfpunkten

Alle sieben Läufe verwendeten den vollständigen entpackten Ordner aus dem ausgelieferten ZIP in einer markierten Wegwerfkopie von SillyTavern 1.19.1. Die Sandbox-Prüfung blieb aktiv. Für diese Läufe wurde nur der Installationsschritt des lokalen Prüfwerkzeugs von Quellkopie mit erzwungenem PULSE-Testfenster auf direktes Entpacken umgestellt. Die Erweiterung selbst blieb unverändert. [ZIP-Prüfung und Bytevergleich](abnahme/paket.txt) belegen 594 geprüfte Einträge plus Prüfsummenliste und 590 installierte Dateien, alle identisch mit Archiv und Produktstand.

| Prüfung | Ergebnis | Auszug |
|---|---:|---|
| [Feinschliff](abnahme/polish.json) · [Prüfablauf](abnahme/stage_polish.mjs) | 9/9 | Sieben Miniaturen, 430 × 860 ohne horizontales Überlaufen der Auswahl, Figur bleibt bei Suche bestehen. Abbruch ohne Buchung, dann 3 von 10 Fellen ablegen, 2 aufnehmen, nach Reload 9 im Gepäck und 1 am Boden. Zoom und Stern ohne Spielzug. |
| [Heldenatelier](abnahme/atelier.json) | 7/7 | Einzelwechsel, gesamter Ausrüstungsplan, Neuladen, Punkte, 198 Gegenstände und 48 Fähigkeiten, 412 × 850, [User33 im Werdegang](abnahme/archive.jpg) sowie [Sternbild im großen Testbestand](abnahme/many.jpg). |
| [Tresen](abnahme/counter.json) | 10/10 | Kauf, Rückkauf, Beute, Rüstung, Unterricht, Behandlung, Tränke, Gespräch. Zusätzlich Korb geöffnet und Rechenzeile geprüft. Beim Verkauf ergaben 120 × 4 und 5 × 11 insgesamt 535 Gold. Der Beutel stieg von 380 auf 915 Gold. |
| [Atlas](abnahme/world.json) | 28/28 | [Kontinent](abnahme/welt.jpg), Landesblatt, Stadt, Viertel, Gilde, Jagd, Drag und Zoom, bekannte und noch unbekannte Orte, wechselnde Präfixe des echten User33-Archivs. Erstaufruf 2.621 ms, zehn Wiederöffnungen 95–511 ms, Bildabstand im Zoomtest im Median 67 ms und im 95. Perzentil 117 ms unter paralleler Testlast. |
| [Medien](abnahme/media.json) | 17/17 | [Getrennte Tonkanäle](abnahme/audio-760.jpg), Ersatzbild und eigene lokale Testmedien, Tastenkürzel gegenüber Texteingabe, Bildausschnitt bei 760 × 740, 760 × 820, 980 × 770 und 1.440 × 900. |
| [Figuren](abnahme/final.json) | 10/10 | Alle drei Klassen, [Schild](abnahme/shield.jpg), leere Hand und Entwicklung zum Leybound Savant in [Szene](abnahme/savant.jpg), [Charakterbuch](abnahme/profile.jpg) und [Zielwahl](abnahme/selection.jpg). Nur bekannte Wahrnehmungsstufen. |
| [Kampf](abnahme/combat.json) | 5/5 | [Arcane Wave](abnahme/g20-wave-attack.jpg), Ziel und Band, erneutes Laden, Folgerunde und Rückkehr zum vorherigen Verlauf. Kopie der User22-Ausgangsfolge mit gezieltem Gefechtsaufbau. |

Diese Zählung umfasst die Schutzprüfungen der jeweiligen Läufe. Der Gefechtstest erhielt sechs lokale Testantworten. Die übrigen sechs Prüfungen bedurften keiner Modellantwort. Keine kostenpflichtigen Aufrufe, keine Änderungen an persönlichen ST-Profilen. User33 wurde als Archivkopie geladen. Große Inventare, Gegnerstellungen und Entwicklungsszenarien sind gezielte Prüfdaten.

### Produkt und Replays

- Die [gezielten Prüfungen](abnahme/licht-mengen.txt) erfassen die sichtbare Lichtebene, den Ersatz bei fehlendem Bild, die einzeilige Mengenwahl, gesperrte Werte, Kamera und Profilwechsel sowie die Abschiedsansicht. Ergänzend liefen die Gruppen zu Gesten und Medien (57/57) und zu Inventar, Büchern, Atelier und Handel (29/29) während der Entwicklung.
- Bei der ersten Sichtung hatte die Mengenwahl noch den Listenstil der Personenauswahl geerbt. `48db1c0d9` trennt die Klassen, `3c8da4610` korrigiert die Lichtebene. Die begonnenen Release-Läufe der beiden Zwischenstände wurden beendet. Für die Abnahme zählt ausschließlich die vollständige Prüfung des letzten Stands.
- [Registerprüfung](abnahme/register.txt) mit Git-Quellen, 209 Einträgen, 490 Entscheidungen und 409 historischen Kennungen. UI-29 war bereits mit der Architekturübernahme erledigt. HANDEL-05 trennt den direkten Korb von freier Verhandlung. Die Teilstände von UI-03, UI-22 und UI-I6 sind präzisiert. Details und weitere abgewogene UI-Ideen stehen in der [Bestandsprüfung](BESTAND.md).
- [Release-Profil](abnahme/release.txt) auf `3c8da461065d90bd7e0ddae98e71af212a1d96ba` mit `npm run test:release`. **5.131/5.131** aus 583 Dateien (430 Core, 84 UI, 68 Replay, 1 Host), ohne Auslassungen, zusätzlich beide Korpusvergleiche bestanden.
- [Eigenständiges UI-Profil](abnahme/ui.txt) mit `npm run test:ui`. **472/472** in 84 Dateien auf demselben Commit, ohne Auslassungen. Diese Prüfungen sind auch im Release-Profil enthalten.
- Kein Unterschied in **2.235 Batch- und 298 Modern-Fällen** zur Referenz `2d6d393d`. Die [bekannten Grenzen](../AVERETH_WERKSTATT_CHARAKTER/REPLAY_293.md) bleiben bestehen, darunter `vale-242#24` und `#34`, neun unvollständige Archivpfade und 37 ungenutzte aufgezeichnete Folgeantworten. Keine neue Ausnahme oder Anpassung der Referenzen.
- [Isolierte Standardkampagne](abnahme/standard.json) mit `npm run smoke:st:isolated` und dem unveränderten Testaufbau aus A0. **78/78** in SillyTavern 1.19.1 und Chromium 156, keine Seitenfehler, 64 lokale Testantworten. Sie lief nach den Paketprüfungen und getrennt vom Release- und UI-Profil. Der einzelne Speicherkonflikt aus .293 wurde dabei nicht beobachtet. Das ist keine Entwarnung für parallele Hochlast. Speicherpfad und Sperren sind unverändert.

## Übernahme und nächste Sichtung

Nach technischer Abnahme wurde `experiment/211-openrouter-helper-single-runner` von `c6940e92d` auf `3c8da4610` vorgezogen. Die Änderungen verteilen sich auf Figur, Inszenierung und Licht (`d796ac6e0`), Tresen und Inventar (`a6c3a760e`), Karten und Abschied (`eba88a187`), Versionspflege (`11c67e0e5`) sowie die zwei Sichtkorrekturen. Die parallelen Beiträge auf main bis `ea2a51741` sind enthalten. Die Arbeiten an Gildenabenteuern, Bevölkerung, Weltmechanik und Erzähler bleiben eigenständig.

Für die persönliche Sichtung bieten sich zwei kurze Wege an. Bei der Klassenwahl „Kurz“ und „Wellen“ im Spiegel vergleichen, anschließend im Spiel Cleave bei 1× ansehen. In einer laufenden Kampagne ein bekanntes Ziel markieren, die vergrößerte Karte schließen und wieder öffnen. Am Tresen zwei Positionen auswählen, eine davon herausfiltern und den gemeinsamen Betrag im Warenkorb prüfen.

**Offen bleibt die Namensentscheidung** zu „Arcane Eruption“. Bis dahin heißt die Fähigkeit weiterhin „Arcane Wave“. Für eine mögliche Verdichtung langer Gruppengefechte, eine individuelle Hörprobe, das Anheften von Kampfzielen und die weiteren [zurückgestellten Punkte](BESTAND.md#verbleibende-fragen) gibt es keine automatische Freigabe.

> **Rohdaten aus dem Dateibaum entfernt (Dokumentationskonsolidierung, 17.12.2026).** 1 Dateien (98.5 MiB; `*.zip`) liegen nur noch in der Git-Historie. Letzter vollständiger Stand: Commit `cedc7aef`; Originalpfade, Größen und Blob-SHA stehen in [entfernt.tsv](../AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/entfernt.tsv). Wiederherstellen: `git checkout cedc7aef -- <pfad>`. Auswertungen, Manifeste und Prüfsummen bleiben hier.
