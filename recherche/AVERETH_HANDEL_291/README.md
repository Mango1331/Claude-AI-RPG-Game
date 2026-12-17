# Avereth · Am Tresen

**Auf A0 übernommen · 4.3.0-c.6.6.291** · [Entscheidung, Abnahme und Update](UEBERNAHME.md) · [Aktuelles ST-Paket `c1ab5d84`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_HANDEL_291/Avereth-291-ST.zip)

## Archiv der Reviewrunde vom 15.12.2026

Bei Fenn zwei Rüstungen in den Korb legen, einmal bestätigen und den Restbeutel prüfen. In der Lernstube einen Skill Stone und Unterricht zusammen bezahlen. Im Reisebedarf alle Pfeile mitnehmen und einen Tag später nach dem Nachschub sehen.

[Interaktiver Prüfstand](Avereth-Handel.html) · [Film, 31 Sekunden](Handelsprobe.mp4) · [Testpaket für SillyTavern](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_HANDEL_291/Avereth-Handel-291-ST.zip) · [Prüfbericht und Preisvergleich](PRUEFBERICHT.md) · [Quellstand 0c17b4f7](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/0c17b4f766ffc5d3c6088d71f807ee9d72190d1a/avereth-engine)

![F-, E- und S-Waren desselben Händlers im gemeinsamen Korb](bilder/Raenge.jpg)

## In fünf Minuten ausprobieren

Die HTML-Datei herunterladen und im Browser öffnen. Elf Beispiele haben je einen eigenen Testverlauf. Die Spielbühne verwendet echte Handelsbefehle und die reguläre Ereignisverarbeitung. Der Prüfstand erzwingt ruhigen PULSE und versendet keine Nachrichten. **Zurück** entfernt den letzten Schritt, **Neustart** stellt das gewählte Beispiel wieder her. Der Tab hält die Testverläufe bis zum Neuladen.

Falls der Browser lokale Dateien einschränkt, die HTML-Datei in einen eigenen Ordner legen, dort `python3 -m http.server 8787 --bind 127.0.0.1` starten und [die lokale Probe](http://127.0.0.1:8787/Avereth-Handel.html) öffnen.

| Station | Was sich prüfen lässt |
|---|---|
| Stäbe, Schmiede und Rüstung | Anprobieren, zurücksetzen und die Auswirkung auf bekannte Angriffe vergleichen. In der Rüstkammer kosten die ersten beiden Stücke zusammen 160 Gold. |
| Ränge F–S | Die drei feinen Schwerter F, E und S kosten zusammen 2.470 Gold. Auch ein zu hoher Tragerang bleibt sichtbar. Das Schaufenster nutzt absichtlich 10.000 Testgold. |
| Fundstücke | **Verkaufen** wählen. Das gefundene D-Schwert und der Goblindolch bringen zusammen 218 Gold. |
| Aufkäufer | Alle 120 Zähne und fünf Felle verkaufen. Erlös und Restbestand im Beleg und danach am Tresen prüfen. Der Erlös beträgt 535 Gold. |
| Reisebedarf und Alchemie | Alle drei Lose kaufen, zurück in denselben Laden wechseln und **+24 h** drücken. Leere Standardlose kommen zurück. Ein angebrochenes Los behält seine Restmenge. |
| Gasthaus und Heilung | Bett und Mahlzeit kosten zusammen 19 Gold. In der Heilerstube steigt die Gesundheit nach der Behandlung von 25 auf 49 HP. |
| Lernstube | Stein und Stunde separat oder gemeinsam für 890 Gold kaufen. Im Beutel bleiben 310 Gold. Die Technik muss später erlernt werden. |

![Ausrüstungsankauf mit einem Fundstück und Gegnerbeute](bilder/Fundstuecke.jpg)

## Historische Spielprobe mit SillyTavern auf `0c17b4f7`

1. ST schließen und den bisherigen Ordner `avereth-engine` sichern. Den Ordner aus dem ZIP im Erweiterungsverzeichnis einsetzen. Nur eine Avereth-Kopie aktivieren.
2. Bestehende IV-Plus-Importe gelten weiter. Bei frischer Einrichtung Weltinfo, Chat-Completion-Preset und Charakterkarte aus `Import` übernehmen und die Weltinfo-Verknüpfung prüfen.
3. ST starten, Browser neu laden und einen getrennten Testchat im aktuellen C-Pfad verwenden. Über **✦ Bühne → Handel** den Tresen einer anwesenden Person öffnen. Die elf vorbereiteten Szenen gehören zur HTML-Probe. In der Kampagne bestimmen Beruf, Ort und Angebot die Auswahl.
4. Über **Handelswege** zum einzelnen Angebot oder zur eigenen Ware wechseln. **Gespräch** legt Freitext bereit. Ein ruhiger Routinekauf braucht keinen Modellaufruf. PULSE-Ereignisse und erzählte Züge können im echten Spiel Kosten verursachen.
5. Für die Rückkehr bei geschlossenem ST wieder den gesicherten Ordner einsetzen. Die Versionsanzeige der Erweiterung bleibt .290. Maßgeblich für dieses Paket ist der oben verlinkte Commit.

![Zwei Rüstungsangebote vor dem gemeinsamen Kauf im isolierten ST](bilder/ST-Warenkorb.jpg)

[ST-Messungen](ST-Proben.json) · [Anprobe](bilder/Anprobe.jpg) · [Mobiler Vergleich](bilder/Ruestung-mobil.jpg) · [Monsterteile](bilder/Aufkaeufer.jpg) · [Verkaufsbeleg](bilder/Beleg.jpg) · [Alchemie](bilder/Alchemie.jpg) · [Lernstube](bilder/Lernstube.jpg) · [Nachschub](bilder/Nachschub.jpg)

Der Film zeigt Anprobe, Doppelkauf, Ankauf von Fundstücken, Monsterteile, Nachschub und Lernstube. Die [Dokumentation der ersten Runde mit der früheren Preisregel](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/baae812b/recherche/AVERETH_HANDEL_291) bleibt im Verlauf erhalten.

`experiment/291-trade-stage` bleibt als geprüfte Referenz erhalten. Die fünf Fragen für spätere Spielproben stehen im [Übernahmebericht](UEBERNAHME.md).

> **Rohdaten aus dem Dateibaum entfernt (Dokumentationskonsolidierung, 17.12.2026).** 2 Dateien (84.2 MiB; `*.zip`) liegen nur noch in der Git-Historie. Letzter vollständiger Stand: Commit `cedc7aef`; Originalpfade, Größen und Blob-SHA stehen in [entfernt.tsv](../AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/entfernt.tsv). Wiederherstellen: `git checkout cedc7aef -- <pfad>`. Auswertungen, Manifeste und Prüfsummen bleiben hier.
