# F/E · Versuchsjournal

Ausgangspunkt 9762b0ab (Labor auf .314), main dcce8dbf, A0 10653b2d. Ausschließlich Versuchsbranch.
Aufruf ab tools/sim mit Node 24, vier Worker. Die Pläne in series.mjs setzen nur das jeweilige
Regelpaket per Content-Patch. Ohne fe-Schlüssel greift weiterhin die Referenz. Frühere
Claude-Arme werden unverändert aus configs/balancing3/variants.json gelesen.

**Vorabgrenze.** Bis zu vier Entwurfsrunden und ein zurückgehaltener Satz mit Seed-Basis ab 90000.
Schluss nach zwei Runden ohne nennenswerten Gewinn. Kein Sieger nach Gesamtpunktzahl.
Jeden Lauf am angegebenen sauberen Quellcommit einzeln reproduzieren (node fe/run.mjs NAME).
Für den einfachen CLI-Lauf reicht die entpackte meta.json unter .config.
Im Ergebnisverzeichnis SHA256SUMS über die komprimierten Dateien prüfen. Identität gilt für Rohzeilen,
nicht für Uhrzeiten oder Laufzeit. Die getrennte Wiederholung derselben Fall-ID oder pair mit rep
vergleicht **Startseeds**. Zusätzliche echte kritische Würfe können spätere Würfelpositionen verschieben.

## R1 · Engpässe

- R1_gate trennt Distanz/Welt/Level, kritische Fertigkeiten mit Trank und die Kombination.
  Gegen .314, A und A+K1. Acht absichtlich ungleich schwere Situationen, drei Klassen.
- R1_choices tauscht in einem echten Zweierset einen Platz, bei gleicher Paarung.
  Ziel ist eine andere Wahl gegen schwere Hüllen und Fernkampf. Den Preis in Gruppen später prüfen.
- R1_path führt alle Klassen von 1 bis 15 mit echtem Brett, Lern- und Handelsentscheidungen.
  Hypothese: neue Taten liefern verschiedene nutzbare Angebote, Preise binden etwas Gold.
  Hohe Quoten unwirksamer Belohnungen, Schulung ohne Gebrauch oder fehlender Kauf sind Gegenbefunde.
- Weiter nur bei verwertbaren Effekten. R2 soll reale Laufbahnen in E und optionale Investitionen,
  gemischte Gegner, aktive Spieltage und ungenutzte Optionen zusammen prüfen.

Abnahme je Mechanik über lokale Tests, gezielte Quick-Gruppen zum Zusammenspiel. Labortest am
Kombinations- und Abschlussstand. Abschließend genau ein test:release und der isolierte ST-Mock
mit lokaler Kampagne, keine Live-Provider. Rote Einzelproben vor einer Reparatur zählen nicht als
Balanceergebnis. Messung und Übernahme bleiben getrennt.

**R1 Ergebnis, Quelle e46dfe271.** 2.016 Kämpfe, 252 Technikwahlen und 60 F-Laufbahnen ohne Runnerfehler.
Forge besiegt 89/112 (Warrior), 112/112 (Mage), 95/112 (Rogue), Produkt 66/112, 112/112, 72/112.
Beim Mage 18 Tränke statt 0. Neue Techniken sparen im Geisterduell HP, kosten beim Warrior deutlich mehr STA.
14/15 Forge-Karrieren mit Angebot, 12/15 mit beobachteter Wirkung, aber bereits 13 Rare bei 11 Ordinary.
Median 616 statt 973 Gold beim ersten E-Stopp. Weiter: seltene Taten selektiver, Spezialisierung statt
allgemeiner Resistenz, Investitionsarme und Nutzungsnachweis bis L29. Direkte Gruppen-/Dungeon-Gegenprobe.
