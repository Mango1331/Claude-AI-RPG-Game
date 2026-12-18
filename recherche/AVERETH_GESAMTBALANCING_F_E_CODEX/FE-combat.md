# Kampf in F und E

## Drei Entscheidungen vor dem ersten Schlag

- **Warrior.** Beim Geist zählt, ob ich ihn vor seinem nächsten Zauber erreiche. Storm Step verbindet den zusätzlichen Reichweitenschritt mit einem Hieb und temporärer Magieabwehr. Wiederholungen erneuern den Schutz bis zum nächsten eigenen Zug. Gegen eine physische Bedrohung bleibt der Schutz wertlos. Heavy Slash bietet eine andere Wette. Ein seltener Volltreffer kann den Kampf um eine Runde verkürzen.
- **Mage.** Thunderstone nutzt MATK, INT und WIL gegen die **physische** Abwehr. Ich muss dafür auf kurze Distanz. Gegen einen Oger kann ich so MP sparen und dennoch mehr Heiltränke brauchen. Flame Lance bleibt auf größere Entfernung interessant.
- **Rogue.** Twin Fang teilt den Waffenanteil auf zwei Schnitte. Beide müssen durch die Rüstung und können unabhängig kritisch treffen. Bei 19 % pro Schnitt liegt die Chance für mindestens einen Krit bei 34,39 %, für zwei bei 3,61 %, sofern der Gegner beide Schläge erlebt. Gegen dicke Rüstung lohnt sich die Gegenprobe mit einem einzigen stärkeren Stich.

Alle drei konkurrieren über `fe.arsenal` um einen der zwei Startplätze. Der Regelpfad verwendet die gelernte Technik und die getragene Waffe. Auch ein Charakter einer anderen Klasse kann eine passende Quelle nutzen. Die Experimente geben keine pauschalen Klassenboni.

## Regeln des Versuchs

Die Tabellen nennen die Grundwerte von `fe.combat: {}` in `src/fe_combat.js`. Die genauen Parameter jedes Versuchs stehen im zugehörigen `plan.json.gz`. Der bestehende Kampf in `src/combat.js` löst die Aktion auf. Ohne F/E-Paket bleibt das ursprüngliche Würfelverfahren erhalten.

| Quelle | Chance pro Schlag | Faktor |
|---|---:|---:|
| Heavy Slash / Power Strike | 6 / 8 % | 2,10 / 2,25 |
| Piercing Thrust / Razor Cut / Twin Fang | 15 / 12 / 18 % | 1,55 / 1,50 / 1,50 |
| Flame Lance / Arcane Bolt / Thunderstone | 6 / 12 / 14 % | 1,50 / 1,50 / 1,60 |
| Sonstiger ATK-Angriff mit Präzisionswaffe / schwerer Nahkampfwaffe | 6 / 4 % | 1,50 / 2,00 |
| Elitekreatur über 50 % HP / Boss bei höchstens 50 % HP | 8 / 11 % | 1,40 / 1,55 |

Ein Technikprofil hat Vorrang vor dem Waffenprofil. `crit_pp` aus tatsächlich ausgerüsteten Effekten oder aktiven Passiven erhöht die Chance und kann eine eigene Quelle eröffnen. `crit_power` erhöht nur den Faktor. Für einen schon kritfähigen Charakterangriff bringt jeder volle Fünferschritt PER über der menschlichen Basis einen Prozentpunkt bis +12. Ein verbrauchter passender Vorbereitungsbonus bringt +10 Prozentpunkte. Insgesamt gelten standardmäßig höchstens 45 %. Wurfgegenstände und Flächenangriffe erhalten keinen regulären Krit. Es gibt keinen zusätzlichen allgemeinen Trefferwurf.

**Echter Hinterhalt.** Das bisherige garantierte ×1,5 pro Schlag bleibt bestehen. Wer auf Spielerseite regulär kritisch trifft, addiert den Mehrschaden, begrenzt auf insgesamt ×2,4. Bei Heavy Slash kommen bei einem zusätzlichen Erfolg noch 0,9 statt 1,1 hinzu. Für gegnerische Hinterhalte bleibt es bei ×1,5. Bei einer Elite lohnt es sich, die erste Hälfte schnell zu überwinden. Beim Boss kann es sinnvoll sein, für die zweite Hälfte Schutz und Ressourcen zurückzuhalten. Die Regel verändert weder das Kampfverhalten noch die Stufe des Gegners.

**Stufenabstand.** Im Abschlusskandidaten ±2 % Endschaden pro Stufe Abstand (R1 und Voreinstellung ohne Parameter ±3 %), gedeckelt bei sechs Stufen, symmetrisch vor der letzten Rundung. Bei Gleichstand ist die Wirkung null. Die gleiche Regel wirkt gegen die Spielfigur, wenn sie einen höherstufigen Gegner angreift. `gap:0` schaltet das ab. Die auch im Abschlusskandidaten gewählte Einstellung `resolve:1` gibt je fünf volle WIL über der menschlichen Basis +1 MDEF. Der Grundwert ist null.

**Schutz und Rückgewinnung.** Lebensraub bezieht sich nur auf wirklich abgezogene gegnerische HP, auch bei mehreren Zielen höchstens acht Prozent der eigenen maximalen HP je Aktion. Barriere, überschüssiger Schaden, kapitulierte und neutrale Ziele bringen nichts. Eine Rückerstattung setzt einen besiegten Gegner und bezahlte MP oder STA voraus. Auch drei Kills derselben Aktion geben höchstens einmal und maximal den bezahlten Betrag zurück. Die Effekte greifen über den gemeinsamen Kampfschnappschuss. Verbrauchte Wurfgegenstände bringen keine dieser Gutschriften.

**Gürtel.** Mit `fe.belt` kann ein wirklich vorhandenes Objekt mit Wiederherstellungsprofil die Nebenaktion belegen. Bewegung oder Ausweichen konkurrieren um denselben Platz. Ein Wurfgegenstand bleibt eine Hauptaktion. Zwei Gegenstände in einem Zug werden abgewiesen, da der bisherige Transaktionspfad ein Objekt verbraucht. Im Hinterhalt bleibt genau eine Eröffnung erlaubt. Ein echter Preis entsteht erst, wenn Trankvorrat und Gold in einer Laufbahn gebucht werden.

## Schadensspitzen und BAL-III-05

Die frühere Kurzfassung unterschätzte die Spitzen. Im historischen `product_roll` ergeben ×1,5 und ×2,25 zusammen multiplikativ ×3,375, additiv ×2,75. Mit ×1,75 sind es ×2,625 bzw. ×2,25. Der Test hält alle vier Resultate der alten Regel fest. Das F/E-Limit bezieht sich **auf den Kritfaktor des einzelnen Schlags**. Stufeneffekt, andere Modifikatoren, mehrere Treffer oder mehrere Ziele verändern den Gesamtschaden weiterhin.

Die folgenden Werte stammen aus `tools/sim/results/fe/R1_gate/results.jsonl.gz` am Quellstand `e46dfe271`. Pro Klasse acht Situationen mit je 14 Startseeds. Je Kampf wird der stärkste einzelne Schlag und die größte Aktion ermittelt. p95 ist das Element am aufgerundeten Rang 0,95 × N. Das Feld `final` enthält Schaden vor Barriere und HP-Grenze. Eine Aktion summiert alle ihre Treffer, auch Flächenschaden. Unterschiedliche Stufen und Gegner im Mix erlauben keine allgemeine Rangfolge der Klassen.

| Akteur | Paket | Krits / kritfähige Schläge | größter beobachteter Faktor | Einzelschlag p95 / max | Aktion p95 / max |
|---|---|---:|---:|---:|---:|
| Warrior | Produkt | 0 / 0 | – | 87 / 88 | 199 / 206 |
| Warrior | Forge | 6 / 111 | 2,10 | 114 / 189 | 223 / 228 |
| Rogue | Produkt | 0 / 0 | – | 77 / 78 | 175 / 181 |
| Rogue | Forge | 39 / 328 | 1,55 | 118 / 124 | 196 / 202 |
| Mage | Produkt | 0 / 0 | – | 155 / 159 | 195 / 204 |
| Mage | Forge | 18 / 315 | 1,50 | 203 / 213 | 219 / 229 |
| Elite gegen PC, 42 Kämpfe | Forge | 11 / 96 | 1,40 | 52 / 55 | 52 / 55 |
| Boss gegen PC, 42 Kämpfe | Forge | 9 / 76 | 1,55 | 81 / 94 | 81 / 94 |

Bei den Gegnern sind nur die Zellen `chief` und `ruin` enthalten. Im Produkt lag der größte Schlag bei 40 bzw. 65. In beiden Paketen gewann die Spielfigur alle 42 Kämpfe je Zelle. Die Spitzen allein erklären also kaum, wie gefährlich ein Kampf war. Die 6 Warrior-Krits sind zu wenige für stabile Aussagen zum oberen Rand. Die Pakete verändern mehrere Regeln zugleich. Eine Differenz zwischen diesen Zeilen ist kein isolierter Krit-Effekt.

### Was ein getauschter Fertigkeitsplatz tatsächlich kostet

`R1_choices`, Forge, Stufe 8, 14 gepaarte Starts je Wahl. HP, MP und STA sind die Mediane der Nettoverluste vom Start bis zum Ende, also nach Tränken. Tränke sind über die 14 Starts summiert.

- **Rogue im Hinterhalt gegen einen Elitegoblin.** Beide Sets gewinnen 14/14. Twin Fang statt Evasive Step senkt den Median von vier auf zwei Runden. HP-Verlust 77 → 28, STA-Verlust 25 → 36. Fünf der 28 Eröffnungstreffer erreichten ×2. Der größte Einzelschlag sinkt von 67 auf 54, die größte Aktion steigt von 67 auf 89. Wer nur den Einzelhit liest, übersieht die Stärke des zweiten Schnitts.
- **Warrior gegen Geist.** Storm Step statt Guard bringt 14 Siege statt 13 und einer Flucht, 107 statt 173 HP Verlust, null statt 13 Tränke, dafür 39 statt 20 STA Verlust. Beim Elitegoblin im Hinterhalt beträgt der HP-Vorteil nur zwei Punkte bei 57 statt 25 verbrauchter STA. Die Taktik greift dort 56-mal zu Storm Step, obwohl kein Magieschutz nötig ist.
- **Mage gegen Oger.** Thunderstone statt Flame Lance spart bei je 14 Siegen 32 MP im Median (48 statt 80). Dafür steigen die verbrauchten Tränke von zwei auf fünf. Beim Geist sinken sowohl MP-Verlust (32 → 24) als auch HP-Verlust (112 → 77).

Die bisherigen Flächensets von Warrior und Rogue verwenden in diesen Einzelkämpfen überwiegend den Basisangriff. Damit prüft der Vergleich, was eine andere Platzbelegung gegen genau diese Feinde bringt. Der Vergleich mit einem spezialisierten Einzelzielset folgt in R2.

## R2 – Gegenproben mit Spezialisten und Kampffolgen

`R2_pressure`, Stand `129f97705`. Craft kombiniert unter anderem ±2 % statt ±3 % Schaden pro Stufe, den zusätzlichen WIL-Schutz und die bis SHORT reichende Ogerkeule. Die 432 gepaarten Starts zwischen Forge und Craft (180 verschiedene Seeds, Sets und Moralversuch teilen Seeds) ergaben **in jedem einzelnen Paar denselben Kampfausgang**. Die verwendeten Fertigkeiten und Kosten zeigen dennoch deutliche Unterschiede zwischen den Sets innerhalb desselben Pakets.

- **Warrior.** Gegen den Oger auf SHORT gewinnt Heavy Slash mit Guard 11/12 und flieht einmal. Storm Step mit Cleave flieht 12/12. Im Rudel mit drei Wölfen gewinnen beide 12/12. Jetzt benötigt das Flächenset im Median zwei statt sieben Runden und insgesamt null statt zwölf Heiltränke. Der Vorteil stammt hier von 24 Einsätzen von Cleave. Storm Step bleibt in allen zwölf Rudelkämpfen unbenutzt.
- **Rogue.** Gegen denselben Oger erreicht Twin Fang mit Fan of Blades 12/12 Siege. Der Einzelzielvergleich mit Piercing Thrust und Evasive Step kommt auf vier Siege, sieben Fluchten und einen Tod. Beim eigenen Hinterhalt gegen den Elitegoblin bleibt der stärkste einzelne Treffer kleiner (67 statt 120), die stärkste Gesamtaktion ähnlich (124 statt 120). Sieben von 24 Eröffnungstreffern für Twin Fang erreichen ×2. Bei Heavy Slash ist hier einmal ×2,4 unter zwölf Eröffnungen zu sehen.
- **Mage.** Gegen den Oger gewinnt das neue Set 12/12, das Einzelzielset 11/12 bei einer Flucht. Gegen Schamane und Wolf gewinnen beide alles. Das neue Set verbraucht dabei im Median zehn MP weniger, verliert aber 164 statt 112,5 HP.
- **Wachenhinterhalt auf SHORT.** Insgesamt 9 Siege, 46 Fluchten, 17 Tote je 72 Starts. Alle 24 Rogues entkommen ohne einen eigenen Angriff, beide Warrior-Sets zusammen verzeichnen 20 Fluchten und vier Tote. Auf den Mage entfallen alle neun Siege und 13 Tote. Die Wache erhält ausschließlich den bisherigen Hinterhaltsfaktor. Das Risiko bleibt auch ohne zusätzlichen feindlichen Krit hoch. Diese gezielte Gefahr beschreibt keine Häufigkeit auf der Straße.
- **Alternatives Gegnerverhalten.** Im gesonderten Moralversuch an den drei Wölfen stimmen in Craft alle 72 gepaarten Schlagstatistiken mit dem normalen Verhalten überein. Kein Wolf entkommt. Damit ist eine allgemeine Wirkung von Moral weder belegt noch widerlegt.

### Was passiert nach mehreren Kämpfen?

`R2_dungeon` umfasst 324 Kampffolgen mit zwei Heiltränken zum Start, Flächenset und weitergeführten Ressourcen, XP und Stufen. Die Gegnerstufen sind vorab auf die Startstufe bezogen. Der Parameter `rest:profile` lässt unter 60 % HP stundenweise bis 90 % HP oder höchstens acht Stunden je Pause rasten. Bei vorzeitigem Abbruch gibt es keine späteren Räume. Die Reihe umfasst keine Erkundungs-, Beute- oder Zugangssimulation eines konkreten Dungeons. Maßgeblich ist `spec.sequence`. Die alte Kurzspalte `foe` enthält bei diesen Ketten irrtümlich den Standardwert `1×wolf`.

- **Keep, Start L12.** Bandit L10, drei Goblins L9, Geist L11, Eliteoger L9.
- **Hollow, Start L22.** Zwei Skelette L18, Schamane L19 mit gepanzertem Tier L18, Geisterboss L19.

Je Zelle 27 Starts, neun pro Klasse. Innerhalb einer Folge werden dieselben 27 Seeds für alle sechs Bedingungen verwendet. Die drei Zahlen sind **vollständig bestanden / geflohen / gestorben**. Für die Gruppe kommt ein Warrior auf Startstufe hinzu.

| Folge | Besetzung | Produkt | Craft |
|---|---|---:|---:|
| Keep | Solo, keine Rast | 0 / 14 / 13 | 0 / 12 / 15 |
| Keep | Solo, Rast nach Profil | 8 / 18 / 1 | 3 / 24 / 0 |
| Keep | Gruppe, Rast nach Profil | 17 / 10 / 0 | 23 / 4 / 0 |
| Hollow | Solo, keine Rast | 0 / 17 / 10 | 0 / 18 / 9 |
| Hollow | Solo, Rast nach Profil | 0 / 26 / 1 | 9 / 18 / 0 |
| Hollow | Gruppe, Rast nach Profil | 21 / 6 / 0 | 26 / 1 / 0 |

In Craft mit Rast stammen alle drei Soloabschlüsse von Keep und alle neun von Hollow vom Mage. In Keep scheitern die übrigen 24 Abenteurer am letzten Raum. In Hollow fallen 16 von 18 Fluchten in den mittleren Raum. Die Gruppenwirkung ist erheblich. Die schwächere Solobilanz des Kriegers und Schurken bleibt eine Designfrage. Eine laufende Abwägung zwischen Abbruch, Verbrauch und Unterstützung ist plausibel. Ob die häufige Flucht Spaß macht, lässt sich an diesen Zahlen nicht ablesen.

## R3 – Reichweite, Fertigkeitswahl oder Vorbelastung?

`R3_toll`, Stand `bdc65baa0`, 360 Einzelkämpfe mit Start auf MEDIUM. Der Gegentest verändert gegenüber Weave allein die Ogerreichweite. Jeder der drei Fälle hat 60 gepaarte Starts aus zwei Sets je Klasse und zehn Seeds pro Klasse. Beide Sets einer Klasse teilen dieselben Seeds. Die Stärke des Equipments bleibt auf dem Starterstand, je ein Heiltrank ist vorhanden.

| Begegnung | Normale Keule, Sieg / Flucht / Tod | Keule bis SHORT, Sieg / Flucht / Tod |
|---|---:|---:|
| L10 gegen Oger L11 | 29 / 29 / 2 | 29 / 29 / 2 |
| L12 gegen Eliteoger L9 | 35 / 25 / 0 | 35 / 25 / 0 |
| L22 gegen Schamane L19 und gepanzertes Tier L18 | 60 / 0 / 0 | 60 / 0 / 0 |

Auch paarweise kippt kein Ausgang. Im ersten Fall werden 32 bzw. 26 Tränke verbraucht, im zweiten jeweils 29. Der dritte Fall ohne Oger ist eine Negativkontrolle mit identischen Schlagstatistiken. Ich würde die Keulenreichweite als eigene Variante offenhalten. Für eine notwendige Korrektur des Mage fehlt hier ein Nachweis.

**Die Skillwahl verändert mehr.** Warrior mit Storm Step und Heavy Slash gewinnt in beiden Armen 9/10 gegen den gewöhnlichen Oger und 10/10 gegen die Elite. Ersetzt Cleave den schweren Schlag, bleiben 0/10 bzw. 1/10 Siege. Im Elitevergleich benötigt das erfolgreiche Set alle zehn Tränke und setzt 53-mal Heavy Slash ein. Das Anlaufen und der anschließende schwere Schlag ergänzen einander. Das kostet den Flächenplatz, der in R2 gegen Wölfe besonders wertvoll war.

Die Rogue-Sets mit Twin Fang verzeichnen je null Siege, neun Fluchten und einen Tod gegen den gewöhnlichen Oger. Der Wechsel von zwölf Siegen auf SHORT in R2 zu diesem Ergebnis auf MEDIUM warnt vor pauschalen Aussagen über den Doppelschnitt. Runde, Startseeds und Entfernung wechselten gemeinsam. Ein isolierter Entfernungseffekt ist damit offen.

Den gemischten Raum aus Hollow bewältigen frische Figuren mit allen sechs Sets. Beim Rogue spart Fan of Blades anstelle von Evasive Step zehn von zehn Tränken und senkt den Median von 6,5 auf fünf Runden. Die Gegenprobe ändert gegenüber der Kampffolge mehrere Bedingungen, darunter Vorbelastung und Sets. Sie spricht dafür, vor einer Abschwächung des gesamten Dungeons zuerst die Vorbereitung und die Auswahl der Techniken im Spiel zu prüfen.

## Technische Belege

Die F/E-Quelle würfelt nach der Schadensvarianz pro tatsächlich ausgeführtem, kritfähigem Schlag einen eigenen protokollierten W100 im Kampagnenstrom. Vorschau und Ablehnung verbrauchen keinen solchen Wurf. Ein tödlicher Erstschlag verhindert alle folgenden Treffer und Würfe dieser Aktion. Beim Vergleich mit älteren Varianten sind die Startseeds gepaart. Zusätzliche Würfe können spätere Ziehungen verschieben. Der historische, gesalzene Laborpfad bleibt für die alten Arme erhalten. `damagePreview` zeigt den sicheren Anteil, die Zahl der Schläge und den Erwartungsfaktor des regulären Krits. Dieser Faktor ist ein Schätzwert vor Rundung, Barrieren und vorzeitigem Abbruch.

Gezielter Aufruf ab `avereth-engine`

```sh
node --test tools/sim/fe/combat.test.mjs tools/sim/balance3/lab3.test.mjs tools/sim/balance2/rules.test.mjs tests/ui/stage_recipes.test.js
```

Zwölf F/E-Proben, zwölf frühere Kontrollen und sieben UI-Proben bestanden (31/31). Vor der Implementierung fehlten der W100 in Vorschauvergleich und Replay sowie der Nebenaktionsslot. Ein anfänglich falsch verkürzter Objektverweis im Test wurde auf die tatsächliche Instanz korrigiert. Die grünen Proben umfassen einen Trank plus Angriff über die HUD-Validierung mit genau einer Abbuchung, JSON-Reload, Ereignis-Fold und echte Änderung/Wiederherstellung der Vorgängernachricht über `reconcileRevisions` und `foldChat`. Weitere Grenzfälle betreffen den tödlichen ersten Schnitt, feindliche Hinterhalte, die 50-%-Schwelle, magischen Schutz, Mehrfachkills und die Ausrüstung. Seed 13 liefert mit dem schweren Hammer W100 = 4 und ×2,20 durch Quarry Bell, verglichen mit ×2,00 beim gewöhnlichen Hammer. Diese technische Ausrüstungsprobe prüft die Wirkung. Bezahlbarkeit und Erwerb benötigen den getrennten Laufbahnnachweis.

**R3, Sichtbarkeit.** Bei Seed 15 traf Piercing Thrust kritisch für 51 Schaden. Der alte Kampfbericht ließ das unerwähnt und die Bühne meldete fälschlich einen gewöhnlichen Treffer. Zwei vor der Korrektur rote Proben sichern jetzt die Anzeige. Angriffsoptionen zeigen die aktuelle eigene Chance und den Faktor, Bericht und Erzählkontext den Erfolg. Die Bühne trennt regulären Krit und Hinterhalt und zeigt weder Würfel noch interne Quelllisten. Heilung und Kostenerstattung erscheinen getrennt vom ursprünglich bezahlten Preis und ändern die Balken beim letzten Treffer genau einmal. Die Probe prüft den Datenpfad bis zum Bühnenablauf. Sie ist kein visueller Endgerätetest.
