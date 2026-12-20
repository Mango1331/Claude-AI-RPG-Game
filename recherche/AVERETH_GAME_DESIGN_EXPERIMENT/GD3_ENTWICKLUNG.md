# GD3 D · Vom eigenen Kampfstil zur nächsten Technik

**Der agile Warrior kann die Distanz im ersten Hieb schließen.** Der STR-Rogue entwickelt aus dem geführten Langschwert einen eigenen Angriff. Die Magierin mit demselben Schwert bekommt erst dann eine Mischrichtung, wenn sie auch damit kämpft. Das klappt mit den bestehenden Baukästen. Die Zahlen sprechen gegen eine pauschale Lockerung der PP-Grenze und gegen eine automatische Zuteilung der stärkeren Technik.

Labor auf [A0 .326](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0f4fcb4c42590e5da72e155bc881ac9ca50f0f91) mit [Code, Einzelwerten und Kontrollen](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/255347b1747b3424549a9c1eba6034d725228aab/avereth-engine/tools/gd/bench/growth). Die separate [Laufbahn ab L1](GD3_LAUFBAHN.md) prüft Reise, Beute, Zeit und Gebietswechsel. Hier isolieren wir den Übergang nach E und die Folgen der Entscheidung. Weder Produktänderung noch Vorfestlegung einer Klasse.

## Ein Kampf, der sich anders spielt

Seed 7401, Warrior mit AGI/STR/VIT 2/1/2. Auf Stufe 13 braucht er aus SHORT dreimal Quick Slash gegen einen L12-Eber. Er verliert 21,13 % seiner HP, bekommt zwei Beuteobjekte, 780 XP und einmal 18 PP. Er hat im Angriff aufgeschlossen und unter Druck getroffen. Nach vier solchen Siegen erreicht er L15 mit 420 XP Rest. Die Vorschau zeigt vier Kämpfe für Swift und Iron. Er verschiebt das Angebot, lädt den Stand neu und entscheidet sich für Swift.

Quick Slash steht bei P2 mit 22/50 PP. Die bestehende Übung in der Halle bringt 18 PP pro Tag. Für die fehlenden 128 PP braucht er acht Einheiten zu je einer Stunde. Bei P5 lassen sich von demselben Stand aus zwei Wege spielen.

* **Ascendant Quick Slash** steigt auf E, Grundkosten 5 STA. Gegen einen L15-Eliteschamanen aus MEDIUM beginnt er mit Schritt und Wake Cut, dann dreimal Ascendant. Er behält 46,44 % HP und 101 STA.
* **Rushing Quick Slash** bleibt auf F, Grundkosten 8 STA. Er überwindet mit dem ersten Angriff zwei Distanzbänder, trifft sofort mit seiner Spezialität und setzt sie zweimal nach. Er behält 65,08 % HP und 99 STA.

Beide Wege bringen 1.475 XP. Nur im ersten gewinnt Wake Cut 18 PP. Der zweite Weg spart hier einen Zug, lässt aber die Zweittechnik liegen. Über acht Paare sinkt die Zahl eigener Aktionen von 4 auf 3,25, Rest-HP steigen von 46,23 auf 60,59 %. Beim Bogen bleibt der Nutzen situativ. Aus LONG erspart Far Reedline Shot einen Schritt. Ohne Nutzung der freien Nebenaktion bleiben drei Züge und 62,24 % Rest-HP gleich, die verbleibende STA fällt von 82 auf 76.

## Der Originalfall und seine Grenzen

[U37-16, §6](../../testrun_10b/user-20261218-221805-315/REVIEW.md) wünscht früh erkennbare, durch Spiel beeinflussbare Richtungen mit Raum für späte Wechsel. Im Katalog entspricht dem genannten schnellen Hieb am ehesten Quick Slash. Die [Klassenforschung](../AVERETH_KLASSEN_UND_FAEHIGKEITSFORSCHUNG/03_ENTWICKLUNG.md) und die [Zwischenreview](GPT_ZWISCHENREVIEW_GD1.md) geben zwei wichtige Prüfungen vor. Welcher Angriff hat tatsächlich gewirkt? Was bleibt nach Rundung und bei einer bereits offenen Wahl übrig?

Alle 1.924 Ereignisse aus U37 continuation-01 auf .315 ergeben per `fold` einen validen .326-Zustand. Der persönliche XP-Faktor ist 1,5, in den Laborreihen 1. Vor dem Angebot bei i169 liefern Original und A0 Keen, Iron und Swift als Richtungen. D erkennt acht verschiedene Präzisionskämpfe mit Long Lunge, Razor Cut und Basic Attack sowie sieben mit Bewegung über Long Lunge. Es bietet Keen, Swift und die allgemeine Richtung Enduring. Ein STR-Angriff ist in diesen Belegen nicht nachgewiesen. Die angenommene Präzisionsklasse bei i173 und die bisherige Entwicklung von Razor Cut bei i177 bleiben erhalten.

Vom Hallenstand i181 aus liefen zwei getrennte Versuche. Razor Cut auf P3 + 44 braucht 56 PP, also vier Übungstage. Long Lunge auf P3 + 26 braucht 74 PP, also fünf. Beide erreichen P5 und nehmen die echte Ascendant-Entwicklung an. **In genau diesem Spielstand entsteht keine zusätzliche Stilvariante.** Der Baukasten findet hier keine weitere passende Alternative. Eine Klasse sollte daher eine Möglichkeit erklären und keinen bestimmten Angriff versprechen.

## Was verändern die Entwürfe?

### 1 · Auch schwache Ziele desselben Rangs zählen

`widened` senkt versuchsweise die Mindeststufe auf höchstens den jeweiligen Rangbeginn. A0 erlaubt offensiv bei F gegen F vier Stufen Abstand, sonst in diesen Proben zwei. Pro Band stehen fünf Stile mit je acht Seeds zweimal vor demselben Gegner. Die Stufen sind feste Versuchslagen.

| Band | Held | Ratte | Eber |
|---|---:|---:|---:|
| F1 | 6 | 1 | 5 |
| F2 | 13 | 2 | 12 |
| E1 | 20 | 15 | 18 |
| E2 | 26 | 15 | 24 |

Quick Slash, Piercing Thrust, Arcane Bolt und Thunderstone erzielen in 128 Rattenpaaren 0 → 18 PP und in 128 Eberpaaren unverändert 18 PP. Die zusätzliche einstündige A0-Übung bringt in jedem dieser Fälle 18 PP. Die 64 Paare mit Weapon Strike geben keine Technik-PP. Alle 640 Kämpfe enden siegreich. Handlungen, Ressourcen, XP und Würfel stimmen paarweise überein.

**Verwerfen.** Zwölf L1-Ratten geben dem L13-Warrior in beiden Fassungen 720 XP. A0 bleibt bei P1. Die Lockerung bucht 216 PP und erreicht das Limit P5. Das macht die leichteste Beute zugleich zum verlässlichen Weg zur Meisterschaft. In E ist die geänderte Grenze zudem mit Defensivnutzung und Lernfortschritt geteilt. Die Solo-Probe ohne offene Lektion gibt keine Freigabe für diese Bereiche.

### 2 · Echte Übung plus erkennbare Spielweise

* **Vor L15** zeigt `outlook` mögliche Richtungen mit Technik und Zahl belegter Kämpfe. `paths` bereinigt eigene Kampf-PP und gespeicherte Technikbelege nach Kampf und Richtung. Mehrere Treffer zählen einmal. Übung, Begleiter und bloßer Besitz liefern keinen Kampfbeleg. Der allgemeine Angriffszähler aus A0 kann auch durch Magie wachsen und taugt allein nicht als STR-Nachweis.
* **Am sicheren Ort ab L15** zählt `classWindow` ab zwei unterschiedlichen Kämpfen je Richtung. Martial mit STR zählt für Iron, Präzision oder reine AGI-Skalierung für Keen, Bewegung oder die agile Martial-Technik für Swift. Arcane mit MATK zählt auch bei physischem Schaden wie Thunderstone. Zweimal Waffenpraxis und zweimal Angriffsmagie halten Spellbound unter den höchstens drei Angeboten. Zuerst werden alle Kandidaten auf Qualität, vorhandene Effektbudgets und positiven Passivgewinn geprüft. Die Wahl bleibt beim Spieler. Die Grenze von zwei Kämpfen ist eine Versuchsannahme.
* **Beim Üben** berechnet `practicePlan` den Ertrag eines frischen Tages über `learningActivity` inklusive Affinität. Ein weiterer Versuch am selben Tag bringt keine PP. Zwölf Tage reine Übung erreichen mit Quick Slash P5, aber weder einen Kampfbeleg noch ein Entwicklungsangebot. Die täglichen Eingaben sind real. Die Vorschau kostet keine zusätzliche Aktion.
* **Bei einer neuen Entwicklung** vergleicht `studyWindow` vor dem Öffnen die normale A0-Option mit einer passenden Veränderung für dieselbe Technik. Erforderlich sind P5 und zwei unverbrauchte Kämpfe mit passendem Muster. `developSkill` und `skillDrafts` prüfen Form, Platz und Zulässigkeit. Aufschließen erweitert die Bewegung, Reichweite erlaubt LONG, das Muster `riposte` erzeugt hier Schutz mit +2 DEF bis zum nächsten Zug, keinen freien Konter. Das Labor wählt je Zweig genau einen Vorschlag. Die Annahme ersetzt die alte Technik, erhält P5 und die Waffenfamilien. Bereits gespeicherte Entscheidungen bleiben unangetastet.
* **Waffendurchbruch** bleibt der eigene vorhandene Weg über drei passende Kämpfe. Der STR-Rogue nutzt das Langschwert aktiv und lernt Guarded Iron Strike ohne künstliche PP für den Waffenangriff. Der INT-Warrior lernt Runic Bolt aus einem verbrauchten F-Skill-Stein. Für diese Versuche sind Stein und zusätzliches Langschwert bereitgestellt. Wie früh sie in einer normalen Welt erhältlich sind, bleibt offen.

## Zehn Spielweisen und ihr nächster Gegner

Vier L12-Eber pro Start liefern je 3.120 XP von L13 bis L15. Die beiden Mischstile wechseln zwischen Waffe und Zauber. Alle 80 Verläufe nehmen eine E-Klasse und anschließend in beiden Zweigen eine Technik an. In 64 unterscheiden sich die Techniken. Für 72 Übungswege stimmen alle prognostizierten Dauern mit den tatsächlich ausgeführten 736 Stunden überein.

Die Spalte **A0 → D** beschreibt das Klassenangebot vor der Wahl. I = Iron, K = Keen, S = Swift, A = Arcane, H = Spellbound, V = Steadfast, E = Enduring. Die folgenden Kampfpaare halten die gewählte Klasse konstant. Gezählt sind Siege aus acht gegen einen Elitebären aus MEDIUM bei L15 bzw. L26. Links steht die normale Technikentwicklung, rechts die bevorzugte Stilvariante. Die Taktik versucht zuerst diese Technik, dann den stärksten legalen Angriff.

| Spielweise | A0 → D | Wahl | Übungstage | Technik im Stilzweig | E1 | E2 |
|---|---|---|---:|---|---:|---:|
| Warrior agil | ISV → SIE | S | 8 | Rushing Quick Slash | 0 → 7 | 0 → 0 |
| Warrior STR | IV → IE | I | 8 | Ascendant Heavy Slash | 8 → 8 | 8 → 8 |
| Rogue präzise | KIS → KE | K | 8 | Rushing Piercing Thrust | 7 → 8 | 3 → 6 |
| Rogue mobil | KSI → SKE | S | 8 | Guarded Long Lunge | 6 → 8 | 3 → 8 |
| Rogue STR | IKV → IE | I | 0 | Guarded Iron Strike | 8 → 8 | 8 → 8 |
| Rogue Bogen | KIV → KE | K | 8 | Far Reedline Shot | 8 → 8 | 8 → 8 |
| Mage Blitz | AIV → AE | A | 8 | Guarded Arcane Bolt | 8 → 8 | 8 → 8 |
| Mage Stein | AIV → AE | A | 13 | Guarded Thunderstone | 8 → 8 | 8 → 8 |
| Warrior mit Magie | IAH → AIH | H | 21 | Guarded Runic Bolt | 7 → 8 | 4 → 8 |
| Mage mit Schwert | AIH → AIH | H | 10 | Guarded Arcane Bolt | 8 → 8 | 8 → 8 |

**Gegen diesen Elitebären gewinnt die Alternative zu oft.** Bei bevorzugter Technik steigen die Siege von 126 auf 149 je 160 Paare, bei der reinen Angriffswahl nach Rohwert von 123 auf 149. In keiner Paarung geht ein Sieg verloren. Der Baukasten ändert zugleich Stärke, Kosten und teils Skalierung. Der Abstand lässt sich daher nicht allein der Bewegung oder Deckung zuschreiben. Der reine Rohwertvergleich wählt bei beiden Arcane-Bolt-Magiern stattdessen Flame Lance. Die zusätzliche Option bleibt dann ungenutzt.

Im separaten Klassenvergleich vor der Übung gewinnt der reine Arcane-Bolt-Mage sowohl mit Iron als auch mit Arcane alle acht Versuche. Mit Arcane behält er im Mittel 38,79 statt 33,23 % HP und 375 statt 368,63 MP. Das ist eine bewusst gewählte Gegenprobe. Auch A0 bietet Arcane bereits an.

Im Mittel einschließlich Niederlagen behält der agile Warrior in E1 trotz sieben Siegen nur 3,77 % HP, die STA sinkt von 93,5 auf 78,88. Bei Long Lunge in E2 steigen Rest-HP von 0,44 auf 20,83 %, die STA fällt von 86,25 auf 80. Thunderstone gewinnt in E1 2,16 Prozentpunkte HP für acht zusätzliche MP. Acht Seeds und Vollerholung erfassen weder die Streuung langer Reisen noch die Wirkung mehrerer Kämpfe ohne Pause. Ein Wechsel zu Runic Bolt kostet den Warrior bei 9 PP am Tag 21 Übungsbefehle zuzüglich der Zeit dazwischen. Als Pflichtroutine wäre das zu viel. Wenn ein volles Tagesprogramm nur eine einzige Übung wert ist, verlockt die sichere Halle zum Vorspulen. Das Labor erlaubt diese Abkürzung bewusst. In einer laufenden Welt könnten Termine und Gelegenheiten währenddessen verstreichen.

## Drei Gegenproben und die Überarbeitung

1. **Swift ist situationsabhängig.** Vor dem Üben kostet Long Lunge auf P2 bei Aufschub 7 STA, mit Swift oder Keen 6. Swift Normal erhöht die maximale STA von 100 auf 120, DEF bleibt 10. Alle drei verlieren gegen den E1-Elitebären in allen acht Versuchen. Im eigenen Rare-Aufbau über eine echte Tat gegen eine L18-Ratte und einen L12-Eber liegt Long Lunge noch bei P1. Kosten 8/7/7, Swift bringt 135 maximale STA und DEF 16. Siege bei Aufschub, Swift und Keen jeweils 0, 1 und 4 von 8. Quick Slash trägt Martial. Swift verbilligt ihn weder auf Normal noch auf Rare. Rare Iron senkt hier 5 auf 4. Die beiden Aufbauten unterscheiden sich auch in Übung und Verlauf. Für die Vorschau daher die **tatsächlich gerundeten Folgen je Angriff** zeigen.
2. **Lücken der ersten Fassung.** Die unabhängige Gegenprüfung fand einen reinen INT-Mage ohne Angebot nach dem letzten leichten Sieg und einen Warrior, dessen Start-VIT 6 als Investition erschien. Enduring ist nun ab VIT 5 ausdrücklich allgemein. Bei weniger als zwei Optionen darf ein echter A0-Kandidat hinzukommen, falls eine bekannte Technik und Investition über dem exakten Startwert inklusive Klassenbonus passen. Der Text nennt das Lernpotenzial. Ein nachgewiesener Einsatz oder ein Hybrid wird daraus nie abgeleitet. STR-, PER- und INT-Fokus nach der L1-Ratte liefern je zwei Angebote, null Praxisbelege. Ohne passende Grundlage kann nur Enduring bleiben. Der anfängliche Filter nach magischem Schaden übersah Thunderstone. Die neue Prüfung auf Arcane und MATK erfasst den tatsächlich genutzten Zauber.
3. **Aufschub, Wechsel und Ruhe.** Eine Magierin mit Schwert sieht nach vier reinen Zauberkämpfen Arcane und Enduring. Nach Aufschub und drei echten Schwertkämpfen bleibt das alte Angebot unverändert. Erst freiwilliges `#class renew` erlaubt die Neuwahl mit Spellbound. Nach Annahme scheitert die erneute Wahl. Ein Rücksprung zum früheren Ereignisstand stellt die alten Optionen wieder her. Nach Ablehnung einer Technik erschien bei 53/72 Entwicklungen sofort ein neuer Vorschlag aus anderen alten Kämpfen. Die dritte Variante `quiet` unterdrückt dieselbe Stufe bis zu frischen passenden Belegen. 0/72 sofortige Wiederholungen, manuelle Einsicht weiter möglich. Bei Durchbrüchen bleiben beide Varianten bei 0/8.

## Reichweite und Nachvollzug

**Empfehlung.** Zuerst Praxisvorschau und nachvollziehbare Gründe im vorhandenen Lern- und Klassenfenster prüfen. Die aktive Alternative sollte vor dem Öffnen vergleichbar und freiwillig sein. Vor einer Übernahme gleiche Leistungsbudgets und längere Folgen ohne Erholung testen. Zwei kurze Einsätze können bereits für eine Richtung reichen, die Zuordnung einfacher Waffenangriffe verrät nicht jede historische Waffenfamilie, ältere Technikbelege sind begrenzt. Für spätere D/C-Stufen wären dauerhafte Nachweise über verschiedene Begegnungen und einen späteren Richtungswechsel wertvoll. Aus F/E ergibt sich noch kein Schwellenwert dafür. Die native Erneuerungsprüfung nutzt weiterhin A0-Richtungen. Diese und die experimentelle Auswahl müssen vor Integration dieselbe Historie auswerten. Die Versuche prüfen das sichere Angebotsfenster ausdrücklich, keinen fertigen Workshop und keinen garantierten Hinweis direkt nach jeder Panelaktion.

**Messung.** Seeds 7401–7408. 640 Grenzproben, 24 Ratten, 320 Aufbaukämpfe, 640 Folgetests, 160 Klassenvergleiche vor dem Üben, 96 Swift-Vorläufe, 96 Swift-Folgen, 48 Distanzproben sowie 10 zusätzliche Kontrollen ergeben **2.034 Kampfausführungen** mit geteilten Vorläufen. E2 ist ein kontrollierter Transfer mit Punkten, gleichem F-Gerät und festem Gegner. Szene, Anfangs-XP und Gegner sind gesetzt. Zwischen Kämpfen laufen zehn Stunden Erholung, zwischen vollen Übungstagen weitere 1.380 Minuten. Keine Reise- oder PULSE-Simulation in dieser Reihe. Die Übungstage zählen Befehle, keine gemessenen UI-Klicks.

`lab.mjs` nutzt `openCommitted`, die echte Initiative, legale PC-Stopps, denselben [Kampfprüfstand](GD3_KAMPF.md), `playerTurn`, native Befehle und Ereignisse. Fehler, unklare Enden und Limits brechen ab. Vergleiche starten mit gleichem Würfelcursor. Angebote, Aufschub, Annahmen und ausgewählte Folgezustände werden nach JSON-Rundlauf neu gefaltet und validiert. Eine frühe Auswertung überschrieb E1/E2 durch das Distanzfeld MEDIUM. Die korrigierte Reihe trennt `bracket` und `band` und prüft beide paarweise. Bei zwei vollständigen Wiederholungen waren die fünf Ergebnisdateien bytegleich.

Aus dem Experiment-Checkout in `avereth-engine/`, Node 24.22.1. `MAIN` bezeichnet den separaten main-Checkout mit dem Originalexport.

```bash
unset OPENROUTER_API_KEY AVERETH_LLM_KEY AVERETH_LIVE_API_KEY
node tools/gd/bench/growth/run.mjs
node tools/gd/bench/growth/checks.mjs
node tools/gd/bench/growth/u37.mjs "$MAIN/testrun_10b/user-20261218-221805-315/continuation-01/events.original.json.gz"
```

[Ergebnisordner](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/255347b1747b3424549a9c1eba6034d725228aab/avereth-engine/tools/gd/bench/growth) mit `results.json.gz` für die Einzelfälle, `examples.json` für Seed 7401, `summary.json` für Gruppierungen und Quellfingerabdruck, `checks.json` für Grenzfälle und `u37.json` für den Originalvergleich.
