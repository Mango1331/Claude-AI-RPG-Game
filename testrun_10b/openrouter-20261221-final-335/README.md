# Avereth .335 · Kandidat für den persönlichen Test

**4.3.0-c.6.6.335** auf `experiment/avereth-open-world-gameplay` · [567ebaa757c7b4ed3328a907d30ec5c6dd287f80](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/567ebaa757c7b4ed3328a907d30ec5c6dd287f80). [19 Änderungen](abnahme/commits.txt) seit [D2 und H](../openrouter-20261221-d2-extractor/ABSCHLUSSBERICHT.md) bei `1e330921`. [Umfang](abnahme/umfang.txt) · [Architektur und Altlasten](AUDIT.md) · [Spielproben, Bilder und Kosten](SPIELPROBEN.md) · [Abnahmeprotokoll](PRUEFUNGEN.md).

**Empfehlung**. Diesen Stand in einem frischen, getrennten V4-Chat persönlich spielen. Die nächste wichtige Beobachtung ist, ob der Erzähler unterwegs von sich aus eindeutige Gefahren ausspielt. Die technische Kette für einen ganzen Trupp ist auf der Bühne belegt. Bei den kurzen echten Modellproben blieb die Entscheidung beim Spieler. Aus diesen Proben lässt sich keine Angriffshäufigkeit ableiten. A0 bleibt auf [.334](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/af46ae90d007f8c9f2d65d8cf49f69744f0efb4c). Der gemeinsame Git-Vorfahre beider Stände ist der vollständige A0-Commit `af46ae90d007f8c9f2d65d8cf49f69744f0efb4c`. Bei unveränderten Branchspitzen ist eine spätere Übernahme per Fast-Forward möglich. Weder Kanon noch Produktfreigabe wurden geändert.

## Was sich beim Spielen ändert

* PULSE regelt weiterhin Reiseunterbrechungen und zusätzliche Ereignisse. Eine Wache kann bei Ankunft selbst handeln, eine passende örtliche Gruppe in gefährlicher Wildnis ebenfalls. Lebende Besetzung, Wahrnehmung, eindeutige Angriffsrichtung und echte Kampfreihenfolge zählen. Für diesen Übergang gibt es keinen erneuten Begegnungswurf. [Drei Ziele bei geschlossenem PULSE](again/pack/after.png) zeigen die kontrollierte Eröffnung. [Dieselbe Reise mit Originalantwort](again/final/after.png) zeigt die neue Meldung, wenn der Spieler weiter am Zug bleibt.
* [Iris](beleg-deal/README.md) kann die angenommene Kapitulation über die Bühne erneut auswerten. [Handel](beleg-goods/README.md) trennt Preise, Bedingungen und gebuchte Quittungen. [Gefährten](beleg-party/BERICHT.md) behalten getrennte Flucht- und Rettungsausgänge. Berichte über andere Personen ersetzen keine gemeinsame Anwesenheit.
* [Der Atlas](beleg-sight/REISE.md) ermöglicht die erste belegte Grenzreise vor dem Freischalten der Zielkarte. [Tarnung](beleg-sight/README.md) und [Kampfvorschau](beleg-art/README.md) informieren früher über sichtbare Risiken. Öffentliche Tierart, Rang und Ausrüstung steuern den Auftritt. Die Jagd liefert auch bei gewöhnlichem [Geflügel und gezählten Portionen](beleg-goods/linn.md) verwendbare Beute.
* D2 bleibt die Erzählerbasis. `plan-c2.4`, `extract-H.1`, `envelope-2` und `delta-2.6-fauna` präzisieren die Übernahme. [Der Planner](beleg-plan/PLANER.md) behält Freitext und die Entscheidung bei Zweifeln. Eindeutige HUD-Befehle nutzen den gebundenen Weg. In 19 verglichenen Anfragen sank der Median der Anfragelänge von 55.527 auf 28.683 UTF-16-Codeeinheiten. Die Vorschau kopierte die Welt in vier Fällen insgesamt siebenmal gegenüber 26 zuvor. Das sind lokale Messungen. Für eine allgemeine Beschleunigung der ganzen Sitzung fehlt ein Zeitvergleich.

## Prüfergebnis und Grenzen

**1545 von 1545 Releaseprüfungen**. **82 von 82 Prüfungen in der isolierten ST-Abnahme** nach einem dokumentierten Schreibkonflikt im Parallelbetrieb. [Prüfungen und Wiederholungsgründe](PRUEFUNGEN.md). Die gesonderten Modellproben kosteten zusammen **0,009418678 von 0,50 USD**. Sieben gespeicherte Zweige blieben über Reload erhalten. In einem weiteren Versuch lieferte das Modell zweimal keinen sichtbaren Text.

1. Bei der Ankunft in Cloudfall genügte die Bewegung auf „ihn“ für eine Sichtung. Die Zuordnung zum angegriffenen Ziel blieb unklar. Eine großzügigere Freigabe könnte den Beobachter in einen fremden Kampf ziehen. Cloudfall erhielt zudem in der Erzählung Häuser trotz Wildnisziel. Im Lager blieb ein Fakt über vier Goblins erhalten, obwohl nur die drei vorhandenen Wachen spielen. Freie Fakten können die weitere Erzählung beeinflussen.
2. Beim schnellen nativen Bearbeiten und anschließenden Wechsel der Antwort wurde unter paralleler Last ein veralteter Schreibversuch abgewehrt. Der Spielstand blieb in dieser Probe korrekt. [Details](PRUEFUNGEN.md). Im schmalen Bereich für Schnellaktionen können mehrere Reisen die Kurzbezeichnung „Border“ tragen. Ziel und Dauer stehen in den Details und im Atlas.
3. Langzeitbalance, sehr lange Jagdserien, sämtliche Varianten von Handelssprache und Leistung auf persönlicher Hardware bleiben offen. Eine neue Wirtschaft, eine weitere Reisemechanik und eine globale Umschreibung des Speicherns wurden zurückgestellt. Es gab keine rückwirkende Korrektur historischer Spielstände.

## Installation

Das mitgelieferte **Avereth-4.3.0-c.6.6.335-567ebaa7.zip** umfasst die Erweiterung, eine importierbare V2-Karte mit Glassmere als Start, Weltbuch, Preset und `START.md`. [Dateizahl, Prüfsumme und CRC](abnahme/install.json). SillyTavern, Anmeldedaten und das optionale externe Tonpaket gehören nicht zum ZIP.

1. ZIP außerhalb von ST entpacken. In einer getrennten, beendeten ST-Installation den ganzen Ordner `avereth-engine` nach `data/<user>/extensions/` kopieren. Kein altes Verzeichnis überlagern. ST starten und Seite neu laden.
2. Aus `Import` zuerst das Weltbuch, dann die Karte und das Chat-Completion-Preset importieren. Die Karte nennt das Weltbuch bereits. Die Zuordnung prüfen und nur bei fehlendem Eintrag von Hand setzen. Preset und eigene Modellverbindung auswählen. Beim verwendeten OpenRouter-Custom-Profil mit GLM 5.3 Flash im zusätzlichen Request-Body `reasoning_effort: low` setzen.
3. Persona Alaric anlegen oder auswählen und einen frischen Chat beginnen. In der Erweiterung Version .335 prüfen. Die separate ST-Abnahme nutzte ein isoliertes Testprofil. Der manuelle Import in ein persönliches Profil wurde nicht durchgeführt.

Für die Neuerstellung das Produkt auf den oben genannten Commit auschecken. Im sauberen Verzeichnis `avereth-engine` mit Node und Python 3 den [Paketbauer](werkzeuge/pack.py) aus der separaten Dokumentationskopie aufrufen. Das Zielverzeichnis muss existieren und außerhalb der Produktkopie liegen.

```sh
python3 "$DOKU/testrun_10b/openrouter-20261221-final-335/werkzeuge/pack.py" "$ZIEL"
```

[Prüfsummen des Forschungsarchivs](SHA256SUMS) · [Remote-Stände vor dem Dokumentationscommit](abnahme/referenzen.txt)
