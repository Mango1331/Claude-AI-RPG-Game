# Avereth · Gesamtatlas auf der Spielbühne

**Build `4.3.0-c.6.6.292` · [ST-Paket herunterladen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_ATLAS/Avereth-292-ST.zip) · [Produktcommit 2d6d393d](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2d6d393d12e3844377451683731b16bfacabb828)**

## Freigabe und Grenzen

Nach GPT-Review und persönlicher Sichtung hat der Nutzer den vierstufigen Gesamtatlas für das Produkt freigegeben. Grundlage sind [der Kartentisch auf f3719fc5](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/f3719fc5180ab7a621534de7f29f883fb022cecd/recherche/AVERETH_ATLAS) und die Weltgestaltung der Phasen 1 bis 3C. Weitere grafische Verbesserungen sollen in kleinen Paketen folgen. Die persönliche Sichtung bezog sich auf den Entwurf. Die technische Prüfung der Integration erfolgte separat.

[ENT-488](../../ideenregister/REGISTER.md#ent-488) ergänzt ENT-478 bis ENT-480 und ENT-482 bis ENT-485. Ortsbuch, Reiseoptionen, Aufträge und Weltgedächtnis bleiben maßgeblich. Wegplanung, Reisezeiten aus Kartenstrecken, animierte Minimap, dynamische Grenzen, PULSE-Erweiterungen und zusätzliche Weltinhalte bleiben zurückgestellt.

Die reguläre Entwicklungslinie `experiment/211-openrouter-helper-single-runner` stand beim Abgleich bereits auf `c1ab5d84f2036046889426d438efbcb613598616`. Der enthaltene [Handel .291](../AVERETH_HANDEL_291/UEBERNAHME.md) mit Spielbühne IV Plus blieb erhalten. Der Atlas setzt direkt darauf auf. Die Produktänderungen betreffen Bühne, Versionsangaben, Werkzeuge, Tests und Dokumentation. Keine Änderung der Spielregeln, gespeicherten Ereignisse, Modellverträge oder Reiseberechnung.

## Installation in SillyTavern

[**Avereth-292-ST.zip**](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_ATLAS/Avereth-292-ST.zip) enthält den vollständigen Erweiterungsordner. Geprüft wurde die Desktopoberfläche mit ST 1.19.1 in einer isolierten Installation. Die persönliche Installation wurde nicht verändert.

Das Paket enthält 584 Dateien und ist 103.196.857 Byte groß. Die SHA-256-Prüfsumme der ZIP-Datei lautet `5ea295bb8e8fdd8e7f45a537607cab38e889cdcb56a977120cc98cbc145643df`. Die enthaltene Datei `SHA256SUMS.txt` deckt alle 583 Nutzdateien ab. Der ZIP-Test und die Einzelprüfsummen stimmen. Die Importdateien sind mit denen des .291-Pakets identisch.

1. ST schließen und den bisherigen Ordner `avereth-engine` samt eigenen Medien außerhalb des Erweiterungsverzeichnisses sichern.
2. Den vollständigen gleichnamigen Ordner aus dem ZIP nach `SillyTavern/data/<Benutzer>/extensions/` einsetzen. Direkt unter `avereth-engine/` liegen `manifest.json` und `index.js`. Die Karten unter `src/ui/stage/world/plates/` mitkopieren. Nur eigene Medien zurückkopieren.
3. ST neu starten, den Browser mit **Strg+F5** aktualisieren und die Versionsanzeige **4.3.0-c.6.6.292** kontrollieren. Für den Wechsel von .291 bleiben Charakterkarte, Preset, Lorebook und Spielstände erhalten. Die drei Dateien unter `Import/` dienen der Ersteinrichtung.
4. Eine laufende Kampagne öffnen und auf der Bühne **Atlas** wählen. Über **Mein Standort** zur tiefsten belegten Ortsansicht springen. Der Kartenpfad führt nach oben. **Ortsbuch & Reisen** öffnet die vertraute Suche, Wegeauswahl und erkundete Dungeonpläne. Nur eine ausdrücklich abgesendete Reiseaktion startet eine Reise.

[![Die Kontinentkarte im isolierten ST mit User33](abnahme/world.jpg)](abnahme/world.jpg)

## Was aus der Kampagne kommt

| Blatt | Sichtbare Information |
|---|---|
| I · Kontinent | Die fünf Mächte und beide Randgebiete sind auswählbar. Unbesuchte Länder bleiben in der Übersicht sichtbar. |
| II · Land | Nach einem belegten Besuch öffnen sich die geografische und politische Ansicht mit den festen Landschaften. Siedlungen, Abenteuerziele und Aufträge hängen vom Orts- und Auftragswissen ab. |
| III · Stadt, Dorf oder Landschaft | Stadtpläne mit festen Vierteln und Landschaften mit Teilgebieten. Dörfer können bekannte Adressen direkt tragen. |
| IV · Viertel oder Teilgebiet | Ausschnitt mit hervorgehobener Fläche und bekannten Ortszeichen. Organische Ergänzungen ohne genaue Position stehen mit ihrem tatsächlichen Namen am Blattrand. |

Die 107 Stadt- und Dorfpläne, 98 Landschaften, 392 Teilgebiete, 132 Viertel und 578 vorbereiteten Anlaufstellen sind der grafische Bestand. Die Bühne registriert dadurch keine neuen Reiseziele oder Handelsangebote. Auch ein bekanntes Gildenhaus macht andere vorbereitete Geschäfte nicht bekannt. Gekaufte Gegenstände, Dienste und Preise bleiben Sache des integrierten Handels .291.

Das Ortsbuch verwendet `knownPlace`, die bisherigen Dungeondaten und die bestehenden Reiseoptionen. Der Atlas verknüpft diesen Bestand über Reich, Elternort, eindeutige Namen und belegte Rollen mit der Zeichnung. Beispielhaft wird die bekannte Gildenhalle von Ashbridge dem dortigen Gildenzeichen zugeordnet. Die tatsächlich besuchte Schmiede ohne belegtes Viertel bekommt keine erfundene Straßenadresse. Im Dungeon weist der Weltatlas auf den Eingang, der Raumplan zeigt den erkundeten Innenbereich. Bei einer Revision wird die Sicht aus dem aktuellen Fold neu gebildet. Keine neue Save-Struktur.

Türkis zeigt Alaric, Gold die bekannten Ziele angenommener eigener Aufträge. Ein Klick im Seitenbuch kann ein Ziel hervorheben. Bei erreichter Abgabereife kann das Ziel zur Gilde wechseln. Eine Eskortenlinie braucht eine ausdrücklich beschriebene Strecke mit eindeutig bekannten Stationen auf einem benannten, kartierten Weg. Aus Start und Ziel allein wird kein Verlauf errechnet. Unstrukturierte Texte ohne sichere Zuordnung, nicht verortbare Ziele und ungesicherte Abkürzungen bleiben ohne Linie. Keine Beispielquests, Testläden, Gefahrenbeispiele, simulierten Standortwechsel oder Autorenansicht im Produkt.

[Landesblatt](abnahme/land.jpg) · [Gildenhalle](abnahme/guild.jpg) · [Jagd im Umland](abnahme/hunt.jpg) · [Dungeon](abnahme/dungeon.jpg) · [Erzählte Schmiede](abnahme/smith.jpg)

## Messungen in ST

[Messdaten und Einzelprüfungen](abnahme/result.json) · ST 1.19.1, Chromium 156.0.8078.79, Node 24.22.1, Linux, 1600 × 940, lokaler Server. Eigener Lauf mit User33 nach elf Nachrichten. Gemessen vom Klick bis zum nächsten Bild nach der Kartenbereitschaft. Die Zahlen beschreiben diese Umgebung und keine Obergrenze auf anderen Systemen.

| Aktion | Zeit |
|---|---:|
| Erstes Öffnen ab geladener Bühne | 521 ms |
| Kontinent politisch erstmals / geografisch zurück | 190 / 29 ms |
| Landesblatt Duskreach erstmals | 163 ms |
| Landesblatt politisch erstmals / geografisch zurück | 143 / 23 ms |
| Ashbridge erstmals / Wechsel ins Gildenviertel | 110 / 42 ms |
| Zehn Wiederöffnungen, Median und Spanne | 98,5 ms · 64–117 ms |
| 60 Bildintervalle beim Zoomen, Median / 95. Perzentil / Maximum | 17 / 17 / 33 ms |

Ziehen und Mausrad wurden zusätzlich über echte Zeigerereignisse geprüft. Der Intervalltest nutzt programmatische Zoomimpulse im Browser. Er misst die Bildfolge und liefert keine separate Eingabelatenz für das Ziehen.

- Vor dem Öffnen kamen keine Kartenressourcen hinzu. Der erste Aufruf lud vier Module, acht Geografiedateien und genau ein Bild. Zehn Wiederöffnungen nach dem Rücksprung zum Kontinent brauchten kein weiteres Hintergrundbild.
- Die aufwendigen SVG-Landschaften werden einmal beim Export zu WebP gerendert. Kartenflächen, Pfade, Standort, Zielzeichen und Beschriftung bleiben separat. Die Ansicht hält bis zu drei zuletzt verwendete Bildressourcen. Verdrängte Bilder können beim erneuten Besuch einen Ladevorgang erfordern. Schließen trennt den Größenbeobachter und entwertet ausstehende Zeichenoperationen.
- Nach erzwungener Speicherbereinigung betrug der JS-Heap vor der ersten Öffnung 46,40 MiB, nach dem Rundgang 49,27 MiB und nach zehn weiteren Öffnungen 49,46 MiB. Nach Rundgang und Wiederholungen jeweils 40.378 DOM-Knoten und 2.759 Listener im gesamten ST-Fenster. Dies misst weder den Bildspeicher des Grafiktreibers noch das Verhalten nach Stunden.
- Beobachtungspunkte sind die erste halbe Sekunde, ein mögliches Stocken bei hoher paralleler Browserlast, sehr große Ortslisten und die Lesbarkeit stark vergrößerter Rasterbilder. Bei der persönlichen Probe bitte dieselben Schritte zuerst in Duskreach und dann beim Wechsel zwischen mehreren Stadtplänen vergleichen. Die Detailqualität kann gezielt pro Blatt nachgezogen werden.

### Gegenprobe mit demselben ZIP

| Testbedingung | Erstes Öffnen | Wiederöffnen, Median | Zoom, Median / P95 / Maximum |
|---|---:|---:|---:|
| [Mit parallelen Browser- und Replaytests](abnahme/zip.json) | 1.058 ms | 139,5 ms | 50 / 83 / 333 ms |
| [Ohne parallele Browsertests](abnahme/zip-ohne-browserlast.json) | 882 ms | 106,5 ms | 17 / 33 / 50 ms |

Das Ruckeln ist unter Last sichtbar. Für die Belastungsprobe die Tour in der Sandbox zeitgleich mit dem UI-Profil und Offline-Replays auf derselben Maschine ausführen. Für die Gegenprobe die übrigen Browserläufe abwarten. Bei beiden Paketproben liefen noch Arbeiten ohne Browser. Die Reihenfolge und der Grad der CPU-Auslastung schwanken. Die Messung belegt längere Bildintervalle, isoliert aber keine einzelne Ursache. Die Wartezeit beim ersten Öffnen bleibt auf schwächeren Geräten ein sinnvoller Ansatzpunkt.

## Technische Abnahme

| Prüfung | Ergebnis |
|---|---|
| `npm run test:core` | 4.222/4.222 in 430 Dateien |
| `npm run test:ui` am Abschlussstand | 464/464 in 82 Dateien einschließlich sieben gezielter Projektionstests |
| [Reguläre isolierte ST-Kampagne](abnahme/kampagne.json) | 78/78 |
| [Bühne mit Revisionen](abnahme/buehne.json) | 51/51, einschließlich der Standortanzeige nach Edit, Swipe, Regenerate und Reload |
| [Atlas mit echten Archivständen](abnahme/result.json) | 28/28, keine unerwarteten Browserfehler, keine Modellaufrufe |
| [Atlas aus dem Installationspaket](abnahme/zip.json) | 28/28 im isolierten ST mit dem unveränderten Inhalt des Erweiterungsordners aus dem ZIP |
| [Vollständiger Zeichentest](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/2d6d393d12e3844377451683731b16bfacabb828/avereth-engine/tools/st_live/world_sheets.mjs) | 745 Ansichten einschließlich beider Varianten auf I und II, 578 Adressen im Seitenbuch erreichbar |
| `npm run test:release` | **Rot**. 5.120/5.121 Einzeltests vor der letzten lokalen Standortkorrektur. Der historische Replaytest und die nachfolgenden beiden Korpusvergleiche weichen von der älteren Referenz ab. Einzelheiten unten. |

Die Prüfgruppen überschneiden sich. Die sieben Projektionstests sind im UI-Profil enthalten. Die letzte Korrektur betrifft einen aktuellen Ort, dessen Lage nur auf Reichsebene bekannt ist. Im ersten Revisionslauf sprang „Mein Standort“ beim alten Bau in das Ortsbuch. Jetzt öffnet sich die Landeskarte mit dem Ortsnamen am Rand. Die Engine erhält dadurch keinen neuen Eintrag auf Ebene II. Die Bühne und das UI-Profil wurden danach vollständig erneut geprüft. Bei der Einrichtung der Sandbox meldete ST einmalig einen HTTP-500-Fehler im unveränderten .291-Basislauf. Der Wiederholungslauf bestand 47/47 Prüfungen. In den abgeschlossenen Atlasläufen trat der Fehler nicht auf.

### Kampagnen und Gegenproben

- [User33 · Ashbridge](../../testrun_10b/user-20261215-024428-290/MANIFEST.md) wurde in Kopien über ST gespeichert und neu geladen. Die Zahlen sind Nachrichtenanzahlen einschließlich Begrüßung. Nach 3 Nachrichten fehlt Mossback Warrens, nach 11 liegt der Bericht vor. Die Jagd führt zum nur grob verorteten Quarry Track. Nach 17 Nachrichten ist der Steinbruch besucht, die Gilde ist Abgabeziel. Nach 41 Nachrichten zeigt die Karte den Dungeon mit Auftragsziel, nach 71 das Marktviertel, nach 83 die organisch entstandene Schmiede. Der Rücksprung zum früheren Archivstand verwirft spätere Entdeckungen.
- User30 · Alderwatch liefert eine zweite Kampagne. Die Projektion prüft dort unter anderem Gilde, Old Crown Catacombs und Hart & Hide. Der ST-Lauf bestätigt den Wechsel von Duskreach nach Valedorn. Standort, Revision, Ereigniszahl, Charakterwerte und Eingabe blieben bei der Kartenbedienung gleich.
- Die Archivfälle enthalten keine eindeutig kartierbare Eskortenvereinbarung. Der gesonderte Zeichentest ergänzt auf einer privaten Kopie sämtliche bekannten Adressen und eine ausdrücklich festgelegte Route. Die Projektionstests prüfen auch das Ausbleiben einer Linie bei bloßer Zielangabe, fehlendem Wissen oder nicht angenommenem Auftrag. Diese Daten gehören ausschließlich zum Prüfaufbau.
- Der [Testablauf im Produktcheckout](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/2d6d393d12e3844377451683731b16bfacabb828/avereth-engine/tools/atlas/README.md) nennt die Befehle und die benötigten Dateien. Für die Paketprobe ersetzte eine temporäre Kopie des ST-Treibers ausschließlich den Installationsblock durch Entpacken von `avereth-engine/*` aus dem geprüften ZIP. Die üblichen erzwungenen PULSE-Ereignisse des Testtreibers entfielen dabei. Die Prüfungen aus `stage_world.mjs` blieben unverändert. Kein kostenpflichtiger Modelltest.

### Abgrenzung zur Replay-Referenz

Die Referenz `70ccd880` stammt aus .290. Sie ist älter als der übernommene Handel. Die offenen Änderungen sind für die Pflege der Referenz weiter relevant. Es gab weder einen Rebase der Referenz noch neue Ausnahmeregeln oder geänderte Fingerabdrücke.

- Batch vergleicht 2.235 Fälle. Auf dem unveränderten A0-Ausgangsstand .291 und auf .292 weichen jeweils 38 Fälle von .290 ab. Einer ist bereits akzeptiert, 37 mechanische Abweichungen sind offen. Neun davon liegen in den vier kurzen Läufen des fehlgeschlagenen Einzeltests.
- Modern vergleicht 298 Fälle. Beide Stände haben 144 offene Fälle und zwei veränderte bekannte Fehlerfälle (`vale-242#24`, `vale-242#34`). Die beiden mit `--write-review` erzeugten Dateien mit den 146 Einzelfingerabdrücken sind bytegleich. SHA-256 `344f2b49944776ba35dc1d2945ca09bb49c1dd147166cb5e472491a49e0552a5`.
- Entscheidend für die Abgrenzung des Atlas ist der **direkte Vergleich .291 gegen .292 mit null Abweichungen in allen 2.235 Batch-Fällen**. Auch die Unterschiede zu .290 sind identisch. Die 37 offenen Fälle betreffen Objekte und Handelsangebote. Die fachliche Prüfung dieser Altlast bleibt separat. Für den Atlas sind die geforderten Core-, UI- und ST-Prüfungen bestanden. Das allgemeine Release-Profil bleibt rot.

Zum Wiederholen die beiden Produktstände `c1ab5d84` und `2d6d393d` getrennt bereitstellen. In `avereth-engine` des zweiten Stands mit Node und dem absoluten Pfad zum ersten `avereth-engine` ausführen. Für Modern je Stand `node tools/replay/modern.mjs --write-review /tmp/modern291.json` beziehungsweise mit `/tmp/modern292.json` ausführen und die beiden Ausgaben vergleichen. Die Rückgabewerte der Modern-Prüfung zeigen die offenen Unterschiede zu .290.

```sh
node --input-type=module - /pfad/zur/291/avereth-engine <<'JS'
import { replayCorpus, compareToBaseline } from './tools/replay/replay.mjs'
const previous = await replayCorpus(process.argv[2])
const candidate = await replayCorpus()
console.log(compareToBaseline(previous, candidate))
JS
```
