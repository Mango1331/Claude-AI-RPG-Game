# Abnahme der Animationsvertiefung IV

## Technischer Abschluss IV Plus · 9e570721

Die [neue Abnahme](ABSCHLUSS.md) gilt für die Fassung nach der persönlichen Sichtprobe. Sie enthält eigene Ergebnisse für die Standardanimationen, Ausrüstung, Klassenentwicklung und Wahrnehmung sowie den Pakettest. Die folgenden Protokolle bleiben als Vergleich für die jeweiligen Vorgänger erhalten.

## Nachtrag zur Klassenwahl in IV Plus

Nach dem Abschluss der Bewegungsrunde wurde P34-09 auf [217958ba](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/217958baa9307ab966ab46e06bf1a64d30eba4bc/avereth-engine) geprüft. Das Installationspaket liest diesen Stand. Der [abschließende Galerie-Commit](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5a562c0925ca7b43bfbe7464f47bab5a0fa7f00a) verschiebt nur den Sprungpunkt für die Figurengruppe an den Seitenanfang. Die 14 gegenüber der ersten IV-Fassung geänderten oder neuen Produktdateien liegen alle unter `src/ui/stage`. Für die optische Ergänzung folgten gezielte UI- und Browserprüfungen. Der weiter unten berichtete Gesamtlauf betrifft die erste Fassung von IV.

| Nachweis | Ergebnis |
|---|---|
| `node --test --test-concurrency=1 tests/ui/stage*.test.js` | 149 von 149, keine Auslassung. Darunter alle Schablonen und Paletten, Klassenvorgaben, Rücknahme abgelehnter Eingaben, getrennte Entwürfe, Bewegung, Fokus, reduzierte Darstellung und sieben Breiten von 320 bis 1024 Pixeln. Nach dem ersten Befund bei 320 Pixeln erhielt die Klassenwahl eigene Seitenränder. |
| `node tools/st_live/isolated.mjs --mode stage` | 47 von 47 in SillyTavern 1.19.1. Die bewusst ausgelöste Stoppmeldung erschien erwartungsgemäß. |
| [Installationspaket](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_UI_EXPERIMENT_IV/pakete/Avereth-UI-290-IV-Plus.zip) | 344 Dateien einschließlich Prüfsummenliste. 10 von 10 Kontrollen am entpackten Paket mit Mage, mitgelieferter Karte und unveränderten Regeln. Die 343 SHA-256-Werte stimmten vor und nach beiden Paketproben. |
| [Erstellung und Wiederherstellung](FIGUREN.md) | 23 von 23 im unabhängigen Durchgang. 25 von 25 nochmals mit der ausgelieferten Fassung und zwei Porträtprüfungen. Zwei Chats derselben Karte, lokale Kostümeinträge entfernt, Seite neu geladen und beide Chats in ST wieder geöffnet. Keine Modell- oder Testtreiberaufrufe für die Erstellung und Wiederherstellung. |
| [Atelier](pruefstand/index.html#figuren) | Alle 86 Szenen in einem Lauf mit beiden Renderern, keine Ressourcen- oder Skriptfehler. Für alle acht neuen Proben die vier Farbpigmente in der Ausgangsszene und im laufenden Übergang geprüft. Beim abschließenden Direkteinstieg außerdem Cleave, Marktweg und Verkauf im Browser betrachtet. |
| [Archiv](index.html) | Alle elf Filme in Chromium aus dem Menü bis zur sichtbaren Wiedergabe gestartet. Skelettvergleich, Wechsel in den Prüfstand und A/B mit Eissplitter bestanden. Das Plus-Archiv enthält 126 Dateien. SHA-256 `7b6850ad788f1427bc605bc6cc22f447b414aa87a61678f59a3296c9c678a5cb`. |
| Ideenregister | Schreiben und Prüflauf erfolgreich, 207 Einträge und 476 Entscheidungen. [UI-18](../../ideenregister/REGISTER.md#ui-18) und [ENT-476](../../ideenregister/REGISTER.md#ent-476) trennen den Auftrag für die Bühne vom regulären Entwicklungsstand. |

[Einzelergebnisse für IV Plus](PLUS.json) · [Filmdateien und Prüfsummen](FILME.json)

## Erste Fassung der Animationsvertiefung

Der geprüfte Produktstand ist [b5a52d87](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/b5a52d87316c0f0bd1255970e20e7a58e59b8ead/avereth-engine). Die 44 geänderten oder neuen Dateien unter `src` liegen sämtlich in `ui/stage`. Die weiteren Änderungen betreffen Tests und Werkzeuge. Für die Abnahme wurden die Regulärlinie, die alte Galerie III und die Spielarchive nur gelesen. Für die Wiedergabe in SillyTavern wurden getrennte markierte Testinstallationen mit lokalen Antworttreibern verwendet.

## Nachweise

| Prüfung | Ergebnis | Beleg |
|---|---|---|
| Gezielte Bewegungsproben | 32/32 im gemeinsamen Durchgang zu Gesten, Stahl, Körper, Kontakt, bisherigen Rigs und Rezepten. Der getrennte Durchgang zum Körper mit realem SVG prüft auch den Pfeil in beiden Blickrichtungen | [Gelenke](BEWEGUNG.md) und [Gesten](GESTEN.md) |
| Magie | 10/10 mit Einzelproben der 37 magischen Formen bei gleicher Farbe. Alle ausgeschalteten Teile hinterlassen eine leere Effektfläche | [Komponenten](BAUKASTEN.md) |
| Reise und Handel | 19/19 einschließlich Browser, reduzierte Bewegung, Abbruch, bestätigter Halt, echte Ankunft, Gegenrichtung beim Kauf und Betragsgrenzen | [Vergleich](REISE_UND_HANDEL.md) |
| Sichtbarer Übergang | Test mit tatsächlichem Sichtpunkt außerhalb der späteren Feldkante sowie einer langen, um 51 Pixel gescrollten Liste bestanden | [Rückkehr zur Folgewahl](bilder/M45-Rueckkehr.jpg) |
| Galerie | 78 verschiedene Szenen mit den zwei Renderern in Chromium geladen und abgespielt. Beim Klick auf die 33. Szene überschritt die erste Automatisierung unter Last das Zeitlimit. Fortsetzung ab „Drei Scouts“ mit demselben Build. 32 + 46, keine gemeldeten Ressourcen- oder Skriptfehler | [Auswahl und Varianten](PROBEN.json) |
| SillyTavern 1.19.1 | 47/47 Bühnenprüfungen, 78/78 in der aktuellen isolierten Kampagne | [Einzelprüfungen](HOST.json) |
| Entpacktes ST-Paket | 10/10 mit der enthaltenen Charakterkarte und unveränderten Regeln. Alle 338 im Paket verzeichneten Dateisummen stimmen vor und nach dem Durchlauf | [Paketprüfungen](HOST.json) |
| Durchgehende Aufnahmen | 5/5 Spielzüge mit Originalauswahl, Ressourcen und Folgeansicht. Die übrigen fünf Clips sind stumme Studien | [Metadaten](FILME.json) |
| Ideenregister | Generator und getrennte Nachprüfung erfolgreich. 207 Einträge und 475 Entscheidungen | [Register](../../ideenregister/REGISTER.md#ui-31) |

Die Zahlen der gezielten Läufe überschneiden sich mit der Release-Prüfung. Sie sind keine zusätzlichen unabhängigen Testfälle. Der Browsertest der Galerie hat auch Pause und Fortsetzen, die A/B-Fassung mit Eissplitter, Material, Zeichen, Spur, Einschlag, Zaubergeste, Stummschaltung, Solo, Rücksetzen und die Seitenbreite bei 390 × 844 geprüft. Die lokale Browserumgebung blockiert `file://` per Richtlinie. Die Prüfung lieferte deshalb die unveränderten statischen Dateien ohne Außenverbindung an Chromium. Es fand kein Test per Doppelklick auf einem persönlichen Rechner statt.

## Gesamtprüfung

Der gemeinsame Lauf von `npm run test:release` dauerte 1.273,3 Sekunden und umfasste 573 Dateien sowie beide Korpusvergleiche. **Der Gesamtlauf endete mit Status 1.** 5.076 von 5.077 Tests bestanden, keiner wurde ausgelassen. In T10 blieb die mediane Aktualisierung eines langen Verlaufs mit 0,088 ms unter der Grenze von 5 ms. Der längste einzelne Abschnitt des Neuaufbaus dauerte jedoch 338,1 ms bei einer Obergrenze von 200 ms. Parallel liefen Browseraufnahmen und weitere Prüfungen. Die unveränderte Datei `node --test tests/ui/e11_atmosphere_perf.test.js` auf demselben Commit bestand separat mit 59,4 ms für den längsten Abschnitt und 0,093 ms für die mediane Aktualisierung. Kein Grenzwert wurde verändert. Dieser Nachlauf deckt den einzigen Fehler ab. Es gab keinen zweiten Gesamtlauf.

Beide Vergleiche mit `70ccd880` liefen bis zum Ende. Bei 2.235 Batch-Fällen gab es genau die bereits mit exaktem Ergebnis akzeptierte Abweichung und keine offene. Bei 298 modernen Fällen blieb kein Fall offen und kein bekannter Fehler änderte sich. Neun unvollständige physische Pfade und 37 ungenutzte aufgezeichnete Folgeschritte bleiben als Korpusdiagnose ausgewiesen. Es wurde keine Referenz umgeschrieben. [Auszug mit Messwerten und Nachlauf](RELEASE.log.txt).

Nach Abschluss folgte [79eeae4e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/79eeae4e8dd427d44f094ba8fccb022c4d5396c8) nur für das Aufnahmeprogramm. Die im Durchlauf M29 und M43 geprüfte zusätzliche Bestätigung des Flächenankers ist dort reproduzierbar. Die ausgelieferte Erweiterung blieb dabei unverändert.

## Grenzen der Hostprobe

Die isolierte ST-Prüfung startet mit `node tools/st_live/isolated.mjs --mode stage,campaign_current` nach `npm run smoke:st:check`. Der Standardtreiber nutzt für seine Tests vorbereitete PULSE-Bedingungen. Keine der vorbelegten Zeichenfolgen entspricht den fünf Eingaben der Filmproben. Bei der separaten ZIP-Prüfung liest der Prüfadapter die mitgelieferte Charakterkarte, lässt die Regeln unverändert und vergleicht jede installierte Produktdatei mit dem entpackten Original. Nur die temporäre Testkopie erhält hierfür zusätzliche Werkzeuge und Testdaten. Die Bildschleifen verwenden die öffentlich sichtbare Projektion. Die aufgezeichnete Erzählung und der strukturierte Abgleich stammen aus User33.

Der Audioregler für Effekte stand für die fünf Filme auf 100 Prozent. Die erste Pegelüberschreitung über −68 dB wird gegen den Start der ersten Web-Audio-Quelle geprüft. Das misst den Einsatz, keine lückenlose Synchronität jeder einzelnen Stimme. Zeitpunkte, Spitzen und Quellbildzahlen sind in den Metadaten enthalten. Das Aufnahmeprogramm hält das jeweilige Chromium-Bild bis zum nächsten. Ein Film mit 24 Bildern pro Sekunde kann daher auch längere Einzelbilder enthalten. Bei sehr schmalen oder schon gescrollten Formationen ist ein Übergang über die sichtbare Feldgrenze bewusst eingeschränkt.

## Wiederherstellung

Die Galerie wird im Experimentcheckout unter `avereth-engine` gebaut. Benötigt werden Node, Git mit Zugriff auf das Objekt `b27ca6c6`, tar und esbuild 0.25.12. Die beiden Eingabedateien stammen aus [User33](../../testrun_10b/user-20261215-024428-290/MANIFEST.md) und [User32](../../testrun_10b/user-20261214-180151-290/snapshot_02/). Der Sammler prüft beide SHA-256-Werte. Er schreibt die sichtbaren Darstellungsobjekte ohne den ursprünglichen Chat in die Galerie. Der Vergleich nutzt die Renderer und Styles aus dem Git-Archiv von III. Die gemeinsame Umrahmung, Bedienelemente und Daten sind aus IV.

```sh
node tools/stage_gallery/build.mjs /tmp/galerie "$USER33_JSONL" "$USER32_JSONL" "$ESBUILD"
node tools/stage_gallery/verify.mjs /tmp/galerie
```

Für das Archiv in `main` kennzeichnet `pruefstand/.gitattributes` die drei generierten JavaScript-Dateien als nicht zur zeilenweisen Ansicht vorgesehen. In der separaten ZIP sind alle für die Wiedergabe nötigen Dateien enthalten. In diesem Berichtsordner lassen sich beide Pakete unabhängig erzeugen.

```sh
python3 -I paket.py /pfad/zum/experimentcheckout /tmp/Avereth-UI-290-IV.zip
python3 -I paket.py /pfad/zum/experimentcheckout /tmp/Avereth-UI-290-IV-Plus.zip --plus
python3 -I spielproben.py /tmp/Avereth-IV-Plus-Spielproben.zip
```

Die Installations-ZIP liest den festgeschriebenen Commit über Git. Das Film- und Galeriepaket enthält die Vergleichsbilder, die statische Galerie und die lokalen Filme. Die verwendeten Schriften und ihre Lizenzen liegen in `pruefstand/fonts`. Zu den übernommenen Kulissen und dem selbst synthetisierten Ton siehe [Herkunft der Medien](../AVERETH_UI_EXPERIMENT_III/README.md#herkunft-und-wiederherstellung).

## Film- und Archivprüfung der ersten Fassung

Die ausgewählten vollständigen Aufnahmen für M15 und M45 stammen aus der Wiederholung mit gleichmäßigerer Wiedergabe. Bei der Auswahl wurden ganze Durchläufe verglichen. Der längste gemessene Abstand zweier Quellbilder im gebuchten Abschnitt betrug in diesen beiden Filmen 317 bzw. 250 ms. Die AAC-Spitzen aller fünf Filme liegen zwischen −10,7 und −9,4 dB. Die erste hörbare Stelle liegt 6 bis 21 ms nach dem jeweils ersten Tonimpuls. In den Rückwegen zur nächsten Wahl bei M29, M43 und M45 wurde die zeitweise Freigabe der Feldkante und die Rückkehr zum scrollbaren Zustand aufgezeichnet. Der M45-Magier beginnt den Rückweg bei x 198 vor der linken Feldgrenze bei x 263.

In Chromium wurden die zehn Menüeinträge des lokalen Filmarchivs einzeln zum Abspielen gebracht. Der Vergleichslink zwischen beiden Skelettfilmen und der Sprung in den interaktiven Prüfstand wurden ebenfalls erprobt. Das entpackbare Sichtungspaket dieser Fassung enthält 115 Dateien, SHA-256 `867e6f1ab0ce42505a442fc5ad420a51a057218d50fa89dd55aad4a65bd38136`. Bei der Erzeugung werden alle Dateien aus dem Archiv erneut gelesen und byteweise mit der Quelle verglichen.
