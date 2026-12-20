# Die Fracht zwischen den Fronten

[Spielprobe zum Herunterladen](Spielprobe.html) · [Regeln](feld.mjs) · [Aufstellungen](ufer.mjs) · [Versuchsablauf](vergleich.mjs) · [Tabelle](ufer.csv)

Eine Wagenseite auf der bekannten Linie, ein Vorrat für beide Parteien. Der Wagen zwischen 0 und 1 schützt gegen Treffer von der anderen Seite. Jede überquerende Schadensauflösung verbraucht eine der drei Dosen Heilkräuter. Auch ein eigener Schuss. Schließt der Spieler vorher auf, kann der Treffer am Wagen vorbeigehen. Wer gezielt durch Teildeckung schießt, schont die Ladung. Nach dem letzten geschützten Treffer ist der Weg frei.

Der Zweitauftrag lautet, beide Gegner niederzuringen und mindestens eine Dosis übrig zu behalten. „Lieferung“ meint hier diese Bedingung im Endzustand. Die Uferprobe vergibt keine Gegenstände, Heilung, XP oder Questzahlung an den Helden. Der Boss kann die Dosen in einem separaten Versuch selbst verbrauchen.

## Ein kleinerer Treffer rettet den Magier

In der Spielprobe **Schritt oder Lanze zuerst?** wählen. Salzfurt, Runenbuch, gewöhnliche Ausrüstung, Seed 33105. Der Schamane und der Keiler eröffnen. 270 HP, zwei Dosen. Im ersten Zug Flame Lance auf den Rufer und einen Schritt zu ihm kombinieren. Danach immer Flame Lance, gefolgt von einem Schritt weg vom angegriffenen Ziel. Erst nach dem Rufer den Keiler angreifen.

| Moment | Erst gehen | Erst zaubern |
|---|---|---|
| Erste Lanze | 112 Schaden. Zwei Dosen bleiben. | 84 Schaden. Eine Dosis bleibt. |
| Nach dem Rückschritt im zweiten Zug | Die Antwort des Rufers trifft den Wagen. Eine Dosis. | Seine Antwort verbraucht die letzte Dosis. |
| Dritte Lanze | Die letzte Deckung lässt dem Rufer 12 HP. Er schlägt zurück. | Der Rufer verliert alle 161 verbliebenen HP. |
| Ausgang | Dem Keiler bleiben 24 HP, der Spieler fällt. | Sieg mit 63 HP. |
| Auftrag | Keine Kräuter | Keine Kräuter |

Die Engine bestätigt beide Verläufe in der HTML-Probe. Ein so knapper Verlauf lässt sich vor dem ersten Wurf kaum vorausplanen. Er zeigt, warum „stärkster nächster Treffer“ als Empfehlung riskant ist. Die Spielerentscheidung betrifft vor allem die überschaubare Zahl verbleibender Dosen.

## Aufstellungen und A/B-Vergleich

Die sechs [Profile](../profiles.mjs) sind Warrior mit Schwert und Ringpanzer oder schwerer Rüstung, Rogue mit Dolch oder Kurzbogen, Mage mit Buch oder Stab. Je Common und Fine. Pro Zeile der folgenden Hauptvergleiche 6 × 2 × 6 Orte × 16 Seeds 8101–8116 = 1.152 Starts, einschließlich verlorener Kämpfe. Alle beginnen offen und voll versorgt. Wie in Teil I werden E-Pfade mit gesetzten Vorleistungen erreicht. Die Kampflinie setzt den Spieler bei 0 ein.

| Ort | Stufe PC | Rufer und x | Zweiter Gegner und x |
|---|---:|---|---|
| Fährsteg | 10 | Elite 9 bei 2 | Keiler 9 bei 1 |
| Zolltor | 10 | Elite 9 bei 2 | Keiler 9 bei −1 |
| Jagd | 10 | Normal 10 bei 3 | Elitewolf 9 bei 0 |
| Nebel | 18 | Elite 17 bei 2 | Elitewolf 16 bei −1 |
| Salzfurt | 18 | Boss 16 bei 2 | Keiler 15 bei 1 |
| Wachturm | 18 | Boss 16 bei 1 | Keiler 15 bei −2 |

Bei schnellerem Keiler kann die unterschiedliche Startseite bereits vor dem ersten freien Stopp verschwinden. Etwa beim Buch am Steg und am Zolltor. Es handelt sich um gepaarte Varianten, keine unabhängigen Weltereignisse. Die bewegliche Front besteht aus echten Gegnern mit eigener Initiative. Der Rufer ist ein skaliertes Schamanenprofil. Die Rollen werden beim Aufbau zugewiesen.

Der [Pilot](pilot.csv) deckt sechs Routinen ab. In der Bestätigung sind es acht. Die Angriffswahl folgt der erreichbaren Rohstärke aus Teil I mit Zielpriorität Rufer, sonst dem ersten erreichbaren Ziel. Das ist keine Suche im künftigen Kampfbaum.

- **routine** nutzt eine defensive Nebenaktion, wenn vorhanden und möglich, sonst bei fehlender defensiver Nebenfähigkeit den Rückschritt. **kite** zieht den Rückschritt grundsätzlich vor.
- **wait** wählt die defensive Nebenfähigkeit ohne automatischen Ersatzschritt. **hunter** tut dasselbe mit umgekehrter Zielpriorität. Für den isolierten Zielvergleich diese beiden nehmen. Trotz gleicher Gesamtsiege können wait und routine andere Kämpfe gewinnen.
- **cross** geht auf die Seite des Rufers, solange er kampffähig ist und das Hindernis dazwischen steht. Angriff kombinieren, wenn die Folge erlaubt ist. Danach stationär verteidigen. **rush** geht dieselbe Route unabhängig davon, ob noch Deckung steht. Für offene Flächen ist dies die passende Vergleichsregel.
- **spare** nutzt routine, außer bei ein oder zwei übrigen Dosen. Dann gilt cross für die aktuelle Entscheidung. **read** folgt der Routine, versucht bei Ansage nach einem Angriff aus der Reichweite oder vom Nahgegner wegzugehen, sonst Abwehr. Die Reaktion gilt bis zum nächsten Stopp.

| Feld und Spielweise | Siege | Lieferungen | Ø HP | Ø letzte Runde | Ø STA / MP | Ø Pfeile |
|---|---:|---:|---:|---:|---:|---:|
| Offen, Routine | 888 | – | 56,09 | 5,93 | 50,15 / 18,93 | 1,07 |
| Offen, Jäger zuerst | 845 | – | 46,46 | 5,99 | 49,56 / 19,58 | 1,05 |
| Mauer, Routine | 844 | – | 55,54 | 6,28 | 50,80 / 20,07 | 1,13 |
| Mauer, Jäger zuerst | 947 | – | 57,66 | 6,49 | 49,99 / 22,90 | 1,10 |
| Wagen, Routine | 854 | 322 | 56,99 | 6,21 | 50,79 / 19,88 | 1,13 |
| Wagen, Jäger zuerst | 935 | 388 | 57,07 | 6,19 | 49,96 / 20,30 | 1,10 |
| Wagen, sofort queren | 881 | 881 | 52,47 | 5,45 | 40,14 / 18,81 | 0,88 |
| Wagen, verzögert schützen | 992 | 851 | 62,23 | 5,71 | 46,87 / 18,81 | 1,11 |

**Zielwahl.** Der direkte Vergleich hunter gegen wait kippt von 845 zu 888 im Freien auf 947 zu 844 an der Mauer. Auf offenem Feld lohnt sich der schnelle Zugriff auf den Magier häufiger. Hinter dem Stein kann man erst den Nahkämpfer erledigen. Die Mauer verlängert dabei das Gefecht. Der Wandel hängt am betroffenen Build. Der schwere Warrior schafft mit Jägerpriorität am Wagen nur 38 Siege gegenüber 54 mit wait. Der Stabmagier gewinnt 175 statt 95.

**Preis eines Siegs.** Gegen die Routine gewinnt sofortiges Queren 154 Kämpfe allein und verliert 127. 611 zusätzliche Lieferungen, 52 verlorene. Der verzögerte Schutz bringt 152 exklusive Siege gegen 14 und verbessert die Lieferung 529-mal ohne Gegenverlust. Eine gefährlich gute Faustregel in genau dieser Mischung. Der Dolch liefert schon mit der Routine in allen 179 Siegen aus 192 Starts. Bei den Fernkämpfern kommt beim gleichen Plan trotz 435 Siegen keine einzige Dosis an. Das ist ein starker Hinweis, im persönlichen Test auch frustrierende Starts zu suchen.

**Ein Fass verwerfen.** Bei nur einer Dosis erhält selbst sofortiges Queren 397 Lieferungen. Wenn schon die Initiative den optionalen Auftrag entscheiden kann, muss die Eröffnung anders gestaltet sein. Drei Dosen lassen mehr Raum für eine erkennbare Antwort. Eine pauschale Mauer in jedem Gefecht ist ebenfalls nicht ratsam.

### Eine einzelne Entscheidung isolieren

[weiche.mjs](weiche.mjs) und [3.456 Einzelpaare](weiche.csv) benutzen Seeds 33100–33131. Bogen, Buch, Stab am Steg, Zolltor und an der Salzfurt. Gleicher Angriff auf denselben Rufer, derselbe Schritt zum Rufer. Jede Reihenfolge von der Engine als legal geprüft. Danach dieselbe Folgeregel, die auf andere Zustände reagieren darf. Die Variante „beide Signale“ ist unten beschrieben.

| Je 576 Paare | Siege Schritt zuerst / Angriff zuerst | Exklusive Siege | Lieferungen |
|---|---:|---:|---:|
| Offen, Routine | 478 / 478 | 0 / 0 | – |
| Wagen, Routine | 402 / 393 | 18 / 9 | 22 / 4 |
| Beide Signale, Routine | 440 / 423 | 29 / 12 | 22 / 4 |
| Wagen, verzögerter Schutz | 430 / 278 | 152 / 0 | 430 / 278 |
| Beide Signale, verzögerter Schutz | 412 / 288 | 124 / 0 | 412 / 288 |

Im Freien stimmen auch Lebenspunkte, Runden und alle Kosten paarweise überein. Nach der frühen Querung kann die Folgeroutine unabhängig vom Wagen wieder zurücktreten. Der verzögerte Schutz unterbindet das bei bestimmten Restbeständen. Das erklärt den großen Unterschied zwischen den letzten beiden Vergleichen und den ersten. Eine gute erste Aktion bestimmt noch keine gute Folge. Keine allgemeine Empfehlung aus den 152 Fällen ableiten.

### Eine vorhandene Fähigkeit verbindet Gelände und Build

[Fadenversuch](faden.mjs) mit [ersten 5.184 Kämpfen](faden.csv) auf Seeds 40200–40223. Die gewöhnliche Bogenfigur lernt zusätzlich mit der Engine Reedline Shot. Er ignoriert Teildeckung und schont den Wagen. Mit diesem Profil gewinnt er sogar im Freien beim Rückschritt 169 zu 105 gegen Power Shot. Verdacht auf Dominanz. Die Gegenprobe variiert die Attributverteilung bei ansonsten gleichem Aufbau. [PER](per.csv) verteilt PER, AGI, VIT im Verhältnis 2∶1∶2, [AGI](agil.csv) im Verhältnis 1∶3∶2. Für beide neue gepaarte Seeds 40300–40323. Etwaige Veränderungen von Initiative, Leben und Schaden gehören zum Build.

| Wagen, je 192 Starts | PER Siege / Lieferungen | AGI Siege / Lieferungen |
|---|---:|---:|
| Power Shot, zurück | 106 / 0 | 188 / 0 |
| Reedline Shot, zurück | 159 / 159 | 90 / 90 |
| Nur bei Deckung Reedline, zurück | 139 / 139 | 183 / 183 |
| Power Shot, nach dem Schuss vor | 103 / 103 | 175 / 175 |
| Reedline Shot, danach vor | 159 / 159 | 74 / 74 |
| Nur bei Deckung Reedline, danach vor | 127 / 127 | 163 / 163 |
| Reedline Shot, stehen bleiben | 184 / 99 | 98 / 28 |

Gezielt wird auf den ersten aktiven Gegner. Die angegebene Technik hat Priorität. Bei fehlender Reichweite oder Bezahlbarkeit kommt die andere zum Zug, dann die Grundroutine. Hinter „zurück“ steht ein normaler Schritt ohne Evasive Step. Steg, Zolltor, Furt und Nebel, je Common und Fine. Die bereits vorhandene Skalierung erklärt viel. Power Shot verwendet AGI, Reedline PER und AGI. Der AGI-Bogen kann beim Queren auch mit der Power-Priorität 175 Lieferungen erzielen. Der bedingte Wechsel plus Rückzug gewinnt weitere acht im Saldo, verbraucht im Mittel 52,47 statt 57,21 STA und bringt 366 statt 350 Dosen heim. Wer den Vorrat höher gewichtet, bringt mit dem bedingten Wechsel und Vorschritt sogar 489 Dosen heim, überlebt aber nur 163-mal. Ein weiterer Schadensbonus für Spezialisten wäre voreilig.

## Zange und Ansage aus Teil I

Sobald beide Rollen kampffähig und sichtbar sind und der Rufer vom aktuellen Ort aus angreifen kann, kündigt er an einem freien PC-Stopp einmal seinen nächsten Angriff an. Beim tatsächlichen Zug des Rufers zählt Kontakt des Jägers. Bei bestehendem Kontakt beträgt die Angriffskraft 140 % vor Abwehr. Der Rufer bleibt stehen. Jenseits von MEDIUM verfehlt er. Bei fehlendem Kontakt setzt die erste Fassung aus, die zweite schlägt mit 70 % zu. Die allgemeine Kampfentscheidung zu Flucht, Deckung und Aufgabe behält Vorrang. In der Kombination kann später ein Elitewolf die Hiebansage aus Teil I erhalten. Es gibt keine doppelten Ansagen am selben Stopp.

| Variante, je 1.152 Starts | Siege Routine / Lesen | Exklusiv Lesen / Routine | Lieferungen Routine / Lesen |
|---|---:|---:|---:|
| Zange mit Ausfall und Wagen | 968 / 985 | 19 / 2 | 419 / 422 |
| Zange mit Restschlag, freies Ufer | 948 / 960 | 12 / 0 | – |
| Zange mit Restschlag und Wagen | 947 / 969 | 24 / 2 | 375 / 407 |
| Dazu später der Hieb | 945 / 989 | 45 / 1 | 375 / 504 |

Der Totalausfall verbraucht unter der Routine in 896 Fällen den kompletten Angriff. Auch bei Restschlag bleibt der Rufer 544-mal außer Reichweite. Unter der Kombination stammen 31 der 45 exklusiven Siege aus dem Nebel. Der alte Hieb wird nur auf Jagd und im Nebel ausgelöst, insgesamt 382 Ansagen unter der Routine. Der reine Zugewinn durch Lesen ist klein gegenüber der Entlastung durch das neue Gegnerverhalten. **Zange als Standard verwerfen.** In einem besonderen Duo ist das Zusammenspiel verständlich, sofern die Initiative sichtbar ist. Die tatsächliche Probe der Lesbarkeit steht aus.

## Der Kräuterdieb

[Bossversuch](boss.mjs) · [Einzelne Seed-Ausgänge](boss.csv) · [Kombinationen](bossfolge.csv). Eine unabhängige Alternative zur Zange. Ein verwundeter Rufer des Typs Boss innerhalb von anderthalb Schritten zur Wagenkante kündigt einmal den Raub an. Seine normale Aktion verbraucht alle verbliebenen Dosen und heilt je Dosis 10 % seiner maximalen HP, abgerundet und begrenzt. Im Kontakt mit ihm oder bei leerem Wagen greift er wie gewohnt an. Die Ansage verfällt bei der nächsten Ausführung oder bei Kampfende. Die zweite gegnerische Figur behält ihren eigenen Zug.

**Spielprobe Kräuterdieb, Seed 64200.** Erst Schritt zum Rufer und Flame Lance. Dann stehen noch zwei Dosen bereit. Eine zweite Lanze aus der Distanz lässt ihn beide stehlen und 72 HP zurückgewinnen. Nach dem Keiler hat der Magier 159 HP. Erst in Kontakt gehen und dann zaubern rettet beide Dosen für diesen Moment. Dafür trifft auch der Rufer. Es bleiben 107 HP. Beides lässt sich durch Zurücknehmen des zweiten Zuges vergleichen.

Salzfurt und Turm, sechs Profile, zwei Qualitäten, Seeds 64200–64231. Je Regel 768 Starts, S steht für Sieg mit Lieferung, W für Sieg ohne Lieferung, D für eigenen Tod. Die erste Gegenregel versucht im Warnzug den Kontakt per Nahschritt und Angriff oder mit einem Sprint zu erzwingen. Sie verhindert jeden Raub, verliert aber auch drei frühere Lieferungen, weil sie im bestehenden Kontakt den Schutz aufgibt. Die Revision lässt die laufende Aktion stehen, wenn sie den Kontakt hält. Sie wurde auf denselben Seeds mit den vier Routinen verbunden. Kein unabhängiges Bestätigungsfeld.

| Je 768 Starts, Siege / Lieferungen | Ohne Raub | Raub ohne Reaktion | Raub mit revidierter Reaktion |
|---|---:|---:|---:|
| Routine | 468 / 248 | 425 / 152 | 416 / 219 |
| Jäger zuerst | 534 / 314 | 499 / 110 | 464 / 221 |
| Sofort queren | 344 / 344 | 355 / 279 | 347 / 347 |
| Verzögert schützen | 490 / 388 | 462 / 231 | 349 / 349 |

In der letzten Zeile entstehen durch die Reaktion 118 zusätzliche Lieferungen. 87 frühere Siege retten jetzt den Auftrag, 31 frühere Tode werden zu Siegen mit Lieferung. Zugleich werden 144 frühere Siege ohne Lieferung zu Toden. Beim Bogen gehen allein 102 von 128 Starts dadurch verloren, ohne eine zusätzliche Lieferung. Beim Dolch ergeben sich 54 zusätzliche Lieferungen. Den Boss nur mit klarer Anzeige und optionalem Ziel weiterverfolgen. Für die nächste Probe brauchen Fernkämpfer noch eine andere Antwort, z. B. eine echte Unterbrechung des Raubs mit einem bereits bekannten Kontrollskill. Die Heilung selbst ist eine Laborbuchung. Wiederholte Heilung als Quelle zusätzlicher Praxis oder eines verschobenen persönlichen Schadensanteils muss vor jeder Übernahme ausgeschlossen werden.

## Reproduktion

Node 24.22.1 in diesem Verzeichnis. Die ersten beiden Aufrufe schreiben die gleichnamigen Ergebnisdateien erneut. Der Rest vergleicht seine Ausgabe direkt. Die Summen in den Tabellen beziehen sich auf alle Starts. Eine vollständige Spielerflucht zählt auch bei intakter Fracht nie als Lieferung. Für diese offensiven Routinen endeten die Kämpfe nur in Sieg oder Tod.

```sh
node vergleich.mjs pilot
node vergleich.mjs
node weiche.mjs | cmp - weiche.csv
node weiche.mjs furt/book/common/load/routine/33105
node faden.mjs | cmp - faden.csv
node faden.mjs paired | cmp - per.csv
node faden.mjs agile | cmp - agil.csv
node boss.mjs | cmp - boss.csv
node boss.mjs combine | cmp - bossfolge.csv
node --test feld.test.mjs
node bilanz.mjs --details
```

[Bilanz](bilanz.mjs) prüft unter anderem die Paaridentitäten gegen die Routine, Widersprüche bei Zähler und Ausgang sowie die Gleichheit der offenen Eröffnungen. In der Hauptdatei bedeuten gain/loss die exklusiven Siege, saved/lost die exklusiven Lieferungen und other einen anderen ersten Aktionsdatensatz. Die letzte Zahl kann auch gleichwertige Eingaben enthalten. blocks zählt gedeckte Einzeltreffer, self die eigenen darunter. Die Initiative wird je Lauf von der Engine gebucht. Entscheidend für die Dauer ist die letzte protokollierte Runde. Abweichende Aktionen können den weiteren Würfelverbrauch verändern.
