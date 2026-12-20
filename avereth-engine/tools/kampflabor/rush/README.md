# GD5 · Lohnt sich die Antwort auf den Anlauf?

**Eine feste Routine gewinnt hier alle 288 Duelle gegen den angekündigten Anlauf.** Sie greift an und nutzt jede freie Nebenaktion für Guard mit dem Schild oder einen Rückschritt mit Bogen und Buch. Sie liest keine Warnung. Gegen denselben Keiler ohne das Manöver gewinnt sie 240/288. Alle 48 Unterschiede entfallen auf das Runenbuch. Beim langsamen Magier kostet der Anlauf den Keiler den direkten Sprint in den Nahkontakt. Die Probe belegt einen Vorteil für die Routine in diesen Duellen. Über Gruppen oder die Häufigkeit im natürlichen Spiel sagt sie wenig.

[Versuch](run.mjs) · [120 Ergebniszeilen](results.csv) · [Mechanik](../../../src/combat.js#L1432-L1459) · [GD5-Ausgangstest](../../../tests/v4/gd5_rush.test.js)

Im Ordner `avereth-engine` ausführen. Die zweite Zeile zeigt die fünf vollständigen Verläufe eines Beispiels.

```sh
node tools/kampflabor/rush/run.mjs
node tools/kampflabor/rush/run.mjs --example
```

## Aufbau

2.880 Kämpfe mit der Engine ab einem offenen Kontakt in MEDIUM. Elitekeiler L11 mit regulärer Initiative und der GD5-Zuweisung `tactic: 'rush'` vor dem Kampfaufbau. Kein gesetzter Warnzustand, keine zusätzlichen Laborregeln. Das Revier und der Weg zur Begegnung sind ausgelassen. Drei Startausrüstungen mit Heavy Slash, Flame Lance oder Power Shot als Hauptangriff, bevorzugte Attribute gleich gewichtet. Je L8 und L10, volle oder abgerundet halbe HP bei sonst vollen Vorräten, Seeds 1–24 pro Zelle. Jeder Start endet mit einer Niederlage des Helden oder des Tieres.

| Siege von je 288 | Keiler ohne Anlauf | Anlauf, Routine | Hinein | Bleiben | Zurück |
|---|---:|---:|---:|---:|---:|
| Angriff, bei Bedarf heran (`press`) | 170 | 179 | 270 | 163 | 261 |
| Angriff und möglichst Guard oder Rückschritt (`minor`) | 240 | 288 | 284 | 193 | 287 |

- `plain` und `auto` spielen die jeweilige Routine ab Beginn, ohne die Warnung auszuwerten. Nur `plain` entfernt das Manöver beim Gegner.
- Die drei Antwortspalten beginnen je Seed identisch. Der schnelle Bogenschütze eröffnet mit einem Schuss ohne Schritt. Bei Schild und Buch handelt das Tier zuerst. Nach der Warnung geht der Held heran und greift an (`close`), bleibt stehen (`stay`) oder weicht zurück (`back`). Wer stehen bleibt, nutzt Guard oder den Fernangriff. Wer zurückweicht, schießt oder zaubert zuvor, der Schildträger hat dafür keine Reichweite. Erst danach gilt die Folgeroutine der Zeile. Deshalb misst der Vergleich mit `auto` beim Bogen auch den Einfluss der Eröffnung.
- `HPafter` misst unmittelbar nach der Antwort bis zur nächsten Eingabe oder zum Kampfende. End-HP, verbrauchte STA, MP, Pfeile und eigene Züge mitteln alle Starts einschließlich Niederlagen. Die letzten vier Spalten zählen paarweise bessere und schlechtere Ergebnisse gegen `close`. Gleiche Seeds fixieren den Start. Eine andere Angriffsreihenfolge kann spätere Würfe verschieben.

## Wo die Wahl zählt

**Bogen L8, 57 von 115 HP, Seed 4.** Der erste Pfeil lässt dem Keiler 155 von 215 HP. Er senkt den Kopf und kommt auf SHORT. Nach dem zweiten Treffer bleiben ihm 93 HP. Im Stehen nimmt der Held jetzt 42 Schaden und fällt beim nächsten Gegenangriff. Geht er stattdessen vor dem zweiten Schuss hinein, stoppt der Anlauf. Ein späterer Rückschritt reicht aus dem Kontakt nur bis SHORT. Der Keiler erreicht ihn noch für 38 Schaden. Sieg mit 19 HP. Schießt der Held und geht sofort zurück, läuft der Keiler zu kurz. Nach dem dritten Schuss und dem nächsten Rückschritt braucht das Tier seinen ganzen Zug für den Sprint. Der vierte Pfeil entscheidet. Sieg mit 57 HP.

Das ist ein Unterschied **über zwei Züge**. Ohne weitere freiwillige Schritte liefern Hineingehen und Zurückweichen bei beiden Fernstilen in allen 192 Paaren dieselben Siege, End-HP, Kosten und Zugzahlen. Mit weiteren Schritten bleiben dem L8-Bogen im Beispiel über 24 Seeds im Mittel 57 statt 18,29 HP bei jeweils vier Pfeilen und 48 STA.

Beim L8-Schild mit 105 von 210 HP gelingt nach dem Hineingehen und anschließendem reinen Angriff der Sieg 10/24-mal, nach Guard 3/24-mal, nach Rückzug 2/24-mal. Mit weiterem Guard steigt das auf 24, 24 und 23 Siege. Der sofortige Schritt mit Schlag endet im Mittel bei 49 HP und 65,88 verbrauchten STA. Der erste Guard endet bei 15,13 HP und 83,13 STA.

**Entscheidung für den nächsten Test.** Die Warnung erklärt eine echte Bewegungsfolge. Der Keiler allein fordert selten ein Umdenken, wenn jeder freie Rückschritt oder Guard ohnehin opportun ist. Ein weiterer Gegner, ein Schutzauftrag oder ein ortsgebundenes Ziel könnte dem Rückschritt einen sichtbaren Preis geben. Vor einer Ausweitung erst gegen dieselbe blinde Routine prüfen.
