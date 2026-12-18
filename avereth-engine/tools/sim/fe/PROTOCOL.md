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

## R2 · Gebrauchswert bis ins späte E

Quelle 129f97705. 150 Laufbahnen, 864 Einzelkämpfe und 324 Ketten fehlerfrei. In R2_path
kaufen alle 15 Craft-Figuren E-Ausrüstung. Endgold 3.217 statt 5.710 im Produkt. Von 22
Angeboten zeigen 21 später Wirkung, 7 Rare statt 14 in Forge, aber nur zwei neue Angebote ab E.
E2 holt im Mittel je Figur 2.379 G herein und gibt nur 148 G aus. Fünf Kaufwege in R2_invest
erreichen alle L29. 2.290 G beim Steinkauf gegenüber 3.166 beim Normalkauf. R2_pressure liefert
keine allgemeine Überlegenheit der neuen Techniken, beim Warrior sogar 48 statt 59 Siege in
72 Situationen (einschließlich getrennter Moralprobe). Mit Rast und Begleiter 23 und 26 vollständige
Ketten je 27, solo mit Rast 3 und 9. Ohne Rast niemand. Dies sind gebaute Raumfolgen, keine
Gebietsbelohnung. Quick 669/669, Lab 108/108.

R3 untersucht ein spätes freiwilliges Meisterstück, Können aus kombinierter Praxis im E-Rang,
sichtbare Krits und einen fest besetzten Anschlusskampf nach echten Käufen. Wirkung von Attributen
bei gleichem Budget und von Stufenabstand bei festem Gegner separat prüfen.

## R3 · Bezahlte Spezialisierung

Quelle bdc65baa0, 960 Kämpfe und 60 Laufbahnen, je Lauf eigener Nachkampf. Mit Präsenz
eines Meisters kommen 14/15 gezielte Käufer an die Wunschwaffe. Der Anschlusskampf ist als
Kaufvergleich untauglich (60/60 Rückzüge). Starter und neue Kits unterscheiden sich besonders
beim Gebrauch des Eisblitzes. Nur Rogues nutzen ihn noch im neuen Set. Die E-Disziplin bringt
36 zusätzliche Angebote, aber keine Magier. Gemeinsames MATK-Limit statt zusätzlichem Slot prüfen.
180/180 gleiche Endausgänge mit und ohne Ogerreichweite. Als Regel streichen. +2 % je Stufe
reduziert gegen feste L11-Gegner auf L17 den medianen Nettoverlust von 98 auf 79,5 HP.

R4 konzentriert sich auf zwei Lücken. Bei Craft sind 0 von 75 Einsatzortkämpfen ab Stufe 22
auf Augenhöhe. Zwei an konkrete Orte gebundene Jagdpopulationen ohne Bezug zum Spieler prüfen.
Bei ausgereizter magischer Kraft eine nutzbare Alternative aus derselben Disziplin anbieten.
Danach keine weitere Designrunde. Validierung mit neuen Seeds, Gruppen und Profilen.

## R4 · Erreichbare Bewährung

Quelle e20818474. 72 Laufbahnen in zwei Armen, zusätzlich zehn zur isolierten Kontrolle der
vollen MATK. Ab Stufe 22 trifft Frontier bei 34/137 Kämpfen am Einsatzort mindestens einen
gleichstarken Gegner, Weave bei 0/159. Beide gewinnen alle diese Kämpfe. 40 Greifen- und 22
Bärenaufträge erfüllt. Späte Entwicklung sichtbar, kein Beleg für genug Schwierigkeit. Die
Krit-Alternative greift bei zwei von fünf isolierten Magierläufen, in einem mit späterem Krit.

Entwurf abgeschlossen. Vor der Bestätigung eine technische Inkonsistenz korrigieren (direkte
Trankaktion mit Bewegung gegen den Phasenvertrag). Die Laborpolitik kombiniert im Gurtpfad
über die Phase, keine Neukalibrierung. Neue Seeds 90411 bis 90414 für Kämpfe, volle Laufbahnen,
abweichende Profile inklusive endgültiger Tode und tatsächlich erarbeitete Builds in Asterhall.

## Abschlussvalidierung · Quelle 80c28745b

Der Direktbefehl trank im Vorversuch mit zusätzlichem Schritt, die Phase lehnte dies ab.
Jetzt ein gemeinsamer Aktionspreis, kein zusätzlicher Schritt, richtige Anzeige auch allein.
Gezielter Test vor und nach der Korrektur. Keine nachträgliche Änderung der Explorationsdaten.

V_fight hat 3.360 Kämpfe. Frontier gewinnt 128/224 als Warrior, 201/224 als Mage, 113/224
als Rogue. 47 von 88 zusätzlichen Siegen gegenüber .314 in einer Bosszelle. V_path mit 24
Starts je Arm bis mindestens 29 zeigt in Frontier 59/64 später aktive Passive und mindestens eine
Anwendung bei allen 24 Figuren. Die F-Phase braucht mehr Eingaben, E weniger aktive Tage,
das Standardregal bindet zum Schluss weiterhin zu wenig Gold. V_styles zeigt sieben von zwölf
endgültige Tode bei Anfängern ohne Ausrüstungskäufe. V_earned in Asterhall zeigt 16 von 18
gezielte Meisterwaffen und 26 Erwerbe aus 36 Manualen. Der Nachkampf trennt die Builds nicht.
Entwicklung beendet. Gegenreview und Nutzerentscheidung stehen vor jeder Übernahme.

**Reproduktion.** Die 17 Serien samt SHA256SUMS liegen in results/fe, der Schlüssel ist
MANIFEST.tsv. Ab tools/sim mit python3 -B fe/confirmation.py die Ergebnistabellen erzeugen.
Ab avereth-engine mit node tools/sim/fe/FE-kassen.mjs R1_path R2_path R2_invest R3_paths
die Datei budgets.json reproduzieren. Quick bei 129f97705. Release bei 80c28745b mit
ausgeschaltetem Regelpaket und parallelen neuen Ergebnisdateien, Quellbaum unverändert.
Aktiver Host auf git archive desselben Commits, nur content/rules.json.fe aus fe/candidate.json
vor dem isolierten Test ergänzt. Kein .git im Export. Die 592 Quelldateien und das Regelpaket im
installierten Mock wurden abgeglichen. Der isolierte Runner erzwingt zusätzlich seine üblichen
PULSE-Fenster. Prüfprotokolle unter results/fe/Abnahme. Kein persönliches Profil.
