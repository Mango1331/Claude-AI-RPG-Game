# Einzelziel mit konkurrierenden Bezeichnungen

Auf Stand `82df5df7` griff die Spielfigur im Fall „I spare Grey Wolf A and cast Flame Lance at Grey Wolf B.“ mit der Planer-ID `mon.old` den geschonten Wolf A an. Dabei sank MP von 72 auf 56, der Zufallszähler stieg von 0 auf 5 und der Zug von 4 auf 5. Die frühere Zielkorrektur brach die Suche ab, sobald sie das vorgeschlagene Ziel im Zitat fand.

Mit Commit `1e3309211466b9d48691230ccb8d039d1b879379` auf dem gemeinsamen Zweig fragt die Engine vor dem Zug nach, wenn das Aktionszitat eines Einzelangriffs mehrere Bezeichnungen derselben Gruppe enthält. Sie wertet die sichtbaren Bezeichnungen und vorhandenen Kurzformen aus. Richtungswörter, Satzreihenfolge und die Bedeutung von „spare“ spielen keine Rolle. Explizite HUD-Wahlen und Flächenauswahl behalten ihren bisherigen Weg. Der Commit berührt nur den Planer und dessen Tests.

| Aktionszitat und Vorgabe | Vorher | Nachher |
|---|---|---|
| A und B, ID A | Angriff auf A | Rückfrage |
| B und A, ID B | Angriff auf B | Rückfrage |
| Kurzformen A und B, ID A | Angriff auf A | Rückfrage |
| A und B, ohne ID | Allgemeine Zielabfrage | Rückfrage wegen mehrerer Ziele |
| Nur B aus derselben Nachricht, ID A | Angriff auf B | Angriff auf B |
| B zweimal, ID A | Angriff auf B | Angriff auf B |

Alle vier Rückfragen bleiben ohne Ereignisse und lassen den vollständigen Spielstand einschließlich Zug, MP und Zufallszähler unverändert. Auch das erneute Einlesen des gespeicherten Chats stimmt. Ein separater Test prüft den blockierten Schleichschritt und die folgende eindeutige Wahl von B. Weitere Gegenproben betreffen ein noch sichtbares totes Tier, nummerierte Bezeichnungen nach Z, Buchstaben einer anderen Tierart und einen Flächenangriff. Beim Flächenangriff bleiben beide Ziele freigegeben. B bewegt sich vor dem Treffer aus dem anvisierten Entfernungsband.

Die Offline-Probe `handles.mjs` nutzt synthetische Planer- und Extraktorantworten auf dem realen Hostpfad. `handles-vorher.jsonl` und `handles-nachher.jsonl` nennen den jeweiligen Git-Stand. Zwischen Ausgangsprobe und Commit kam auf dem gemeinsam genutzten Zweig `74484f2f` hinzu. Die Probe belegt das Verhalten bei vorgegebenen Zitaten. Welche Zitate ein Modell bei freiem Spiel liefert, bleibt offen.

Die Tests auf dem Commit bestanden mit 27 von 27 in der Einzeldatei und 142 von 142 im gezielten Satz aus zwölf Dateien, einschließlich dieser Einzeldatei. Protokoll in `handles-commit-tests.log`, Vorlauf in `handles-tests.log`. Zur Wiederholung im jeweiligen Verzeichnis `avereth-engine` bei der Ausgangsversion dem ersten Befehl `--before` hinzufügen.

```sh
node /workspace/dx/bericht-ziel/handles.mjs
node --test tests/v4/arch4_unlisted.test.js
node tools/test_profile.mjs quick -- spielerhoheit tests/v4/action_persistence.test.js tests/v4/k_opening.test.js tests/v4/r281_combat_choice.test.js tests/v4/n2_attack_rule.test.js tests/v4/kampfregie.test.js tests/v4/runtime.test.js tests/v4/arch4_unlisted.test.js tests/v4/arch4_lines.test.js tests/v4/arch4_failsoft.test.js
```
