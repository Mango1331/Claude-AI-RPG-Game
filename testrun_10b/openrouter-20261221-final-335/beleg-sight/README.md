# GPT-D2-03 · Heimlichkeit und Wahrnehmung

Geprüfter Teilcommit `4a06d1293c187e944430cc9e34c0254371130f6a` auf `1e330921` (D2 + H). Keine Änderung an Formel, Balance oder Modellaufrufen. Stand vor Zusammenführung.

## Befund und Änderung

Auch bei einer ausgekundschafteten Garnison meldete die alte Regie die Entdeckung als offen. Erst nach der Erzählung überschrieben die endgültigen Wahrnehmungsereignisse zuvor übernommene Angaben. Wren sah dadurch einen schlafenden Gegner im Text und einen aufmerksamen Anführer auf der Bühne.

Der Befehl nutzt für bekannte Beobachter die vorhandenen Ankunftsereignisse, bestätigte Dungeon-Bewohner und dieselbe Heimlichkeitsprobe wie die Weltübernahme. Der Blick auf den nächsten W100 bewegt weder Figuren noch Zufallszähler. Erst am erreichten Ort beansprucht die Engine den Wurf, bei bekannten Beobachtern vor eventuellen weiteren Profilwürfen. Die vollständige tatsächliche Besetzung einschließlich nachträglich erzeugter Gegner bestimmt das Endergebnis. Ein stärkerer neu hinzugekommener Beobachter oder eine geänderte Reichweite kann die vorläufige Aussage ändern. Für unbekannte Besetzungen endet der Erzählauftrag vor der Reaktion. Eine bloße Platzreservierung im Dungeon genügt nicht für eine Entdeckung.

Widersprechende Wahrnehmungsvorschläge überschreiben keine laufende oder bereits gebuchte Probe. Ungeklärte Wege eröffnen über eine Angriffsmeldung keinen Kampf. Ein Gegner, der Alaric nach einer bereits gebuchten Bandbewegung entdeckt hat, kann noch im selben Zug angreifen. Die Karte unter der Erzählung und der Systemhinweis nennen den sichtbaren Beobachter. Verdeckte Namen bleiben verborgen.

## Gezielte Nachweise

| Archiv | Neue Regie vor der Antwort | Übernahme, Anzeige und Reload |
|---|---|---|
| WrenRRR M53/54, Receipt WrenRR 19 | Boss Plumb entdeckt Alaric. Goblin Raider A und Goblin Shaman A sind misstrauisch. | 96 bei 77,27 %, RNG 18 → 19. Drei statt sechs Awareness-Ereignisse. Karte „Boss Plumb spotted you“. Abbruch vor dem Ziel lässt den Zähler auf 18 und bucht keine Probe. |
| Cairn M27/28, Receipt 53 | Der neue Dungeonabschnitt hat noch keinen materialisierten Gegner. Die Reaktion bleibt offen. | 33 bei 61,54 %, RNG 11 → 12. „You are concealed from Nine Keys“, Bühne „Unaware“. |

[Reproduktion](probe.mjs) und [Protokoll](probe.log) verwenden das ursprüngliche HUD mit geprüfter Revisionsbindung, eine wiederholte Kontextanforderung, die ursprüngliche Prosa und die exakten X-Antworten aus den Receiptjournalen. Der reguläre Host übernimmt beide beim ersten Versuch ohne abgelehnte Deltas. Je eine Probe, gleiche Würfe und Endzustände der Wahrnehmung wie im Archiv, identische Kontrollwerte nach JSON-Neuladen. Das beschreibt die übermittelte Regie und die mechanische Übernahme. Neue natürliche Prosa wurde nicht erzeugt.

[70/70 fokussierte Tests](quick.log) auf dem Teilcommit. Vier neue Fälle in `wild_encounters.test.js` umfassen zusätzlich Rückzug, verborgene Identität, gegenteilige Meldungen, Fortsetzung ohne Zweitwurf, weitere Profilwürfe, später eintreffende Beobachter, leere Szene und sofortige Gegenwehr nach Entdeckung. Die [Chromium-Prüfung](ui.py) rendert echte Karten und Bühnenaugen aus dem Replay mit Produkt-CSS in einem isolierten Komponentenrahmen bei [345 und 454 Pixeln](ui.log). [Bild der Komponenten](komponenten.png). Keine eigenständige komplette Bühnen-, ST- oder Release-Abnahme.

Für die Wiederholung im Produktordner zeigt `B` auf diesen Belegordner und `K` auf `testrun_10b/openrouter-20261221-d2-extractor/kampagnen`.

```bash
node "$B/probe.mjs" "$K" /tmp/sight-ui.json
python "$B/ui.py" /tmp/sight-ui.json
node tools/test_profile.mjs quick -- wild_encounters.test.js mv317_world.test.js k5_armor.test.js stage_routes.test.js stage_final_awareness.test.js e4_turncard.test.js tests/unit/rules.test.js
```
