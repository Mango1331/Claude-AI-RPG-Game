# Technische Sichtung · Experiment 299

**Implementierung** · [experiment/299-living-stage](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/299-living-stage) · [4d271a3a9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/4d271a3a95d25dd651a076abf65d19afe0fba86b)<br>
**Basis** · `experiment/211-openrouter-helper-single-runner` auf `6a32b6ca84411155c0ee287c559ead4650489c2f`, Version .298. Die 299 ist die Nummer des Versuchs. Keine Änderung der Versionsdateien oder Produktreferenzen.<br>
**Vergleich** · [Gesamtdiff](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/6a32b6ca84411155c0ee287c559ead4650489c2f...4d271a3a95d25dd651a076abf65d19afe0fba86b) · [Liste aller 42 Dateien](Dateien.txt)

## Gezielte Abnahme

**193 von 193 Tests bestanden**, 0 Fehler, 0 übersprungen, 0 abgebrochen. Auf dem oben genannten Abschlusscommit liefen alle 46 `stage_*.test.js` und drei angrenzende HUD-Dateien in rund 104,5 Sekunden. [Protokoll](Tests.txt). Zusätzlich war `git diff --check` gegen die Basis sauber. Keine historischen Testsammlungen oder kostenpflichtigen Modellaufrufe.

| Betrachtung | Beobachtung |
|---|---|
| Wiedererkennung | Drei unterscheidbare Figuren im Gildenstand. Die Sera-Zeichnung bleibt von der Gilde über die Reise bis zum Kampfzeichner gleich. Warten und Verdeckung schließen Reisefiguren aus. |
| Gesten | Sieben Bewegungsabläufe mit endlichen Gelenkwerten und gleichem Anfang und Ende. Negationen, Metabefehle, ungültige Zeilen, Wechsel und Abbruch geprüft. Absicht und Ergebnis sind getrennt. |
| Vollständige Oberfläche | Echte Bühnen-, Buch-, Atlas- und Composer-Module in Chromium mit lokalem Host. 120-ms-Probe ohne nachlaufenden Beleg, Abbruch, reduzierte und ausgeschaltete Bewegung, Tresen, Siegel und Reisefolge geprüft. |
| Orientierung | Verdeckte oder nicht zugeordnete Ziele ohne Marker, gemeinsame Markierung von Dungeon und Auftrag, reine Gebietskenntnis, nur sichtbare Nachbarn, Klick zum Blatt, Umschalten, Ausblenden, Neuladen und Überspringen. Nach Bildkorrektur auch Abstand zwischen Karte und Werten bei 1100 und 1280 Pixeln geprüft. |
| Kampf | Monotoner Zeitverlauf, gleiche Kontakt- und Endpunkte, Absorption und Ausweichen, Fall und Belohnung, 3×-Abspieltempo, Überspringen. Eine Vormerkung im Abgleich erzeugte keinen Entwurf. Nach Verwerfen war die Notiz entfernt. Bei expliziter Prüfung entstand im Composer „Flame Lance → Ossuary Lord · 14 MP“. Kein Versand. |
| Zustandsgrenze | Im Prüfstand wurden Momentaufnahmen vor und nach der Darstellung verglichen. Eine lokale Eingabe und eine temporäre Chatzeile steuern die Probe. Sie gehen an keinen Speicher und keinen Provider. Buchungen für Kampf, Kauf und Auftrag stammen aus feststehenden Testbelegen. |

### Laufzeitprobe

[Messdaten](Messung.json) · Ein Durchlauf im lokalen Chromium 156.0.8078.79, 1366 × 840. Die vorgewärmte Gesprächsszene wurde rund 45,6 Sekunden beobachtet. Die erste aktivierte Geste war nach etwa 47 ms am DOM feststellbar. Der Median der Abstände zwischen den Frame-Rückrufen lag bei 16,7 ms, das 95. Perzentil bei 42,6 ms. Über alle acht Stichproben während Vorbereitung, Erzählung und Weltabgleich blieben 566 Elemente unter der Bühne. Je nach Pose waren 72 bis 115 Animationen aktiv. Nach Abbruch blieben 538 Elemente und 40 Grundanimationen. Es erschien kein Beleg. Zustand und Composer blieben unverändert.

Das misst die Terminierung der Browser-Rückrufe auf diesem Rechner. Es ist keine GPU-Messung, kein Beweis für dauerhafte Speicherstabilität und keine garantierte Bildrate in SillyTavern. Die Messung entstand vor der letzten reinen CSS-Korrektur der kleinen Karte. In der gemessenen Szene war die Karte aus. Die Aufnahmen zeigen repräsentative, kurze Ausschnitte. Animationsphasen, Last und Bildschirmaufzeichnung können die sichtbare Geschwindigkeit beeinflussen.

### Gefundene und behobene Probleme

* Die neue Händlergeste traf im isolierten Kurzbelegtest auf einen unvollständigen DOM-Ersatz. Der Zugriff auf den optionalen Figurenknoten ist nun abgesichert.
* Die erste Gegenprobe prüfte Großschreibung des Handelsbelegs zu strikt. Der Test prüft weiterhin Betrag und Kaufart.
* Während der Einblendung wanderte „Überspringen“ kurz mit der Kopfzeile. Die Taste ist jetzt vom ersten Bild an fest. Höheres Tempo und tatsächliches Überspringen werden getrennt geprüft.
* Schmale Spalten zentrierten kleine Bewohner ursprünglich zu hoch. Die Zeichnungen richten sich jetzt am unteren Rand ihres Figurenfelds aus. In der horizontalen Leiste überdeckte die rechte Karte Ausrüstung. Das korrigierte Bild zeigt beide Bereiche nebeneinander.
* Die Galerie wurde über einen lokalen HTTP-Server geprüft. Alle 20 JPEGs konnten dekodiert und alle sieben H.264-Filme im Browser gestartet werden. Der einzelne MP4-Upload zum Studium wurde von der automatischen Freigabeprüfung wegen der Binärdatei abgelehnt. Auf main umfasst die Galerie daher sechs Filme. Das lokale ZIP enthält alle sieben. Direkte `file:`-Navigation war im verwalteten Prüf-Browser gesperrt. Bei gleichartiger Einschränkung im entpackten Ordner z. B. `python -m http.server 39399 --bind 127.0.0.1` starten und [Sichtung im Browser](http://127.0.0.1:39399/Sichtung.html) öffnen.

## Umfang und Grenzen

| Dateien in `avereth-engine` | Aufgabe |
|---|---|
| `index.js` | Übergibt der Bühne nur die Information, ob ein Weltauftrag läuft und keine unklare Providerbelegung besteht. |
| `src/ui/stage/` · `rig-*.js`, `rig.js`, `portraits.js`, `surface.js`, `continuity.js`, `counter.js` | Modulare Figuren, sichtbare Merkmale, Körperhaltung und identische Zeichnung über mehrere Darstellungen. |
| `living.js`, `presentation.js`, `interlude.*`, `voyage.*`, `rewards.*` | Handlungsbeginn, Abbruch und Übergabe an bestätigte Reise, Handel oder Gildenbeleg. |
| `frame.*`, `combat*.js`, `combat.css` | Darstellungseinstellungen, Kartenplatz, Kampffläche, Vormerkung und Effekte. |
| `world/pocket.js`, `world/projection.js`, `world/view.js`, `world/layout.js` | Vorhandene Atlasblätter, bekannte Orte und ausklappbare Nachbarn. |
| `tests/ui/stage_{duel,living,living_browser,pocket,resident}.test.js` | Neue Modell-, Bewegungs- und Browserprüfungen. |
| `tools/living_stage/` | Lokaler Prüfstand, Bildschirmaufnahmen und Zeitprobe. |

Der vorhandene Composer bleibt der einzige Weg zum Entwurf. Die Mechanik, Zustandsprojektion der Engine, Zeit- und Preisberechnung, Quest- und Ortsdaten, PULSE sowie Modellpfade bleiben unangetastet. Auf `main` enthält nur dieser Forschungsordner neue Dateien. Die zwischenzeitlichen Ergebnisse des Naturtests, der Claude-Prüfung und des GPT-Gegenreviews wurden per Fast-forward erhalten.

**Offen vor einer möglichen Übernahme** · Im echten ST-Host insbesondere einen verspäteten oder fehlgeschlagenen Weltabgleich, Swipe, große Gruppen, veränderte Zielmenge, kompakte Seitenleiste und eine schwächere GPU prüfen. Der Prüfstand spielt die Phasen lokal ein. Die beiden kurzen Galerieduelle haben synthetische Ausgangsdaten, teils ohne Ortsnamen und mit Runde 0. Er bildet weder einen Live-Provider noch das gesamte ST-Ereignisverhalten ab. Der mechanische Kampfmodus, Ortsfreischaltungen und neue Reisedauern sind nicht Teil dieses Experiments.

## Reproduktion

Nach der [lokalen Einrichtung](README.md#lokale-probe) im Verzeichnis `avereth-engine` ausführen. Für die automatisierten Prüfungen sind Playwright und Chromium erforderlich. Bei Bedarf `AVERETH_CHROMIUM_EXECUTABLE` auf die eigene Chromium-Datei setzen. Für die Aufnahme zusätzlich FFmpeg mit libx264 bereitstellen und einen leeren Ausgabeordner mit genügend Platz für temporäre JPEG-Einzelbilder wählen. Der einfache Prüfstand benötigt diese Extras nicht.

```sh
node --test --test-concurrency=2 tests/ui/stage_*.test.js tests/ui/hud01_approach.test.js tests/ui/hud10_target.test.js tests/ui/u29_trade_hud.test.js
node tools/living_stage/sample.mjs
node tools/living_stage/capture.mjs ./buehne-aufnahmen
```

Die Medien sind mit relativen Pfaden verknüpft. Die Galerie zeigt MP4 in 1280 × 800 und die Ansicht als JPEG überwiegend in 1440 × 900. Das kompakte Beispiel misst 1100 × 710. Die Prüfsummen in [SHA256SUMS](SHA256SUMS) gelten für die Medien und Begleitdateien.
