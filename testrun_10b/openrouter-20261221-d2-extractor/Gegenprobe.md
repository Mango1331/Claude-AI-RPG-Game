# Gegenprobe zu D2 und Extractor H

Lokale Prüfung ab `8160e384` mit Node 24.22.1. Die nachgestellten Fehlpläne und Ereignisfolgen testen Schutzregeln. Sie messen keine Fehlerhäufigkeit. Die beiden H-Fälle stammen aus den gespeicherten Modellantworten und deren Ereignissen. Keine neuen Modellaufrufe.

## Spielerhoheit und Kampf

* **Einzelziel mit zwei Namen.** Auf `74484f2f` liefert `twoSightings(true)` aus `tests/v4/arch4_unlisted.test.js` zwei Wölfe. Beim vollständigen Aktionszitat „I spare Grey Wolf A and cast Flame Lance at Grey Wolf B.“ mit absichtlich falschem Planziel `mon.old` stirbt der geschonte A mit 23 → 0 HP. Alaric verbraucht 16 MP. Nur B im Zitat ergibt B. In `src/v4/planner.js` Zeilen 974–994 und 1405–1420 bricht die Auflösung ab, sobald der Name des Planziels ebenfalls vorkommt. Für widersprüchliche Einzelziele ist die bestehende Rückfrage der sichere Weg.
* **Reichweite der Rückfrage.** Eine ungeklärte Sichtung blockiert den falschen Ersatz unmittelbar und nach einer Rückfrage. Nach einem regulären Beobachtungszug mit leerer Übernahme konnte derselbe Fehlplan wieder A treffen. `src/v4/unlisted.js` Zeilen 98–108 liest nur die letzte Ablehnung. Bei vollständig fehlenden Akteuren bleibt die Zielbindung damit begrenzt.
* **Kampf zwischen Dritten.** Bei „Nela attacks the hunter. Vera attacks Alaric.“ und alleiniger Meldung von Vera trat Nela auf `1b07dcad` über die Gruppenregel bei. Mit dem Namen Oren blieb sie draußen. Auf `82df5df7` kämpft in beiden Fällen nur Vera, auch bei „Nela is fighting Oren.“. Siehe `src/v4/world.js` Zeilen 3528–3540 und `tests/v4/pulse_ii.test.js` ab Zeile 464.
* **Getrennte Gefährten.** Nach Doles misslungener Flucht konnte eine gemeinsame Erinnerung an seine erfolgreiche Flucht bestehen bleiben, wenn die Meldung über Doles Rückkehr fehlte oder später kam. Dole selbst blieb abwesend. Die Korrektur in `74484f2f`, `src/v4/world.js` um Zeile 2700, prüft die Trennung direkt. Beide Negativproben und die Kontrollen für Alarics eigene Erinnerung und die gemeinsame Flucht bestehen.

## Weltübernahme und Grenzen

**H im Notlauf.** In Hazel M44 fordert der kurze Auftrag sechs Zeilentypen an, enthält aber weiterhin Hinweise zu Fäden. Die Wiederholung liefert einen zusätzlichen Faden. Der vollständige Validator übernimmt `thread.t9.1` samt Inschrift. Das Dokument scheitert am Typ von `desc`. Der Auftrag begrenzt die Ausgabe auf Prompt-Ebene. Maßgeblich bleiben `src/v4/extract.js` Zeilen 28–31 und 168–180 sowie `src/v4/runtime.js` Zeilen 1466–1473. In Ford M26 verhindert `pc_inventory` die Messerabgabe. Eine Erinnerung bei Salter legt die Übergabe dennoch nahe. Eine spätere Fehlentscheidung daraus ist nicht belegt.

**Gebietsauswahl.** Auf `82df5df7` prüft `src/v4/pulse_encounter.js` Zeilen 210–215 die Stufengrenze erst nach Wahl der ersten möglichen Einzelart. In `vale-09a` verdeckt so der Bark Walker auf Stufe 12–14 den Leaf Wolf auf Stufe 4–7 für einen Helden auf Stufe 5. Von 225 Atlaswildnissen mit Risiko ab 3 lassen 67 im idealisierten freien Szenenfenster die zusätzliche Initiative zu. Bei Suche bis zur ersten Art mit ebenfalls passender Stufe und passendem Rang wären es 90. Diese Alternative ändert die örtliche Reichweite der Erlaubnis. Tatsächliche Angriffe hängen weiterhin von Erzählung und Übernahme ab.

## Prüfumfang

Auf `74484f2f` bestanden 90 von 90 Tests aus `v4_extract`, `arch4_unlisted`, `pulse_ii`, `party_return`, `wild_brief`, `arch4_failsoft` und `handel_stufe1_ankauf`. Die zusätzlichen Fehlpläne oben liefen getrennt davon.

In einer weiteren Gegenprobe mit noch unbekannten Namen löste ein zuerst gemeldetes `intent` bei „Nela attacks Alaric. Vera is fighting Oren.“ die Zuständigkeitsprüfung aus. `src/delta.js` Zeilen 1040–1044 meldet neben der Absicht eine Namensänderung. `src/v4/ownership.js` Zeile 257 erlaubt dafür nur Kampfereignisse. Die Prüfung ist im Produkt deaktiviert. Ein Absturz im Spiel ist damit nicht belegt.
