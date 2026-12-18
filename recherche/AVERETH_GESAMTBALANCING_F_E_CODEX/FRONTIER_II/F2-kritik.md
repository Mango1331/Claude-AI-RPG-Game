# Kritquellen, Ausweichen und gleiche Attributbudgets

**Auswahl für die nächste Runde.** Der Rogue braucht eine bezahlbare letzte Attacke. Mit regelmäßigen Ausweichschritten verlieren in Spur und Flut jeweils alle 60 Figuren einen zuvor gewonnenen Bosskampf durch Flucht bei 99 von 100 verbrauchten STA. Ein kostenloser Grundschlag, 35 % Schutz beim Ausweichen und die volle Annäherung von Storm Step sind deshalb die naheliegenden Kandidaten. Bei Krits verdient die Obergrenze von ×2,4 einen Vergleich mit ×2,1. In allen drei enger begrenzten Paketen blieb der zusätzliche Effekt des Hammers neben dem Rare-Passiv vollständig wirkungslos. Der garantierte eigene Hinterhalt kann ohne weiteren Wurf auskommen.

## Was diese Proben beantworten

* `H_critical` prüft, wann eine Waffe mit Werkstattmuster und ein angenommenes Rare-Passiv im Kampf zusätzlich etwas leisten können. Die Figuren und Gegenstände sind für die Messung vorbereitet. Der Handel, die Erwerbshäufigkeit des Rare-Passivs und die Entscheidung über einen freien oder zu tauschenden Passivplatz gehören in die Karriereauswertung.
* `H_dodge` prüft beim Rogue die Entscheidung, neben dem Angriff auszuweichen. Die Technik belegt in beiden Fällen einen der beiden Startplätze.
* `H_budget` vergleicht sechs gleich teure Attributverteilungen mit dem gleichen Set gegen dieselben Gegner. Es ist ein Vergleich der Verteilungen samt Folgen für Reichweite, Fähigkeitseinsatz und Überleben. Der Beitrag eines einzelnen Attributpunkts lässt sich daraus nicht isolieren.

Alle Ergebnisse beruhen auf Kämpfen im regulären Spielpfad der Engine. Die Startlagen sind synthetisch. Die Taktik kennt die eigenen Techniken und bisherige Beobachtungen, keine künftigen Würfe. Bei geänderten Aktionen oder zusätzlichem Wurf können Folgeereignisse trotz identischem Start auseinanderlaufen. Für die Schlussfolgerungen gelten Unterschiede innerhalb desselben Regelpakets. Die Pakete selbst unterscheiden sich gleichzeitig in mehreren Regeln.

## Kritquellen und Abwehr

Stufe 18, ein Elitegegner auf 17 aus kurzer Distanz. Je Klasse, Körperplan und Startseed kreuzen wir zwei Zweier-Sets, normale eigene Eröffnung oder angesetzten Hinterhalt, zwei Waffen und zwei Antworten auf dasselbe Angebot. Pro Regelpaket entstehen vier Gruppen zu 60 unabhängigen Starts, jede mit 16 Kombinationen. Die vier Pakete teilen die Starts. Alle 15.360 Kämpfe zusammen entsprechen 240 unabhängigen Ausgangslagen mit Wiederholungen der Kombinationen.

| Klasse | Einzelziel-Set | Alternatives Set | Werkstattmuster auf derselben überlegenen E-Waffe |
|---|---|---|---|
| Warrior | Heavy Slash + Guard | Storm Step + Heavy Slash | Quarry Bell am Kriegshammer, +0,20 zum Kritfaktor |
| Rogue | Piercing Thrust + Evasive Step | Twin Fang + Evasive Step | Split Second am Dolch, +6 Prozentpunkte |

Die Wirkung von *Cut the Thread* ist bei beiden Klassen gleich. Das Passiv erhöht die Chance um acht Prozentpunkte und den Faktor um 0,25. Der Test `f2/critical.test.mjs` erkämpft es mit einem Rogue auf Stufe 17 gegen einen Wolf auf 23 mit *Piercing Thrust* und prüft das angenommene Passiv. Die Matrix verwendet dieselbe Wirkungsdefinition über die validierte Engine-Quelle `engineEvidence`. Angebot, ausdrückliche Annahme oder Ablehnung und Ausrüsten sind echte Buchungen ohne Verbrauch der Kampfwürfel. Der kontrollierte Beleg erlaubt das identische Paket auch beim Warrior. Ob der Warrior auf natürlichem Weg eine geeignete Präzisionstechnik findet und einsetzt, bleibt in der Probe offen. Die Waffen folgen den Profilen des Stadtmarkts, die Probe erzeugt und rüstet sie ohne Geldfluss aus.

### Wie eine Quelle zur Geltung kommt

`src/fe_combat.js` gibt einer benannten Technik Vorrang vor der Grundchance der Waffengattung. *Heavy Slash* startet bei 6 % und ×2,1. *Piercing Thrust* beginnt bei 15 % und ×1,55 und *Twin Fang* bei 18 % und ×1,5 je Schnitt. Hinzu kommen erworbene Quellen sowie PER bei bereits vorhandener Chance. Flut reduziert vor den Zuschlägen die Technikkurve auf 75 %. Alle Pakete hier lassen die zusätzliche Skalierung von Doppelschlägen auf 100 %. Jeder Schnitt von Twin Fang trägt die halbe ATK, prüft die volle physische Abwehr und erhält bei Berechtigung einen eigenen W100. Ein bereits besiegtes Ziel erleidet keinen zweiten Schnitt.

| Paket | Chance höchstens | Faktor höchstens | PER je volle fünf über 5 | Zusätzlicher W100 beim eigenen Hinterhalt | Elite oberhalb halber HP |
|---|---:|---:|---:|---|---:|
| Frontier | 45 % | 2,4 | 1 | ja | 8 % |
| Spur | 35 % | 2,2 | 1 | nein | 8 % |
| Wacht | 30 % | 2,1 | 2 | ja | 4 % |
| Flut | 30 % | 2,1 | 1 | nein | 8 % |

Der echte Hinterhalt garantiert pro Eröffnungstreffer ×1,5. Bei erfolgreichem Zusatzwurf kommt nur der über 1 hinausgehende Teil des sonstigen Kritfaktors hinzu, bis zur gemeinsamen Obergrenze. Eliten würfeln bei mehr als halben HP auf ×1,4. Der gegnerische Hinterhalt erhält keinen zusätzlichen Wurf. Ein Boss würfelt erst bei halben HP oder weniger, in Wacht mit 7 %, sonst 11 % für ×1,55.

### Was die Figuren tatsächlich ausführten

Die eigene Figur war in allen 15.360 Kämpfen sowohl an erster Stelle der Initiative als auch zuerst am Zug. Der Hinterhalt verschaffte also eine zusätzliche Eröffnungsaktion vor Runde eins. Die Daten sagen wenig über einen langsameren Angreifer. Alle 77.912 aufgezeichneten eigenen Kritwürfe passen zu den ausgewiesenen Chancen und Ergebnissen. Bei keinem Angriff wurde ein Fehlschlag verzeichnet. Das ist vereinbar mit der Regel, dass ein legaler Angriff trifft. Die Auswahlpolitik musste 1.043 abgelehnte Deklarationen korrigieren, es gab keinen Rückgriff auf das Notprogramm. Nur tatsächlich ausgeführte Angriffe gehen in die folgende Tabelle ein.

| Paket | Eigene W100 | Reguläre Krits | Zusatzkrits unter 2.400 Eröffnungstreffern | Heavy Slash | Storm Step | Piercing Thrust | Twin Fang insgesamt / mit zwei Schnitten / mit zwei W100 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Frontier | 20.398 | 3.462 | 494 | 7.189 | 3 | 3.742 | 3.434 / 3.426 / 3.426 |
| Spur | 18.332 | 3.595 | 0 | 7.364 | 0 | 3.729 | 3.470 / 3.463 / 2.983 |
| Wacht | 20.563 | 3.605 | 523 | 7.384 | 4 | 3.708 | 3.439 / 3.426 / 3.426 |
| Flut | 18.619 | 3.188 | 0 | 7.432 | 0 | 3.795 | 3.528 / 3.521 / 3.041 |

Bei Spur und Flut bleiben je 480 vollständige Doppelschnitte im Hinterhalt ohne Zusatzwürfel. 35 der insgesamt 13.871 Twin-Fang-Aktionen enden mit dem ersten Schnitt. *Storm Step* dagegen kam auf kurzer Entfernung praktisch nie zum Einsatz. Beim Warrior bestimmen vor allem *Heavy Slash*, Grundschläge und gegebenenfalls *Guard* die Ergebnisse. Die Nebenaktion Guard wurde in Spur und Wacht je 1.638-mal ausgeführt, die Hauptaktion in Frontier und Flut hier kein einziges Mal.

### Was den Unterschied macht

**Fast alle gewinnen.** In jedem der drei Kandidaten enden 3.840 von 3.840 Kämpfen mit Sieg. Sämtliche 19 Fluchten von Frontier entfallen auf einen Vergleich mit jeweils 60 Starts. Der Rogue wählt *Twin Fang* gegen das gepanzerte Tier und eröffnet ohne Hinterhalt. Ohne Zusätze siegt er 48-mal, mit Waffenmuster 54-mal, mit Rare 59-mal, mit beiden 60-mal. Beim Wechsel von keinem zu beiden Zusätzen werden zwölf Fluchten zu Siegen, kein Sieg geht verloren. Die gepaarte Differenz beträgt +20 Prozentpunkte mit näherungsweise 95-%-Intervall von +9,8 bis +30,2. Bei 60/60 in einer Zelle reicht das Wilson-Intervall von 94,0 bis 100 %. Daraus ergibt sich weder eine Pflicht zum Kauf noch eine sichere Siegquote für andere Kämpfe.

**Der Preis einer engen Obergrenze ist messbar.** In der folgenden Tabelle hat jede Zeile 480 Kämpfe pro Ausstattungszustand auf 120 Starts. Verglichen wird, wie oft das Werkstattmuster zusätzlich etwas ändert. Die Beobachtungseinheit ist hier eine tatsächlich ausgeführte Aktion mit mindestens einem Kritwurf. Die Telemetrie prüft bei unverändertem Wurf, ob das Entfernen der einzelnen Quelle einen Erfolg kosten oder den Faktor senken würde. Das ist eine unmittelbare Rechenwirkung. Nur der gepaarte Kampfvergleich erfasst Folgewirkungen. Durch verkürzte Kämpfe verändern sich die Nenner.

| Paket | Hammer ohne Rare | Hammer mit Rare | Dolch ohne Rare | Dolch mit Rare | q95 größter Aktionsschaden Warrior ohne beide → beide | Rogue ohne beide → beide |
|---|---:|---:|---:|---:|---:|---:|
| Frontier | 120/2.216 | 250/2.046 | 178/2.169 | 157/1.989 | 205 → 234 | 174 → 200 |
| Spur | 102/2.022 | 0/1.872 | 168/1.946 | 138/1.784 | 191 → 215 | 157 → 174 |
| Wacht | 22/2.248 | 0/2.120 | 163/2.151 | 36/2.018 | 197 → 205 | 176 → 188 |
| Flut | 12/2.044 | 0/1.900 | 196/1.976 | 122/1.816 | 191 → 201 | 156 → 172 |

* Am Hammer ist die Ursache eindeutig. Heavy Slash erreicht bereits ×2,1. Bei Wacht und Flut kann der reine Faktorbonus dieses Angriffs nicht mehr steigen. Bei Spur bleibt ohne Rare noch 0,1 frei. Mit Rare kommt selbst der Grundschlag des Hammers von ×2,0 auf rechnerisch ×2,25 und damit in jedem dieser drei Pakete an die Grenze. In Spur verzeichnet die Telemetrie mit beiden Quellen bei 242 von 1.872 Gelegenheiten einen Krit. Ohne das Muster ändert sich kein einziger davon, ohne das Passiv ändern sich 142. In Frontier bleibt auf der Technik mit Rare noch +0,05 für das Muster. Der messbare Zusatzertrag des Hammers neben dem Rare-Passiv beträgt dort im Mittel nur 1,04 eingesparte HP pro Kampf, 95-%-Intervall 0,13 bis 1,95.
* Beim Dolch zeigt Wacht dieselbe Grenze auf der Chance. Twin Fang kommt in dieser Figur auf 24 % ohne Zusätze, 30 % mit Muster, 30 % mit Rare und 30 % mit beiden. In der Teilprobe ohne Hinterhalt sind mit dem Rare-Passiv allein und mit beiden Quellen jeweils 884 tatsächliche Würfe beim Doppelschnitt und 263 Erfolge dokumentiert. Die 36 zusätzlichen Wirkungen des Dolchs entfallen auf andere Angriffe. In Spur dagegen steigt Twin Fang von 21 % ohne Zusätze auf 27 %, 29 % oder 35 %. Neben dem Rare spart das Muster im Mittel 4,15 HP je Kampf, 95-%-Intervall 2,68 bis 5,62. In Wacht sind es 1,07 HP, Intervall 0,34 bis 1,79. Beide Schätzungen beruhen auf den gepaarten Varianten derselben 120 Starts je Klasse.
* Auch mit dieser Überschneidung bleibt das Rare-Passiv wirksam. In Wacht verändert es neben dem Muster bei 792 von 2.018 Aktionen des Rogue mindestens einen Wurf oder Faktor. Beim Warrior sind es 146 von 2.120. Quellen, die dieselbe Obergrenze erreichen, lassen sich dabei nicht additiv verrechnen.

### Stiche gegen Panzer, Schnitte gegen Geister

Je 60 Starts, jeweils beide Zusätze und normale eigene Eröffnung in Spur. Die Schadensspitzen umfassen alle Angriffe des gewählten Sets, einschließlich Grundschlägen.

| Gegner | Rogue-Set | Einsätze der Technik | q95 Einzeltreffer / Aktion | Angriffsaktionen im Mittel | Verbrauch HP / STA |
|---|---|---:|---:|---:|---:|
| Gepanzertes Tier, DEF 13 | Piercing Thrust | 303 | 153 / 153 | 5,67 | 169,2 / 64,5 |
| Gepanzertes Tier, DEF 13 | Twin Fang | 295 | 125 / 149 | 5,62 | 168,2 / 78,4 |
| Geist, DEF 3 | Piercing Thrust | 147 | 174 / 174 | 3,20 | 126,8 / 28,1 |
| Geist, DEF 3 | Twin Fang | 132 | 143 / 188 | 2,92 | 108,5 / 32,3 |

Gegen das gepanzerte Tier reicht der Stich bei praktisch gleichem HP-Verbrauch und deutlich weniger Ausdauer. Gegen den Geist spart der Doppelschnitt Folgeaktionen und HP für rund vier STA mehr. Unterschiedliche Gegner bringen außer DEF noch andere Eigenschaften mit. Die Mechanik der doppelten Abwehrprüfung ist im Code und an den einzelnen Schnitten nachweisbar, die Differenz zwischen diesen zwei Gegnern lässt sich nicht vollständig darauf zurückführen.

Mit eigenem Hinterhalt und beiden Zusätzen erreicht der Rogue gegen den Geist beim Twin-Fang-Set q95 der Aktionsspitze 241 unter Frontier, 224 unter Wacht, 182 unter Spur und 172 unter Flut. Das sind 44, 36, 0 und 0 zusätzliche Krit-Erfolge bei je 120 garantierten Eröffnungsschnitten. Selbst bei gleichem Ergebnis 60/60 unterscheidet sich die Art des Sieges. Für die nächste gezielte Prüfung spricht das für einen garantierten Hinterhalt ohne weiteren Wurf und mehr Platz **außerhalb** dieser Eröffnung. Der Vorschlag kombiniert höchstens 35 % Chance bei einfacher PER-Skalierung mit einem Faktor bis 2,4. Damit kann das Muster auf beiden Waffen neben dem Passiv zusätzlich wirken. 45 % als Gegenprobe ist vor allem mit stärkerer PER-Investition interessant. Dieses Standardset erreicht höchstens 35 %.

### Wie viel die gegnerische Kritphase erklärt

Die Grenzfälle aus `H_open` helfen bei der Einordnung. Je Paket und Fall sind es 480 Kämpfe aus drei Klassen und zwei alten Sets auf 240 Starts. Der Elitegoblin auf 12 bei gleicher eigener Stufe landet in Wacht 50 reguläre Krits gegen 89 bis 92 in den anderen drei Paketen. q95 der höchsten gegnerischen Schadenszahl sinkt von 50 auf 47. Trotzdem gewinnen die Figuren in allen vier Paketen alle Kämpfe.

Im umgekehrten Extrem überfällt ein Eliteoger auf 24 eine Figur auf 26 aus kurzer Distanz. Alle 480 Überfälle je Paket tragen den garantierten Krit. Danach kommen in Wacht 18 weitere Krits vor, in den anderen Paketen je 34. q95 der gegnerischen Spitze bleibt 173. Pro Paket landen die Figuren keinen einzigen Treffer, fliehen 430-mal und sterben 50-mal, davon 48-mal als Mage. Der garantierte Überfall und die Flucht vor einem aussichtslos eingeschätzten Schlagabtausch bestimmen diese Probe. Eine geringere reguläre Elitechance löst dieses Problem hier nicht. Eine schwere gemischte Gruppe mit eigenen Folgeaktionen liefert daher eine wichtigere Prüfung der Gegnerphase.

```bash
python3 f2/combat.py H_open --by arm,role,cls --where arm=frontier,Spur,Wacht,Flut role=rush,cave --show n,seeds,W,F,D,U,enemycrit,enemyamb,foecritmax,hit95,action95,in95
python3 f2/combat.py H_open --by arm,role --where arm=frontier,Spur,Wacht,Flut role=rush,cave --show n,seeds,W,F,D,U,enemycrit,enemyamb,foecritmax,hit95,action95,in95
```

## Wann sich Evasive Step bezahlt macht

`H_dodge` schaltet die **taktische Entscheidung** zum zusätzlichen Schritt nach dem Angriff ein oder aus. Beides sind Rogues mit *Twin Fang* und *Evasive Step*, jeweils mit einem Heiltrank. Die bewegliche Variante erwägt die Bewegung, wenn Gegner zuvor zugeschlagen haben und neben dem eigenen Angriff noch eine Nebenaktion samt Ausdauer verfügbar ist. Flucht, sichere Abschlüsse und nötige Heilung können vorgehen. Die Technik kostet 5 STA, versetzt die Figur um ein Entfernungsband und reduziert den Schaden bis zum nächsten eigenen Zug. Der Schutz beträgt unter Frontier 25 %, unter Spur und Wacht 35 %, unter Flut 45 %. Diese Gegenprobe ändert weder die Technikdefinition noch den Schutzwert innerhalb eines Paars. Die normale Reichweitenbewegung bleibt möglich. In der gesamten Ausweichprobe musste die Auswahlpolitik 154 abgelehnte Deklarationen korrigieren, ohne Notprogramm. Es gibt keinen universellen Ausweichwurf.

Fünf Fälle mit je 60 Startpaaren je Paket ergeben 2.400 Kämpfe auf 300 verschiedenen Starts. `road2` ist ein Rogue auf 4 gegen zwei Banditen auf 3, `lake` eine Figur auf 6 gegen drei Wassergegner auf 4, `maul` eine Figur auf 12 gegen einen Oger auf 13. `boss` ist der eigene Hinterhalt auf 23 gegen den gepanzerten Boss auf 18 und `rush` der gegnerische Eliteoger-Hinterhalt wie zuvor.

| Paket | Banditen ohne → mit Schritt, Sieg/Flucht/Tod | Boss ohne → mit Schritt, Sieg/Flucht/Tod | Oger, zusätzliche STA mit Schritt | Oger, gesparte HP mit Schritt, 95-%-Intervall |
|---|---|---|---:|---|
| Frontier | 1/49/10 → 14/37/9 | 50/10/0 → 1/59/0 | 13,25 | 25,88 [22,81–28,95] |
| Spur | 1/50/9 → 14/37/9 | 60/0/0 → 0/60/0 | 13,25 | 38,92 [36,11–41,72] |
| Wacht | 0/50/10 → 9/42/9 | 60/0/0 → 60/0/0 | 13,17 | 28,43 [23,68–33,19] |
| Flut | 0/51/9 → 7/45/8 | 60/0/0 → 0/60/0 | 13,33 | 41,75 [38,02–45,48] |

**Früh gegen mehrere Gegner** kann der Schritt ein Gefecht drehen. Spur setzt ihn in 15 von 60 Banditenkämpfen insgesamt 44-mal ein. Zwölf Fluchten und ein Tod werden zum Sieg, eine Flucht zum Tod. Die Siegquote steigt um 21,7 Prozentpunkte, 95-%-Intervall +11,2 bis +32,2. Bei der Sterblichkeit stehen gleich viele Tote in beiden Varianten, der geschätzte Unterschied ist mit −4,7 bis +4,7 Punkten vereinbar. Trotz zusätzlicher Siege bleibt der Kampf sehr gefährlich. Bei drei Wassergegnern und im Ogerfall siegen alle Paare. Spur spart am See 9,75 HP gegen 7,92 zusätzliche STA und beim Oger auch Heiltränke, im Mittel 0,38 statt 0,92 Tränke. Der Eliteüberfall `rush` bleibt ohne einzigen Ausweichschritt oder Angriff der Figur. Alle 60 Paare pro Paket enden mit Flucht.

**Im langen Bosskampf erschöpft sich der Rogue.** Bei Spur und Flut wechseln alle 60 Siege pro Paket zur Flucht. q95 der eingehenden Spitze sinkt zwar von 90 auf 59. Trotzdem braucht die Figur in jedem dieser Kämpfe genau sechs Twin Fang zu je 12 STA, fünf Schritte zu je 5 STA und einen Grundschlag zu 2 STA. Mit 99 verbrauchten STA bleibt kein weiterer bezahlbarer Angriff. In Frontier kosten vier Schritte zusammen mit sechs Doppelschnitten und einem Grundschlag 97 STA, 49 der 50 Siege gehen verloren. In Wacht gelingen dem Rogue mit dem Schritt dagegen noch 140 Grundangriffe über alle 60 Kämpfe, davon in 56 Kämpfen mindestens zwei pro Figur. Er siegt in allen 60 Fällen und spart im Mittel 30,72 HP, Intervall 13,82 bis 47,61. Die taktische Wahl ist in dieser Prüfung der isolierte Unterschied. Der Preis des Grundangriffs variiert zwischen Paketen zusammen mit weiteren Regeln.

**Entscheidungshilfe.** Bei hohem frühem Schaden ist ein bezahlter Schritt sinnvoll. Reicht die Ausdauer nur noch für wenige Angriffe, sollte eine Figur den letzten Angriff finanzieren können. Der kostenlose Grundschlag ist der naheliegende gezielte Test gegen den beobachteten Abbruch. Die 35 % Schutz der mittleren Varianten sind ein brauchbarer Ausgangspunkt. Eine Anhebung auf 45 % beseitigte den Engpass in Flut nicht.

## Gleiche Budgets für sechs Schwerpunkte

`H_budget` vergleicht pro Kombination aus Klasse und Gegner 40 gemeinsame Starts. Jede Figur verteilt auf Stufe 13 genau 60 Punkte, davon 30 auf den Schwerpunkt und je sechs auf die übrigen fünf Werte. Auf Stufe 19 sind es 90 Punkte mit 45 und fünfmal neun. Warrior trägt *Storm Step* und *Cleave*, Mage *Thunderstone* und *Arcane Wave*, Rogue *Twin Fang* und *Fan of Blades*. Die drei Pakete teilen sich 360 Starts und ergeben 6.480 Kämpfe. Alle Gegner eröffnen aus mittlerer Entfernung.

* `arc` ist der Geist auf 15 gegen die Figur auf 13. `shell` ist das gepanzerte Tier auf 14 gegen die Figur auf 13. `team` bringt einen Goblinschamanen auf 17 und einen Wolf auf 16 gegen die Figur auf 19.
* VIT liefert je Punkt fünf HP und je vier Punkte einen Punkt DEF. WIL liefert vier MP und je vier Punkte einen Punkt MDEF. Bei Magietreffern kommt nach jedem vollen Fünferschritt über der Basis ein weiterer Abwehrpunkt hinzu. INT liefert acht MP pro Punkt. Die Initiative ist der abgerundete Wert aus AGI plus halber PER. Alle drei Pakete verwenden den auf sechs Stufen begrenzten Abstand von 2 % je Stufe.
* Die Angriffe setzen andere Anreize. Storm Step nutzt STR ×1,125 und WIL ×0,5 sowie ATK. Thunderstone nimmt INT ×1,375 und WIL ×1 plus MATK, trifft aber auf physische Abwehr. Twin Fang zählt zweimal AGI ×0,5 und PER ×0,625 sowie je halbe ATK. PER kann bei vorhandener Quelle zusätzlich die Kritchance anheben. Ausrüstung und Startwerte bleiben pro Klasse unverändert.

### Was die sechs Verteilungen im selben Paket bewirken

Spur, je 120 Kämpfe pro Klasse und Schwerpunkt. Die drei Rollen gehen gleich oft ein. Die Zahlen bedeuten Siege, Fluchten und Tode. Jede Klasse hat dieselben 120 Starts über alle sechs Schwerpunktzeilen.

| Schwerpunkt | Warrior | Mage | Rogue |
|---|---|---|---|
| STR | 120/0/0 | 37/74/9 | 19/74/27 |
| VIT | 118/2/0 | 120/0/0 | 89/28/3 |
| AGI | 62/57/1 | 80/38/2 | 76/41/3 |
| INT | 18/83/19 | 120/0/0 | 19/74/27 |
| WIL | 80/38/2 | 120/0/0 | 79/39/2 |
| PER | 62/57/1 | 80/36/4 | 98/14/8 |

**Warrior.** In Spur bringen STR und VIT beide verlässliche Siege. Gegen das gepanzerte Tier braucht der STR-Schwerpunkt im Mittel 5,05 Runden und 56,3 STA bei 40 Siegen. VIT braucht 10,75 Runden und 98,35 STA bei 38 Siegen und zwei Fluchten. Die q95-Werte der höchsten Aktion liegen bei 58 und 29. Gegen den Geist erklärt der Gegner seinen Angriff zuerst. Der Warrior mit STR-Schwerpunkt nutzt in 40 Kämpfen 80-mal Storm Step und gewinnt alle. Unter Wacht mit kürzerer Annäherung flieht er in derselben Lage 40-mal ohne eigenen Treffer. AGI und PER sichern in dieser Lage jeweils 40-mal den ersten Platz in der gemessenen vollen Runde, bringen unter Wacht aber nur einen Angriff pro Kampf und ebenfalls keinen Sieg. **Die Annäherung der Technik sollte erhalten bleiben.** Diese Zahlen motivieren den Vergleich bei ansonsten gleichen Regeln. Die Reichweite ist hier mit anderen Paketunterschieden verbunden.

**Mage.** INT, WIL und VIT gewinnen in jedem Paket je 120 von 120. Gegen den Geist verbraucht der INT-Mage in Spur im Mittel 21,6 MP und 116,5 HP bei insgesamt 72 Einsätzen von Thunderstone, der WIL-Mage 30,9 MP und 104,7 HP bei insgesamt 103 Einsätzen. Die gepaarte Ersparnis durch den WIL-Schwerpunkt beträgt 11,8 HP [5,23–18,37], die gegnerische q95-Spitze sinkt von 57 auf 44. Beim gepanzerten Tier spart dagegen INT gegenüber WIL 10,0 HP [0,96–19,04] und erreicht mit 141 statt 163 Thunderstones das Ziel. Bei VIT sind es dort 253 Einsätze. Die Initiative allein ist kein gleichwertiger Ersatz. Bei AGI und PER liegt der Mage gegen den Geist in allen 40 gemessenen vollen Runden vor dem Gegner, bei INT und WIL nie. Beide langsameren Verteilungen verbrauchen dennoch weniger HP und MP. Ein globaler Abschlag für den Mage folgt daraus nicht.

**Rogue.** Gegen die Panzerung helfen PER oder Reserven aus VIT. In Spur wird Twin Fang bei AGI 63-mal und bei PER 126-mal ausgeführt. Die q95-Aktionsspitze steigt von 68 auf 88. Von 38 Fluchten bei AGI wechseln bei PER 18 zu Siegen und sechs zu Toden, beide ursprünglichen Tode bleiben. Der Unterschied beträgt +45 Punkte bei Siegen [29,4–60,6] und +15 bei Tod [3,8–26,2]. Die 18 Siege mit PER entsprechen 45 % [30,7–60,2]. In der E-Gruppe dagegen gewinnen AGI und PER beide 40-mal. Dort verbraucht PER 40,25 HP mehr [33,50–47,00] und die Aktionsspitze liegt bei 130 gegen 158. Beide Verteilungen setzen 40-mal Fan of Blades ein. Mehr eigene reguläre Krits mit PER, 48 statt 16, bedeuten hier keinen Vorteil im Gesamtkampf.

Unter Wacht schlägt die Alternative VIT beim gepanzerten Tier besonders gut an. Sie endet bei 27/13/0 gegen 23/9/8 mit PER. Vom VIT- zum PER-Schwerpunkt entstehen sechs Siege aus Fluchten, dafür gehen sechs Siege in Tod und vier in Flucht über, zwei Fluchten in Tod. Der Unterschied der Siegquote von −10 Punkten ist unsicher [−29,6 bis +9,6]. Die acht Tode in 40 Kämpfen mit PER bleiben ein Warnsignal, Wilson-Intervall 10,5–34,8 %. Der robustere VIT-Schwerpunkt braucht im Mittel 84,9 statt 41,7 STA. VIT ermöglicht 283 Twin-Fang-Aktionen und damit mehr einzelne Krits als PER mit 139 Aktionen. Dass ein Aufbau öfter angreifen darf, ist für die Auswertung entscheidend.

Eine pauschale Angleichung von WIL, PER und den übrigen Werten wäre verfrüht. Die Prüfung umfasst Spielerentscheidungen im Kampf und erfasst keine Reise-, Fang- oder Hindernisproben. Die Zahlen liefern konkrete Gegenbeispiele gegen einen allgemein besten Schwerpunkt. Mit jeweils 40 Starts pro Einzelzelle ist auch bei 40 Siegen die Untergrenze des Wilson-Intervalls nur 91,2 %.

## Nachrechnung

Die Daten liegen unter `avereth-engine/tools/sim/results/f2/`. Die folgenden Befehle laufen ab `avereth-engine/tools/sim` mit Python 3.11 oder neuer und Standardbibliothek. Alle hier ausgewerteten H-Archive haben den Quellstand `e051ac7ca7856e77e8d58b237c582adeba29e138`. Die archivierten Pläne und Fälle legen alle Eingaben fest. Das Skript kontrolliert die SHA-256 der verwendeten Dateien, vollständige Zellen, eindeutige Wiederholungen und gleiche Seeds. Es prüft außerdem Kritwurf, ausgewiesene Chance, Erfolge, Grenzen, ausgerüstete Effekte, Annahme, tatsächliche Angriffsaktionen und die Summe der Einzelschäden gegen die Kampfdaten.

```bash
python3 f2/critical.py H_critical --by arm --show main,src,hit,use
python3 f2/critical.py H_critical --by arm,cls,load --show n,seeds,src,hit
python3 f2/critical.py H_critical --by arm,cls,load --ref load=passive --where load=both --show pair
python3 f2/critical.py H_critical --by arm,load,opening,skill --show n,actionCount,rolls,regular,amb,double,odds,mult,hit95,action95
python3 f2/critical.py H_critical --by arm,cls,role,kit,opening,load --show main,hit,src
python3 f2/critical.py H_critical --by arm,cls,role,kit,opening,load --ref load=plain --show pair
python3 f2/critical.py H_dodge --by arm,role,move --show main,hit,use
python3 f2/critical.py H_dodge --ref move=hold --by arm,role --show pair
python3 f2/critical.py H_dodge --by arm --where move=step role=boss --show sequenceCounts
python3 f2/critical.py H_budget --by arm,cls,focus --show n,W,F,D,U
python3 f2/critical.py H_budget --by arm,role,cls,focus --show main,hit,use
python3 f2/critical.py H_budget --by arm,role,cls,focus --ref focus=AGI --where cls=rogue focus=PER --show pair
python3 f2/critical.py H_budget --by arm,role,cls,focus --ref focus=VIT --where cls=rogue focus=PER --show pair
python3 f2/critical.py H_budget --by arm,role,cls,focus --ref focus=WIL --where cls=mage focus=INT --show pair
```

Die Initiative in den Attributproben bezieht sich auf die Reihenfolge der handelnden Figuren in Runde zwei, bei kürzeren Kämpfen Runde eins. In der Kritprobe werden zusätzlich die festgelegte Reihenfolge und der erste tatsächlich handelnde Akteur separat geprüft.

`plain` trägt die Grundwaffe ohne Muster und lehnt das Passiv ab. `weapon` nutzt nur das Muster, `passive` nur Cut the Thread und `both` beides. `--ref` wechselt die Bezugsgruppe. Ein Übergang FW bezeichnet eine Flucht in der Referenz und einen Sieg in der Vergleichsgruppe. `--by ...skill` schränkt die Angriffsauswertung auf Kämpfe mit tatsächlichem Einsatz dieser Technik ein. `amb` umfasst alle garantierten Eröffnungskrits, `double` deren Teilmenge mit erfolgreichem Zusatzwurf. `step` zählt ausgeführte Evasive Steps aus dem Kampflog, `stepFights` die Kämpfe mit mindestens einem solchen Schritt.

Angegebenes q95 ist der aufgerundete 95-%-Rang der pro Kampf größten Schadenszahl bzw. größten gesamten Aktion vor Barriere und Begrenzung auf verbleibende HP. Null zählt mit, wenn kein Angriff stattfand. Bei 60 Kämpfen ist es der viertgrößte, bei 40 Kämpfen der drittgrößte Wert und entsprechend störanfällig. Die Quantile beschreiben die Stichprobe und tragen keine eigene Präzisionsgarantie. HP, MP und STA sind mittlere positive Anfangs-Ende-Differenzen einschließlich Tränken. Flucht und Tod können ebenfalls zu niedrigem Verbrauch führen. Einzelquoten erhalten Wilson-Intervalle von 95 %. Unsicherheit für gepaarte Differenzen folgt `f2/combat.py` mit Normalapproximation und Gruppierung nach gemeinsamem Startseed. Vergleiche mit wenigen wechselnden Paaren sind unsicher. Bei konstanten Differenzen wird kein Intervall geschätzt. Zusammenfassungen gewichten jede geplante Zelle gleich, Summen der Auslösungen dagegen jede tatsächlich ausgeführte Aktion. Weder die Szenarien noch die Klasse sind nach erwarteter Spielhäufigkeit gewichtet. Die Auswahl der Beispiele ist explorativ.
