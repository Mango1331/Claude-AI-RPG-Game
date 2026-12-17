# Messung an der Produktbühne

**Anlass der Schlussmessung.** Seit dem Zwischenstand `ac90869fd` haben sich Figuren, Kostüme, Beinbewegungen und Stoffanimation geändert. Deshalb wurde allein die Kandidatenseite der Messung mit identischem Skript auf `319f8ad5f` wiederholt. Die drei A0-Datensätze blieben unverändert. Verglichen wird damit der gesamte sichtbare Umbau. Die Zahlen trennen den Aufwand der neuen Gestaltung nicht vom Einfluss der Architektur.

**Der Speicherfehler ist im geprüften Ablauf behoben.** In allen drei A0-Läufen blieben pro Duellzyklus zusätzlich 638 Knoten und vier Listener erhalten. Im Kandidaten stieg keiner dieser Zähler, obwohl die aktuelle Spielfläche 17 Elemente und eine Animation mehr umfasst. Die [isolierte Gegenprobe](#der-konkrete-speicherfehler) weist weiterlaufende Web Animations an entfernten Figuren als Ursache nach.

**Die Reise startet früher und läuft flüssiger.** Unterwegs sank die Zahl der Layoutdurchläufe pro Frame von 1,63 auf 1,02. Die drei Messungen lagen bei 26–50 bzw. 47–55 rAF/s. Der Hauptthread war im Softwarebetrieb weiter zu etwa 89 % belegt. Bei zehn simulierten Textaktualisierungen während der Reise blieb die Last hoch. Im zweiten Kandidatenlauf fielen neun lange Tasks an und die Freigabe benötigte 235,5 ms. Der Median der drei Freigaben blieb mit 108,8 ms praktisch unverändert. Die Freigabe im Gespräch war früher möglich.

**Langsamer blieben der Duellstart und die erste Atlasöffnung.** Beim Duellbeginn stieg die Reaktionszeit von 84,4 auf 117,1 ms, mit Einzelwerten von 71,9–95,4 bzw. 88,9–127,7 ms. Der Atlas benötigte im Median 469,7 statt 343,5 ms. Trotz weniger Einfügungen in den Szenencontainer lagen die Ladezeiten aller vier Szenen im Median höher. Drei Läufe in der Cloud erlauben nur eine vorsichtige Bewertung dieser Unterschiede.

## Zahlen

Verglichen werden `2a3df80ae` und `319f8ad5f`. Die Pfeile führen vom Ausgangsstand zum Kandidaten. Pro Zahl steht der Median der drei Einzelwerte, in Klammern die jeweilige Spannweite.

| Szene beim Laden | Bereit in ms | Neue Teilbäume in #avs-scene | Neu geschriebene Wertefelder | Ressourcen | MB übertragen |
| --- | --- | --- | --- | --- | --- |
| Gespräch | 1209,6 (1016,1 bis 3334,7) → 1274,5 (1139,9 bis 1535,5) | 5 → 1 | 5 → 1 | 288 → 292 | 11,13 → 11,15 |
| Reise | 1166,8 (1126,7 bis 1967,7) → 1226,1 (1024,4 bis 3103,4) | 5 → 1 | 1 → 1 | 288 → 292 | 9,87 → 9,89 |
| Duell | 965,8 (931 bis 999,7) → 1328,7 (1014,4 bis 1579) | 5 → 2 | 1 → 1 | 288 → 292 | 9,01 → 9,03 |
| Gruppe | 859,8 (843,9 bis 1097,8) → 1034,8 (886,1 bis 1251,3) | 6 → 2 | 1 → 1 | 288 → 292 | 10,71 → 10,74 |

| Abschnitt | Reaktion in ms | rAF/s | P95 in ms | Abstände ≥ 50 ms | Lange Tasks |
| --- | --- | --- | --- | --- | --- |
| Gespräch · Start | 74,4 → 82,9 | 53,08 → 50,77 | 33,3 → 33,4 | 1 → 1 | 1 → 1 |
| Gespräch · 10 Textteile | – → – | 46,45 → 58,06 | 33,3 → 16,8 | 1 → 0 | 1 → 0 |
| Gespräch · Abgleich | 42,8 → 34,2 | 57,01 → 59,99 | 33,3 → 16,7 | 0 → 0 | 0 → 0 |
| Gespräch · Freigabe | 65,8 → 42,9 | 54,01 → 57,01 | 50 → 33,3 | 1 → 0 | 0 → 0 |
| Gespräch · Atlas | 343,5 → 469,7 | 36,01 → 27,1 | 200 → 283,3 | 1 → 1 | 1 → 1 |
| Reise · Start | 107,2 → 76,1 | 46,15 → 50,78 | 49,9 → 33,3 | 1 → 1 | 1 → 0 |
| Reise · unterwegs | – → – | 44,28 → 54,18 | 33,4 → 33,3 | 1 → 0 | 0 → 0 |
| Reise · Rückkehr | – → – | 38,18 → 52,73 | 33,4 → 33,4 | 0 → 0 | 0 → 0 |
| Reise · 10 Textteile | – → – | 23,22 → 26 | 50,1 → 83,3 | 3 → 2 | 1 → 1 |
| Reise · Abgleich | 87,2 → 69,8 | 38,99 → 41,06 | 50 → 49,9 | 1 → 0 | 0 → 0 |
| Reise · Freigabe | 108,1 → 108,8 | 45,71 → 48 | 66,7 → 50 | 1 → 1 | 1 → 1 |
| Duell · Start | 84,4 → 117,1 | 53,2 → 47,55 | 33,3 → 33,3 | 2 → 2 | 1 → 2 |
| Duell · Überspringen | 22,8 → 27,7 | 59,99 → 59,99 | 16,8 → 16,8 | 0 → 0 | 0 → 0 |
| Gruppe · Start | 55,4 → 58,2 | 55,39 → 55,39 | 33,3 → 33,3 | 0 → 0 | 0 → 0 |
| Gruppe · Vormerken | 56,8 → 57,8 | 52 → 52 | 50,1 → 50 | 1 → 1 | 1 → 1 |
| Gruppe · Freigabe | 51,4 → 52,4 | 57,01 → 54,29 | 33,4 → 33,3 | 0 → 0 | 0 → 0 |
| Gruppe · Übernehmen | 97,6 → 86,7 | 38,56 → 42,86 | 66,7 → 50 | 1 → 1 | 1 → 0 |

Im verdeckten Reisetab liefen in etwa 2,4 Sekunden 0,75 (0,31 bis 1,64) → 2,4 (0,52 bis 18,61) ms Tasks und 0 → 0 Layouts. Der erste Renderdurchgang nach Sichtbarkeit folgte nach 43,2 (33,9 bis 81,7) → 37,5 (30,4 bis 60,2) ms.

| Duellzyklen | JS-Heap in MB | Knoten | Listener | Elemente im Dokument | Animationen im Dokument |
| --- | --- | --- | --- | --- | --- |
| 2 | 42,53 → 37,48 | 26985 → 7119 | 595 → 460 | 601 → 618 | 21 → 22 |
| 10 | 44,08 → 37,96 | 32089 → 7119 | 627 → 460 | 601 → 618 | 21 → 22 |
| 20 | 45,57 → 38,03 | 38469 → 7119 | 667 → 460 | 601 → 618 | 21 → 22 |
| 30 | 47,08 → 38,07 | 44849 → 7119 | 707 → 460 | 601 → 618 | 21 → 22 |

Zwischen Runde 2 und 30 veränderten sich Heap um 4,55 → 0,59 (0,59 bis 0,6) MB, Knoten um 17864 → 0 und Listener um 112 → 0.

<details>
<summary>Aufschlüsselung der Hauptthreadzeit und Layoutkosten</summary>

| Abschnitt | Layouts pro rAF | Taskzeit in % | Stil + Layout in ms pro rAF | JS in ms pro rAF |
| --- | --- | --- | --- | --- |
| Gespräch · Start | 1,09 → 1,09 | 50,11 → 44,7 | 2,55 → 2,5 | 1,54 → 1,88 |
| Gespräch · 10 Textteile | 1,5 → 1,4 | 67,25 → 53,54 | 7,78 → 4,12 | 0,63 → 0,25 |
| Gespräch · Abgleich | 1,11 → 1,1 | 36,97 → 34,99 | 2,55 → 2,16 | 0,07 → 0,04 |
| Gespräch · Freigabe | 1,06 → 1,16 | 37,05 → 28,2 | 2,22 → 1,82 | 0,83 → 0,54 |
| Gespräch · Atlas | 1,44 → 0,71 | 73,63 → 78,93 | 6,55 → 6,68 | 0,18 → 0,35 |
| Reise · Start | 1,1 → 1,18 | 62,97 → 58,75 | 4,02 → 3,17 | 1,92 → 1,32 |
| Reise · unterwegs | 1,63 → 1,02 | 88,34 → 88,78 | 3,55 → 1,89 | 0,55 → 0,54 |
| Reise · Rückkehr | 2,05 → 1,07 | 87,78 → 84,28 | 3,41 → 1,47 | 0,79 → 0,39 |
| Reise · 10 Textteile | 2,83 → 1,85 | 91,73 → 92,56 | 14,27 → 17,9 | 1,32 → 1,16 |
| Reise · Abgleich | 1,85 → 1,21 | 89,27 → 87,43 | 4,81 → 3,8 | 0,62 → 0,49 |
| Reise · Freigabe | 1,31 → 1 | 65,55 → 64,72 | 4,07 → 4,48 | 1,69 → 0,81 |
| Duell · Start | 1,19 → 1,14 | 74,9 → 76,64 | 2,34 → 3,06 | 1,43 → 1,92 |
| Duell · Überspringen | 1,2 → 1,11 | 30,33 → 33,04 | 1,37 → 1,55 | 0,21 → 0,24 |
| Gruppe · Start | 1,26 → 1,17 | 35,79 → 37,57 | 2,17 → 2,62 | 0,69 → 0,44 |
| Gruppe · Vormerken | 1,54 → 1,54 | 42,51 → 44,01 | 3,46 → 4,1 | 1,39 → 0,63 |
| Gruppe · Freigabe | 1,21 → 1,21 | 32,47 → 39,97 | 2,25 → 2,76 | 0,66 → 0,5 |
| Gruppe · Übernehmen | 1,78 → 1,6 | 67,99 → 59,93 | 6,76 → 6,56 | 3,65 → 2,4 |

</details>

Rohdaten für [A0 1](basis1.json), [2](basis2.json), [3](basis3.json) und [Kandidat 1](kandidat1.json), [2](kandidat2.json), [3](kandidat3.json) enthalten Einzelabschnitte, Zeitfenster und Browserkonfiguration.

## Versuchsaufbau

Das mitgelieferte `tools/living_stage/lab.mjs` läuft auf Loopback. Die vier Szenen verwenden Produkt-CSS, Composer, Bühne, Karten, Animationen und feste Spielstände. Der Magier im Duell hat einen vorberechneten Beleg für Flame Lance. Der Versuch spielt ihn wiederholt ab. Ein echtes Modell, eine persönliche Installation, ein schreibender Server und die ST-Oberfläche sind nicht beteiligt. Die Projektion im Labor liefert vorbereitete Zustände. Die UI-Zeiten enthalten deshalb weder ein neues Engine-Fold noch Modellwartezeit. Der Ladevorgang umfasst die Bereitstellung der jeweiligen Fixture und den Download lokaler Ressourcen.

Drei Läufe pro Stand in je einem neuen Chromium-Profil. Der Browser bleibt während der vier Navigationen derselbe. Das Gespräch startet jeweils kalt. Linux, AMD EPYC 9V74, cgroup-Kontingent 4 CPUs und 16 GiB, Node 24.22.1, Playwright 1.62.1 und System-Chromium 156.0.8078.79, 1366 × 840 CSS-Pixel, DPR 1. Headless, Skia-Software-Rasterung, Software-Compositing und ANGLE SwiftShader als gemeldeter Adapter. Keine zusätzliche CPU-Drosselung. Die Werte hängen von der Last der geteilten Cloud ab. Aussagen über Laptop-FPS, Hardware-GPU, Firefox oder die Gesamtdauer eines Spielzugs sind daraus nicht ableitbar.

### Was gemessen wird

- **Laden** läuft vom Navigationsbeginn bis zur ersten sichtbaren Bühne mit Auswahl und Figuren oder Kampffläche. Ressourcen und Schreibvorgänge werden erst nach Netzruhe und Schriften erfasst. Der MutationObserver zählt direkte Kindergänzungen der angegebenen Container. Ein Austausch kann im Kandidaten vorhandene SVGs wieder einhängen.
- **Reaktion** beginnt beim synchronen Aufruf einer Schaltfläche im Dokument bzw. beim Phasenwechsel. Sie endet beim ersten Timer nach einem Renderdurchgang mit dem erwarteten DOM. Das schätzt eine Darstellungsgelegenheit. Monitor, Betriebssystem, echte Eingabegeräte und Modell sind nicht erfasst. Der Laborstart enthält das Zurücksetzen des alten Versuchs. Die Soundbank wird durch diese rein programmatischen Klicks nicht entsperrt.
- **Gespräch und Reise** starten als Absicht. Erst das Labor reicht nach 1,25 s den Buchungsaufruf nach. Die Reaktionsmessung für den Start gilt der ersten Zwischenszene vor dieser Pause. Die Reise mit zwei Begleitern und Minikarte läuft bis zur Freigabe ohne simulierte Ankunft. Die Freigabe ohne verifizierte Zielantwort prüft daher den Abbau der Warteansicht. Die Atlaszeit endet nach der ersten fertigen Kartenprojektion im Shadow DOM.
- **Stream** hängt zehn vorbereitete Textteile an eine Chatzeile und fordert pro Frame Status und Bühne an. Der anschließende Abgleich ist ein Wechsel der Hostphase. Hier wird die Reaktion auf diese Signale untersucht, ohne Netzwerk oder den Parser des Hosts.
- **Bedienbarkeit** verlangt nach Freigabe einen freien Composer und aktiviertes „Neu“. In der Gruppe muss außerdem eine während der Sperre explizit vorgemerkte Feuerlanze auf den Ossuary Lord zur Übernahme bereit sein. Ein weiterer Klick muss genau diesen Entwurf bei freiem Aktionsknopf ergeben. Das Labor sendet ihn nie an einen Server.
- **Frames** sind Zeitabstände aufeinanderfolgender `requestAnimationFrame`-Zeitstempel. Sie zeigen freie Bildgelegenheiten und Hänger, keine bestätigten Monitorbilder. Das P95 stammt aus der geordneten Stichprobe des jeweiligen Zeitfensters. Die Tabelle zeigt dann den Median der drei P95. Die Zahl der Long Tasks ab 50 ms kommt separat vom PerformanceObserver. Kleine Zeitfenster sind empfindlich für einzelne Ausreißer.
- **Arbeitszeit** stammt aus CDP `Performance.getMetrics`. Der Anteil Taskzeit beschreibt die Belegung des Renderer-Hauptthreads im Messfenster, kein systemweites CPU-Prozent. Skript-, Layout- und Stilzeiten liegen innerhalb der Taskzeit und werden ihr nicht aufaddiert. Die CDP-Fenster schließen den Aufruf und die Rückgabe des Messskripts ein. Überschreitet die Arbeit das rAF-Messfenster, steigen auch die hier auf dessen Frames bezogenen Kosten. Im zweiten Kandidatenlauf dauerte etwa die Reise mit zehn Textteilen 917 ms bei sieben im ersten halben Sekundenfenster erfassten Frameabständen. Der neue Tab verdrängt den Reisetab real. Der Versuch prüft `visibilityState === 'hidden'`. Die Zeit bis zum ersten erneuten Renderdurchgang und die folgenden rund 540 ms stehen getrennt.
- **Dauerprobe** wiederholt 30-mal Duellstart, Überspringen und Szenenrückkehr ohne Navigation. Nach 2, 10, 20 und 30 Zyklen folgen 850 ms Ruhe und erzwungene Garbage Collection. CDP zählt auch zurückgehaltene Knoten und weitere Dokumente im Prozess. Die Messung im aktuellen Dokument zählt separat die verbundenen Elemente und Animationen. Die Zahl der von CDP erfassten Dokumente blieb pro Durchlauf konstant bei fünf auf A0 und zehn im Kandidaten. Entscheidend ist das Wachstum innerhalb eines Laufs. Heap-Angaben erfassen weder die vollständige native Speichernutzung noch Texturspeicher. Diese kurze Belastungsprobe kann keine stundenlange Kampagne absichern.

## Reproduktion

Zwei saubere, auf die oben genannten Commits gesetzte Checkouts genügen. `A0` und `KANDIDAT` zeigen jeweils auf deren Unterordner `avereth-engine`. Der Produkthelfer muss Playwright und Chromium finden. Die Skripte laufen aus diesem Messordner, der Browser darf ausschließlich die mitgelieferte lokale Laborseite laden. Die Messung speichert die Rohdaten hier. Beim Nachmessen die archivierten Dateien vorher in einen separaten Arbeitsordner kopieren oder unter anderen Namen sichern.

```bash
node referenzen.mjs "$A0" --kontrolle > ursache.json
for i in 1 2 3
do
  node probe.mjs "$A0" > "basis$i.json" || exit 1
done
for i in 1 2 3
do
  node probe.mjs "$KANDIDAT" > "kandidat$i.json" || exit 1
done
node vergleich.mjs
```

Der Browser wird für die Profilierung über CDP ohne Playwright-Fokusemulation verbunden, damit ein Tabwechsel auch wirklich ein Sichtbarkeitsereignis auslöst. Für den temporären Browser der isolierten Cloud war bei `probe.mjs` zusätzlich `LAB_NO_SANDBOX=1` nötig, weil der installierte Chromium-Sandboxhelfer nicht eingerichtet war. Das Skript belässt auf anderen Rechnern die Chromium-Sandbox standardmäßig aktiv. `vergleich.mjs` prüft gleiche Messumgebung und fehlerfreie JSON-Protokolle.

## Der konkrete Speicherfehler

[Die Gegenprobe](ursache.json) auf A0 isoliert eine Ursache. Die Duellszene wird fünfmal betreten, übersprungen und zurückgesetzt. `referenzen.mjs` zählt nach erzwungener Speicherbereinigung über `WeakRef` die noch laufenden Web Animations samt Verbindungsstatus ihrer Ziele. Eine zweite, frische Seite bricht zusätzlich direkt vor `#avs-scene.replaceChildren()` alle Animationen des abzulösenden Teilbaums ab. Diese Instrumentierung bleibt auf die Gegenprobe beschränkt.

| A0 · fünf Wechsel | Knoten | JS-Listener | Laufende Animationen auf abgetrennten Kampfflächen | Verbundene laufende Animationen |
| --- | ---: | ---: | ---: | ---: |
| Ursprünglich | 2.147 → 5.337 | 86 → 106 | 0 → 210 | 21 → 21 |
| Abbruch vor Austausch | 1.133 → 1.133 | 80 → 78 | 0 → 0 | 21 → 21 |

Schon vor dem ersten Zug blieben auf A0 in dieser Messung 120 Animationen an früheren Alltagsszenen hängen. Zur Laufzeit unterscheiden sich diese Startzahlen je nach Reihenfolge der asynchronen Modulimporte. Im Zielbild muss die Präsentation jede dauerhaft animierte Figur entweder tatsächlich weiterverwenden oder ihre Animationen bei der Ablösung beenden. Das Ersetzen der HTML-Teilbäume allein genügte in Chromium nicht.

## Gegenprobe mit wechselnder Reihenfolge

Die Hauptmessung zeigte längere Reaktionszeiten bei der ersten Atlasöffnung und dem Start des Duells. Auch der p95 beim Reisestream streute zwischen den Ständen stark. Deshalb vergleicht eine [weitere, gezielte Messung](paare.json) nur diese drei Ausschnitte. Derselbe Browser lädt beide Produktstände von je einem eigenen lokalen Lab-Server. Die Reihenfolge über vier Paare lautet AB, BA, AB, BA. Jede Szene beginnt nach einer neuen Navigation, Netzruhe und Schriften. Der erste Stand in einem Paar hat somit keinen systematischen Vorsprung. Beim Stream entfällt der Tabwechsel, die Karte wird direkt nach Laden der Gesprächsszene geöffnet. Daher sind die Werte **innerhalb** dieser Gegenprobe vergleichbar. Die Hauptmessung und der Gegenversuch werden getrennt ausgewertet.

| Messgröße | A0 · vier Werte | Experiment · vier Werte | Median A0 → Experiment |
|---|---|---|---|
| Duellstart, ms | 144,2 / 84,8 / 84,5 / 89,5 | 92,7 / 151,3 / 72,2 / 88,8 | 87,15 → 90,75 |
| Atlasöffnung, ms | 285,8 / 315,7 / 252,6 / 278,9 | 386,0 / 308,0 / 206,0 / 244,4 | 282,35 → 276,20 |
| Reise mit Text, rAF/s | 36 / 36 / 29,04 / 19,35 | 36,78 / 42,58 / 44,01 / 42,59 | 32,52 → 42,59 |
| Reise mit Text, p95 in ms | 49,9 / 33,4 / 50,1 / 66,7 | 49,9 / 33,4 / 33,4 / 33,4 | 50,0 → 33,4 |

Aufruf mit beiden Verzeichnissen wie oben über `node probe.mjs "$A0" "$KANDIDAT" > paare.json`. Median bei vier Werten als Mittel der zwei mittleren Werte. Die Reihenfolge allein beseitigt Schwankungen der Cloud und Effekte durch das Wiederverwenden eines Browsers nicht. Der Befund zum Stream hängt vom Ablauf ab. Die große Differenz bei der Atlasöffnung ist in der Gegenprobe nicht stabil. Beim Duell bleibt der Kandidat im Median etwas langsamer. Eine durchgängige Verbesserung aller Spitzenzeiten ist nicht nachgewiesen.
