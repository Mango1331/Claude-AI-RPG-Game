# Wie ein Kampf die eigene Spielweise prägen kann

Ein Warrior, der einem deutlich stärkeren Gegner entgegenläuft und ihn niederringt, kann **Iron Momentum** entwickeln. Solange er einen Gegner im Nahkampf bindet, steigen sein Angriff und sein Durchhaltevermögen. Greift er stattdessen zur Deckung und wird von einem Zauber getroffen, kann er **Spellcatcher** erhalten. Ein Rogue kann einen präzisen Durchbruch in stärkere kritische Treffer umsetzen. Ein Mage, der ein ganzes Rudel mit Flächenschaden aufhält, kann mit **Reaping Tide** künftig auf den richtigen Zeitpunkt zum Ausschalten mehrerer Ziele achten. Ob sich ein Angebot lohnt, hängt dabei auch von der eigenen Ausrüstung und den vier Plätzen ab.

Der folgende Katalog beschreibt den implementierten Versuch ab Runde 1. Die Häufigkeit in Laufbahnen, die Zahl der angenommenen Angebote und die Wirkung im nächsten Kampf sind drei verschiedene Fragen. Das Labor protokolliert diese Schritte getrennt. Ein Rezept im Katalog belegt noch keine Erreichbarkeit in der aktuellen Welt.

## Warum der bisherige Weg so oft Schutz vergibt

In der Referenz .314 entscheidet die Engine in `src/v4/passive_growth.js` über einen herausragenden Sieg. Der Spieler überlebt, flieht nicht, verwendet eine eigene Fähigkeit und besiegt einen höherstufigen Gegner, der ihn angegriffen hat. Die HP vor dem ersten gegnerischen Treffer müssen mindestens 50 % betragen. Bei mindestens fünf Stufen Abstand und einem Tiefstand von höchstens 25 % entsteht der Rare-Beleg sicher. Bei mindestens drei Stufen und höchstens 35 % entscheidet andernfalls ein einziger reproduzierbarer Wurf mit 40 % Chance. Dieselben Gegnertypen am selben Ort geben auch nach Fehlwurf oder Ablehnung keinen neuen Versuch.

Damit scheitern saubere Siege aus der Distanz bereits am Nachweis. Jemand, der standhält und die letzte gefährliche Runde überlebt, hat mehr Gelegenheiten. Wer vorher stirbt oder flieht, geht ebenfalls leer aus. **Die defensive Auswahl steht schon im Generator fest.** Die überwiegende eingehende Schadensart entscheidet, ob zuerst *Unbroken Stance* oder *Unbroken Ward* geprüft wird. Bei Gleichstand hat der physische Schutz Vorrang. Beide wirken erst bei höchstens halben HP und geben +4 DEF bzw. MDEF und 10 % passende Resistenz. Die Ausweichmöglichkeiten bei ausgeschöpften Grenzen sind die jeweils andere Abwehr und danach +25 maximale HP. Ein anderer Name aus der Schmiede ändert diese Effekte nicht.

* Im [Eventexport vom 12. Dezember](../../testrun_10b/user-20261212-092111-287/originals/events_02.json) steht *Boar-Won Grit* gegen den Old Tusked Boar, sechs Stufen stärker, 55 auf 32 % HP, 19 physischer Schaden. Wurf 36 bei 40 % Chance, angenommen. Der zweite Export mit demselben Kampf `enc.t14` ist kein zweiter Erwerb.
* In [User36 .311](../../testrun_10b/user-20261218-083104-311/MANIFEST.md) wurde *Queen-Bearer’s Last Stand* in M51 angeboten, drei Stufen Abstand, 71 auf 11 % HP, 69 physischer Schaden, Wurf 4 bei 40 % Chance. In M105 folgte die Ablehnung. Beide Angebote tragen dieselbe physische Abwehrmechanik. Nur der erste Charakter hat sie erlernt.

Das sind zwei konkrete Vorgänge. Aus ihnen lässt sich keine Klassenhäufigkeit ableiten. Die archivierten Laufbahnen aus Balancing III enthalten in ihrer Entwicklungszählung keine vollständige Zuordnung von Angebot, Entscheidung und späterer Aktivierung. Diese Lücke schließt das neue Journalprotokoll.

Weitere Wege der Referenz bleiben bestehen. 200 Lernpunkte eigenen Trainings oder drei echte erfolgreiche Prüfungen desselben Grundwerts an verschiedenen Features über wenigstens zwei Spieltage können Ordinary mit +2 auf diesen Wert begründen. Das Labor prüft vorhandene Taten, steuert aber weder dieses Einzeltraining noch gezielt solche Prüfungsfolgen an. Autorisierte Quellen für Rare oder Legendary einschließlich passender Steine besitzen einen Buchungsweg. Es wird keine regelmäßige Versorgung mit solchen Quellen simuliert.

## Vom erlebten Kampf zum Angebot

Der Schalter `rules.fe.passives = {}` ersetzt nur den Kampfweg. Fehlt er, bleibt der alte Versuch aktiv. `expertOnly: true` isoliert die Disziplinprobe. Die Belege entstehen in `src/v4/passive_insight.js` aus den vorhandenen Proficiency-Daten und dem persönlichen Anteil aus `src/v4/feats.js`. Die Wahl bleibt bei der Figur. Es gibt keinen zusätzlichen Wurf für den Erwerb.

1. Der Kampf muss siegreich enden. Tod, eigene Flucht und Verhandlung schließen den Beleg aus. Unter den besiegten Feinden zählen nur Gegner mit null HP, ohne Aufgabe, an deren tatsächlich angerichtetem Schaden der Spieler mindestens die Hälfte trug. Fremde Siege und bloße Anwesenheit reichen nicht.
2. Mindestens eine eigene, von der Engine als geübt erfasste Angriffstechnik muss ein hinreichend starkes Ziel getroffen haben. Hier gelten die vorhandenen Stufenabstände der Proficiency-Regeln. Ein Gegenstand oder ein bloßer Waffenangriff zählen für sich nicht. Angriffe, Verteidigung, Bewegung und Kombinationen werden aus dem ganzen Kampf gelesen. Die namensgebende Technik muss daher weder den letzten Schlag noch den gesamten persönlichen Anteil gegen den stärksten Gegner geleistet haben.
3. Pro Kampf zählt der erste passende Weg aus der folgenden Tabelle. Jeder Weg belegt über die Laufbahn höchstens einmal einen dauerhaften Schlüssel. Ein wiederholter gleicher Erfolg gibt auch nach einer Ablehnung keine zweite Chance und fällt nicht auf eine kleinere Belohnung durch. Das erschwert gezieltes Wiederholen, kann aber auch eine später gewünschte Variante blockieren.
4. Ein sicherer Zug außerhalb des Kampfes prüft Effektgrenzen, freie Plätze, offene Entscheidungen und Namenskonflikte. Erst nach ausdrücklicher Annahme definiert und bucht die Engine das Passiv. Eine Umbenennung durch die Schmiede lässt den Nachweis und die Werte unberührt.

| Vorrang | Weg | Voraussetzung zusätzlich zum persönlichen Erfolg |
|---|---|---|
| 1 | Legendary | Eigener Rang E, mindestens ein bereits getragenes Rare und Boss mindestens drei Stufen höher |
| 2 | Rare gegen Elite | Elite oder Boss mindestens eigener Stufe |
| 3 | Rare gegen Gruppen | Drei oder mehr persönlich besiegte Gegner mindestens eigener Stufe |
| 4 | Rare gegen Übermacht | Mindestens fünf Stufen höher. Ab drei genügen ein humanoider Gegner, ein besonders starker Körper oder belegter hoher Schaden im Kampf |
| 5 | Rare für eine Kombination | Zwei persönlich besiegte Gegner mindestens eigener Stufe, zwei verschiedene nacheinander eingesetzte Fähigkeiten, darunter mindestens eine E-Technik und ein Angriff |
| 6 | Ordinary für Expertise | Erneuter Einsatz einer bereits vor Kampfbeginn auf Proficiency 2 oder höher beherrschten Angriffstechnik und ein persönlich besiegter Feind höchstens zwei Stufen unter der Figur oder stärker |

Für den vierten Weg bedeutet „besonders stark“ mehr als 115 % der regulären Sieg-EP für Stufe und Typ vor Beuteteilung. Damit fließt die bereits berechnete Körperstärke ein. Alternativ muss der höherstufige Gegner den Spieler angegriffen haben und der HP-Anteil vom ersten gegnerischen Treffer bis zum tiefsten Stand um wenigstens 25 Prozentpunkte gefallen sein. Dieser Abstand gilt für den gesamten Kampf. Auch andere Feinde können dazu beigetragen haben. Die Regel belohnt weiterhin gefährliche Wendungen, lässt aber einen sauberen Sieg gegen einen besonders starken Gegner zu.

**Kleine Vorprobe.** Im Labor mit `kit: single`, Level 5, Proficiency 1, Seed 4, L1-Heuristik, Wolf Level 8, Distanz MEDIUM und Eröffnung durch den Wolf gewannen alle drei Klassen. Die erste Variante `pressure: 3` gab allen ein Rare. Der Warrior blieb bei mindestens 89 %, der Mage bei 100 %, der Rogue bei 72 % HP. Mit obiger Zusatzprüfung blieb nur das Angebot *Cut the Thread* für den Rogue. Drei Fälle belegen die Unterscheidung, keine faire Verteilung über Klassen. Auch die Schwelle +5 kann noch eine leichte Begegnung durchlassen.

## Welche Entwicklung entsteht

Die Namen sind die festen Ersatznamen der Engine. „Angriff“ bedeutet hier ATK oder MATK entsprechend der zuerst verwendeten hinreichend geübten Angriffstechnik, ersatzweise des ersten qualifizierten Angriffs. Ein Präzisionsangriff kann jeder Figur offenstehen, ebenso Flächenangriffe oder defensive Techniken. Ein Wechsel der Skill-ID bei Evolution lässt das erworbene Passiv bestehen. „Kontakt“ bedeutet einen aktuell gebundenen Gegner, „verwundet“ höchstens 50 % der eigenen HP. Wo mehrere Motive desselben Weges passen, hat die frühere Zeile Vorrang.

| Weg und gezeigte Technik | Passiv | Wirkung im Kampf |
|---|---|---|
| Legendary | Oath of the Undying Sun | Verwundet 8 % Lebensraub, +15 Prozentpunkte Krit, +0,40 Kritmultiplikator |
| Elite mit wirksamer Verteidigung | Mirror Guard | Bei Kontakt 10 % magische Resistenz und DEF +4 |
| Elite sonst | Heart of the Hunt | 6 % Lebensraub und bis zu 3 Punkte zurück |
| Gruppe mit Fläche | Reaping Tide | Bis zu 4 Punkte zurück und Angriff +3 |
| Gruppe sonst | Thread the Needle | +10 Prozentpunkte Krit und bis zu 3 Punkte zurück |
| Übermacht mit Verteidigung und erfasstem Magieschaden | Spellcatcher | 10 % magische Resistenz und Angriff +3 |
| Übermacht mit Verteidigung, die Schaden durchließ | Shield Reversal | Bei Kontakt 10 % physische Resistenz und Angriff +4 |
| Übermacht mit HP-Tiefstand bis 35 % | Red Reckoning | Verwundet 6 % Lebensraub und Angriff +4 |
| Übermacht mit Fläche | Ashen Harvest | Bis zu 3 Punkte zurück und Angriff +3 |
| Übermacht mit Präzision | Cut the Thread | +8 Prozentpunkte Krit und +0,25 Kritmultiplikator |
| Übermacht mit Annäherung im Angriff | Iron Momentum | Bei Kontakt Angriff +4 und 5 % Lebensraub |
| Übermacht sonst | Break the Crown | +10 Prozentpunkte Krit und Angriff +3 |
| Kombination | Second Cadence | Bis zu 4 Punkte zurück und +8 Prozentpunkte Krit |
| Expertise mit Fläche | Gather the Embers | Bis zu 2 Punkte zurück |
| Expertise mit Präzision | Steady Point | +6 Prozentpunkte Krit |
| Expertise mit Annäherung im Angriff | Forward Lean | Bei Kontakt Angriff +2 |
| Expertise mit Verteidigung | Hold the Line | Bei Kontakt DEF +2 |
| Expertise sonst, magisch | Spell Rhythm | Bis zu 2 Punkte zurück |
| Expertise sonst, physisch | Measured Edge | +6 Prozentpunkte Krit |

## Grenzen, Tausch und tatsächlicher Nutzen

`src/passives.js` verwendet dieselben aktiven Quellen für Klassenmerkmal, getragene Ausrüstung und erworbene Passive. Die vier neuen Effektarten sind ausschließlich Kampfeffekte. Das Versuchsbudget je Quelle und die gemeinsame Obergrenze für gleichzeitig aktive Quellen sind getrennt. Die bestehenden Grenzen, darunter +10 je Kampfwert, 30 % Resistenz je Typ und 30 % Kostenreduktion, bleiben erhalten. Ordinary hat einen Effekt, Rare bis zu zwei, Legendary bis zu drei. Die Zahl der Effekte ist keine Garantie für höheren Nutzen in jeder Situation.

| Effekt | Ordinary | Rare | Legendary | Gemeinsame Grenze |
|---|---:|---:|---:|---:|
| Kritchance, Prozentpunkte | 6 | 10 | 15 | 20 |
| Erhöhung des Kritmultiplikators | 0,20 | 0,30 | 0,40 | 0,50 |
| Lebensraub, Prozent | 4 | 6 | 8 | 10 |
| Erstattete MP oder STA | 2 | 4 | 5 | 6 |

* Die Chance kann auch einen bisher unkritischen Einzelangriff befähigen. Der Multiplikator allein erfordert weiterhin eine Kritquelle. Der Kampfcode begrenzt zusätzlich die gesamte Chance und Schadensspitze einschließlich Hinterhalt. Flächen erhalten keinen Krit.
* Lebensraub zählt tatsächlich abgezogene gegnerische HP, auch bei einer Fläche. Überschaden und absorbierter Schaden fallen weg. Abgerundet wird einmal pro Aktion, höchstens auf 8 % der eigenen maximalen HP und nur bis zum Maximum. Ein harter Treffer aus voller Gesundheit heilt also überhaupt nicht.
* Eine tödliche Aktion kann einmal einen Teil der dafür bezahlten MP oder STA zurückbringen. Ein kostenloser Schlag, Wurfgegenstand oder mehrere besiegte Gegner schaffen keinen Überschuss. Allgemeine Kostensenkung und Rückerstattung können sich deshalb teilweise ersetzen.
* Der Erwerbstest ignoriert ablegbare Ausrüstung und rechnet vorhandene bedingte Quellen vorsichtig gemeinsam an. Ein Passiv ohne möglichen Zugewinn kommt nicht zur Wahl. Das lässt Überschneidungen nach einem Ausrüstungswechsel zu. Beispielsweise ergeben +5 aus einem Klassenmerkmal, +10 aus einer bedingten Quelle und +6 aus der getragenen Waffe maximal +20. Oberhalb der HP-Schwelle bleiben +11. Die Werte dieses Beispiels dienen dem Test der Grenzen.
* Vier belegte Plätze lassen nur Rare oder Legendary mit der ausdrücklich benannten Abgabe **eines** vorhandenen Passivs zu. Der Spieler kann auch ablehnen. Die Laborpolitik in `tools/sim/progression/develop.mjs` tauscht nur für eine höhere Qualität mit möglichem Zugewinn und wählt unter den schwächsten Qualitäten zuerst das älteste geeignete Passiv. Eine gleichwertige Spezialisierung kann ein Mensch anders beurteilen. Ein automatischer Tausch findet im Produktcode nicht statt.

## Was vor einer Übernahme offen bleibt

Die Erprobung misst eine Auswahlpolitik. Sie beantwortet nicht, ob Menschen eine bewährte Disziplin für ein selteneres, aber seltener auslösendes Passiv opfern würden. Ein +3-Humanoider ist nicht immer gefährlich. Die Kombination braucht gerade zwei gleichwertige oder stärkere Gegner, da drei bereits den Gruppenweg auslösen. Defensive Motive setzen ein tatsächlich erfasstes Verteidigungsmanöver voraus. Die gewöhnlichen und seltenen Wege können damit deutlich ungleich erreichbar sein. Eine rigide Wiederholungssperre verdient im persönlichen Test besonderes Augenmerk. Für spätere Ränge sollten neue beweisbare Leistungen und Situationen Vorrang vor stetig höheren Grenzwerten haben. Es gibt daraus keine Freigabe für D/C oder zusätzliche Plätze.

**Technische Probe.** Im Ordner `avereth-engine` lief `node --test tools/sim/fe/passive.test.mjs` mit vier erfolgreichen Tests. Sie decken Erwerb über echte Kämpfe, Entscheidung nach JSON-Rundlauf und Journalrücksprung, Ablehnung, wiederholte Expertise, fehlenden Eigenanteil, Aufgabe, Tod, Legendary-Voraussetzung, Vier-Platz-Tausch und die gemeinsame Obergrenze ab. Die letzten Sonderfälle verwenden kontrollierte Belege. Sie weisen die Mechanik nach und zählen nicht als natürliche Erwerbe in einer Kampagne.

**Quellen und Einordnung.** Maßgeblich für Zustimmung, Qualität und Plätze ist der [Designkanon](../../02_DESIGN_KANON.md#passive-lore-und-qualitätsstufen). Die [Klassenforschung](../AVERETH_KLASSEN_UND_FAEHIGKEITSFORSCHUNG/04_KATALOG.md) und die [Laufbahnprüfung in Balancing II](../AVERETH_BALANCING_II/03_KOMBINATION_UND_LAUFBAHN.md) begründen die Trennung von erworbenen Fähigkeiten, Laborvorgaben und Vergleichskämpfen. Die Forderung nach belegbaren, tatsächlich aktiven Quellen aus [Balancing III](../AVERETH_BALANCING_III/06_CODEX_KATALOG.md) ist für alle Zahlen zu Aktivierungen entscheidend.

## Runde 1 – Der erste Durchlauf erzeugte zu viele Rare

Rohdaten im Labor unter `tools/sim/results/fe/R1_path`, Plan-Commit `e46dfe27`, Seedbasis 1049. Je fünf gepaarte Starts pro Klasse und Arm, Stufe 1, Flächenpaket, taktische Spielweise, Gruppenaufträge, Sofortkäufer, Brettwartezeit, Rücksprung bei Tod und Ziel Stufe 15. Die Tabelle zählt Angebote einschließlich des letzten Auftrags. Dieser kann die Figur bereits in E bringen. Alle Angebote in diesen Zeilen wurden angenommen, keines getauscht. „Wirkung“ zählt angenommene Passive mit mindestens einem protokollierten Einsatz in späteren Kämpfen. Eine reine Kritgelegenheit genügt dafür nicht.

| Arm | Klasse | Läufe mit Angebot von 5 | Ordinary | Rare | Mit Folgekampf | Mit Wirkung |
|---|---|---:|---:|---:|---:|---:|
| Produkt | Warrior | 0 | 0 | 0 | 0 | 0 |
| Produkt | Mage | 1 | 0 | 1 | 1 | 0 |
| Produkt | Rogue | 0 | 0 | 0 | 0 | 0 |
| tempo | Warrior | 2 | 0 | 2 | 2 | 0 |
| tempo | Mage | 1 | 0 | 1 | 1 | 0 |
| tempo | Rogue | 0 | 0 | 0 | 0 | 0 |
| training | Warrior | 5 | 5 | 3 | 8 | 2 |
| training | Mage | 4 | 1 | 6 | 7 | 4 |
| training | Rogue | 5 | 4 | 4 | 6 | 5 |
| forge | Warrior | 5 | 5 | 4 | 9 | 4 |
| forge | Mage | 4 | 2 | 5 | 6 | 3 |
| forge | Rogue | 5 | 4 | 4 | 8 | 7 |

Unter `training` und `forge` bekamen je 14 von 15 Figuren etwas angeboten. Je 13 Angebote waren Rare, bei insgesamt 23 bzw. 24 Angeboten. Je ein Ordinary kam erst ab Level 15. In beiden Armen hieß das Rare siebenmal *Red Reckoning*, und jeweils nur drei dieser sieben zeigten später eine Wirkung. Die Schwelle für verwundete Figuren erzeugte erneut eine auffällige Häufung. Bei den je fünf Warrior mit *Measured Edge* gab es 51 bzw. 53 Gelegenheiten zum Krit, doch nur null bzw. eine Figur mit mindestens einem kritischen Treffer bei aktivem Bonus. Ob die betreffende Figur ohne ihr Passiv denselben Treffer erzielt hätte, bleibt offen. In der Produktreferenz und bei `tempo` blieben die erlernten Schutzpassiven in diesen Läufen ohne erfasste Aktivierung.

Die kleinen Zellen dienen der Auswahl von Verbesserungen. Mehrere Mechaniken wechseln gleichzeitig zwischen den Armen. Die Tabelle isoliert weder den Einfluss des Passivsystems auf Siege noch die gemeinsame Wirkung der Klassenwahl und des Startpakets.

## Runde 2 – Lernen etwas früher zeigen und außergewöhnliche Siege enger fassen

`rules.fe.passives.mastery = true` verändert den ersten Katalog in vier Punkten.

1. Bei Übermacht brauchen auch nach einem Einbruch auf wenige HP gewöhnliche Gegner sechs Stufen Vorsprung. Bei einem Humanoiden oder einem besonders starken Körper reichen vier. Ein niedriger eigener HP-Stand erfüllt keine Zugangsvoraussetzung mehr. In Gruppen muss wenigstens einer der drei oder mehr persönlich besiegten gleichwertigen oder stärkeren Gegner über der eigenen Stufe liegen. Elite, Kombination und Legendary behalten ihre Kriterien.
2. *Red Reckoning* steht nun hinter der tatsächlich gezeigten Taktik. Bei einem qualifizierten Sieg aus einer Präzisionsattacke ist auch tief verwundet *Cut the Thread* möglich.
3. Der Weg über P2 bleibt. Eine Figur kann Ordinary bereits vorher erhalten, wenn sie **vor** dem Kampf mindestens die Hälfte der benötigten Proficiency-Punkte einer Technik verdient hat und diese im Sieg einsetzt. Dafür darf ihr HP-Anteil vom ersten gegnerischen Treffer zum Tiefstand um höchstens 15 Prozentpunkte fallen. Auch ein sauberer Sieg ohne Gegentreffer zählt. Das persönliche Ziel bleibt höchstens zwei Stufen unter der Figur oder stärker.
4. Die physische Grundform der Expertise heißt jetzt *Tempered Edge* und gibt +2 ATK. Andere Formen wie *Steady Point* und *Gather the Embers* behalten ihre eigene Wirkung. Damit wird ein gelernter Angriff für einen frühen Warrior zuverlässiger wirksam, Präzisionsangriffe behalten die Chance auf eine Spitze.

**Rot und Grün.** Vor dem zweiten Schalter scheiterten beide neuen Gegenproben. Bei einem sauberen dritten Sieg fehlte *Tempered Edge*, und ein fünf Stufen höherer Standardgegner mit hohem erlittenen Schaden löste Rare aus. Danach bestanden alle sechs Tests in `tools/sim/fe/passive.test.mjs`. Der Kontroll-Warrior begann den dritten Kampf mit 36 von benötigten 50 Punkten, erhielt ein Angebot und setzte den Bonus im vierten Kampf ein. Der zweite Test trennt die Gegner- und Gruppenschwellen mit konstruierten Kampfbelegen.

### Laufbahnen bis zum Ziel Level 29

`R2_path`, Quelle `129f9770`, Seedbasis 2051, fünf gepaarte Starts je Klasse und Variante. Dieselbe Auftrags- und Kaufpolitik wie in Runde 1. Alle 75 Figuren erreichten das Ziel, einzelne stiegen im letzten Auftrag bis Level 30 auf. „Vor E“ zählt Figuren mit mindestens einer Annahme bis einschließlich Level 14. „Wirkung“ zählt einzelne Angebote mit späterem Einsatz.

| Arm | Läufe | Vor E | Erwerb bis Ende | Ordinary | Rare | Angebote mit Wirkung |
|---|---:|---:|---:|---:|---:|---:|
| Produkt | 15 | 2 | 2 | 0 | 2 | 0 von 2 |
| combo_a | 15 | 1 | 1 | 0 | 1 | 0 von 1 |
| a_crit | 15 | 2 | 2 | 0 | 2 | 0 von 2 |
| forge | 15 | 15 | 15 | 14 | 14 | 26 von 28 |
| craft | 15 | 14 | 15 | 15 | 7 | 21 von 22 |

Alle Angebote wurden angenommen und hatten mindestens einen Folgekampf. Die drei Referenzen gaben nur Kampfabwehr. Im Produktarm bekamen ein Warrior und ein Mage ein Angebot, der Rogue keines. In `craft` lagen die ersten Erwerbe im Median bei Level 4 für Warrior und 7 für Mage und Rogue. Dort lernten die fünf Warrior sieben wirksame Passive. Bei fünf Mages waren acht von neun wirksam, bei fünf Rogues alle sechs. In beiden neuen Varianten hatte jede Figur mindestens eine beobachtete Aktivierung. Dass auch die drei *Measured Edge* aus `forge` in den längeren Laufbahnen wirksam wurden, relativiert den niedrigen Wert beim frühen Stopp. Der höhere Nutzen von *Tempered Edge* für das unmittelbare Spielgefühl bleibt eine Einschätzung.

Die Zahl der Rare ging in `craft` zurück. Fünf der sieben Rare waren jedoch *Reaping Tide*. **20 der 22 Angebote kamen bereits vor E**, darunter sämtliche Rare. In den letzten Stufen bestand die Entwicklung im Wesentlichen im weiteren Gebrauch des Erlernten. Der Auftrag für einen Gegner mit Stufenfenster 15–17 kann auch bei deutlich höherer eigener Stufe noch gewählt werden. Das begrenzt die Gelegenheiten für neue gleichwertige Gegner. Die Leistungsgrenze pauschal abzusenken würde den Sieg über leichte Beute belohnen.

### Wechselwirkungen mit verschiedenen Ausgaben

`R2_invest`, gleicher Quellstand, Seedbasis 2052, 15 gepaarte Starts mit je fünf Ausgabenstrategien. Die 75 Verläufe teilen sich also 15 Ausgangssituationen. Jeder Verlauf hatte eine erste Annahme bereits in F, Median Level 7 in allen Armen. Jede Figur zeigte mindestens eine spätere Aktivierung.

| Kaufentscheidung | Ordinary | Rare | Angebote vor E | Angebote mit Wirkung |
|---|---:|---:|---:|---:|
| normal | 15 | 12 | 24 | 23 von 27 |
| study | 14 | 11 | 23 | 23 von 25 |
| manual | 14 | 10 | 21 | 23 von 24 |
| effect | 15 | 11 | 24 | 24 von 26 |
| supply | 14 | 12 | 24 | 22 von 26 |

* Insgesamt 128 Annahmen, davon 72 Ordinary und 56 Rare. 116 lagen vor E. Alle hatten mindestens einen Folgekampf. Bei den Warrior waren 39 von 39 aktiv, bei den Mages 26 von 35 und bei den Rogues 50 von 54. Aus dieser kleinen Stichprobe folgt kein Vorteil einer Kaufstrategie.
* **Alle zehn Rare der Mages waren Red Reckoning. Nur eines davon wirkte später.** Zugleich wurden alle 25 Exemplare von *Spell Rhythm* genutzt. Das Problem betrifft die Auswahl nach einem gefährlichen Sieg und die spätere HP-Bedingung. Die generelle Angriffsstärke des Mage erklärt den Unterschied allein nicht.
* 22 von 22 *Reaping Tide* und 14 von 16 *Cut the Thread* wurden aktiv. Für die spätere Wahl zwischen ähnlichen Boni lohnt sich die tatsächliche Auslösung. Eine bessere Kritwahrscheinlichkeit kann über wenige Angriffe dennoch ohne sichtbares Ergebnis bleiben.
* Beim Warrior mit Seed 3703835058 unter `manual` blieb ein Beleg für die Disziplinprobe offen. Die Engine meldete keinen möglichen Zuwachs. Der Charakter besaß bereits *Reaping Tide* und das Klassenmerkmal des *Iron Warrior*. Eine weitere wirkungslose Ordinary wurde nicht angeboten. Bei allen übrigen 74 Verläufen gab es keinen solchen offenen Beleg.
* Höchstens drei Plätze waren belegt. Es gab in diesen beiden Serien keinen natürlichen Austausch, keinen ausstehenden Angebotsentscheid und kein Legendary. Die Vier-Platz- und Bossproben belegen daher weiterhin nur die technische Funktion.

### Was daraus für E folgt

In `R2_path` hatten in `craft` alle fünf Warrior und vier der fünf Rogues eine selbst entwickelte Angriffstechnik eingesetzt. Die fünf Mages kämpften mit dem bekannten Repertoire. Ein zusätzlicher Weg nur über eine neu gekaufte E-Technik wäre an diesen Figuren vorbeigegangen. Ein zweiter Weg über den Einsatz erlernter Techniken soll deshalb auch die geschickte Kombination älterer Fähigkeiten anerkennen.

## Runde 3 – Einen eigenen Kampfstil in E weiterentwickeln

`rules.fe.passives.cadence = true` ergänzt die zweite Runde. Wer ab Rang E mit einer eigenen Neuentwicklung, einer weiterentwickelten Fähigkeit oder einer erlernten E-Technik angreift, kann eine weitere Ordinary-Disziplin entwickeln. Alternativ zählen zwei tatsächlich nacheinander eingesetzte und durch die Engine bestätigte Techniken, darunter ein qualifizierter Angriff. Ein persönlich besiegter Feind muss mindestens die eigene Stufe abzüglich zwei erreicht haben. Die bisherigen Rare- und Legendary-Wege haben Vorrang. Dieser zweite Disziplinweg ist einmalig und beansprucht einen der vier regulären Plätze.

| Gezeigte Technik | Angebot | Wirkung |
|---|---|---|
| Angriff über MATK | Spellweave | +2 MATK im Kampf |
| Präzision mit schon erlernter persönlicher Kritchance | Follow Through | +0,20 Kritmultiplikator |
| Präzision ohne solche Quelle | Find the Seam | +6 Prozentpunkte Krit |
| Sonstiger physischer Angriff | Draw Breath | 4 % Lebensraub |

Trifft ein magischer Angriff über die volle mittlere Reichweite, erhält die offensive Variante bei Übermacht Vorrang vor *Red Reckoning*. Eine erfolgreiche Distanztechnik bleibt so selbst nach einem gefährlichen Kampf als Leistung sichtbar. Wer ihn mit einem Flächenangriff oder einer Verteidigung gelöst hat, behält deren höher priorisierte Motive.

**Gezielte Gegenprobe.** Drei weitere Tests waren vor der Änderung rot. Danach liefen alle neun Tests grün. Ein Mage nutzte im echten Laborkampf auf Stufe 15 gegen einen gleichstufigen Oger zuerst den Grundangriff und dann *Flame Lance*, nahm *Spellweave* an und setzte es im nächsten Kampf ein. Die zweite Probe trennte vorhandene und fehlende Kritquelle, Rang und Gegnerstufe. Die dritte verglich dieselbe verwundete Figur mit belegtem Reichweitentreffer vor und nach der Anpassung.

### Was die dritte Runde verändert hat

`R3_paths`, Quelle `bdc65baa`, Seedbasis 3070. Pro Klasse fünf Startseeds und vier verbundene Verläufe pro Seed. Die 60 Verläufe teilen sich also 15 Ausgangssituationen. Neben der neuen E-Regel wechseln Ausrüstung, Ausgaben und Startfähigkeiten. Für Wirkungszahlen zählt das Journal vor der zusätzlichen Turmprobe.

| Klasse | Erste Annahme vor E | Erste Annahme bis Ende | Ordinary | Rare | Angebote ab E | Mit späterer Wirkung |
|---|---:|---:|---:|---:|---:|---:|
| Warrior | 20 von 20 | 20 von 20 | 40 | 7 | 20 | 47 von 47 |
| Mage | 19 von 20 | 20 von 20 | 19 | 12 | 2 | 30 von 31 |
| Rogue | 20 von 20 | 20 von 20 | 36 | 20 | 16 | 54 von 56 |
| Zusammen | 59 von 60 | 60 von 60 | 95 | 39 | 38 | 131 von 134 |

Sämtliche Angebote wurden angenommen und hatten mindestens einen Folgekampf. Alle 60 Figuren hatten mindestens ein wirksames Passiv. Vier Rogue-Verläufe belegten alle vier Plätze, ein Tausch ergab sich nicht. Es gab kein Legendary. Die 38 Angebote ab E bestanden aus 36 über den neuen Weg und zwei später nachgewiesenen ersten Disziplinen. Alle 39 Rare entstanden vor Level 15. Da hier vor allem Gildenaufträge mit einer zum Ende hin niedrigen Gegnerstufe gespielt werden, zeigt die Serie nur einen Teil der möglichen E-Abenteuer.

* Alle 20 Warrior erlernten und nutzten *Draw Breath*. Das ist zuverlässiger Erwerb, zugleich eine deutliche Gleichförmigkeit. Unter den 20 Rogues erhielten 14 *Follow Through*. Bei zwölf dieser 14 wurde der Bonus mindestens einmal aktiv. Zwei weitere Rogues erhielten *Spellweave*. *Find the Seam* trat in diesen Läufen nicht auf.
* **Ein Rogue wurde durch bezahlte Weiterbildung zum Eiszauberer.** In `scholar` mit Seed 2272550493 kaufte er auf Stufe 11 für 400 Gold den aktiven *F-Rank Skill Stone · Ice Bolt* und lernte `dyn.frost_bolt`. Auf Stufe 16 nahm er *Spellweave* an. Auf Stufe 18 folgte für 800 Gold der E-Stein mit `dyn.frost_bolt_ii`. Das Journal zeigt 21 bzw. zwölf Anwendungen dieser Zauber und 13 spätere Angriffe mit wirksamem MATK-Beitrag des Passivs. Seed 234046943 zeigt dieselbe Ausgabenfolge auf Level 11 und 19 mit zehn wirksamen MATK-Beiträgen. Keiner der Steine vergab das Passiv direkt.
* **Kein Mage bekam Spellweave.** In sechs Verläufen gab es einen passenden E-Beleg, doch die gemeinsame Grenze für MATK war bereits ausgeschöpft. Das aktive Merkmal *Arcane Mage* und der eingerechnete frühere Angriffsbonus ließen kein zusätzliches MATK mehr übrig. Aus einem Nachweis wurde so kein nutzloses Angebot. Diese sechs Fälle verteilen sich auf nur zwei Startseeds mit je drei Einkaufsvarianten. Die übrigen Mages erreichten den Nachweis nicht. Ein kleiner, sinnvoller Ausweichbonus für diesen Fall wäre zusätzliche Kritchance für Einzelzauber. Ein angehobenes allgemeines MATK-Limit würde auch andere Kombinationen verstärken.
* *Red Reckoning* kam nur einmal vor und löste später nie aus. Diese Serie braucht wegen der anderen Seeds und Startpakete einen eigenen Nenner. Sie belegt keine isolierte Verbesserung allein durch den Reichweitenvorrang.

**Empfehlung aus den drei Runden.** Den Erwerb aus beobachteten Techniken samt expliziter Wahl beibehalten. Die frühe Disziplin ist bei offensiven Laufbahnen fast sicher, die zweite beim Warrior erstaunlich einheitlich. Ob dies zu vorhersehbar wirkt, lässt sich persönlich besser bewerten als aus weiteren Wiederholungen derselben Brettstrategie. Defensive Spezialisierungen, das Einlösen einer seltenen Alternative bei vier belegten Plätzen und ein echter Legendary-Erwerb bleiben in normalen Laufbahnen unbewiesen. Die Stufenverteilung der E-Aufträge und das gemeinsame Limit mit Klassenmerkmalen begrenzen die tatsächlich erreichbare Auswahl stärker, als der Katalog allein vermuten lässt.

## Runde 4 – Wenn eine magische Disziplin an die gemeinsame Grenze stößt

Bei `rules.fe.passives.overflow = true` prüft die Engine im E-Weg zuerst unverändert *Spellweave*. Falls wenigstens ein Punkt MATK wirksam werden kann, bleibt es bei diesem Angebot. Nur wenn der mögliche Zuwachs exakt null beträgt, prüft sie als Ersatz **Forked Light**. Es bietet sechs zusätzliche Prozentpunkte Kritchance für geeignete Einzelangriffe, auch für Einzelzauber. Ist auch diese Grenze ausgeschöpft, bleibt der Beleg offen. Es gibt keinen zusätzlichen Platz und keine Anhebung bestehender Grenzen.

Der neue Test erzeugte zunächst den erwarteten Fehler beim vollständigen MATK-Limit. Anschließend bestanden alle zehn Prüfungen des Passivsystems einschließlich dreier Grenzfälle für die E-Disziplin. Ein freier Punkt MATK belässt *Spellweave*. Erschöpftes MATK gestattet den Wechsel zu *Forked Light*. Zwei ausgeschöpfte Grenzen gestatten keines der Angebote.

### Kontrollversuch und gemeinsamer Kandidat

**Isolierte Gegenprobe.** In `R4_cap`, Quellstand `e2081847`, wurden die fünf bekannten Mage-Starts der Variante `normal` aus Runde 3 noch einmal gepaart gespielt. Nur der Ausweichweg wechselte. Die beiden vorher blockierten Belege ergaben genau zwei zusätzliche angenommene *Forked Light* auf Level 19. Seed 3767962105 hatte zwölf Gelegenheiten ohne Krit. Bei Seed 2744289725 traf einer von 15 Angriffen kritisch, während der Bonus aktiv war. Diese Beobachtung belegt keinen durch die zusätzlichen sechs Prozentpunkte entschiedenen Wurf. Die drei übrigen Fälle behielten ihre bisherigen Angebote. Diese Probe verwendet bewusst die Entwicklungsseeds.

**Gemeinsamer Versuch.** `R4_board` mit Seedbasis 4081 stellte `weave` und `frontier` auf denselben 18 Ausgangsseeds gegenüber, je sechs pro Klasse mit zwei Ausstattungs- und Kaufprofilen. Damit ergeben sich 36 Laufbahnen pro Arm. Der Kandidat enthält auch geänderte feste Jagdgebiete. In die Wirkung zählen nur die regulären Folgekämpfe der Laufbahn.

| Kennzahl | weave | frontier |
|---|---:|---:|
| Erste Annahme bis einschließlich Level 14 | 35 von 36 | 35 von 36 |
| Angebote vor E | 59 | 59 |
| Angebote in E | 23 | 39 |
| Davon später wirksam | 23 | 33 |
| Davon Rare | 0 | 8 |
| Alle Angebote ab Level 22 | 0 | 8 |
| Alle Annahmen mit späterer Wirkung | 79 von 82 | 89 von 98 |
| Figuren mit wenigstens einer Aktivierung | 36 von 36 | 36 von 36 |
| Am Ende offene Belege | 5 | 0 |
| Figuren mit vier Plätzen belegt | 2 | 5 |

Die acht zusätzlichen Rare in E verteilten sich auf acht Figuren. Es gab fünf *Cut the Thread* für Rogues, zweimal *Break the Crown* für Mages und einmal *Red Reckoning* für einen Warrior. Diese Entwicklung hängt von den erreichbaren Gegnern ab. Der isolierte Ausweichweg verändert ausschließlich Ordinary. Im kombinierten Kandidaten bekamen fünf Mage-Verläufe *Forked Light*. In vier Fällen gab es bei aktiver Quelle mindestens einen Krit, bei insgesamt 71 Gelegenheiten. Die letzte Vergabe auf Stufe 28 blieb ohne späteren Krit.

Für Warrior waren 32 von 36 erworbenen Passiven später aktiv, für Mage 29 von 31 und für Rogue 28 von 31. Im Kandidaten entwickelten sich 63 Ordinary und 35 Rare. Alle wurden angenommen, alle hatten wenigstens einen Folgekampf. Die drei *Red Reckoning* blieben dabei ohne beobachtete Wirkung. Fünf volle Belegungen führten zu keinem Austausch, ein Legendary kam in diesen Laufbahnen weiterhin nicht vor.

**Entscheidungsvorschlag.** Den begrenzten Ausweichweg und die zweite E-Disziplin im Kandidaten belassen. Die beiden konkreten Nutzen sind der zusätzliche Fortschritt in E und die Möglichkeit, eine gekaufte klassenfremde Technik mit einem dauerhaft erworbenen Bonus zu verbinden. Für ein unabhängiges Gegenreview sind drei Fragen besonders wichtig. Ist eine nahezu sichere erste Disziplin im offensiven Spiel erwünscht? Soll ein häufig ungenutztes *Red Reckoning* gerade wegen der seltenen Rettungssituation so bestehen bleiben? Reicht die Vielfalt aus, wenn sehr viele Warrior dasselbe zweite Passiv erhalten? Diese Fragen betreffen das Spielgefühl. Die Auslösezählung misst weder verhinderten Tod noch die Freude am Angebot.

### Reproduktion der Zahlen

Im Verzeichnis `avereth-engine/tools/sim` liest `python3 fe/insights.py R1_path R2_path R2_invest R3_paths R4_cap R4_board` ausschließlich die archivierten Ergebniszeilen. Für die fünf Investitionsstrategien zusätzlich `python3 fe/insights.py R2_invest --split label`. Spalten mit `_runs` zählen Laufbahnen, `followed` und `active` einzelne angenommene Passive mit Folgekampf bzw. beobachteter Wirkung. `offers_before15` zählt alle Angebote bis einschließlich Level 14. Der Median des ersten Erwerbs berücksichtigt nur Figuren mit Annahme. Der eindeutige Schlüssel für einen Einzelfall ist die Kombination aus Serie, Fall, Variante und Seed.
