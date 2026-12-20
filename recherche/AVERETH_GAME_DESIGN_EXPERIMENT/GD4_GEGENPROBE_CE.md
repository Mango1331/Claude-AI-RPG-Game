# GD4 · Gegenprobe zu Handwerk und Karawane

**C anpassen.** Den Anspruch auf das bestellte Stück sichern. Für die Auswahl des Musters fehlt noch ein überzeugender zweiter Anwendungsfall bei den physischen Waffen. **E getrennt erproben.** Die lokale Vergütung und die Wahl im Feld lassen sich unabhängig bewerten. Eine Jagd auf den nächsten Aushang wäre ein schlechter Ersatz für die gewonnene Freiheit.

Die Gegenprobe benutzt die A0-Engine .326 und die lokalen Szenenhilfen der Autoren. Eigene Versuchspläne, neue Seeds und zusätzliche Ablehnungsfälle. Damit sind die Stichproben erweitert. Fehler in gemeinsam benutzten Hilfen bleiben möglich. Keine Aussage über die Häufigkeit im freien Spiel oder den Spielspaß echter Nutzer.

## C · Hält der Handwerker sein Wort?

1. Wolf erlegen, Zahn abgeben und am selben Tresen ein neues verbindliches Angebot für den gleichen Artikel zum vollen Preis melden. Der echte Weltabgleich `applyWorld` schloss **6/6 offene Bestellungen** als neu bepreist. Das Material war weg. Ein zweiter Test mit dem ausdrücklichen Rohbefehl `offer.decline` schloss weitere 6/6. Für diesen Befehl ist kein normaler Bedienweg nachgewiesen.
2. Nach Rückmeldung an den Autor wird schon die Bestellung als angenommen gespeichert. Die Gegenprobe stellt die alte Situation durch Weglassen genau dieses Abschlussereignisses nach. Mit der Korrektur erhielten alle zwölf Fälle nach 24 Stunden das zugesagte Profil zum vereinbarten Preis, auch nach erneutem Laden. Kein zweiter Bezug. Jeweils Schwert, Köcher und Pfeile in F und E, Seed 410. Offen bleibt der dauerhafte Ausfall des Handwerkers.

**Wie viel bringt das Muster selbst?** Die ursprünglichen Keilerpaare ergeben gegen gleichwertige Regalqualität 275 statt 269 Siege aus 288. Alle sechs Unterschiede betreffen Schwerter, fünf davon dieselbe Situation auf L24. Zwei weitere Siege mit Dolch vergleichen `superior` mit `fine`. Zwölf wiederverwendete Seeds begründen keine allgemeine Überlegenheit der Werkstatt.

Deshalb im zweiten Test zweimal derselbe Zahn, gleiche Basiswerte, Qualität, Startressourcen und Würfelposition. Je Stil 48 Paare pro Gegnerstufe aus F (L6 gegen L9) und E (L18 gegen L21), jeweils zwölf Seeds 520–531 mit und ohne Hinterhalt. Alle 384 Einzelkämpfe gegen gewöhnliche Bären gewonnen. Gegen Elitebären ergeben sich folgende Siege.

| Stil | Erstes Muster | Zweites Muster |
|---|---:|---:|
| Schwert | Rampart 0/48 | First Blood 0/48 |
| Dolch | Rampart 6/48 | First Blood 3/48 |
| Kurzbogen | Rampart 17/48 | First Blood 15/48 |
| Stab | Ember Lance 35/48 | Scholar’s Stitch 35/48 |

Mit Bogen aus dem Hinterhalt liefert First Blood über 24 Elitepaare zusammen 70 zusätzliche Schadenpunkte beim Einstieg. Bei Seed 522 in F stehen 65 gegen 62 Schaden. Trotzdem stirbt der Schütze mit First Blood, mit Rampart bleiben 26 HP. Auch bei gewöhnlichen Bären verkürzt First Blood keinen gemeinsamen Sieg. Der Stab bietet den besseren Tausch. Scholar’s Stitch spart über 48 Elitepaare insgesamt 173 MP, kostet in F 35 und in E 70 Gold mehr. Die starre Angriffsfolge ohne Distanzwechsel begünstigt längeren Kontakt. Vor einer Empfehlung für First Blood gezielt einen Kampf mit Wechsel zwischen mehreren Zielen oder dauerhaftem Abstand prüfen.

## E · Wie oft habe ich tatsächlich zwei Wege?

Gegenprobe zu [GD3 E](GD3_GILDE.md). Alle Seeds 101–165 in Alderwatch, Warrior, echte Anmeldung und Brettlesung. Proven und L17 wie im Hauptversuch gesetzt. Bei Angebot sofort einkaufen und liefern. Bis zu sieben weitere Morgen prüfen, aus derselben gespeicherten Abgabe jede verfügbare Lösung spielen.

| Rang | Startbretter | Lieferung | Folge | Nur Räumen | Räumen oder Führen |
|---|---:|---:|---:|---:|---:|
| F · L1 | 65 | 7 | 5 | 0 | 5 |
| E · L17 | 65 | 14 | 11 | 6 | 5 |

Die eigentliche Wahl erscheint in **10/130 Startverläufen**. Allein bis zur Veröffentlichung kosten diese zehn Fälle zwei bis vierzehn weitere Eingaben für Warten und Lesen. Im E-Fall 111 gibt es nach 8.545 Minuten nur die Räumung. Die Familie sollte keine sichere Fortsetzung versprechen.

Bei allen zehn Wahlfällen bringt Führen den gleichen Ertrag zehn Minuten früher. Die Blockade bleibt aktiv. Wer zusätzlich räumt, erhält ebenfalls nur eine Zahlung. Die Wahl ist korrekt gebucht. Der konkrete Nutzen der freien Straße im späteren Spiel bleibt offen. Der gewöhnliche Zieltext enthält in **0/10** Fällen ein ausdrückliches „oder“. Die ergänzte Kurzzeile aus den Vertragsbedingungen weist in allen zehn Fällen beide Wege und die einmalige Zahlung aus. Das ist eine Leseprobe ohne Änderung der Oberfläche.

## Reproduktion

[Prüfskripte und Messdateien](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/avereth-game-design-codex/avereth-engine/tools/gd/bench/audit_ce) im Experiment. Node 24.22.1, ab `avereth-engine`. Die Auswertung liest auch `../craft/paired.csv`. Index 0 bezeichnet das erste, 1 das zweite Muster.

```bash
unset OPENROUTER_API_KEY AVERETH_LLM_KEY AVERETH_LIVE_API_KEY
cd tools/gd/bench/audit_ce
node orders.mjs > orders.json
node bear.mjs > bear.csv
node guild.mjs > guild.json
node review.mjs > review.json
```
