# Wenn der Hieb einen Zauber vorbereitet

**Erproben würde ich eine verdiente Wahl zwischen Durchschlag und Schutz.** Ein zusätzlicher Angriff oder eine neue Leiste ist dafür nicht nötig. Die erste Barriere ist zu oft die sichere Routine. Mit kleinerem Schutz ändern sich die Gewinner in beide Richtungen. Eine reine HP-Schwelle entscheidet die Wahl schlecht.

## Zwei Lebenspunkte am Skelett

Seed 12502, L15, Startausrüstung, kein zusätzliches Passiv. Ein Skelett steht direkt vor dem Helden, der Schamane zwei Schritte weiter. Nach Heavy Slash hat das Skelett noch 57 HP, der Held 139. Jetzt kann der eigens entwickelte Piercing Arcane Bolt die Lücke nutzen.

- **Iron Warrior, volle Vorräte.** Die schützende Variante lässt dem Skelett 2 HP. Der Held absorbiert zwar 21 Schaden vom Schamanen, aber auch das Skelett schlägt wieder zu. Der Held fällt im fünften Zug. Mit Durchschlag stirbt das Skelett sofort. Drei weitere Zauber besiegen den Schamanen, 34 HP bleiben.
- **Spellbound Warrior, dieselben Punkte und Vorräte.** Das Klassenmerkmal bringt zusätzlich 8 MATK. Beide Varianten töten das Skelett. Der Schutz lässt 55 statt 34 HP. Mit nur 19 STA und 24 MP zu Beginn reichen die Zauber bis zum dritten Zug. Jetzt muss der Held aufschließen. Nur mit Schutz erlebt er den sechsten Zug und kann dem Schamanen die letzten 15 HP mit dem Grundangriff nehmen. 17 HP bleiben, mit der kleineren Barriere 2.

Es gibt andere Auswege. Die Routine mit Zauberpriorität und Guard gewinnt beide beschriebenen Iron- und Spellbound-Fälle mit vollen Vorräten bei 45 HP und den knappen Spellbound-Fall mit 12 HP. Das Beispiel zeigt die Folgen der Anschlusswahl bei sonst gleicher Taktik.

## Aufbau und Varianten

[Spielregeln](link.mjs) · [Figuren und Vorleistungen](setup.mjs) · [Routinen](match.mjs) · [Hauptdaten](results.csv) · [Nachprobe](reserve.csv)

1. Über [die vorhandenen Paarbelege](../../../../src/v4/skill_growth.js#L52-L102) zählen drei verschiedene qualifizierte Kämpfe mit zwei aufeinanderfolgenden Techniken. Für die geprüften Paare liefert die bisherige Kombinationsfunktion keine Entwicklung. Im Labor wird genau dieses verdiente Paar ausgewählt. Eine Technik nutzt ATK und STA, die andere MATK und MP. Thunderstone passt trotz physischen Schadens. Die Auswahl ist frei von Klassensperren.
2. Zieht ein bezahlter Einzelangriff dem Feind HP ab und bleibt dieser kampffähig, kann die andere Technik **nur im nächsten eigenen Zug am selben Ziel** die Nebenaktion mitbelegen. Wahlweise 25 % zusätzlicher Schaden dieses Treffers über die vorhandene Verwundbarkeit oder eine echte Barriere bis zum nächsten Zug. Preis zusätzlich vier Punkte aus dem Vorrat der ersten Technik. Ein verbrauchter Anschluss bereitet keinen weiteren vor. Bewegung, Guard oder ein anderer Angriff bleiben stattdessen möglich. Kein Bonus für bloßes Wechseln, Flächen oder Mehrfachtreffer.
3. Zwei gleich verteilte Warriors lernen aus der Engine einen dynamischen Zauber neben Heavy Slash. Die Rogues verbinden Guarded Cut mit Arcane Bolt oder Reedline Shot mit Thunderstone. Drei gewonnene Übungsduelle je Aufbau gegen L13–15-Keiler liefern über `endEncounterEvents` die tatsächlichen PP-, Laufbahn- und Paarereignisse. Hybrid ist nach zwei Siegen belegt. Aus dem echten E-Angebot wählen wir nach dem dritten Iron oder Spellbound. Level, Ausstattung, zusätzliche Lerngelegenheit und Erholung sind gesetzt, XP aus der Übung bleiben außen vor. Die gespeicherten Fortschrittsereignisse ergeben beim Wiederaufbau denselben Zustand.
4. Je mit und ohne eine über `definePassive` und `gainPassive` vergebene Eigenschaft, die bei Feindkontakt 4 % tatsächlichen HP-Schadens als Heilung nutzt. Fünf Lagen gegen Panzerbestie, Elitekeiler, Eliteschamanen, Skelett mit Schamane oder Elitekatze. Je volle Vorräte, 19 STA mit 24 MP oder 125 HP. Gleiches Seed je Vergleich, keine Einsicht in zukünftige Würfe. Andere Aktionen können die späteren Würfe verschieben.

## Ergebnisse

Je **2.880 Starts** auf Seeds 12500–12523. Alle Kämpfe endeten mit dem Tod des Helden oder der Niederlage aller Gegner. Mittel über alle Starts, auch frühe Niederlagen. Die sechs Kontrollen priorisieren Waffe, Zauber oder abwechselnde Techniken, jeweils ohne oder mit Guard bzw. Rückschritt bei freier Nebenaktion. Bei fehlender Reichweite oder Mitteln nehmen sie die nächste erlaubte Attacke. Alle wählen den ersten Gegner. Die Kombinationen spielen dieselbe Wechselroutine und nutzen freie Nebenaktionen nur für ihren Anschluss.

| Routine | Siege | HP übrig | STA bezahlt | MP bezahlt | Eigene Züge |
|---|---:|---:|---:|---:|---:|
| Waffe / Zauber / Wechsel | 1.906 / 1.758 / 1.899 | 55 / 47 / 51 | 17,5 / 4,4 / 11,8 | 12,8 / 38,0 / 24,0 | 4,18 / 4,27 / 4,26 |
| Waffe + Nebenaktion | 1.998 | 64 | 27,2 | 13,5 | 4,35 |
| Wechsel + Nebenaktion | 1.962 | 61 | 21,5 | 25,1 | 4,41 |
| Je Lage vorab gewählte Kontrolle | 2.023 | 69 | 17,9 | 23,1 | 4,25 |
| Durchschlag ohne Zusatzkosten, verkettbar / einzeln | 2.003 / 1.975 | 67 / 60 | 11,0 / 11,4 | 22,4 / 23,3 | 3,91 / 4,08 |
| Durchschlag bezahlt, verkettbar / einzeln | 2.005 / 1.967 | 65 / 59 | 15,1 / 15,3 | 23,8 / 23,6 | 3,96 / 4,11 |
| Barriere, 8 % der Maximal-HP aufgerundet, höchstens 24 | 2.078 | 67 | 16,5 | 25,2 | 4,43 |
| Durchschlag, ab halber eigener HP Barriere | 2.026 | 61 | 16,0 | 24,6 | 4,27 |

- **Kontrollwahl.** In jeder der 120 Zellen wählt eine separate Kalibrierung pro Kontrollroutine auf Seeds 12400–12403 nach Siegen, End-HP und weniger Zügen. Die Barriere gewinnt gegenüber dieser Auswahl 106 exklusive Kämpfe und verliert 51. Vier Seeds wählen fehleranfällig. Würde man rückblickend jeweils die siegreichste Kontrolle der Bestätigungsdaten nehmen, käme sie auf 2.086 Siege. Nur in 17 Zellen übertrifft die Barriere alle sechs Kontrollen, Durchschlag in vier.
- **Wo die Wahl trägt.** Gegen die Gruppe gewinnt die Barriere 70 exklusive Kämpfe gegen bezahlten Einzeldurchschlag und verliert neun. Gegen den Keiler steht es 9 zu 9, gegen die Katze 0 zu 0. Bei vollen Vorräten gewinnen diese Varianten 922 und 924 von 960, bei knappen Ressourcen 867 und 798. Trotzdem dreht allein der Wechsel vom vollen zum knappen oder verwundeten Start in keinem Seedpaar den exklusiven Sieger vollständig um. Meist geht ein Gleichstand verloren oder entsteht neu.
- **Dauerrotation verwerfen.** Ohne Zusatzkosten kann die Verkettung 5.582-mal auslösen und gewinnt 104 zusätzliche Kämpfe gegenüber gewöhnlichem Wechsel ohne einen einzigen Gegenverlust. Die Kosten allein ändern daran wenig. Das schafft einen Anreiz, die gleiche Tastenfolge abzuarbeiten. Gegen die vorab gewählte Kontrolle reicht es dennoch nur zu 63 exklusiven Siegen bei 83 Verlusten.
- **Passiv und Klasse.** Mit Kontakt-Heilung steigt der Wechsel von 941 auf 958 Siege je 1.440 Starts, die Barriere von 1.025 auf 1.053. Die beiden Schwertfiguren kommen bei Barriere mit identischer Eingaberegel auf 500 Siege als Spellbound und 454 als Iron je 720. Die Technikauswahl begünstigt gemischte Stats. Daraus folgt kein allgemeines Klassenranking.

### Überarbeitung auf bislang ungespielten Seeds

Barriere auf die effektiv bezahlten Punkte der ersten Technik begrenzt, höchstens 16. Ein rabattierter Heavy Slash gibt nun nur sechs Schutz. Seeds 12600–12615, je 1.920 Starts. Der Wechsel gewinnt 1.252, Einzeldurchschlag 1.289, die große Barriere 1.372 und die kleine 1.285. Exklusive Siege gegenüber Durchschlag fallen von **88 zu 5 auf 21 zu 25**. Der Preis ist deutlich. Die kleinere Barriere rettet weniger Figuren, und kostensenkende Passives schwächen sie indirekt. Dieses umgekehrte Zusammenspiel spricht gegen eine direkte Produktübernahme. Als nächste Gegenprobe einen festen kleinen Schutz ohne Kostennachteil testen.

## Wiederholung und Grenzen

Im Ordner dieser Datei mit Node 24 ausführen. Für einzelne Zugfolgen im letzten Befehl z. B. `sword none knot tired ward 12502` einsetzen.

```sh
node --test link.test.mjs
node run.mjs | cmp - results.csv
node reserve.mjs | cmp - reserve.csv
node run.mjs iron none knot full cut 12502
```

[Hauptlauf](run.mjs) mit 2.880 Kalibrierungs- und 34.560 Bestätigungskämpfen plus [Nachprobe](reserve.mjs) mit 7.680, zusammen **45.120**. Übungsduelle und Tests zählen separat. Die CSV-Zahlen sind Summen pro Zelle. `vsBest` meint exklusive Siege gegen die vorab gewählte Kontrolle, `Lost` die Gegenfälle. `health` misst Heilung, `hp` den Endstand. Der erste Lauf wurde verworfen, weil die vor dem Spielerzug gesetzte Barriere bei später Initiative zu früh ablief. Die Korrektur setzt sie nach der Aktion. [Tests](link.test.mjs) sichern beide Reihenfolgen ab.

Die Engine entscheidet Schaden, Verrechnung, Initiative und Wirkung. Der Laboradapter bucht den Aufpreis und hält die Gelegenheit im Encounter. Eigene Wahl, Speichern im Host und Darstellung stehen aus. Paarbelege aus der Engine dokumentieren qualifizierte Anwendungen. Für eine dauerhafte Freischaltung wäre noch zu prüfen, ob beide vorbereitenden Treffer im selben Duell dasselbe Ziel tatsächlich verletzt haben müssen.
