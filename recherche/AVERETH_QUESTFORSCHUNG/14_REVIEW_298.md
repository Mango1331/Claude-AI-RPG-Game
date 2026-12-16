# .298 · Korrekturen am Gildenbrett

16.12.2026 · [Änderung 8ba56b4e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8ba56b4e24ab7095078bf4de33fb77971d7f7ec6) · [Vorheriger Stand .297](13_QUESTFAMILIEN_F_E.md) · [Abnahme und Vorbereitung II-B](../AVERETH_TESTKONSOLIDIERUNG/11_VORBEREITUNG_II_B.md)

## Q07 bestätigt und korrigiert

In `src/v4/quests/blocks.js` erzeugte `bookFeature` die Objekt-ID aus dem einzelnen Auftrag. Bei einem zweiten Aushang kam zur bestehenden Anlage ein gleichnamiges Objekt hinzu. Ablauf und Rücknahme beenden nur den Aushang. Wer ein Hindernis bereits beseitigt hatte, konnte es so am selben Ort erneut vorfinden.

Die Engine verwendet nun für das konkrete Objekt den gebuchten Weltort und den normalisierten Objektnamen. Die Arbeit und ihre Frist gehören weiter zum jeweiligen Vertrag. Ein aktives oder bereits passiertes Hindernis behält ID, ursprüngliche Anlagezeit, Zustand und Verlauf. Ein deaktiviertes oder zerstörtes Objekt scheidet bei der Auswahl und Buchung aus. Ändert es sich nach Veröffentlichung, zieht die Gilde den ungültigen Auftrag bei der Annahme zurück. Eigenständige gleichnamige Weltobjekte sperren den Kandidaten, auch wenn sie verborgen sind. Sie werden weder offengelegt noch umgewidmet.

Ein bereits angelegtes Hindernis bleibt beim Aushangwechsel Weltbestand. So gehen Erinnerung, Verknüpfungen und tatsächlich gebuchte Veränderungen nicht verloren. Ein Vertragswechsel repariert keine Anlage. Das verhindert neue Dubletten. Es gibt keine nachträgliche Löschung aus Ereignisprotokollen und keine Migration von .297-Spielständen. Sollte es später eine ausdrückliche Reparatur durch die Welt geben, muss deren Zustand fachlich bewertet werden.

### Gegenprobe über 90 Spieltage

Gleicher Start in Alderwatch, Seed 7. Mit `registered({board:null})` beginnen. Pro Tag 1.440 Minuten vorrücken, bestehende gültige Angebote je Rang F und E ermitteln, nur freie Plätze mit `engineBoard` und `postBoard` auffüllen. Keine Annahme, keine bezahlten Aufrufe. Gezählt sind die Weltobjekte mit `work` und die unterschiedlichen Paare aus `at` und `name`. Abschließend alle erzeugten Ereignisse auf den Ausgangszustand erneut anwenden. [Messwerte](14_BRETTMESSUNG.json)

| Tage | Abgelaufene Angebote je Stand | .297 Objekte / davon doppelt | .298 Objekte / davon doppelt |
|---:|---:|---:|---:|
| 30 | 95 | 29 / 3 | 13 / 0 |
| 60 | 195 | 53 / 13 | 17 / 0 |
| 90 | 295 | 73 / 28 | 19 / 0 |

Beide Endzustände waren jeweils identisch mit ihrem erneuten Fold. Wegen der geänderten Ortsauswahl unterscheiden sich auch die angebotenen Aufgaben. Der kontrollierte Einzeltest in `tests/v4/quest_field.test.js` bucht deshalb zusätzlich dasselbe Ziel nach Ablauf und Rücknahme. Er prüft für Rückeroberung, Bewachung, Wegöffnung und Unterbrechung auch die bleibende Veränderung und eine fremde Identität. Auf .297 wechselte die ID schon im zweiten Durchgang.

## Q08 bestätigt und korrigiert

Bisher genügte eine passende lokale Population. Das erlaubte etwa Bienenstöcke an den Ruinen Nine Piers und Arbeitsstätten am Schrein Grey Cross. In `src/v4/quests/families/field.js` schränkt eine Tabelle die bereits nach Reichweite, Rang und Population geeigneten Kandidaten ein. Passende benannte Orte gehen vor. Gibt es keine, kommen nur geeignete Atlaslandschaften infrage. Fehlen auch diese, entfällt das Angebot.

| Aufgabe | Bevorzugte Orte | Beispiele für geeignete Landschaften ohne Landmarke |
|---|---|---|
| Rückeroberung | Hof, Mühle, Brennofen, Grube, Forsthaus | Wald, felsiges Gelände mit Hebezeug |
| Bewachung | Hof, Obstgarten, Wald | Feld, Hecke, Grasrücken |
| Vertreibung | Hof, Hütte, Forsthaus, Lager | Weiden oder Flussauen |
| Geleit | Arbeitsstätte, Lager, Furt | Ackerland oder Weiden |
| Rettung und Lebendfang | Wälder, Höhen, Höhlen und weitere passende Naturorte | Wald, Gebirge, je nach Ziel Feuchtgebiete |
| Wegöffnung und Signal | Furt, Mühle, Hof, Lager, Forsthaus | mögliche Fuhrwege, auf Fels und Kuppen mit Steinen anstelle von Baumstämmen |

Bergung nutzt weiter ihre eigenen ortsbezogenen Fundstücke. Beschaffung bleibt an die Gilde gebunden. Der Test für Ortstypen scheiterte auf .297. Mit der Korrektur bestanden beide neuen Gegenproben und die gesamte gezielte Questgruppe mit **41/41** Prüfungen.

In einer zweiten Messung mit `node tools/quests/board.mjs --seeds 150 --json` erschienen in Alderwatch bei F und E jeweils alle zehn Familien. 750 Aushänge pro Rang, kein zu kurzes Brett, keine doppelte Zielbindung. Die Zahl der Kandidaten sank auf 55 bzw. 29. Planung Median/p95 in ms bei F 0,72/2,82 und bei E 0,82/1,62. Das ist kein Verfügbarkeitsversprechen für jede Gilde. Die Geländezuordnung prüft Plausibilität, keine vollständigen Wagenrouten.

## Q09 bleibt offen

Kein Eingriff in Belohnungen, Zeitfenster oder Begegnungsraten auf Verdacht. Die Verteilung ist ungleich. Bei F kam Rückeroberung viermal unter 750 Aushängen vor. Im Naturtest die tatsächlich gesehenen und gewählten Angebote, ihre Verständlichkeit, Anreise, Wartezeiten, Rückkehr und Ablehnungsgründe auswerten. Kein Ausgleich über erzwungene Annahmen.
