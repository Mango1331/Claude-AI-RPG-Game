# Wann lohnt es sich, beide Schwärme anzuschlagen?

**Nur die Variante mit einem zweiten Stich über halben HP verdient eine persönliche Spielprobe.** Zwei starke Einzeltreffer können dem Magier genug Zeit für eine abschließende Welle kaufen. Ein Dolchkämpfer steht vor derselben Wahl und fährt meist besser, wenn er sofort beide trifft. Der Mehrwert hängt daran, ob die erste Wunde die Antwort des Schwarms wirklich verändert.

## Der dritte Zug fehlt

L10, Common, zwei Eliteschwärme in SHORT, Seed 97207. Der Waybinder beginnt mit 215 HP. Nach der Initiative hat er noch 134. Die Schwärme haben je 117 HP. Der [Regelhinweis](trait.mjs) lautet „Zwei Stiche · bei 58 HP oder weniger nur einer“.

| Zug | Sofort Arcane Wave | Erst je eine Flame Lance |
|---|---|---|
| 1 | Beide angeschlagen, 71 und 70 HP. Noch vier Stiche. Dem Magier bleiben 37 HP. | Der erste Schwarm sinkt auf 37 HP. Nur drei Stiche, dem Magier bleiben 77 HP. |
| 2 | Beide unter der Schwelle, 25 und 28 HP. Die zwei verbliebenen Stiche töten den Magier. | Die zweite Lanze senkt den anderen Schwarm auf 43 HP. Zwei Stiche, noch 39 eigene HP. |
| 3 | Kein Zug mehr. | Arcane Wave beseitigt beide. Sieg mit 39 HP und 46 ausgegebenen MP. |

Gegenprobe mit Dolch, Seed 97200, dieselbe Lage. Der erste Guarded Cut lässt einem Schwarm 62 HP, der zweite dem anderen 65. Beide Schwärme behalten ihren zweiten Stich. Der Rogue stirbt in Runde drei. Dreimal Fan of Blades reicht zum Sieg mit 36 HP. Eine Vorschau sollte zeigen, ob der gewählte Angriff das Ziel voraussichtlich unter die Schwelle bringt.

## Von der Idee zur Gegenprobe

[Wesnoth als Anregung](../QUELLEN.md) · [Gegenreview zu Labor I](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0284681df53ecf9e6f835315a79af66b1a190b90/recherche/AVERETH_KAMPFLABOR/GPT_GEGENREVIEW.md) · [Versuchsaufbau](swarm.mjs) · [Hauptreihe](results.csv)

Jeder Schwarm ist ein vorhandenes Arthropodenprofil mit einem HP-Vorrat, einer Initiative und einer natürlichen Nahattacke. In GD5 erfolgt ein Stich. Der Kontrollgegner `double` hat zwei. In `half` fällt der zweite bei höchstens 50 % Rest-HP weg, in der abgemilderten Variante `fray` schon bei höchstens 70 %. Die Wunde wirkt sofort. Pro Stich entscheidet dieselbe Engine über Abwehr, Varianz und kritische Treffer. Es gibt höchstens einen Schritt, nach einem tödlichen ersten Treffer keinen zweiten Stich und keinen Zielwechsel. Zu große Distanz, Sprint und fremde Kreaturen bleiben beim normalen Verhalten. Die Auswahl der Population ist hier gesetzt. Der Kern liest nur das Merkmal der beteiligten Kreatur.

**23.040 einzelne Kämpfe.** Je 32 Seeds 96100–96131, vier Regeln, fünf Routinen, je drei [Common-Builds](../../profiles.mjs) auf L10 und L18, sechs Aufstellungen. Gegner haben die jeweils gleiche Stufe. Die zwei Eliten beginnen zusammen in SHORT (`knot`), beidseits in SHORT (`jaws`) oder in Kontakt und LONG (`road`). Drei normale Schwärme stehen zusammen in MEDIUM (`brood`) oder nacheinander in Kontakt, SHORT und LONG (`train`). In `caster` steht ein normaler Goblinschamane hinter einer Elite, SHORT und MEDIUM. Die beidseitige Stellung verschiebt nur den zweiten Gegner auf der Linie. Ein Flächeneffekt im selben Band kann auch Gegner auf verschiedenen Seiten treffen.

| Siege pro 1.152 Starts | Fokus | Verteilen | Fläche | Fläche mit Schritt | Grundangriff |
|---|---:|---:|---:|---:|---:|
| GD5 | 1.014 | 1.008 | 1.073 | 1.088 | 947 |
| Zwei Stiche bis zum Tod | 644 | 496 | 700 | 845 | 228 |
| Zweiter Stich über 50 % | 828 | 787 | 1.037 | 1.067 | 245 |
| Zweiter Stich über 70 % | 920 | 956 | 1.071 | 1.086 | 326 |

- **Fokus** nimmt das erreichbare Ziel mit den wenigsten HP. **Verteilen** bevorzugt zunächst unverwundete Ziele. Flame Lance, Guarded Cut oder der einfache Schwertangriff, bei Bedarf Grundangriff. Der Warrior ergänzt Guard, wenn die Nebenaktion frei und bezahlbar ist.
- **Fläche** nimmt ab zwei legalen Treffern die größte erreichbare Gruppe mit Arcane Wave, Fan of Blades oder Cleave, sonst Fokus. **Schritt** hängt nach Möglichkeit Zurückweichen an, beim Warrior konkurriert das mit Guard. **Grundangriff** spart sämtliche Skillkosten und nimmt das schwächste erreichbare Ziel.
- **Begrenzte Aussage.** Die Profile starten voll ausgeruht. Keine Flucht, keine Tränke, kein Heilungs- oder Ausrüstungswechsel. Die E-Entwicklung stammt aus der synthetischen Einrichtung des ersten Labors. Ein Sieg verlangt alle Gegner besiegt und den Helden am Leben. Die Engine beendet jeden Start mit Sieg oder Tod. Gleiche Seeds fixieren den Anfang. Sobald ein Stich entfällt, kann der nächste Wurf einer anderen Figur gehören. Einzelne Siege trotz stärkerer Gegner sind deshalb kein Beweis für einen Vorteil durch mehr Schaden.

**Verwerfen.** Durchgehend zwei Stiche bestrafen das Verteilen, ohne es belohnen zu können. Die 70-%-Schwelle schafft gegenüber Fokus 47 exklusive Siege beim Verteilen und elf entgegengesetzte Fälle. Doch Fläche mit Schritt schlägt Fokus in 166 Paaren ohne Gegenverlust. Schon GD5 begünstigt Fläche mit Schritt, 74 exklusive Siege ohne Gegenverlust. Die zusätzliche Regel verstärkt hier eine bestehende Routine. Bei 50 % treten gegenüber Fokus noch 13 Gegenverluste neben 252 exklusiven Siegen auf. Auch dort bleibt die Flächenroutine sehr stark. Die einfache Sparroutine bricht in allen neuen Varianten ein.

## Nachprobe auf frischen Seeds

Geht die frühe Flächenroutine zu viel Risiko ein? In [9.216 weiteren Kämpfen](finish.csv) mit Seeds 97200–97231 vergleichen wir `focus`, `area`, `step` und `finish` bei `knot`, `road` und `train` unter denselben vier Regeln. `finish` verteilt Einzeltreffer und wählt erst dann eine Fläche, wenn alle übrigen Gegner verwundet sind und mindestens zwei getroffen werden. Die Figur kennt weder künftige Würfel noch eine Siegprognose.

| Zwei Eliten zusammen, 50 %, je 32 | Sofort Fläche | Mit Schritt | Fläche zuletzt |
|---|---:|---:|---:|
| Mage L10 | 27 | 27 | 32 |
| Rogue L10 | 32 | 32 | 6 |
| Mage L18 | 32 | 32 | 32 |
| Rogue L18 | 32 | 32 | 16 |

Beim Mage L18 kauft der späte Flächentreffer im Mittel 64,06 statt 28,22 Rest-HP für 43,19 statt 39 MP, je drei eigene Züge. Beim L10-Warrior gewinnen alle drei Flächenfolgen. Der Schritt kostet ihn häufig Guard. Mit Schritt bleiben ihm im Mittel 101,13 HP für 44,06 STA. Mit Guard sind es 187,91 HP für 75,31 STA. Über alle 576 Starts der 50-%-Nachprobe gewinnt `finish` nur neunmal exklusiv gegenüber sofortiger Fläche und verliert 46-mal exklusiv. **Die Reihenfolge hängt vom Build ab.** Gegen zwei nahe Eliten ist sie für den Magier eine Option. Eine universelle Angriffsfolge lässt sich daraus nicht ableiten.

**Produktfrage.** Auf einer angekündigten Fährte mit erkennbarer Dichte testen, ob Spieler das Umschlagen der Schlagzahl vor dem eigenen Angriff verstehen. Besonders wichtig sind Builds ohne Flächenangriff, knappe Vorräte und die Reichweite vor dem zweiten Schwarm. Für die spätere Integration sollte das natürliche Angriffsprofil die Schlagzahl direkt führen. Ein Merkmal, ein HP-Abgleich, eine Anzeige und ein Protokolleintrag genügen im Labor. Noch offen sind mehrfach auslösende Passiven, Persistenz desselben Schwarms nach Rückzug, Abnahme der Angriffsanimation und das Verhältnis von Gefahrenstufe zu Beute. Als spätere Schlachtfeldprobe könnte ein Schwarm mehrere kleine Gegner in einem Zug darstellen. D/C erfordert eigene Gegenproben.

## Reproduktion

Node 24.22.1 in diesem Ordner, ohne Provider. Die beiden CSV-Dateien enthalten je Zeile Summen über 32 Starts. `onlyVs…` und `lostVs…` zählen Siege, die nur dieser Ablauf bzw. nur die genannte Kontrolle erringt. Focus und Area vergleichen Taktiken unter gleicher Regel, GD5 und Double Regeln bei gleicher Taktik. `round` ist die letzte protokollierte Runde, `turns` die Zahl der Eingaben. `second` zählt tatsächlich eingetretene zweite Stiche und `thin` Angriffe mit verringerter Schlagzahl. Der SHA-256-Wert umfasst die kompakten Ergebnisobjekte in Seedreihenfolge, je ein JSON-Objekt mit Zeilenumbruch. Die Einzelansicht gibt auch die nachträglich entwickelte Reihenfolge aus. In der Nachprobe zählen nur die angegebenen frischen Seeds und vier Routinen.

```sh
node --test swarm.test.mjs
node run.mjs | cmp - results.csv
node run.mjs finish | cmp - finish.csv
node run.mjs 10 book knot 97207
node run.mjs 10 fan knot 97200
```
