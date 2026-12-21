# Wenn die Weltübernahme abbricht

### Gesamtergebnis aller 13 Partien

Von [220 Übernahmen](auswertung/extraction.tsv) endeten 178 nach einem normalen Erstaufruf. 42 erste Antworten liefen ins Ausgabelimit, 35 davon wurden mit einem verkürzten Auftrag wiederholt. Auch die 42 betroffenen Züge endeten mit `extract.applied`. Der Status allein unterscheidet keine vollständige von einer teilweisen Übernahme. In den [255 Belegen](auswertung/versand/anfragen.tsv) sind 34 der 42 abgeschnittenen Antworten leer. Das einzige weitere Längenlimit aller Rollen betraf eine Gruppenentscheidung in Hazel S54.

Für alle 42 betroffenen Erzählzüge erschien die [Warnung auf der Bühne](auswertung/hud-hinweise.tsv). Die 43. Warnung in Cliff M86 hat eine andere Ursache. Belegzeile 210 endete regulär nach 3.671 Ausgabetokens. In zwei Meldungen zum Handlungsfaden fehlte `status`. Die Engine speicherte unter anderem zwei Fakten und wies die betreffenden Zeilen ab. Dem Spieler verriet die Meldung nur die Anzahl der unlesbaren Zeilen.

### Frühere Teilstichprobe aus sieben kurzen Partien

**13 von 87 Erstaufrufen erreichten das Ausgabelimit von 4.000 Tokens.** Alle 87 Schritte endeten mit `extract.applied`. Die 13 Abbrüche führten jeweils zu einer Teilübernahme. Jeder der sieben hier erfassten Pilotläufe war betroffen. Schon in W3 (Ash einschließlich AshB und Briar) erreichten 11 von 53 Erstaufrufen das Limit.

## Was trotzdem im Spiel ankam

- **Zehn leere Antworten.** Die Engine versuchte es je einmal mit einem kürzeren Auftrag und 6.000 Tokens. Alle zehn Versuche lieferten verwertbare Daten. In Bach S29/M20 kamen der Kiesstrand, 60 Minuten Reisezeit, ein Reiher und die bereits bekannte Wühlmaus im Zustand an. In Regen S14/M14 wurden die Zöllnerin und Stroud eingetragen. Die Zeile `offer_line` wurde als unbekannt verworfen. Die später bestätigte Zahlung von drei Gold wurde in S18 separat gebucht.
- **Drei abgebrochene Personenzeilen.** Bei 529, 371 und 275 sichtbaren Zeichen gab es bereits verwertbare JSON-Zeilen und keinen zweiten Aufruf. Rain S23/M20 behielt Hedden’s pens, 15 Minuten Reise und einen Hund außerhalb der aktiven Szene. Der Mann am Tor sprach schon, doch `npc.hedden` trat erst in S24/M22 ein. Regen S13/M12 behielt 60 Minuten Reise und zwei Wildschweine. Der Satz über den Ochsentreiber brach ab, die angesprochene Zöllnerin erschien erst in M14. River S15/M10 behielt die Position SHORT des Wilderers. Die Zeile über seinen Bruder blieb unvollständig.
- **Identitätsfehler trotz erfolgreicher Übernahme.** Ford verzeichnete den Tod von `npc.bandit_road_1` in S29/M15. Zwei Notantworten über denselben erzählten Toten erzeugten weitere tote Personen, `npc.npcorchard_dead` in S47/M26 und `npc.dead_roadman` in S56/M30. Die ursprüngliche Personen-ID fehlte bei beiden Schritten bereits im regulären Extract-Auftrag. Die Duplikate sind belegt. Ob ein größeres Ausgabelimit sie verhindert hätte, bleibt offen.

## Länge und Ursache

| Erster Aufruf | Schritte | Median Erzählwörter | Median Eingabetokens | Median Extract-Zeit einschließlich Zweitversuch |
|---|---:|---:|---:|---:|
| stop | 74 | 272 | 10.912 | 13,8 s |
| length | 13 | 349 | 11.049 | 37,2 s |

Ab 300 Erzählwörtern erreichten 9 von 34 Erstaufrufen die Grenze. Bei kürzeren Antworten waren es 4 von 53. Die Gruppierung ist beschreibend. Länge, Szeneninhalt und Variante wechseln zugleich. Alle 97 Aufrufe liefen laut Beleg über Wafer mit `z-ai/glm-5.3-flash` und `reasoning_effort=low`. Alle 13 Abbrüche meldeten genau 4.000 Ausgabetokens. Wo diese Tokens bei leerem Text verbraucht wurden, schlüsseln die Belege nicht auf. Die zehn Zweitversuche beanspruchten zusammen weitere 149,5 Sekunden.

Der erste Systemtext umfasste 39.030 Zeichen. Der Notauftrag mit 11.384 Zeichen beschränkt die vorgesehenen Weltmeldungen auf Personen, Kreaturen, Dinge, Orte, Halt und Tod. Jede Notantwort gilt als Teilübernahme. Schon eine lesbare Zeile genügt, damit der reguläre Parser den verwertbaren Teil übernimmt. Selbst bei komplett fehlender Antwort sieht W3 für normale Weltzüge Standardfolgen wie Ankunft oder PULSE-Halt vor. Dieser letzte Fehlerpfad trat hier nie ein.

**Empfehlung.** Zuerst dieselben Szenen mit unverändertem Vollauftrag und 6.000 Tokens im Erstversuch vergleichen. Die bisherigen Zweitversuche ändern zugleich Auftrag und Limit. Neben Leerantworten und Latenz sollten fehlende Kontakte, doppelte IDs und übernommene Angebote geprüft werden. Für Ford separat die Identität des jüngst besiegten Gegners im Extract-Katalog sichern. Keine pauschale Kürzung der Erzählung aus dieser Stichprobe ableiten.

## Nachvollziehen

Vorläufige Teilstände der sieben Segmente, jeweils bis zum angegebenen lokalen Schritt. S zählt Schritte ab 1, M die Chatnachricht ab 0 ohne Metadaten. Die Tabelle verknüpft `*.raw.jsonl.receipts[.gz]` über die Aufruf-ID mit den Ereignissen im Tape. `receiptLines` zählt ab 1. Wörter sind durch Leerraum getrennte Teile des gespeicherten Erzähltexts. Gemessen wird die Summe der Extract-Belegzeiten je Schritt.

```sh
python3 werkzeuge/extraction.py --root kampagnen --out extraction.tsv Bach=49 Brook=35 Ford=62 Rain=46 Regen=44 River=20 Shower=35
```

Ohne Segmentliste werden alle vorhandenen Belege berücksichtigt. Noch nicht im Tape belegte Schritte stehen als `unlinked` separat. W3-Code siehe `avereth-engine/src/v4/runtime.js` Zeilen 83, 1370–1495, 1551–1588 und 1630–1655 sowie `src/v4/extract.js` Zeilen 22–30 und 208–220.
