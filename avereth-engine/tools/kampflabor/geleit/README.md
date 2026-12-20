# Geleit · wem gilt der Schutz?

**Als freiwillige Zielwahl weiterprüfen.** Mit Guard oder Arcane Ward kann der Spieler einen nahen Gefährten an seiner Stelle schützen. Gegen den Boss-Eber bleibt ein zweiter Guard wertvoll. Bei der Magierin kann derselbe zweite Schutz den entscheidenden Angriff verdrängen. Allerdings bringt ständiges Ward in der breiten Probe fast immer gute Geleitergebnisse. Für die Produktübernahme fehlt ein Belastungstest über mehrere Begegnungen mit echter Erholung und wechselnden Gegnerzielen.

## Eine Entscheidung in drei Zügen

Fall 14, Boss-Eber L12 in Kontakt, Mage L10, Seed 61403. Die Späherin Ria handelt vor dem Eber, der Spieler zuletzt. Nach einem Arcane Bolt und dem zweiten Stoß bleiben Ria **26 HP**, dem Eber **147 HP**.

| Wahl ab Runde 2 | Was die Engine auflöst | Ausgang |
|---|---|---|
| Weiter angreifen | Bolt senkt auf 77 HP. Ria lässt dem Eber 25 HP. Er kommt vor dem nächsten Bolt dran. | Ria fällt. Sieg für 30 MP. |
| Ria einmal schützen, dann angreifen | Ward fängt den Stoß vollständig ab. Aus 87 HP macht Bolt 20, Ria beendet den Kampf vor dem nächsten Stoß. | Beide stehen. 30 MP. |
| Bei jedem weiteren Angriff auf Ria erneut schützen | Auch die zweite Barriere kostet den Hauptzug. Der Eber übersteht Rias nächsten Stich mit 30 HP und schlägt durch die Barriere. | Ria fällt. Sieg für 40 MP. |

Gegenprobe beim selben Gegner mit Warrior, Seed 61400. Heavy Slash bleibt in beiden Varianten der Hauptzug. Ria überlebt dank Guard den zweiten Stoß mit 40 statt 27 HP. Den dritten überlebt sie mit **7 HP**, wenn der nächste Guard erneut ihr gilt. Behält der Krieger ihn selbst, fällt Ria bei exakt gleichem Verbrauch von 37 STA. Einmaliger Schutz als starre Grenze würde diese Wahl entfernen.

## Aufbau und Eingriff

Ausgangspunkt ist [GD5 418d98af](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/418d98af5fbfe6df99265c36a1729395a3241df7). [escort.mjs](escort.mjs) erzeugt synthetische Kampfstarts mit legalen L10-Startprofilen, Standardattributen und Startausrüstung. Ein eigenständig kämpfender Rogue mit Long Lunge und Piercing Thrust begleitet Warrior oder Mage. Das Geleitziel ist ein zusätzlicher Messwert. Die Probe bucht keinen Questabschluss. Sie setzt einen bereits vereinbarten Kampfbeitritt voraus.

Die 15 Lagen umfassen vordere und hintere Startformation, Kontakt bis MEDIUM, Wolf, Eber, Geist, Elitebär und Boss-Eber. Beide Seiten nutzen die reguläre Linie, Initiative, Schadensauflösung und NPC-Entscheidungen. Die Startformation hindert Ria nicht am Sprint. Der Spieler entscheidet am echten Stopp und greift vorrangig das Ziel mit den wenigsten HP an. Zum Zug gehören nötigenfalls Annäherung und bei knapper Ressource der Grundangriff.

Die Zielwahl verschiebt den frisch bezahlten Effekt vor der Gegnerreaktion. Quelle, Ablauf und Aktionskosten bleiben gleich. Erlaubt sind reine DEF-, MDEF- und Barrierewirkungen ohne gleichnamigen Effekt auf dem sichtbaren aktiven Partner bis SHORT. Die Probe verschiebt den Effekt genau einmal und löscht die zugehörige Vormerkung für eigenen Defensivgebrauch. Die Entscheidung erfolgt vor der Auflösung. Der Labor-Callback prüft die Voraussetzungen nach dem Zug erneut. In der Produktarchitektur müsste der Empfänger Bestandteil der atomaren Aktionsprüfung und des gespeicherten Befehls sein. Der Effekttext im regulären Spiel versteht diese Laborwahl noch nicht.

## Vergleich

[Vorprobe](pilot.csv) mit Seeds 5800–5811, vier Strategien und 1.440 Kämpfen. Ständiger und reaktiver Schutz lieferten gleich viele gemeinsame Siege, bei Mage je 150/180. Daraufhin kam die einmalige Gabe hinzu. [Hauptprobe](results.csv) mit 9.600 vollständigen Kämpfen, 64 frischen Seeds 61400–61463 für jede Lage und Strategie. Jeder Tabellenwert bezieht sich auf 960 Starts. Die letzten beiden Spalten sind Mittel je Start einschließlich Niederlagen.

| Profil und Wahl | PC siegt | Beide siegen | Gemeinsam gewonnen/verloren gegenüber Angriff¹ | STA bzw. MP | Runden |
|---|---:|---:|---:|---:|---:|
| Warrior · Angriff | 960 | 368 | – | 22,74 | 3,71 |
| Warrior · Eigenschutz | 960 | 368 | 0 / 0 | 35,64 | 3,71 |
| Warrior · immer abgeben | 960 | 465 | 97 / 0 | 35,44 | 3,71 |
| Warrior · reaktiv | 960 | 465 | 97 / 0 | 35,44 | 3,71 |
| Warrior · höchstens einmal | 960 | 418 | 50 / 0 | 35,61 | 3,71 |
| Mage · Angriff | 908 | 637 | – | 24,23 | 2,83 |
| Mage · Eigenschutz | 888 | 353 | 0 / 284 | 29,10 | 3,24 |
| Mage · immer abgeben | 900 | 808 | 171 / 0 | 34,67 | 4,25 |
| Mage · reaktiv | 900 | 804 | 169 / 2 | 29,76 | 3,76 |
| Mage · höchstens einmal | 901 | 736 | 107 / 8 | 26,45 | 3,13 |

¹ Paarvergleich bei identischen Starts. Die späteren Würfe können nach verschiedenen Aktionen anderen Treffern zugeordnet sein. Die 15 Lagen sind gezielt zusammengestellt, die Summen sind keine Hochrechnung auf eine Kampagne.

- `strike` greift an. `watch` gibt Schutz, wenn Ria seit dem vorigen eigenen Zug angegriffen wurde und in Reichweite steht. Für Ward muss Ria höchstens halbe HP haben. Guard wird als freie bezahlbare Nebenaktion sonst selbst genutzt.
- `self` lässt dieselbe reaktive Zauberregel mit Schutz auf dem Spieler laufen. Das ist eine Kontrolle der Zielwahl. Sie benachteiligt Mage systematisch, weil sie auf die Gefährdung der Partnerin reagiert. Bezug für den Zusatznutzen bleibt der direkte Angriff.
- `give` gibt den Schutz bei jeder Gelegenheit ab. `once` begrenzt die reaktive Weitergabe auf einen Einsatz. Gezählt wird die letzte tatsächlich gespielte Runde.

**Reichweite und Routine.** Nur drei der 15 Warrior-Lagen gewinnen gemeinsame Siege hinzu. Davon entfallen 51 der 97 zusätzlichen Erfolge auf Fall 14 allein. Bei Mage erreicht ständiges Ward vier gemeinsame Siege mehr als die reaktive Wahl. Dafür bezahlt der Spieler über alle 960 Starts 4.710 MP und 475 zusätzliche Runden. Auch Seed 61403 lässt sich mit ständigem Ward von Beginn an gewinnen. Der schöne Einzelzug belegt noch keine dauerhaft spannende Rotation.

## Überarbeitung unter Ressourcenknappheit

[Reserveprobe](reserve.csv), Mage mit 20 MP, sonst unveränderte Profile. 4.800 Kämpfe mit unabhängiger Seedserie 83500–83563. Die Probe vergleicht die Strategien innerhalb dieser Serie. Wegen der neuen Seeds lässt sich die reine Wirkung der MP-Senkung aus der Differenz zur Hauptprobe nicht exakt isolieren.

| Regel | PC siegt | Beide siegen | Ø Runden |
|---|---:|---:|---:|
| Angriff | 886 | 624 | 2,99 |
| Immer abgeben | 878 | 734 | 3,84 |
| Reaktiv | 878 | 728 | 3,56 |
| Reaktiv, aus MEDIUM nachrücken und schützen (`close`) | 814 | 736 | 3,84 |
| Wie oben, nur bei tatsächlichem HP-Verlust (`harm`) | 814 | 734 | 3,78 |

**Automatisches Nachrücken verwerfen.** Gegen drei Eber in MEDIUM bei vorderer Formation sinkt die Zahl persönlicher Siege von 64 auf 3, Ria überlebt in keiner Variante. Bei Seed 83500 bewahrt die erste Barriere sie beim nächsten Treffer vor 29 Schadenspunkten. Die Gruppe trifft weiter, Ria fällt trotzdem, der Spieler steht nun näher und stirbt in Runde 5. Der direkte Angriff hätte den ersten Eber sofort entfernt. Bei vier Wölfen derselben Ausgangsdistanz steigt der gemeinsame Erfolg dagegen von 54 auf 58, bei drei zusätzlichen persönlichen Niederlagen.

## Ein belegbarer Weg zu Steadfast

Für jeden tatsächlich übertragenen Schutz rechnet die Probe nach der Wahl denselben Zug auf einer Kopie mit eigenem Schutz nach. Nur bis zur ersten Abweichung gleicher Trefferfolge, Ziel-HP, Stärke und Würfe wird verglichen. Bleibt Ria dadurch mehr HP, gilt der Einsatz als wirksam. Das unterschätzt Fälle, in denen sich zuerst der Schaden am Spieler ändert. Die Gegenrechnung fließt nie in die Aktionswahl ein.

Bei gemeinsamem Sieg und mindestens gleichstufigem Angreifer ergänzt der Versuch höchstens einen fehlenden `defense`-Beleg derselben Kampfquelle. Mage reaktiv liefert aus **1.520 Übertragungen 956 lokal wirksame Einsätze und 465 Belege**, davon 459 ohne eigenen qualifizierten Gegnererfolg. Warrior erreicht 555 / 198 / 142, davon 108 ohne eigenen qualifizierten Gegnererfolg. Im Test reichen zwei verschiedene Quellen für die bestehende Richtungsbedingung. Die tatsächliche E-Wahl, weitere Qualitätsregeln, PP und XP bleiben unberührt. Für eine spätere Integration sollte die Schadensauflösung den wirksamen Anteil direkt dem Geber zuordnen. Farmbarkeit über lange Kämpfe, wiederholte Begegnungen und KI-Partner bleibt zu prüfen.

## Nachvollziehen

Aus dem Verzeichnis `avereth-engine/tools/kampflabor/geleit`, Node 24.22.1, ohne Provider.

```sh
node --test escort.test.mjs
node run.mjs pilot | cmp - pilot.csv
node run.mjs | cmp - results.csv
node run.mjs reserve | cmp - reserve.csv
node run.mjs show mage 14 61403
node run.mjs show warrior 14 61400
node run.mjs show-reserve mage 2 83500
```

[run.mjs](run.mjs) schreibt je Lage und Strategie Summen ab `win`. `hp` und `ally` sind End-HP, `spent` sind bezahlte PC-Kosten, `casts` zählt tatsächliche Weitergaben und `effective` wirksame Einsätze. `credit` zählt belegte Kämpfe, `novel` davon die zuvor unbelegten, `noPersonal` davon jene ohne eigenen qualifizierten Gegnererfolg. `saved` und `lost` vergleichen das gemeinsame Ziel paarweise mit `strike`. Die Kurzprotokolle geben Runde, Akteur, Aktion, Ziel und je Treffer Ziel-HP davor und danach aus.
