# GD4 · Wann lohnen sich Konter und Spezialisierung?

**Urteil.** V1 des Kampfs und die weite PP-Grenze verwerfen. Für V2 lohnt sich ein kleiner Lesbarkeitstest mit beiden Tierarten. Im Fortschritt haben die Erklärung der Klassenwahl und eine freiwillige Übung Vorrang. Den gewöhnlichen Rangschritt sichtbar wählbar lassen. Ein magischer Gegner kann den Wert des angebotenen Schutzes völlig verändern.

Die Gegenprüfung auf [A0 .326 mit GD3 bis 255347b1](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/255347b1747b3424549a9c1eba6034d725228aab/avereth-engine/tools/gd/bench) zählt die Einzelwerte neu und ergänzt Gegenfälle. Sie nutzt dieselbe Engine, die Aktionsauswahl von A und die Aufbauten von D. Die Auswertung und die zusätzlichen Situationen sind eigenständig. [Skripte und gleichnamige JSON-Belege](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/avereth-game-design-codex/avereth-engine/tools/gd/bench/audit_ad) enthalten die Seeds. Keine menschliche Spielprobe.

## A · Ein Konter verändert nur manche Duelle

- `a.mjs` bestätigt aus [768 Starts](GD3_KAMPF.md) alle zehn Siegsummen. Für den ersten und letzten Seed jeder der 48 Zellen wurden fünf Varianten getrennt vor der Initiative gestartet. Alle **480** Endstände stimmen in den neun gespeicherten Feldern überein. Die Kontrolle prüft das tatsächliche Trefferband und die Linie zu Beginn der Gegneraktion.
- Unter den 640 Starts mit beiden Antworten wechselt der Sieger zwischen sicherem Zug und Konter dreimal in A0 und 32-mal in V2. Diese 32 Wechsel verteilen sich auf **neun von 48 Zellen**. Nur in drei Zellen gewinnt je nach Seed einmal die eine, einmal die andere Antwort exklusiv. Das begrenzt die Aussage über situatives Entscheiden. Ohne Züge mit unterschiedlichen Erträgen und Kosten zu beachten, bliebe etwa die Wahl des Bogenschützen unsichtbar.
- Je ein frischer Seed pro Zelle, zweimal mit gleichem Startzustand außer der Distanz, ergibt 96 Starts × vier Varianten. Bei Kontakt gewinnt der reguläre Zug 42/48 in A0 und 43/48 in V2, auf LONG 42/48 und 44/48. Nur je 40 erlauben den Konter in der geprüften Auswahl. Andere Startdistanzen allein schließen die Lücke der Eber-Kits nicht.
- `twin.mjs` trennt beim Bären den Kritanteil von der Kraft. **Beide Schläge** von Twin Fang profitieren im selben Angriff, etwa in Seed 12200 mit je 29 statt 19 Prozent. Der Gegenarm begrenzt die Chance nur in dieser Phase auf den ursprünglichen Spielerwert oberhalb beider Gegnerchancen. Beide behalten +25 % Kraft. Unter 64 Paaren verändert der Kritbonus 13-mal die Zahl kritischer Treffer und verbessert sechsmal die Rest-HP. Beide Arme gewinnen dieselben 40 Duelle. Das Ergebnis gilt für den Dolch in diesen vier Bärenzellen.

## D · Lücken bei der Richtungswahl und ein magischer Gegenfall

`d.mjs` prüft sechs zusätzliche Aufstiege mit anschließender Wahl, Aufschub und Neuladen. Im ersten Entwurf fehlte nach dem letzten schwachen Gegner sogar die ganze E-Wahl für eine Figur mit VIT 5. Außerdem verlor Thunderstone wegen seines physischen Schadens trotz Arcane und MATK die Anerkennung. Die geprüfte Fassung trennt Trainingspotenzial von tatsächlicher Anwendung, bietet allgemeine Ausdauer auch bei VIT 5 und erkennt zwei belegte Thunderstone-Kämpfe. **Restfall** ist ein rein auf INT gesetzter Rogue ohne einschlägige Belege nach dem schwachen Abschlusskampf. Er erhält nur Enduring und kann aufschieben. Die Zusage von immer zwei echten Richtungen wäre zu weitgehend.

Die Vorfassung der [Auswertung von D](GD3_ENTWICKLUNG.md) überschrieb E1/E2 durch die Startdistanz MEDIUM. Nach Trennung in `bracket` und `band` stimmen Siege und mittlere HP in 80 Gruppen zu je acht Läufen. Von 80 Entwicklungswegen ändern 64 die Technik. Dort tritt jeweils eine speziellere F-Technik gegen den E-Rangschritt an. Mit bevorzugtem Einsatz gewinnen die persönlichen Alternativen in 80 Paaren gegen den Elitebären elf Duelle zusätzlich auf L15, zwölf auf L26, ohne Gegenverlust. Bei der auf Angriffskraft gerichteten Taktik kommt die abweichende persönliche Technik auf beiden Stufen je 16-mal gar nicht zum Einsatz.

**Gegenprobe mit Magie.** Nach einem getrennten Versuch mit Seed 9950 spielt `mage.mjs` 16 weitere Figuren vom L13-Aufbau über vier Eber, die E-Klasse und echte Praxis bis zu zwei getrennten L15-Duellen auf SHORT. Gegen Elitegeist und Eliteschamanen gewinnen Ascendant und Guarded Thunderstone je 32/32. Der Rangschritt kostet in allen 32 Paaren weniger MP. Beim Geist bleiben Rest-HP und Züge immer identisch, beim Schamanen ist der Rangschritt dreimal schneller. Zusätzliche physische Verteidigung hilft gegen diese Magie nicht. Eine Vorschau sollte Kosten, Schadensart und die geschützte Verteidigung nennen.

## Laufbahn und Originalfall

`career.mjs` bestätigt aus den [63 Verläufen](GD3_LAUFBAHN.md) Eingaben, Uhr, XP, Technik-PP, P-Stufen und Abschlüsse. Die 55 Kämpfe ohne weitere PP der drei A0-Spezialisten lagen sämtlich schon auf P5. Von 19 erfolgreichen Paaren mit der Praxisregel enthalten 14 eine echte Übung. In sechs davon steigt die P-Stufe gegenüber der Basis. Drei Vergleiche mit weiter Grenze haben im Flussgebiet eine abweichende Folge von Spieler- und Gegnerstufen. Gleicher Start garantiert keinen identischen weiteren Jagdverlauf.

Der archivierte Rogue-Tod auf Seed 32614 wiederholt sich in allen drei Armen. Neun weitere Laufbahnen über drei neue Seeds erreichen E. Der Rogue am Fluss auf 83219 braucht in Basis, Praxis und weiter Variante 120, 122 und 119 Eingaben. Seine zweite Technik erhält 18, 54 und 216 PP und endet auf P1, P2 und P5. Die beiden anderen neuen Figuren behalten ihre jeweilige P-Stufe über alle drei Varianten. PULSE war geschlossen. Diese Probe trägt keine allgemeine Sicherheitsprognose.

`u37.mjs` kombiniert die beiden Übungen ausgehend vom [Originalstand U37](../../testrun_10b/user-20261218-221805-315/REVIEW.md) nach Eintrag 181. Vier Kombinationen aus Trainingsreihenfolge und Angebotsvariante führen nach neun Stunden Praxis über fünf Spieltage zu beiden Angeboten an Tag 7 und 8. Insgesamt vergehen 5.820 Minuten, darunter 5.280 Minuten ungestörte Ruhe. Beide Annahmereihenfolgen überstehen den Replay. Gleich langes bloßes Rasten gibt weder PP noch Angebote. A0 und D führen in dieser Lage jeweils zu Ascendant Razor Cut und Ascendant Long Lunge. Der Nutzen der bestehenden Praxis ist damit belegt. Der Mehrwert einer persönlichen Alternative bleibt hier offen.

## Reproduktion

Mit Node 24.22.1 im Experimentbaum unter `avereth-engine/`, zusätzlich den ausgecheckten Hauptzweig als `MAIN` angeben. Die Skripte schreiben ausschließlich eigene Prüfdaten.

```bash
unset OPENROUTER_API_KEY AVERETH_LLM_KEY AVERETH_LIVE_API_KEY
for p in a twin d mage career; do node "tools/gd/bench/audit_ad/$p.mjs" || exit 1; done
node tools/gd/bench/audit_ad/u37.mjs "$MAIN/testrun_10b/user-20261218-221805-315/continuation-01/events.original.json.gz"
```
