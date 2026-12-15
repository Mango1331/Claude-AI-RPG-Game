# Avereth · Am Tresen

**Handelsversuch 291 · 15.12.2026 · zur Gegenprüfung.** Wer ein festes Angebot auswählt, sieht den Endbetrag und bestätigt den ganzen Korb mit einem Klick. Die Engine bucht das Geschäft in einem Spielerzug. Bei geschlossenem PULSE erscheint die Quittung direkt am Tresen. Bei einem Ereignis geht die Szene mit dem Narrator weiter.

[Offline ausprobieren](Avereth-Handel.html) · [Film ansehen, 21 Sekunden](Handelsprobe.mp4) · [ST-Paket herunterladen](Avereth-Handel-291-ST.zip) · [Technik, Preise und offene Entscheidungen](PRUEFBERICHT.md) · [Quellstand d1d0c64d](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/d1d0c64d00959caaa29db70269b5f5c691898fc0/avereth-engine)

![Anprobe eines Stabs mit Vergleich der drei erlernten Angriffe](bilder/Anprobe.jpg)

## In zwei Minuten ausprobieren

Die HTML-Datei herunterladen und im Browser öffnen. Sechs Geschäfte haben je einen eigenen Testverlauf mit 380 Gold. Der Prüfstand verwendet die echte Warenansicht, die Engine und das Eventlog. Er hält PULSE geschlossen. Freitext bleibt ein ungesendeter Entwurf. Die Testverläufe existieren im geöffneten Tab. **Zurück** entfernt die letzte Buchung aus dem Beispiel, **Neustart** setzt nur das ausgewählte Geschäft zurück.

Falls der Browser lokale Dateien sperrt, die HTML-Datei in einen eigenen Ordner legen und darin `python3 -m http.server 8787 --bind 127.0.0.1` ausführen. Im Browser `http://127.0.0.1:8787/Avereth-Handel.html` aufrufen. Dieser Weg wurde mit Chromium geprüft.

1. Bei **Stäbe** den feinen Stab anprobieren. MATK steigt in der Vorschau von 10 auf 14, die Rohkraft von Flame Lance von 40,25 auf 44,25. Ausrüstung und Beutel bleiben unverändert. Den Stab für 140 Gold kaufen, dann unter **Verkaufen** für 70 Gold zurückgeben. Im Beutel bleiben 310 Gold.
2. Unter **Rüstung** das Kettenhemd ansehen. Es erhöht die DEF um 5 und kostet einen Punkt MDEF. Der rote Verlust bleibt neben dem Gewinn sichtbar. [Schmales Fenster](bilder/Ruestung-mobil.jpg)
3. In der **Alchemie** einen Heiltrank und drei Manatränke wählen. Der Korb kostet 84 Gold. Nach dem Kauf bleiben vier Heiltränke und zwei Manatränke im Regal. **Gespräch** öffnet einen Entwurf zur ausgewählten Ware.
4. Beim **Aufkäufer** auf **Liste** wechseln. Alle 120 Zähne und fünf Felle verkaufen. Die Engine überträgt die Zähne und teilt den Fellstapel. Drei Felle bleiben im Gepäck. Der Beutel enthält 655 Gold.

| Regal für die Auswahl | Liste für große Mengen |
|---|---|
| ![Tränke mit Stückpreis und Korb](bilder/Alchemie.jpg) | ![Beutestapel beim Aufkäufer](bilder/Aufkaeufer.jpg) |

## Was die Probe belegt

Die drei Erstgeschäfte und der Rückverkauf liefen in einer isolierten Installation von SillyTavern 1.19.1. Pro Geschäft gab es genau eine Transaktion und **keine Modellanfrage**. Die drei Erstgeschäfte wurden mit Doppelklick und anschließendem Neuladen geprüft. Bei erzwungenem offenem PULSE blieb die Buchung im gesonderten Runtime-Test auch nach einer simulierten Antwort und Extraktion einmalig. [ST-Protokoll](ST-Proben.json) · [Bühnenansicht in ST](bilder/ST-Anprobe.jpg) · [Verkaufsbeleg](bilder/Beleg.jpg)

Die Ergebnisse gelten für vorbereitete Szenen. Ob frei erzählte Besuche Beruf und Verkaufsort zuverlässig genug etablieren, bleibt eine Frage für die persönliche Spielprobe. Die neue Oberfläche setzt einen erkannten Laden oder ein passendes festes Angebot voraus. Bei unklaren Bedingungen stehen die bisherigen Handelswege und der Chat zur Verfügung.

## Persönliche Probe in SillyTavern

Die [ZIP-Datei](Avereth-Handel-291-ST.zip) enthält den vollständigen Erweiterungsordner, die drei unveränderten Importe aus IV Plus, eine Anleitung und Prüfsummen. ST schließen, den bisherigen `avereth-engine`-Ordner sichern und die Testfassung als einzigen Avereth-Ordner einsetzen. Bei bereits eingerichtetem IV Plus bleiben die Importe bestehen. ST starten, Browser neu laden und eine getrennte Testkampagne auf dem C-Pfad verwenden. Für die Rückkehr bei geschlossenem ST die Sicherung einsetzen. Eigene erzählte Züge können Kosten verursachen.

**291 bezeichnet den Versuch.** Die Erweiterung zeigt weiterhin die Basisversion .290. Das Paket gehört zu [experiment/291-trade-stage](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/291-trade-stage), abgezweigt von [IV Plus · 52a197ec](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/52a197ec1e58612e0ff33ba2f5db356296ed1939). Die reguläre Linie blieb auf `bc4de733`. Auf main liegen die Dokumentation und Prüfartefakte. Es gab keine Übernahme in die reguläre Engine.

**Offen für das Review** sind vor allem die Trankmengen, der halbe Ankaufspreis, die Wiederauffüllung und die Trennung nach Angeboten. [HANDEL-19](../../ideenregister/REGISTER.md#handel-19) · [ENT-481](../../ideenregister/REGISTER.md#ent-481) · [Ausgangsdiskussion](../DISKUSSION_USER_GPT_HANDELSVEREINFACHUNG_20261215.md)
