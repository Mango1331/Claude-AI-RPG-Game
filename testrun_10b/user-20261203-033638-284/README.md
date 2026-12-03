# User25 · Alderwatch / Wolfsbau · persönlicher Build-.284-Test

**03.12.2026 · Seed `3285751711` · neue Kampagne · M0–M22.**

[Unabhängiger GPT-Runreview](REVIEW.md) · [Spielerfeedback und Abgrenzung](USER_FEEDBACK_REVIEW.md) · [Quellenmanifest](manifest.json)

## Originale und Stand

| Quelle | Archiv | Beleg |
|---|---|---|
| SillyTavern-Chat mit Swipearchiv | [originals/chat.jsonl](originals/chat.jsonl) | 23 Nachrichten (M0–M22), darunter 11 Spielereingaben und zwei Antworten mit je zwei Swipeversionen (M18, M22); erster Datensatz ist Chatmetadaten |
| Eventexport | [originals/events.json](originals/events.json) | 21 Nachrichtenindices, 166 aktive Events; beim M18-/M22-Swipe die archivierten Alternativevents zusätzlich im Chat |
| Spielerfeedback im Original | [originals/feedback.txt](originals/feedback.txt) | Questvielfalt und Medien positiv; Orts-/Szenenblockaden wiederholt; bewusster Abbruch vor neuem Minipatch |
| ST-Log | [originals/st_log_01.txt](originals/st_log_01.txt) | Vollständiger Textinhalt der bereitgestellten UTF-16LE-Logdatei als UTF-8 mit LF; Windows-Benutzerverzeichnis redigiert, sonst unveränderte Textinformation. Ursprungs- und Archivprüfsummen im Manifest |

Engine `4.3.0-c.6.6.284`, Planner `plan-c0.5`, Narratorvertrag `4.3.0-c.6.6.282`, Extractor `extract-5.31`. ST 1.19.1, Narratorroute `zai-org/GLM-5.3-Flash` im Log. Der **exakte lokal installierte Git-Commit ist nicht nachgewiesen**. Für die statische Codeprüfung ist der dem Build entsprechende Entwicklungscommit [`0fe1ba53`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0fe1ba5371028100da6ed72fd8d30c2206f669a5) gepinnt.

M0–M22 beziehen sich auf die Chatindices **ohne** die Metadatenzeile; sie entsprechen dem Feld `i` des Eventexports. Alternative Swipes sind derselbe Zug, keine zusätzlichen Eingaben und keine eigenständigen Runs. Der Eventexport bildet nur die aktive Antwortversion ab; der Chat enthält die verworfenen Versionen mit ihren eigenen Events.

## Kurzbefund

- Gilde, abwechslungsreicheres Brett (einschließlich Bergungsauftrag), Annahme, Reise zum Jagdgebiet, Wolfskampf und automatische Beute laufen im beobachteten aktiven Verlauf. Hintergrundbilder/Musik und neue UI werden vom Spieler ausdrücklich positiv bewertet.
- **M18, erste Swipeversion:** Erzähler entdeckt einen neuen Wolfsbau mit Wölfen. Der Ort wird gebucht; fünf abhängige Kreaturen-/Anwesenheits-/Angriffsfolgen wegen widersprüchlicher Szene verworfen. Ein Swipe führt zu einer fortsetzbaren anderen Szene mit einem Wolfsangriff.
- **M21/M22:** Der ausdrücklich gewählte Eintritt in den neu beschriebenen Wolfsbau wird als lokaler Standpunktansatz statt als neue Ortsankunft autorisiert. Eine der beiden M22-Alternativen verwirft sieben Deltas, darunter Ankunft und Ortsfolgen; auch die andere verwirft die Ankunft. Der aktive Fold bleibt im Jagdgebiet. Das ist der zentrale technische Abbruch.
- **Ursachenhinweis:** Außerhalb einer Siedlung erklärt die aktuelle LOCAL-APPROACH-Reichweite nur den Standpunkt als änderbar; der Extractor meldet gleichzeitig einen neuen, geographisch im Habitat liegenden Ort. Bei diesem Befehl fehlt die zulässige Ankunftskette. Folgeschäden an Anwesenheit und Szenenobjekten sind nicht jeweils neue Primärfehler.
- **Spielerentscheidung:** Vor weiteren Änderungen erst diskutieren und den allgemeinen Codepfad für Reise/Orte umfassend prüfen. **Keine Produktimplementierung aus dem Upload.**

Der unabhängige Claude-/Codex-Gegenreview ist noch **nicht beauftragt/archiviert**; danach gemeinsame Architektur- und Patchentscheidung. Es gibt noch keine technische Abnahme und keine neue persönliche Spielfreigabe. Dieses Archiv bestätigt ausschließlich den vorgelegten Run. Weiteres Material derselben Kampagne kumulativ behandeln.

[Arbeitsweise / Usertestablauf](../../01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf) · [Älterer User24-Lauf](../user-20261202-204327-283/README.md)
