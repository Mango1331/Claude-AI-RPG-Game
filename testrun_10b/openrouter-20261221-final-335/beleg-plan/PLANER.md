# Planner, Freitext und Zielbindung · GPT-D2-05

Teilstand `1e330921` → `19f044240cba0b12859de76909e35b3ed73ba5ae`, Produkt `4.3.0-c.6.6.334`, interner Vertrag `plan-c2.4`. Der integrierte Abschlussstand hat einen eigenen Hash.

## Entscheidung

- Für eindeutige HUD-Aktionen gab es in D2 schon **keinen** Planner-Aufruf. Die Runtime prüft die Aktion weiter gegen den aktuellen Zustand, überspringt nun aber die allgemeine Freitextinterpretation, die Entitätssuche und eine doppelte Auswahlprüfung. Gemeinsame Kontrollzeilenprüfung, Revision und Wiederverwendung des gebuchten Zugs bleiben erhalten. Bei zusätzlicher Freitextabsicht bleibt der Planner aktiv und an die Auswahl gebunden. Keine Abkürzung anhand einzelner Wörter.
- Der alte Planner sendete allgemeine Interpreter-Beispiele, veraltete Varianten und Regeln aus dem freien Spiel auch für Kampfsituationen. Der neue Vertrag verwendet ein gemeinsames Befehlsverzeichnis mit aktuellen Aktionen und getrennte, stabile Anweisungen für Erzählung und Kampf. Zwei Übersetzungen des Verzeichnisses entfallen. Alte Aufzeichnungen bleiben lesbar. Die Engine prüft Form, Akteur, Beleg, Ziele und Kosten. Schemata werden bei Bedarf gebaut.
- Pro Planung gibt es höchstens einen automatischen zweiten Versuch. Nach leerer oder abgeschnittener Antwort steigt das Ausgabelimit gleich von 2.000 auf 4.000. Ein mit `length` beendeter Teilplan löst auch bei gültigem JSON keine Handlung aus. Abbruch und veraltete Eingaben lösen keinen Neuversuch aus. Die ursprüngliche Anfrage bleibt für den Wiederholungsversuch erhalten. Eine optionale Präzisierung kann einen gültigen Erstplan bei Fehlschlag nicht vernichten.
- Bei parallelen Gruppen konnte die Kennung B von „Wild Dog B“ einen Wolf bestätigen. Die Engine gleicht vollständige sichtbare Zielbezeichnungen vor einzelnen Buchstaben ab. Bei Widerspruch folgt eine Rückfrage ohne Wurf oder Kosten. Ein Dritter kann mit seinem Angriff keine Spieleraktion auslösen. Vorher scheiterte die Gruppenprobe in `target-before.log`, nachher bestanden alle acht neuen Proben in `targets.log`.

## Offline-Nachspiel

Vier D2-Endläufe PikeR, IrisR, WrenRRR und Cairn sowie Pike M27. Von 103 Eingaben waren 58 HUD-Aktionen und 19 per Archivbeleg zuordenbare Freitextplanungen Gegenstand dieses Tests. Die übrigen 26 Eingaben wurden nicht nachgespielt. Die Engine erhält die aufgezeichneten Antworten über `prepareGenerationAsync`. Jeder Versuch prüft Zustandsvalidität und die Gleichheit nach JSON-Speicherung und erneutem Falten. Die Vergleiche der gebuchten Ereignisse und Befehle mit dem Archiv lassen `ms` und `version` aus.

| Messung | Ausgang | Teilstand |
| --- | ---: | ---: |
| Systemtext Erzählung | 51.299 | 24.235 |
| Systemtext Kampf | 21.293 | 6.313 |
| Median der 19 Erstanfragen | 55.527 | 28.463 |
| Summe der 19 Erstanfragen | 1.029.093 | 526.961 |

Gemessen wurde die Länge der Nachrichtentexte in UTF-16-Codeeinheiten, für Erstanfragen zusammen über System- und Nutzernachricht. Rund 49 % weniger Text. **Keine Messung von Tokens, Preis, Netzlaufzeit oder Modellgüte.** Kein Live-Modell. Die Nutzernachrichten inklusive Katalog waren 19/19 identisch. Für 18 abgeschlossene Freitextfälle stimmten Befehle und Ereignisse überein. Alle 58 HUD-Fälle stimmten bei den Ereignissen überein und liefen ohne Planner. Bei WrenRRR M71 und Cairn M37 wurden die zwei archivierten Forge-Antworten benötigt.

Pike M27 enthält zweimal `length`. Der Ausgangscode versuchte danach im Nachspiel einen dritten Aufruf, der mangels Beleg simuliert abgebrochen wurde. Der neue Ablauf endet nach zwei Versuchen unverändert und ohne Ereignisse. Eine dritte bezahlte Anfrage ist daraus nicht abzuleiten. IrisR M45 bleibt im separaten Planner-Teilstand nach der zweiten Antwort ohne Buchung. Die Übernahme von Verhandlungsangeboten gehört zur gesonderten Korrektur.

Das ältere Narrator-Archiv Cliff M24/M25 ergibt drei sichere Rückfragen und einen Angriff auf die richtige zweite Natter. Das originale D2-Skript scheiterte im Ereignisvergleich allein an der geänderten Version von `extract.applied` (`extract-6.6-life` → `extract-H`). Nur dieses Feld ist im beigefügten Skript beim M24-Vergleich ausgenommen. Der unveränderte Rohvergleich bleibt im Protokoll sichtbar.

## Belege

- `before.jsonl` belegt die Ausgangsprompts für die 19 Planungen. Der erste Lauf benutzte mechanische Kampferzählung ohne Forge und dient für HUD-Ereignisse nicht als Vergleich. `after.jsonl` vergleicht direkt mit den Originalereignissen im Archiv und nutzt adaptive Kampferzählung.
- `quick.json` belegt 192/192 bestandene Tests in 16 gezielt gewählten Dateien des vorhandenen Profils. `cliff.jsonl` enthält die Zielproben. Aufruf aus dem jeweiligen Verzeichnis `avereth-engine`, mit dem Archivverzeichnis `testrun_10b` als `ARCHIV` und diesem Belegverzeichnis als `BELEG`.

```bash
node "$BELEG/replay.mjs" "$ARCHIV/openrouter-20261221-d2-extractor"
node "$BELEG/cliff.mjs" --root "$ARCHIV/openrouter-20261221-narrator-lore"
node tools/test_profile.mjs quick --json -- tests/unit/{contracts,v4_agency}.test.js tests/v4/{action_input,action_persistence,ap08_field_freetext,arch4_unlisted,d2_prices,k3_raid,k4_protection,kampfregie,n2_attack_rule,p03_geometry,r280_party,r281_combat_choice,runtime,u38_bow_growth}.test.js
```

## Nachtrag WE-01 · 219e4c9b41a0299f67eff3b937fbc31492ba0f2b

Der frühere Versuch kannte nur Untersuchen, Passieren oder Entschärfen. Eine Annäherung bis vor die Gefahr ist nun ein eigenes `aim: approach`. Die Engine stoppt vor dem Hindernis, bevor Fallen, Werkzeug oder Würfel beteiligt sind. Ein `pass` verlangt separat die Spielerworte zur Überquerung in `crossing`. Die Eingabe und der Aktionsbeleg müssen diese Worte enthalten, eine bloße Wiederholung der Methode reicht nicht. Falsche Zuordnung echter Zitate durch das Modell bleibt denkbar. Es gibt keine Satzliste und keinen Schutz vor tatsächlich eingegangenen Risiken.

- Linn M129 aus dem World-Explorer-Archiv .334 verlor unter `19f04424` reproduzierbar 8 HP. Unter `219e4c9b` scheitert der Altplan bei unveränderter zweiter Antwort ohne Buchung. Die korrigierte Annäherung zur sechsten Platte ist ein regulärer Zug ohne Gefahrenprobe, 100 HP. Die bewusst gewählte Querung aus demselben Vorzustand ergibt wie früher AGI 88 gegen 76,92 %, 100 → 92 HP. Alle drei Varianten validiert und erneut geladen. Belege in `linn-before.jsonl`, `linn-after.jsonl`, `linn-quick.json` mit 45/45 aus fünf Dateien.
- Aktualisierung der D2-Zahlen nach WE-01 in `after-we01.jsonl`. Systemtext Erzählung 24.455, Kampf 6.313, Median 28.683, Summe 530.921. Alle 58 HUD-Fälle wie zuvor, 17/18 abgeschlossene Freitextzüge unverändert mit alten Antworten. IrisR M39 verwendete ebenfalls `pass` ohne Beleg, das Archiv enthält keine passende Zweitantwort. In der getrennten Gegenprobe `iris-we01.jsonl` wurde der Wortlaut „slip past the arch“ aus dem Methodenfeld in den Querungsbeleg übertragen. Wiederum AGI 59 gegen 57,14 %, HP 78 → 70 und identische Folgehandlung. Außer dem neuen Befehlsfeld unterscheidet nur das vorangestellte „I“ in zwei Protokolltexten die Ereignisse. Eine simulierte Reparatur belegt die Mechanik, keine Modellzuverlässigkeit. Gespeicherte Züge werden nicht neu geplant.

```bash
node "$BELEG/linn.mjs" "$ARCHIV/openrouter-20261220-world-explorer-334"
node "$BELEG/replay.mjs" "$ARCHIV/openrouter-20261221-d2-extractor" --iris
node tools/test_profile.mjs quick --json -- tests/v4/{runtime,ap08_field_freetext,gpt300_review,n10_1_search,n2_attack_rule}.test.js
```
