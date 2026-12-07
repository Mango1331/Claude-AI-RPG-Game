# C · Lebenszustand eines neu entdeckten Körpers

Die lokale Implementierung liegt in `401b50030e5ddb381272218f01529064f085ac34`, die Vergleichsbasis in `b304f651`. Alle hier ausgewerteten Hostaufrufe arbeiten mit bereits gespeicherten oder kontrolliert vorgegebenen P/N/X-Antworten. Die Versuche benötigen keinen Provider.

## Unveränderter natürlicher Fall

`toll-clerk.mjs` lädt A0-19018-r1 vom Dokumentationscommit `8d885047` und spielt die physischen Nachrichten 57/58 nach dem bereits gefalteten Präfix über `playTurn`. Die erste JSONL-Zeile ist die ST-Metazeile. Das Skript serialisiert den resultierenden Chat, faltet erneut und fragt `peopleModel` und `attackTargetHere` ab. `baseline.json` und `candidate.json` verwenden dieselben archivierten P/N/X-Daten.

| A0-19018-r1 E29 | A1 | Kandidat |
| --- | --- | --- |
| Gebuchter Ort | `loc.millwards_cross` | `loc.millwards_cross` |
| Zöllner | mechanisch lebend, fälschlicher Erstkontakt | keine Entität und kein Angriffsziel |
| HUD | sprechen, handeln, geben, angreifen, einladen | keine Zöllnerkarte |
| Folgeansprüche | zwei Angaben zum Körper gelangen ins Protokoll | Ablehnungen `body_discovery`, zweimal `npc_continuity`, `quest_dependency` |

Die Erzählung identifiziert den Zöllner. Sie zeigt fehlende Atmung, kalte Haut, Fliegen am Mund und die Kopfverletzung. Das alte X meldet `person.new` und direkt danach `fact` für denselben Ref mit `p=dead`. Das neue Quellenkriterium kann die indirekten Körperbelege und die getrennte Identifikation nicht mechanisch eindeutig verbinden. Die beiden Meldungen stammen aus derselben Extraktion. Eine lebende oder schlafende Person kann ebenfalls eine Wunde tragen, auch wenn ein fremder Leichnam im selben Absatz vorkommt. Die Probe im Produkttest enthält einen verletzten Kurier mit einem toten Hund im Arm. Der Zöllner bleibt deshalb im unveränderten Original als Leichnam **ungeklärt**.

## Eindeutige Kontrollform und Wirkungen

`explicit-narration.json` hält X und alle übrigen Eingaben fest und fügt ausschließlich `The toll clerk was dead.` an N an. Dadurch wird `npc.toll_clerk` mit `status=dead` am bestätigten Ort gebucht. Die Besichtigung erzeugt keinen persönlichen Kontakt und keinen Kampf. Die Ortskarte zeigt alle fünf Aktionen ausgeschaltet. Das getrennte `quest.progress` aus dem Original referenziert bestätigte Meldungen und meldet das bestehende Beschaffungsziel weiterhin `open`. Ein entdeckter Leichnam begründet keine Tötung, keinen XP-Zuwachs und keinen Zählerstand für ein `DEFEAT`-Ziel.

Das gewöhnliche Extraktorschema erlaubt zusätzlich das optionale `found_dead` an `person.new` und `creature.new`. Das Feld nennt ein wörtliches Quellenstück. Die positive Zuordnung greift für Subjekte, die die Erzählung nach Rolle, Name oder Spezies als tot bezeichnet. Ein unbeobachteter Bericht, Negation, „dead leaves“, ein drittes Tier, eine Wunde oder eine ferne Erwähnung begründen keinen lokalen Leichnam. Frühere Archivantworten dürfen das Feld weglassen. Eine bereits mechanisch lebende Identität kann durch keine der beiden Eingangsformen sterben. Ein erneuter Fund am gespeicherten Ort verwendet dieselbe Entität. Für den Fund bleiben HP, gewöhnliche Kampfauflösung und Beutezuständigkeit beim bestehenden Motor.

Für neu entdeckte Körper trägt `entity.at` den beobachteten Ort. Die örtliche HUD-Karte zeigt die Figur ohne sozialen oder taktischen Aktionszugang. Die Entität tritt nicht in den aktiven `scene.present`-Kreis ein. Ein getrennt behauptetes Verkaufsangebot scheitert auch am Weltpfad. Wahrnehmung, Entdeckungsort und Teilnehmerkreis lassen sich so unabhängig prüfen.

## Verletzung und Bewusstlosigkeit

`conditions.mjs` und `conditions.json` vergleichen dieselbe neue Person und denselben Hosteingang für drei ausdrücklich berichtete Zustände. Bei `injured` bleibt `entity.status=alive` und der öffentliche Zustand `injured`. Die normale Kontaktaufnahme bleibt möglich. Bei `unconscious` bleibt der eigene Statusfakt erhalten, aber die aktive Karte erlaubt weiterhin Sprechen, Handeln, Geben, Kampf und Einladung. **Der Nichtkampfpfad für Bewusstlose ist offen.** Eine zuverlässig gebuchte Kampfniederlage verwendet getrennte `current.hp`- und `current.defeated`-Daten. Die freie Erstmeldung erhält kein Recht, diese Daten zu setzen oder einen bestehenden Kämpfer kampfunfähig zu schreiben. Bei `dead` zeigt der Host `entity.status=dead` und eine inaktive Karte.

## Technische Kontrolle

`controls.log` enthält 106 bestandene Prüfungen in zehn Dateien. Sechs benutzen den normalen `playTurn`-Host auf einem archivierten Präfix und prüfen neue Personen und Kreaturen, lebende und bereits aufgefundene Entitäten, Wiederholung, falsche Orts- und Quellenmeldungen, Zähler, abgewiesenen Handel, Undo und erneutes Falten. Die übrigen 100 prüfen unter anderem Extraktionsvertrag, Schreibzuständigkeiten, Firewall, Erinnerungen, Bevölkerung, Beute und Kampf. `baseline-controls.log` protokolliert den Rücklauf der sechs neuen Fälle mit A1-Code. A1 lehnt das damals unbekannte Feld auch bei explizitem `null` ab. Diese sechs roten Tests belegen daher auch den Vertragsunterschied. Die konkrete mechanische Regression wird separat durch `baseline.json` mit der unveränderten alten Extraktion gezeigt.

Zum Wiederholen dienen `node toll-clerk.mjs <Engine-Pfad> <Repo-Pfad>`, dasselbe Kommando mit zusätzlichem Argument `explicit` und `node conditions.mjs <Engine-Pfad>`. Den lokal entpackten Testbericht erzeugt `node --test tests/v4/body_discovery.test.js tests/v4/gen35_ownership.test.js tests/v4/npc_e2b.test.js tests/unit/v4_extract.test.js tests/scenarios/memory.test.js tests/unit/v4_firewall.test.js tests/v4/bossloot193.test.js tests/v4/c132_population.test.js tests/v4/user12_combat.test.js tests/v4/design148_combat.test.js` aus dem jeweiligen Engine-Verzeichnis.

## Gemeinsame Gegenprobe mit der Jagdsuche

`hunt-body.mjs` und `hunt-body.json` prüfen den integrierten Stand `b9c1c4d6`. Nach User26 M23 bucht die Suche vor X genau eine lebende `mon.ditch_serpent.hunt.12`. In zwei kontrollierten Abweichungen zu M24 meldet X einen örtlichen Kadaver derselben Spezies und zusätzlich einen Todesfakt, einmal über die gebuchte ID und einmal über eine unbekannte Modellreferenz. Beide Körpermeldungen scheitern an `hunt_contact`; der abhängige Fakt scheitert an `engine_owned_fact` beziehungsweise `creature_continuity`. Tier, vollständiger Entity-Datensatz, aktiver Zielkreis und bisheriger Jagdstand (1/3) entsprechen dem unabhängigen Zeituhr-Kontrolllauf. X erzeugt keine weitere Entität und keinen Kampf. Ein dritter Hostversuch auf dem User24-Präfix ohne gebuchte Jagdsuche bestätigt den Kadaver derselben Spezies am tatsächlichen Ort mit inaktiver HUD-Karte. Alle drei Varianten prüfen Persistenz und Refold. Wiederholung mit `node hunt-body.mjs <integrierter Engine-Pfad>`.
