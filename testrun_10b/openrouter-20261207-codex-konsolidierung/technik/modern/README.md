# Modern-Korpus und Einzelabnahme

Das Korpus umfasst 298 originale Spieler- und Erzählernachrichten aus natürlichen Kampagnen der Versionen .232 bis .251. Jede Nachricht wird mit ihrem eigenen archivierten Chatpräfix und den physischen Originalantworten eingespielt. Das Prüfergebnis deckt lokale Ereignisse, Fold, Speicher-Rundlauf, konkrete Modellanfragen und mechanische Invarianten ab. Diese Versuche haben keine neue Modellantwort erzeugt.

Die aktive Vergleichsdatei `tests/replay/reference/modern.json` stammt aus `b4abc8ab`. Der Ausgangslauf auf A0 `851f6278` entspricht ihr in sämtlichen Einträgen. Gegenstand der Prüfung sind Unterschiede des Kandidaten auf demselben Präfix. Eine Änderung der Referenz oder eine allgemeine Promptfreigabe würde weitere künftige Unterschiede maskieren. Die Abnahmedatei bindet deshalb jede zugelassene Abweichung an den vollständigen Fingerabdruck des betreffenden Eintrags.

## Prüfweg

1. `node tools/replay/modern.mjs --write-review <datei>` erzeugt eine Liste offener Unterschiede. Für A0 und K speichert `AVERETH_REPLAY_AUDIT` die tatsächlich gelesenen oder erzeugten Records und den erwarteten Hash des Weltzustands.
2. [records.mjs](records.mjs) nimmt für jede abweichende Nachricht den unveränderten Archivpräfix und die A- beziehungsweise K-Ereignisse. Es faltet separat mit beiden Engines, vergleicht beide errechneten Hashes mit dem offiziellen Modern-Lauf und ermittelt alle abweichenden Blattwerte. Die Argumente sind die beiden Engine-Verzeichnisse, die beiden Auditdateien und der Ausgabepfad.
3. [prompts.mjs](prompts.mjs) erfasst die konkreten Nachrichten jeder Anfrage. Als Argumente genügen Engine-Verzeichnis und Zielpfad. [inspect.py](inspect.py) prüft ihre Fingerabdrücke gegen die originalen Modern-Einträge, gruppiert identische Texthunks nach Inhalt und ordnet sie jedem betroffenen Fall und Aufrufzweck zu. Der Vergleich prüft auch gleichgebliebene Aufrufe, Archivantworten, nicht verwendete Antworten und fehlende Antworten.
4. [reviewed-effects.json](reviewed-effects.json) enthält die fachlichen Entscheidungen zu den separat untersuchten Ereignis- und Weltunterschieden. [accept.py](accept.py) prüft die exakten zuvor untersuchten Welt- und Ausgabefingerabdrücke, die gelesenen Promptdiffs, den Umfang jeder Änderung und den gesonderten Status der bekannten Fehlerfälle. Eine abweichende zusätzliche Weltwirkung, Anfragereihenfolge oder Textänderung bricht die Erzeugung ab.
5. Der finale Standardlauf liest die hinterlegte Liste wie jeder künftige Produktlauf. Nicht überprüfte Produktänderungen in diesen Fällen ändern den individuellen Hash und öffnen den Fall erneut.

## Zurückgewiesene Unterschiede während der Integration

Auf `6ffd9460` vergaß der Erzählerauftrag beim GO zur Mühlenschleuse die bereits bestehende Ausnahme für die gesuchte Schildkröte. Die Welt erlaubte am bestätigten Ziel weiterhin dieselbe Begegnung. Nach der Korrektur sind die vollständigen Narratorprompts von Cypress #61, Heron #119 und Moss #59 wieder bytegenau identisch zum Ausgangslauf.

Die [Host-Gegenprobe](cypress-visit.mjs) spielt Cypress #61–62 direkt mit dem archivierten Plan und dem originalen Habitat. Der echte Bericht erreicht die Schleuse und stellt drei ruhende Tiere dar. Eine zusätzliche Gegenprobe meldet einen einzelnen dort angreifenden Gegner und eröffnet einen Kampf. Fehlt die Ankunft, verhindert die Engine die zugehörige Kreatur und den Angriff. [Vor der Korrektur](cypress-6ffd9460.json) stand der falsche generelle Ausschluss im Erzählerauftrag, [nach der Korrektur](cypress-dfe07455.json) ist die Ausnahme ausdrücklich an die erreichte Schleuse gebunden.

Auf `b9c1c4d6` wurden zwei ausdrücklich gewählte und zutreffend geplante Vertragsannahmen abgewiesen. Heron #117 benennt den ausgeschriebenen Schildkrötenauftrag und die Annahme am Schalter. In Moss #55 benennt der Spieler den ausgeschriebenen Titel als Aushang, den er am Schalter nimmt. Der Ausgangsstand bucht beide Verträge und stellt die kanonischen Auftragsscheine aus. Der Kandidat auf diesem Zwischenstand zeigte nur ein Panel und unterdrückte den gesamten Handels- beziehungsweise Gildenakt einschließlich Folgeerzählung. Diese Ergebnisse wurden nicht zur Abnahme freigegeben.

## Ergebnis auf Produktstand 89c3a83c

Die beiden Schildkrötenaufträge werden wieder tatsächlich angenommen. Für Heron #117 und Moss #55 stimmen jetzt Record, Welt und jeder einzelne Prompt exakt mit der Ausgangsreferenz überein. Ihre Fingerabdrücke stehen deshalb außerhalb der Abnahmeliste. Die [verkürzte Hostprobe](accepted-titles.mjs) belegt [den Fehlschlag](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/testrun_10b/openrouter-20261207-codex-konsolidierung/technik/modern/titles-b9c1c4d6.jsonl.xz) und [die Wiederherstellung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/testrun_10b/openrouter-20261207-codex-konsolidierung/technik/modern/titles-89c3a83c.jsonl.xz). Die [Ankunftskontrollen](cypress-89c3a83c.json) bleiben auf dem gleichen Produktstand grün.

| Prüfung | Ergebnis |
|---|---:|
| Originalnachrichten | 298 |
| Vollständig identische Einträge | 166 |
| Ausschließlich Promptänderung | 121 |
| Ausgabe und Welt geändert, mit oder ohne Promptänderung | 8 |
| Nur Ausgabe geändert, zusätzlich geänderter Prompt | 1 |
| Nur Welt geändert, mit oder ohne Promptänderung | 2 |
| Exakt einzeln gebundene Freigaben | 132 |
| Darunter gesondert untersuchte vorbekannte Fehler | 2 |

Alle 406 erfassten Anfragezwecke erscheinen in gleicher Anzahl und Reihenfolge je Fall. Bei 128 Extractor-Erstanfragen und zehn Reparaturanfragen ändert sich der Vertrag für belegte Leichenfunde. Er ergänzt ein Zitatfeld in den zwei vorhandenen Einführungsformen und erklärt seine Anwendung. Eine der 128 Erstanfragen präzisiert außerdem die Wiedermeldung im bekannten Dungeonraum. Bei serialisiertem Nachrichten-JSON ergibt das insgesamt 39.310 zusätzliche UTF-16-Codeeinheiten für die Ersteingaben und 3.060 für die Reparatureingaben. Sämtliche anderen Zwecke einschließlich der 118 Erzähleranfragen sind hinsichtlich Länge und Inhalt identisch. Tokenverbrauch und Kosten der natürlichen A/B-Läufe werden separat gemessen.

Die elf Änderungen außerhalb der Prompts betreffen drei Meldungen zum Status bereits gesichteter Gegner, drei konkretisierte Ablehnungsdiagnosen zu nicht erreichbaren Personen, zwei gefaltete Folgen eines am Fremdort zurückgewiesenen Gegenstands und drei zeitlich-räumliche Bindungen des möglichen Jagdkontakts. Die [Blattvergleiche](K-89c3a83c-records.json) zeigen den Umfang pro Fall. [Überprüfung der Anfragen](K-89c3a83c-inspected.json) und [offizieller Standardlauf](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/testrun_10b/openrouter-20261207-codex-konsolidierung/technik/modern/K-89c3a83c-accepted.log.xz) dokumentieren die vollständige Abnahme.

Bei Vale #24 scheitern die beiden Party-Meldungen weiterhin am fehlenden Feld `act`. Bei Vale #34 bleiben die ungültige Kreaturenmeldung, ihre abhängige Wahrnehmung, der freie Gildenstatusfakt und die unzureichend belegte Entlohnungsvereinbarung abgewiesen. Zu beiden klassifizierten Altfehlern ändern sich ausschließlich die Extraktionsprompt-Fingerabdrücke.

Die elf Präfixe mit physisch fehlenden Archivantworten sowie die 31 nicht verwendeten archivierten Folgeantworten sind dieselben wie im Ausgangslauf. Für diese Stellen gibt es keine neu berechnete Modellantwort.
