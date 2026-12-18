# Avereth · Persönliches Simulation Lab

Die lokale Oberfläche gehört zum Branch [experiment/adventure-simulation-lab](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/adventure-simulation-lab). Der hier geprüfte Stand ist [37aede81f](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/37aede81f189cd4d237984f02de26264326e17c5). Der [Laborbericht](../AVERETH_ADVENTURE_SIMULATION_LAB/README.md) beschreibt die Modelle und ihre Grenzen.

## Start unter Windows

1. [Node.js](https://nodejs.org/) ab Version 20 installieren. Empfohlen ist eine aktuelle LTS-Version.
2. Den Laborbranch auschecken oder den [geprüften Stand als ZIP herunterladen](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/37aede81f189cd4d237984f02de26264326e17c5.zip) und vollständig in einen beschreibbaren Ordner entpacken.
3. Im obersten Ordner **Simulation-Lab.bat** doppelklicken. Das Startfenster offen lassen. Die Oberfläche öffnet sich im Standardbrowser. Falls das ausbleibt, die angezeigte Adresse mit Port in den Browser kopieren.
4. Zum Beenden einen laufenden Versuch in der Oberfläche abbrechen und die Bestätigung abwarten. Dann im Startfenster **Strg+C** drücken. Das Schließen des Browser-Tabs allein beendet den Server nicht.

Der Server bindet nur an die lokale Adresse `127.0.0.1` auf einem freien Port. Es sind keine Paketinstallation im Projekt, Schlüssel, Modellaufrufe oder anderen Dienste nötig. Nach einem Wechsel des Produktstands das Labor neu starten.

![Kampf im lokalen Labor](kampf.png)

## Erster Vergleich mit Flame Lance

1. **Kampf → Einzelkampf** öffnen. Mage auf Level 5 und das Startset Einzelziel verwenden. Unter **Startfähigkeiten → Individuell** lassen sich die zwei Fähigkeiten prüfen und ändern.
2. Unter **Balancevergleich** die Fähigkeit **Flame Lance** und **MP-Kosten** wählen. Das Original kostet im geprüften Stand 16 MP.
3. In **Werte je Variante** die Zahlen `8, 12, 20` eingeben und **Hinzufügen** anklicken. Ein Komma trennt Werte. Dezimalzahlen verwenden einen Punkt. Alternativ sind Faktoren und Zuschläge möglich. Jede Eingabe erzeugt eine eigene Variante. Das Kreuz entfernt sie.
4. Zwei Wiederholungen und z. B. zwei Worker einstellen. Ein Fall mit Original und drei Änderungen ergibt acht Läufe. Für jede Wiederholung verwendet der Runner in allen vier Varianten denselben Seed.
5. **Speichern** lädt die Konfiguration herunter. Mit **Simulation starten** beginnt die Berechnung. Über **Ergebnisordner öffnen** zum Versuch wechseln und den ganzen Ordner für GPT selbst als ZIP packen.

![Vergleich nach acht Läufen](vergleich.png)

**Neu** setzt die aktuelle Aufgabe auf die Grundeinstellungen. **Zurücksetzen** stellt den zuletzt geladenen Ausgangszustand wieder her. **Laden** liest eine Laborkonfiguration oder die Konfiguration aus einer `meta.json`. Vor dem Wechsel von Modul, Aufgabe oder Vorlage eigene Änderungen speichern.

**Vorlagen** liest die Beispiele aus `tools/sim/configs/` einschließlich Unterordnern. Unter **Vergleichsreihen** lassen sich vorhandene Achsen, Fälle, Referenzen und Seed-Gruppen bearbeiten. Der Runner kombiniert alle Achsen miteinander. Die Werte einzelner Fälle haben Vorrang vor den Achsen und diese vor den Grundeinstellungen. Die Zahl der Durchläufe vor dem Start prüfen. Manche Vorlagen sind für große Reihen ausgelegt.

## Unterstützte Einstellungen

| Modul | In der Oberfläche verfügbar |
| --- | --- |
| Kampf | Einzelkampf, Serie mit Rastwahl, Vergleich der Ausführungspfade, Monster oder Person, Gruppe, Levelabstand, Distanz, Eröffnung, Verhalten, Profil und Protokoll je nach Aufgabe |
| Reise | Start und Ziel, Wegwahl, Fortbewegung, AGI-Tempo, Tierlevel, Grundtempo bei Laborreisen, Frist, Hinderniszeit und Gegnerverhalten |
| Abenteuer | Heimat, Kaufstrategie, Markt, Jagd, Fang und Vertreibung, Gefährten, Entwicklung, Umgang mit Tod, Auftrags-, Zeit- und Levelziele |
| Wirtschaft | Karriere auf dem Spielzustand oder statistisches Schnellmodell mit seinen eigenen Marktvarianten und Eingabegrenzen |
| Progression | Entwicklung im Kampf, Vergleich von Schutz und Angriff, Attributverteilung und Klassenpfad |
| Charakter | Abgeleitete Werte und Rast mit vorgegebenen Anteilen für HP, MP und STA |

Je nach Aufgabe sind Startklasse, Level 1 bis 29, Attributgewichte, Startfähigkeiten, Ausrüstungsqualität, Gegenstände, Ausrüstungseffekte, Tränke und Gefährten wählbar. Im Abenteuer und in der Karriere steuert **Entwicklung → Individuell**, ob der Charakter angebotene Fähigkeiten und passive Effekte annimmt. Die Engine entscheidet über die Angebote. PULSE II bestimmt die Gegner auf Reisen.

Das Labor liest Klassen, Fähigkeiten, Orte, Monster, Vorlagen, Ausrüstung und Spielwerte beim Start aus dem aktuellen Content. Die Varianten ändern Daten im Speicher. Zur Auswahl gehören unter anderem Kosten und Schaden, Monsterwerte, Ausrüstung, Preise, Gildenbelohnungen, Erholung und PULSE-Wahrscheinlichkeiten. Bei der Auswahl prüfen, ob der betreffende Gegenstand, die Fähigkeit oder die Regel im Versuch tatsächlich vorkommt. Die Originaldaten bleiben unverändert.

![Reise nach Blackgate](reise.png)

![Abenteuer mit eigener Entwicklung](abenteuer.png)

## Ergebnisse und Grenzen

Jeder Start erhält ein eigenes Verzeichnis unter `avereth-engine/sim-out/`. Die Oberfläche zeigt den laufenden oder zuletzt gestarteten Versuch dieser Sitzung. Frühere Ordner bleiben auf der Festplatte.

- `config.json` dient zum erneuten Laden. `cases.json` enthält die kombinierten Fälle und Vergleichsgruppen. `meta.json` dokumentiert die Versionen, Prüfsummen, Parameter und Varianten. Außerhalb eines Git-Checkouts kann die Commit-ID fehlen.
- `results.jsonl` enthält die Einzelläufe samt Fall, Variante, Seed, Status und den aufgabenspezifischen Angaben. Der Runner liefert `summary.json`, `perf.json` und je nach Aufgabe `REPORT.md` sowie weitere Dateien.
- `status.json` ergänzt Laufstatus, Vollständigkeit, Originalwerte der Änderungen und Grundannahmen. Bei einem Abbruch bleiben bereits geschriebene Zeilen in `partial.jsonl`. Bei einem harten Prozessabbruch kann der Status noch auf `running` stehen. Nur `complete: true` kennzeichnet einen vollständig erfolgreichen Versuch. Fehlerhafte Einzelzeilen stehen bei regulärem Abschluss in den Rohdaten und in der Fehlerübersicht.
- Pro Server läuft ein Versuch gleichzeitig. Die Oberfläche begrenzt einen Plan auf 100.000 Läufe und 64 Varianten. Die Worker-Auswahl bietet 1 bis 64 oder Automatik. Der Runner hält Ergebnisse im Arbeitsspeicher. Für lange Abenteuer und umfangreiche Protokolle mit kleinen Reihen beginnen.
- Der Editor unterstützt registrierte Aufgaben und adressierbare numerische Inhaltswerte sowie Schadensart und Reichweite der Monster. Beliebige Modulpfade, freie Regeländerungen und ein allgemeiner Editor für alle verschachtelten CLI-Optionen sind ausgeschlossen. Das statistische Schnellmodell verwendet seine Marktdaten. Es bietet keine Inhalts-Patches. Bei verändertem Content gespeicherte Varianten vor der Wiederholung prüfen, insbesondere die per Listenindex adressierten Fähigkeiten.

## Technische Abnahme

**Umgesetzt und gezielt geprüft.** Die Oberfläche verwendet die vorhandene Registrierung, Fallprüfung, Variantenverarbeitung und den Runner. Eine optionale Rückmeldung je Ergebniszeile ermöglicht Fortschritt und Teildaten. Ein separater Node-Prozess erlaubt den Abbruch einschließlich Worker-Threads. Der Wirtschaftsadapter importiert Windows-Pfade als Datei-URLs. Die Änderungen liegen in `Simulation-Lab.bat` und `avereth-engine/tools/sim/`.

- BAT-Start mit Windows-Node 22.14 unter Wine, automatische URL-Übergabe an temporär zugeordnetes Chromium und Aufruf von Explorer mit dem tatsächlichen Ergebnisordner geprüft. Die sichtbare Darstellung auf einem nativen Windows-Desktop bleibt ungeprüft.
- Alle elf Aufgaben geöffnet und alle 25 Vorlagen des geprüften Stands einschließlich der drei Balancing-Beispiele auf Konfiguration und Laufzahl geprüft. Die großen Reihen wurden nicht ausgeführt.
- Kleine Läufe für Kampf, Reise, Abenteuer und Charakter. Acht Kampfzeilen mit vier Inhaltsständen und zwei gepaarten Seeds. Die Reise ergab über CLI und Browser bytegleiche Rohdaten. Speichern, Laden, Zurücksetzen und Entfernen von Varianten geprüft.
- Gleicher Start- und Zielort, unzulässiger Ausrüstungsrang, fremde Herkunft, freier Modulpfad und paralleler Start als Gegenproben. Abbruch nach einer fertigen Abenteuerzeile mit erhaltenen Teildaten geprüft.
- Der Vergleich von Produktquellen, Content und Produkttests mit dem Laborstand nach PULSE II ergab keine Änderungen. Keine Produkt-Release-Suite, keine Vollkampagne und keine externen Modellaufrufe.
