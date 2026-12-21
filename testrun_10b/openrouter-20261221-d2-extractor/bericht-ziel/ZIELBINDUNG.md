# Zielbindung bei widersprüchlichen Sichtungen

**Cliff M25 hält vor der Bewegung an.** Auf D `8160e384` griff die Figur das geschonte Tier an. Auf dem isolierten Versuchsstand `69c1fdb4ea79acc72f1bfef422e66b57c50c5ea2` löst dieselbe gespeicherte Planantwort eine lokale Rückfrage aus. Keine Bewegung, kein Angriff, kein Gegenbiss, keine Kosten, kein Wurf. Nach dem Speichern und erneuten Laden bleibt der Zustand gleich.

## Versuch mit den Originaldaten

[Nachspiel](natter.mjs) · [D](vorher.jsonl) · [Versuchsstand](nachher.jsonl) · [Testlog](tests.log)

Grundlage sind die Cliff-Rohdaten aus `testrun_10b/openrouter-20261221-narrator-lore/kampagnen/Cliff`. Das Skript faltet M0–23, öffnet M24 auf einer Kopie als ausstehende Übernahme und liest den archivierten Extractor-Text aus Receipt `/42/3`. Auf beiden Ständen stimmen die neu erzeugten Extractor-Nachrichten, das Parsergebnis und die Ereignisse der unveränderten M24 mit dem Archiv überein. Für M25 erhält die Engine die tatsächliche Spielereingabe und die Planantwort aus `/43/1`. Unter D stimmen auch die Planner-Nachrichten und M25-Ereignisse mit den Originalen überein. Beim Versuch erhält der Planer zusätzlich den Hinweis auf die konkrete abgelehnte Sichtung. Die alte, fehlerhafte Modellantwort wird absichtlich wieder eingespielt. Damit lässt sich die technische Sicherung unabhängig von der Qualität der Planung prüfen.

| M24 und Plan für M25 | D | Versuch |
|---|---|---|
| Original mit `more:null`, Plan nennt A | A von 44 auf 9 HP, Alaric von 74 auf 58 HP und von 97 auf 89 STA. Würfelzähler 12 → 14 | `CLARIFY`, 0 Events. 74 HP, 97 STA, Würfelzähler 12 |
| Original, synthetische Planalternative `unlisted` ohne Annäherung | Ein Zug gebucht. Angriff außer Reichweite, kein Schaden | `CLARIFY`, 0 Events |
| Nur `more:true` gesetzt, alte falsche Planantwort | B erscheint eigenständig, Angriff trifft A trotzdem. A verbleiben 3 HP | `CLARIFY`, 0 Events. A und B bleiben unaufmerksam |
| `more:true`, Plan nennt jetzt B | Tatsächlicher Angriff auf B | Tatsächlicher Angriff auf B, A bleibt unaufmerksam |

A ist `mon.crscree_adder_1`, B ist `mon.moneast_shelf_adder`. Die letzten drei Zeilen sind kontrollierte Gegenproben. Sie belegen keine neu gespielten Züge und keine Verbesserung des Modellverhaltens. Der spätere zweite Schlag mit 420 XP wurde nicht nachgespielt. Das Skript überprüft jeden Zustand mit `validateState` und vergleicht pro M25 den Zustand mit dem Fold eines JSON-Roundtrips.

## Was geändert wurde

- Die Engine lässt bei `group_unclear` die Identität offen. Eine neue Bezeichnung und `stronger:true` belegen für sich allein keinen Zuwachs. Die Gegenprobe mit `more:true` zeigt den vorhandenen Weg zu einer zweiten ID, eigenem Profil, Position und Fakt. Den bisherigen Schutz gegen verdoppelte Gruppen habe ich beibehalten. Die ursprüngliche Fadenauflösung bei M24 bleibt bestehen.
- Bei einer abgelehnten lokalen Sichtung erscheint der Konflikt direkt auf der Zugkarte und im Systempanel. Eine reine Gruppenaktion oder ein verborgener Akteur löst den Hinweis nicht aus. Der Planer erhält bis zu vier ungeklärte Sichtungen aus den letzten Ablehnungen als `ENGINE FACTS`, jeweils mit höchstens 180 Zeichen Beschreibung. Das Antwortschema bleibt unverändert.
- Vor der Ausführung blockiert ein Konflikt mit einer gerade abgelehnten Sichtung die Ersetzung durch einen gleichartigen Akteur. Das gilt auch beim Rückgriff auf ein unbekanntes Ziel und beim impliziten Angriff ohne Ziel. Die vorhandene Klärung bucht keinen Zug. Ein gleichzeitig erbetener Helfer trifft bis zur Klärung keine Entscheidung. Die bewusst bestätigte HUD-Auswahl samt den bisherigen Prüfungen bleibt nutzbar.
- Sind mehrere gleichartige Kreaturen tatsächlich vorhanden, kann ein Merkmal aus dem Angriffszitat, das nur bei einer anderen sichtbaren Kreatur gespeichert ist, die Rückfrage auslösen. Es erfolgt keine automatische Umleitung auf das andere Tier. Im Originalzitat und dem alternativen Zustand mit B ist das der Unterschied zwischen „striped“ und „stripe“. Keine benannte Tierart, Größe oder Schonungsformulierung ist als Fallregel hinterlegt.

**Grenzen.** Der Schutz aus Ablehnungen gilt für die letzte Weltübernahme im gefalteten Zustand. Eine Rückfrage hebt ihn nicht auf, ein neuer regulärer Zug ersetzt diesen Kontext. Vollständig ausgelassene Akteure ohne passende Ablehnung erkennt diese Prüfung nicht. Der zusätzliche Merkmalsvergleich bei zwei bekannten Tieren ist eine Heuristik für einzelne Ziele. Er verwendet die vorhandenen Schlüsselwörter ab fünf Zeichen und einfache Wortendungen. Umschreibungen können ihm entgehen, bei gemeinsamen Beschreibungen mehrerer Tiere kann eine unnötige Rückfrage entstehen. Eine vollständige semantische Prüfung jeder Schonungsabsicht wäre damit nicht belegt.

## Prüfungen und Wiederholung

Auf `69c1fdb4` bestanden **323/323** gezielte Tests in 42 Dateien. Der darin enthaltene Einzeltestlauf `arch4_unlisted.test.js` bestand separat 22/22. Fünf neue Tests prüfen Ablehnung, Klärung und Save-Fold, zwei echte IDs, Hilfe vor Angriff, ausdrückliche HUD-Wahl, verborgene und unabhängige Ziele. Der HUD-Nachweis nutzt das Zugkartenmodell und den typisierten Hostpfad. Kein Provider, kein ST, kein Release, keine Kosten.

Das Skript wird je Stand mit dem passenden Verzeichnis `avereth-engine` ausgeführt. `--baseline` ist nur für D. Die Aufrufe verwenden ausschließlich lokale Daten.

```bash
node natter.mjs --engine /pfad/zu/D/avereth-engine --root /pfad/zu/openrouter-20261221-narrator-lore --baseline
node natter.mjs --engine /pfad/zu/69c1fdb4/avereth-engine --root /pfad/zu/openrouter-20261221-narrator-lore
```
