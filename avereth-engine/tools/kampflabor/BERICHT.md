# Avereth · Wann lohnt es sich, den Gegner zu lesen?

**Forschungsbericht zum korrigierten GD5-Stand [418d98af](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/418d98af5fbfe6df99265c36a1729395a3241df7)** · [Spielprobe](Spielprobe.html) · [Aufbau und Wiederholung](METHODE.md) · [Journal](README.md)

**Mein Vorschlag für die nächste spielbare Fassung** ist ein kleiner Test mit zwei erkennbaren Gegnerhaltungen, einer frei gewählten Schutzperson und einer Vorschau der Folgen des eigenen Schritts. Am meisten verspricht die Kombination aus einer lesbaren Gefahr und einem zweiten Anliegen. Welcher Gegner muss jetzt fallen? Wen kann ich schützen? Welche Technik will ich mir für den nächsten Raum aufheben?

Die Versuche zeigen, dass solche Entscheidungen messbare Folgen haben. Ein Beleg für langfristigen menschlichen Spielspaß steht aus. Die aktuelle Fassung bleibt ein Labor auf `experiment/avereth-kampflabor`. Keine Produktübernahme, keine Änderung des Kanons oder der persönlichen Installation, keine kostenpflichtigen Modellaufrufe.

Die [aktualisierte Projektübergabe](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d5d4da8f064cba6316b23ecd3966c0ea6551b806/03_AKTUELLER_PROJEKTSTAND.md) bestätigt zum Abschluss GD5 als technisch geprüften Kandidaten. A0 steht weiterhin auf `0f4fcb4c`. Der jüngste [persönliche Test U39](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d5d4da8f064cba6316b23ecd3966c0ea6551b806/testrun_10b/user-20261219-170625-323/GPT_USERFEEDBACK_ERSTBEFUND.md) belegt die Waybinder-Startwahl mit Flame Lance und Arcane Wave. Der kurze Glassmere-Bericht enthält noch keine Kampfbewertung. Die vollständigen Laborverläufe spielen in Alderwatch.

## Die erste Minute der Spielprobe

[Spielprobe.html](Spielprobe.html) lokal speichern und im Browser öffnen. Sechs Situationen, 21 mit der Engine vorausberechnete Verläufe. Ein Klick zeigt die unmittelbare Antwort und den Ausgang. Ein weiterer Klick probiert vom selben Stand einen anderen Weg. Die ersten fünf Fälle verwenden auch die experimentelle Bindung durch Grundangriff. Der letzte hat ein Geleitziel. Die Erklärungen lassen sich nach der Wahl aufklappen.

**Der Bär hebt die Pranke.** Du hast 220 HP, der Bär 308. Mit Heavy Slash und Guard schluckst du im ersten Austausch 44 Schaden. Der Kampf geht verloren. Mit demselben Hieb und einem Schritt zurück trifft die Pranke nichts. Du gewinnst mit 43 HP. Im zweiten Versuch duckt er sich zum Sprung. Jetzt tötet dich genau dieser Schritt. Mit Guard bleibst du im Kontakt und gewinnst mit 20 HP. Den Sprung mit einem Grundangriff zu schwächen und zugleich Guard einzusetzen, lässt dir zunächst sensationelle 218 HP. Durch den langsameren Schaden verlierst du am Ende trotzdem. Warrior L10, Starterausrüstung, Seed 7200.

**Am Keiler vorbei.** Der Schamane steht einen Schritt entfernt und hat noch 42 HP. Der Keiler steht direkt vor dir. Während er ausholt, kannst du zum Schamanen vortreten, ihn mit Guarded Cut ausschalten und gleichzeitig den Hieb ins Leere gehen lassen. 71 HP bleiben. Weichst du vor dem Keiler zurück und schlägst nach ihm, bleiben 36. Duckt er sich hingegen zum Sprung, endet der Schritt zum Schamanen tödlich. Jetzt kann der Grundtreffer gegen den Keiler mit 25 Rest-HP den besseren Ausgang liefern. Rogue L10, Exceptional, Seed 7200.

**Ria hat noch 26 HP.** Deine Gefährtin ist vor dem Boss-Eber wieder am Zug. Zwei weitere Bolts gewinnen den Kampf und kosten Ria das Leben. Überträgst du ihr einmal Ward, hält sie stand und kann nach deinem nächsten Bolt den letzten Stich setzen. Schützt du sie nach dem ersten abgefangenen Stoß erneut, fehlt dieser Bolt und sie fällt. Im Vergleich mit dem Schildkrieger ist gerade das zweite Abgeben von Guard lebenswichtig. Der Unterschied liegt im belegten Haupt- oder Nebenzug. [Protokolle und Gegenfälle](geleit/README.md#eine-entscheidung-in-drei-zügen).

Diese Kämpfe sind absichtlich ausgewählte Grenzfälle. Wie häufig sie vorkommen, beantwortet die Matrix nur für ihre eigenen Startlagen.

## Wo das vorhandene System trägt und wo es hakt

Die [bisherige Forschung und persönlichen Tests U36–38](BEFUNDE.md) zeigen drei wiederkehrende Fragen. Warum die billigere Aktion wählen? Muss ich alle töten? Woran merkt die Engine, wie ich kämpfe? Die [sechs GD5-Pläne und ihre tatsächliche Umsetzung](GD5.md) liefern dafür bereits geeignete Bausteine. Die gemeinsame Linie, frei kombinierbare Zugteile, Ausrüstungseffekte, selbstständige Gefährten, einmalige Fährten und der Nachweis tatsächlicher Skillnutzung greifen allerdings unterschiedlich gut ineinander.

- **Bewegung hat wenig sichtbaren Preis.** In den engen Räumen der Hostprobe änderten 87 ausgeführte Rückschritte in 32 Paaren keinen erfassten Endwert. Ein Gegner aus SHORT kann im selben Zug aufschließen und angreifen. Beim echten GD5-Anlauf von Split Tusk gewinnt eine feste Regel ohne Lesen der Warnung 288/288, gegen das normale Profil 240/288. Der Keiler verzichtet anfangs auf den Sprint. Mit einem Bogen kann späteres Zurückweichen die Distanz erhalten. [Original-Anlauf mit Beispiel](rush/README.md).
- **Die Stärke steckt oft in der Nebenaktion.** GD5 gewinnt mit der offensiven Rohwertwahl 57,15 %, mit einer festen Kombination aus Angriff und passender Nebenaktion 67,59 %. Das ist eine anspruchsvollere Messlatte für neue Regeln als ein Spieler, der auf alle Nebenzüge verzichtet.
- **Ressourcen sparen hängt vom Horizont ab.** Bei bevorzugtem Grundangriff sinkt die Quote auf 34,59 %. Auch die gegenteilige Vorgabe, bezahlte Techniken vorzuziehen, ist kein sicherer Fortschritt. Im offensiv verteilten Langschwertprofil gewinnt sie nur 193/1.280 gegenüber 241 bei Rohwertwahl und kostet 19.940 statt 3.840 STA über alle Starts. Das Profil hat bewusst keine weitere VIT-Verteilung. Daraus folgt kein allgemeines Urteil über das Langschwert. Ein direkter Test von Quick Slash allein wäre ein eigener Vergleich.
- **Die Laufbahn übersieht wirksame Hilfe.** Ein Krieger kann für Guard 15 PP erhalten, den letzten Schlag führen und trotz 19 verhinderter Schadenspunkte ohne Klassenbeleg bleiben. In diesem Fall hat er 96 der 201 Gegner-HP abgezogen. GD5 verlangt mindestens die Hälfte bei wenigstens einem Gegner. [Genauer Ablauf und Gegenprobe gegen Magie](GD5.md#eigene-probe-mit-einem-helfer).

Für die Übertragung aus anderen Spielen waren drei Fragen hilfreich. Wie gut kündigt sich der Angriff an, wie in *Into the Breach*? Was bewirkt Schutz im richtigen Moment, wie bei *Final Fantasy XIV*? Welches Ziel kann jenseits der besiegten Gegner gelingen, wie bei konkurrierenden Fortschrittsleisten in *Blades in the Dark*? [Acht externe Quellen mit Fundstellen, Grenzen und Transfer](QUELLEN.md). Keine dieser Quellen entscheidet über Avereths Zahlenwerte.

## Versuch 1 · eine Ansage mit zwei möglichen Antworten

Die Kreatur holt im Kontakt aus oder setzt zum Sprung an. Der Hieb hat 140 % Angriffskraft vor Abwehr und trifft nur im Kontakt. Beim Sprung genügt ein Schritt, um mit 140 % anzugreifen. Wer im Kontakt bleibt, erhält den regulären Angriff. Keine zusätzliche Vorbereitungsrunde. Die Engine entscheidet über Bewegung, Deckung, Abwehr, Flucht und Tod. Eine einzelne führende Kreatur bindet ihre nächste Aktion. Ein Boss darf einmal nach einem Zwischenzug das andere Muster zeigen. [Regeln und Varianten](METHODE.md#was-die-engine-verändert).

### Die Warnung hilft, aber der neue Gegner ist auch leichter

360 feste Lagen mit drei Klassen, neun Profilen, vier Ausstattungspaketen, zehn Begegnungen und 32 frischen Seeds. Aus jeder Lage wurden beide ersten Haltungen gespielt. Die Tabelle zeigt Mittel **pro Start** einschließlich Niederlagen. STA- und MP-Werte enthalten auch die Klassen ohne jeweiligen Verbrauch.

| Regel und Strategie | Siege | Anteil | Runden | HP am Ende | STA | MP |
|---|---:|---:|---:|---:|---:|---:|
| GD5, offensiv | 6.584/11.520 | 57,15 % | 4,69 | 66,51 | 27,15 | 13,85 |
| GD5, feste Routine | 7.786/11.520 | 67,59 % | 5,09 | 92,64 | 39,37 | 14,16 |
| Zwei Haltungen, offensiv | 12.263/23.040 | 53,22 % | 4,57 | 61,44 | 26,43 | 13,25 |
| Zwei Haltungen, ständig zurück | 15.142/23.040 | 65,72 % | 4,89 | 84,89 | 28,25 | 14,92 |
| Zwei Haltungen, feste Routine | 16.708/23.040 | 72,52 % | 5,15 | 101,41 | 39,25 | 14,92 |
| Zwei Haltungen, Routine je Lage aus Vortest | 16.687/23.040 | 72,43 % | 5,13 | 101,22 | 38,84 | 14,74 |
| **Zwei Haltungen, Routine am Signal anpassen** | **17.471/23.040** | **75,83 %** | **5,23** | **106,56** | **37,71** | **15,37** |

[Alle Summen](results/totals.csv) · [Paarvergleiche](results/pairs.csv) · [Einzelne Konfigurationen](results/cells.csv)

Der Unterschied zur GD5-Routine beträgt 8,24 Prozentpunkte. Davon entstehen 4,93 Punkte bereits ohne Lesen der Haltung. **Der engere Nutzen der Reaktion beträgt 3,31 Punkte** bei gleichen Gegnerregeln. 881 Starts gewinnt nur die aufmerksame Strategie und 118 nur die feste. Beide gewinnen 16.590. In diesen gemeinsamen Siegen stehen im Mittel 6,38 HP mehr und 1,89 STA weniger Verbrauch bei fast gleicher Dauer für die anpassende Strategie. In 1.927 Paaren sind mehr HP zugleich mit höheren STA- oder MP-Ausgaben verbunden.

Über die 32 wiederverwendeten Seeds liegt der Vorsprung der Reaktion je Seed zwischen 2,08 und 4,44 Punkten. Über die 360 Konfigurationen gewinnt sie netto in 89, verliert in 20, die übrigen haben dieselbe Siegsumme. Der Vergleich mit absichtlich falsch gelesenen Signalen sieht deutlich spektakulärer aus (66,68 % gegen 50,09 % bei sonst offensiver Spielweise). Er überschätzt, was eine Warnung gegenüber einer guten Gewohnheit leistet.

### Wann macht die andere Haltung tatsächlich eine andere Antwort richtig?

Die [Wechselprobe](results/switch.csv) nimmt voneinander unabhängige Durchläufe ab demselben deterministischen Start. Bis zum ersten Signal handeln beide Wege identisch. Sie versuchen dort entweder zu bleiben oder nach dem Angriff einen Schritt Abstand zu gewinnen. Danach gilt wieder dieselbe offensive Regel, bis gegebenenfalls das zweite Bosssignal erscheint.

- 11.397 von 11.520 Starts erreichen das erste Signal. Bei 10.725 unterscheiden sich die gewählten Aufträge. Ein nötiger Schritt zum Angriff kann die Nebenaktion schon belegt haben.
- Bei 9.095 kehrt sich der HP-Vorteil am nächsten Stopp mit der Haltung in die erwartete Richtung um. Bei 3.472 bringt in beiden Haltungen die jeweils passende Wahl noch am Ende mindestens zehn HP mehr und beide Wege gewinnen. Zehn HP sind eine feste Vergleichsschwelle über unterschiedliche Maximalwerte.
- **588 Starts aus 80 Konfigurationen** haben den strengsten Wechsel. Nur das Weichen gewinnt gegen den Hieb und nur das Bleiben gegen den Sprung. 582 davon stammen aus Begegnungen mit nur einer Ansage. Einmal gewinnen beide Male die entgegengesetzten Antworten. Ein unmittelbarer Vorteil genügt also häufig nicht für einen anderen Ausgang.
- [Konkurrenzfähige Wege](results/routes.csv) wurden zusätzlich nach der Hauptmessung geprüft. Unter sieben Reaktionsregeln erreichen 247 Lagen mit der besten mindestens die Hälfte der Siege. In 188 gibt es mindestens zwei Regeln, die bei mindestens der Hälfte der Starts verschiedene erste Antworten geben und höchstens drei von 64 Siegen hinter der besten liegen. **Nur 29** dieser 188 haben dabei keinen perfekten Sieger. Bei exaktem Gleichstand sind es 166 bzw. 12, mit sechs Siegen Spielraum 199 bzw. 38. Viele Wege sind zugleich erfolgreich, weil ein Kampf leicht ist. Die spannenden Grenzfälle verdienen eigene Tests.

### Wer profitiert?

| Lage oder Profil | Feste Routine | Reaktion | Deutung |
|---|---:|---:|---|
| Boss mit Panzerung | 31,1 % | 44,1 % | Zwei Angriffsmuster geben mehr als eine Gelegenheit |
| Schamane hinter Keiler | 61,3 % | 69,6 % | Zum anderen Gegner zu gehen kann den Hieb bereits lösen |
| Oger und Elitewolf | 50,2 % | 46,1 % | Der zweite Angreifer kann wichtiger sein als die Warnung |
| Elitekatze aus LONG | 100 % | 100 % | Über die Sieger ist hier nichts zu lernen |
| Dolch mit Long Lunge | 83,0 % | 82,2 % | Die Reaktion verdrängt gelegentlich Evasive Step |
| Dolch mit Fan of Blades | 77,3 % | 82,5 % | Anderes Profil, andere Vorteile bei mehreren Zielen |
| Runenbuch, reine INT | 76,8 % | 81,8 % | Große Veränderung gegenüber 56,7 % bei GD5-Routine |
| Schild und Heavy Slash | 95,7 % | 98,2 % | Hohe Ausgangsquote, auch STA vergleichen |

Die Profile ändern häufig mehrere Dinge gleichzeitig. Sie zeigen verschiedene Verläufe, isolieren aber nicht den Effekt einer einzelnen Waffe. Die Reaktion verbessert in der Hauptprobe alle vier Ausstattungspakete gegenüber der jeweiligen Routine. Bei Exceptional sind es nur 1,7 Punkte, bei Fine 4,5. Eine neue Klassen- oder Waffensperre lässt sich damit nicht begründen.

## Versuch 2 · reicht eine kleinere Regel?

**Streiftreffer statt völlig verfehltem Hieb.** Eine Revision lässt das Tier einen Schritt folgen und auf SHORT mit 65 % ATK treffen. Nur die Hiebregel ändert sich. Neue Seeds 9600–9611, 38.880 Kämpfe, [Daten](graze.csv) und [Code](graze.mjs).

| Regel | Feste Routine | Angepasst | Nur angepasst / nur fest |
|---|---:|---:|---:|
| GD5 | 2.911/4.320 · 67,38 % | – | – |
| Voller Fehlschlag | 6.284/8.640 · 72,73 % | 6.534/8.640 · 75,62 % | 301 / 51 |
| Streiftreffer | 5.836/8.640 · 67,55 % | 5.974/8.640 · 69,14 % | 192 / 54 |

Der Streiftreffer hält die Routine auf 0,17 Punkte an der Referenz. Das Lesen bleibt mit 1,60 Punkten Vorteil nützlich, der gut sichtbare Moment des kompletten Ausweichens entfällt. Beim gepanzerten Boss steigt die Quote mit Anpassung von 17,7 auf 24,1 %, im Ogerduo fällt sie von 43,1 auf 39,2 %. **Beide Varianten als Spielprobe behalten.** Ein im Mittel passender Schwierigkeitsgrad garantiert keinen befriedigenden Treffer. Denkbar sind ein klar verfehlender schwerer Hieb bei langsamen Gegnern und ein sichtbarer Nachschritt bei schnellen Jägern. Dann muss die Haltung diesen Unterschied vor der Wahl erklären.

**Angriff binden.** Ein wirksamer Grundtreffer gegen die Quelle senkt nur ihren gebundenen Angriff auf 55 %. Das bringt derselben zielgebundenen Regel beim Sprung 904 zusätzliche Siege, keinen Verlust. Die Strategie endet aber bei 61,86 % gegenüber 66,68 % für die einfache offensive Reaktion ohne erzwungenen Zielwechsel. Gegen dieselbe Zielpriorität mit regulärer Technik gewinnt sie 637 Paare allein und verliert 524. Dagegen lässt das blinde Fokussieren der signalgebenden Kreatur im Vergleich zum bisherigen Ziel 1.393 Siege liegen und gewinnt nur 171 hinzu. **Keine universelle Zusatzregel.** Das Risiko ist ein versteckter Pflichtbonus auf einen bereits kostenlosen Zug. Der Anwendungsfall gegen den Keiler bleibt als Test für eine konkret erklärte Waffeneigenschaft erhalten.

**Evasive Step nutzen.** Der Skill bewegt und verringert eingehenden Schaden um 35 %. In der [Anschlussprobe](layer.csv) mit 11.520 Kämpfen auf Seeds 9920–9943 erhält er beim Ausholen oder gegen mehrere Gegner Vorrang. Beim Dolch steigt die Zahl der Siege von 1.581 auf 1.600 je 1.920, beim Bogen sinkt sie von 1.613 auf 1.593. Gegen Oger und Wolf rettet der Wechsel 27 von 384 Starts ohne Gegenverlust. Über alle Lagen stehen 41 hinzugewonnene gegen 42 verlorene Siege bei höherem Ausdauerverbrauch. Eine automatische Ersetzung des normalen Schritts verwerfe ich.

## Versuch 3 · jemanden schützen, der selbst handelt

Im [Geleitversuch](geleit/README.md) kann ein Spieler eine tatsächlich bezahlte Abwehr einem sichtbaren aktiven Partner bis SHORT geben. Er behält keinen zweiten Schutz. Der Empfänger führt seine eigenen Angriffe und Bewegungen weiter aus. Der Test unterscheidet den persönlichen Sieg vom gemeinsamen Überleben. Das ist ein experimentelles Auftragsziel, keine Änderung an Gildenverträgen.

| Ziel über 960 Starts | Angriff | Bei Bedarf schützen | Dauernd schützen |
|---|---:|---:|---:|
| Warrior gewinnt | 960 | 960 | 960 |
| Warrior und Ria stehen | 368 | 465 | 465 |
| Mage gewinnt | 908 | 900 | 900 |
| Mage und Ria stehen | 637 | 804 | 808 |

Beim Warrior verdeckt eine perfekte Siegquote 97 gerettete Begleiter. Beim Mage kostet das bessere Geleit acht persönliche Siege. Ständiges Ward erkauft vier weitere gemeinsame Erfolge gegenüber reaktivem Schutz für 4.710 zusätzliche MP und 475 zusätzliche Runden insgesamt. Das ist ein ernstes Routinerisiko, falls nach jeder Begegnung kostenlos voll regeneriert werden kann. Mit nur 20 Start-MP vergrößerte automatisches Nachrücken aus MEDIUM die gemeinsamen Erfolge von 728 auf 736, verringerte aber die persönlichen von 878 auf 814. Der Spieler sollte dieses Risiko selbst eingehen.

**Die stärkste neue Verbindung zur Klassenentwicklung** ist ein Nachweis, dass eine eigene bezahlte Wirkung einen konkreten Verlust beim Verbündeten verhindert hat. In 960 reaktiven Mage-Starts ergeben sich 1.520 Übertragungen, 956 lokal wirksame Einsätze und 465 mögliche Kampfbelege. 459 davon fehlen unter der persönlichen Schadensbedingung. Die Gegenprobe auf Kopien respektiert unveränderte Ziel- und Trefferfolgen, Sieg, einen mindestens gleichstufigen Angreifer und höchstens eine Quelle je Begegnung. Sie kann echte Wirkungen unterschätzen. Zwei verschiedene Quellen erfüllen im Test den bestehenden Richtungsnachweis. Das Labor erteilt keine zusätzlichen PP, XP oder Klassen.

Eine Anerkennung jedes Blocks wäre ausnutzbar. In der separaten [Helferprobe](GD5.md) gibt ein einziger eigener Angriff mit anschließendem Blocken ebenso oft einen lokalen Wirkungsbeleg wie aktives Weiterkämpfen. Der Helfer endet aber mit durchschnittlich 196 statt 218 HP. Gegen Magie würde die bloße Guard-Nutzung unter Beschuss 62 von 128 Fällen fälschlich als wirksam einstufen. Ich würde zuerst erfolgreiche Hilfe für andere im Hintergrund protokollieren und ihre Belegketten prüfen. Selbstschutz und Hilfe für andere brauchen getrennte Auswertungen.

## Versuch 4 · zwei Varianten desselben entwickelten Skills

[Long Lunge auf P5](ENTWICKLUNG.md) ist eine wichtige Gegenprobe zur dynamischen Architektur. Beide von GD5 angebotenen Definitionen laufen nach Annahme mit korrekter Waffe und erhaltener Proficiency durch denselben Kampfpfad. Guarded kostet effektiv acht statt sechs STA, hat aber neben Abwehr auch die deutlich stärkere Angriffsformel. Mit voller Ausdauer erzielt diese Variante 345/384 Siege, Ascendant nur 234. Bei 24 STA gewinnt Guarded noch 269 gegenüber 197. Die Erwartung „mehr Schutz für mehr Ausdauer“ unterschlägt einen Teil des tatsächlichen Vorteils.

Nach **Angleichung nur des Angriffsfelds** vor der Annahme gewinnt der schützende Stil 289 statt 234 Starts mit voller Ausdauer, bei knapper Reserve 194 statt 197. Beim Boss-Eber gewinnen mit knapper Reserve nur noch 47/64 statt 64/64. Gegen sechs Wölfe mit vollem Vorrat bleibt der Schutz mit 43/64 gegenüber 1/64 sehr wertvoll. Eine Auswahl nach Gegnerdruck und Restvorrat wird sichtbar. Vor einer Änderung an der allgemeinen Skillkomposition weitere dynamische Paare prüfen. Die schwächere Angriffskurve ist hier ein Versuchsaufbau.

## Versuch 5 · der Preis eines Zaubers im nächsten Raum

[242 vollständige Offline-Spielbögen](verlauf/README.md) beginnen bei der Erstellung in Alderwatch, führen über Registrierung, Jagd, Folgeauftrag und die erste Etage der Old Crown Catacombs bis zur Abrechnung oder zum Tod. Jeder Abschluss wird aus dem gespeicherten Chat wieder aufgebaut und validiert. Ein reales Brett mit passendem Auftrag entscheidet über die Auswahl. Die Antworten des Modells sind vorgegeben. Die Umgebung ist damit kontrollierter als eine persönliche SillyTavern-Kampagne. Nur ein Waybinder-Profil wurde über diesen ganzen Weg geprüft.

- **Seed 3.** Eine Lanze für einen Gegner mit noch 22 HP lässt später beim Wächter nur neun MP übrig. Mit Grundangriff bleibt die Lanze für den Wächter verfügbar. Der Magier kehrt mit 23 statt 5 HP zurück. In beiden Fällen wurden 74 MP ausgegeben. Wer durchgehend auf Einzelziele setzt, stirbt ohne Rast.
- **Seed 52.** Nach der Rast lohnt es sich zunächst, die letzten neun HP im zweiten Raum billig zu erledigen. Beim Wächter hat der Magier nach dem ersten Gegenschlag noch 13 HP und 27 MP. Jetzt trifft Basic für 40, der Wächter behält zwei HP und tötet den Magier. Eine zweite Lanze sichert die Auszahlung. Am Schluss besitzt der Magier 260 Gold. [Zugfolge](verlauf/notfall.tsv).

Auf 16 Brettern ohne Rast gewinnt die Sparregel 14, die situative Flächenwahl 11 und die Lanze allein 6. Nach einer Stunde Gildenrast sind es 14, 15 und 10. Auf 19 frischen Brettern endet der Vergleich ohne Rast für beide flexiblen Varianten bei 16 Abschlüssen und mit Rast bei 18. Eine zusätzliche Notregel bei höchstens 30 HP schafft mit Rast 19. Der Vorsprung beruht auf **einem** Fall. Damit entfällt die Grundlage für einen automatischen Schwellenwert. Interessanter ist eine Vorschau am aktuellen Zug, etwa „Danach reicht dein Mana noch für eine Flame Lance.“ Das verrät nichts über ungesehene Räume.

## Konsequenzen für Fachpläne

Die Aufwände sind relative technische Einschätzungen. Klein bedeutet Änderung bestehender Anzeigen, mittel eine neue Entscheidung mit Validierung und Wiederholung, groß mehrere beteiligte Zustands- und Inhaltssysteme. Das Labor enthält weder installierbare SillyTavern-Oberfläche noch neue Narrator-Verträge.

| Priorität | Empfehlung | Aufwand und Risiko | Nächster belastbarer Test |
|---|---|---|---|
| 1 | Ziel, Zeitpunkt, tatsächliches Band nach der eigenen Aktion und verbleibende Anwendungen einer gewählten Technik anzeigen | Klein bis mittel. Vorschau und Ausführung müssen dieselben Regeln für Schritte, Waffen, Pfeile, Haupt- und Nebenaktionen nutzen | Vor der Wahl nächste Gefahr benennen lassen. Mit und ohne Hinweis vergleichen. Freitext, Abbruch, erneutes Laden und mobile Ansicht prüfen |
| 2 | Einen langsamen Hieb und eine nachsetzende Variante als lesbares Merkmal einer Population anbieten | Mittel. Eigener gespeicherter Angriffsplan mit Akteur, Ziel, Reichweite, Ablauf und Abbruch. Keine parallele Initiative. Bei Verlust von Ziel, Sicht oder Friedensrecht neu prüfen | Dieselben Begegnungen mit und ohne sichtbare Absicht. Unabhängig vom Sieg erfassen, ob der Spieler vorab versteht, warum ein Schritt hilft |
| 3 | Zielwahl bei reinen Schutzwirkungen und getrennten Erfolg für die Begleitung erproben | Mittel bis groß. Empfänger vor Zahlung validieren, Quelle und Ablauf erhalten, Doppelnutzung und verborgene Ziele ausschließen. Dauer-Ward gegen reale Rastkosten prüfen | Zwei Gefährten, Zielwechsel, eigener Heilbedarf, Ausfall vor Ausführung, Aktionswiederholung. Schutz ohne rechtfertigenden Klick darf nichts buchen |
| 4 | Tatsächliche Schutzwirkung als zusätzliche Laufbahnbeobachtung und Angriffsbudget bei Entwicklungsangeboten sichtbar machen | Mittel. Attribution beim Treffer statt zweiter Kampfsimulation. Gegen Wiederholung derselben Gefahr und provozierten Schaden absichern | Mehrere Klassen, wechselnde Waffen, neue dynamische Namen, sehr schwache Gegner, aneinander gereihte Fährten und echte E-Wahl |
| 5 | Spätere D/C-Gruppen über Ziele und Rollen unterscheiden | Groß. Erst messbare Ziele wie Späher rechtzeitig durchbringen oder Weg offen halten, danach größere Zahlen auf der Linie | Eigene Überlebensquote, Zielerfüllung, Abbruch und Restkosten getrennt messen. Zweite Front erst testen, wenn ein klarer Hinweis reicht |

### Welche Ideen ich zurückstellen würde

Keine flächendeckende ATK-Erhöhung, kein genereller Konterbonus, keine automatische Zielumschaltung oder Schutzbewegung, kein Fortschritt durch bloßes Wirken. Auch eine neue Leiste für jeden Gegner würde ich vorerst weglassen. Schon der Oger neben dem Elitewolf kann die Ansage des Wolfs zur falschen Priorität machen. Eine Zeile für die folgenreichste bevorstehende Gefahr mit zugänglichen Details der übrigen Akteure ist ein prüfbarer Anfang.

Für wiederkehrende Gegner lohnt ein weiterer Versuch jenseits der Arena. Das über die GD5-Fährte wiedergefundene Tier könnte ein bereits **beobachtetes** Manöver im Revierbericht behalten. Beim zweiten Treffen kennt der Spieler dessen Reichweite. Ein schlauerer Gegner darf sich später sichtbar anders vorbereiten. Eine heimliche Anpassung an die Spielerwahl würde das erlernte Wissen entwerten. Dieser Vorschlag ist noch ungetestet.

Die Engine muss Ansage, Ausführung, tatsächlich abgefangenen Schaden, Zielerfolg und Klassenbeleg verbindlich buchen. Der Narrator kann das Senken des Kopfs, den fehlgehenden Hieb oder Rias Rettung schildern. Er darf keine neue Reichweite, keine zusätzliche Aktion und keinen Sieg aus dem Text ableiten. Im bisherigen Prototyp werden lediglich Kampfkontext und Records erweitert. Eine vollständige Speicherung dieser neuen Entscheidungen über Host, Freitext, Swipe und Revision ist vor Produktintegration zu entwickeln.

### Offene Entscheidung zum Spielgefühl

Ich würde dieselben drei Lagen in anderer Reihenfolge erneut spielen lassen, einmal mit der bloßen Körperhaltung und einmal mit der konkreten Folge. Vor dem Klick kurz fragen, wer als Nächstes wen erreichen kann. Danach festhalten, welche Antwort überraschend oder ärgerlich war. Beim Wiedersehen prüfen, ob der Spieler etwas gelernt hat oder nur denselben Button sucht. Eine korrekte Antwort des Bots kann diese Beobachtung nicht ersetzen.

## Umfang und Grenzen

| Reihe | Vollständig ausgewertete Kämpfe |
|---|---:|
| Kalibrierung der Hauptmatrix | 57.600 |
| Bestätigung mit frischen Seeds | 460.800 |
| Streiftreffer | 38.880 |
| Evasive Step | 11.520 |
| Bestehender GD5-Anlauf | 2.880 |
| Schutz und Klassenbelege mit Helfer | 1.920 |
| Geleit einschließlich Pilot und Reserve | 15.840 |
| Dynamische E-Entwicklung | 2.304 |
| **Summe** | **591.744** |

Dazu kommen separat **242 Hostverläufe** mit jeweils mehreren Gefechten. Die Summen zählen simulierte Verläufe je Variante, keine unabhängigen Spieler. Der verworfene 43.200er-Pilot, Entwicklungsproben, Wiederholungen, lokale Vergleichszüge, Regressionstests und die Auswahl der Spielprobe sind nicht hinzuaddiert. Die Hauptmatrix und ihre Kalibrierung wurden mit vervollständigter Anwesenheitsliste vollständig bytegleich reproduziert. Gezielt 226/226 Tests, Release 1.311/1.311 in 188 Dateien, Labor 11/11 mit Referenzprüfung. Die Testsätze überlappen. Für die Referenzprüfung lief je eine Routine in allen 360 Lagen mit Seed 8107 gegen den separat geladenen ursprünglichen Kampfkern. Begegnungszustand und Würfelcursor stimmten jeweils überein.

Die Hauptmatrix umfasst offene, direkte Kämpfe, volle Startvorräte und höchstens sechs Gegner. Keine repräsentative Welthäufigkeit, keine D/C-Werte, keine menschliche Langzeitstudie. Hinterhalt, Flucht, Kapitulation, Heilgürtel, Spezialmunition, Gegenstände, Gelände und verschieden zusammengesetzte Gruppen sind nicht in derselben Breite experimentell verglichen. Die Zahlen begründen engere nächste Fachpläne. Sie sind keine Freigabe zur Übernahme.
