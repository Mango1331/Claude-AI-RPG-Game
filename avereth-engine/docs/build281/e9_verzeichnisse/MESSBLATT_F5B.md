# Messblatt F5b – gestufte Verzeichnisse (Etappe 9 Teil B)

Stand: Arbeitsbaum Etappe 9 (Teil A + B) auf `65286c80`. Vergleich „vor Teil B“ = `65286c80` + Teil A, also die Verzeichnisse von .280. CPU dieses Containers, keine Hostmessung, keine Providerrequests, kein Langlauf. Rohwerte: [`messung_281.json`](messung_281.json).

**Werkzeuge.** Vorhandene: `tools/replay/scaling262.mjs` (Produkt) und `go_ziele_rang.mjs` (Fachplan F). Dazu kurze Proben im Speicher auf vorhandenen Fixtures, nicht Teil des Produkts, wie die Skalenprobe aus Etappe 8: M-W-Kurzprobe, M-N-Stufenprobe, Korpus an/aus, Bytegleichheit bei Schalter aus. Erreichbarkeit, Stufen, Schalter, GEAR MARKET und Wissensleck prüft `tests/v4/r281_directories.test.js`.

## Ergebnisse

| Prüfmaß (Fachplan F §3.6) | Ziel | Ergebnis | Beleg |
|---|---|---|---|
| M-R Erreichbarkeit, Orte | 100 %, 0 Duplikate | 21/21 von der Kappe ausgelassene bekannte Orte per Name aufgelöst (`resolvePlaceRef`); GO `{new: Name}` bucht die bestehende ID, kein zweiter Ort | r281_directories Test 4 |
| M-R Personen, Gegenstände | 100 %, 0 Duplikate | jede anwesende Person und jedes Katalogding bleibt mit ID im Text (voll oder kurz); Schema-IDs mit und ohne Kappen gleich; abwesende begegnete Person per Rufname (Teil A) | Test 1, Test 4 |
| natürliche Kataloge | – | 89 Zustände des modernen Korpus: keine Kappe greift (höchstens 14 Orte, 16 Dinge) | Korpus an/aus |
| M-N natürliche Ziele | ≥ 95 % | 56/56 (100 %) in der gezeigten Stufe; höchstens 18 gezeigt, kein Zug gekappt; Zeilen von `go_ziele_rang.mjs` gleich .280 | M-N-Stufenprobe |
| M-W Wachstum 5.000/1.000 | ≤ 1,2-fach | Nutzerteil Planner ×1,08, Extractor ×1,06 (vor Teil B: ×1,54 / ×1,62; .279-Basis gemessen: ×1,6 / ×1,7) | M-W-Kurzprobe |
| kein Wissensleck | 0 | unbekannter Ort, nie getroffene Person und Ding anderswo kommen trotz Nennung in keine Stufe | Test 5 |
| Schalter aus | heutige Verzeichnisse | 58 Zustände: Planner- und Extractor-Katalogtext bytegleich mit „vor Teil B“ | Gegenprobe, Test 2 |

**GEAR MARKET (F-P7/ENT-325).** Im modernen Korpus ist der Markt in 20 von 89 Zuständen voll (Handel) und sonst kompakt. Planner-Hinweis 195 statt 1.817 Zeichen; Extractor kompakt 1.147 Zeichen (Kategorien, BASES, QUALITY). Katalogtext gesamt: Planner −17,9 %, Extractor −9,0 %.

**Skalenprobe `scaling262.mjs` (Katalogzeichen Planner/Extractor):**

| Szenario | vor Teil B | Etappe 9 an |
|---|---|---|
| original | 7.411 / 9.755 | 5.787 / 8.657 |
| 1.000 Orte (sites) | 97.127 / 156.299 | 7.059 / 9.929 |
| 200 Dinge (bag) | 19.391 / 21.735 | 14.567 / 17.437 |
| 150 Anwesende (people) | 23.281 / 25.625 | 13.267 / 16.137 |
| 30 Verträge (jobs) | 37.031 / 39.375 | 12.126 / 14.996 |
| alles (large) | 154.597 / 213.769 | 29.658 / 32.528 |

Die Bauzeit je Zug (Median) ist im Rauschen gleich, zum Beispiel large 134–157 ms gegen 134–159 ms.

## Komplexität

- **Geschützte Stufe:** wächst mit dem Zug, nicht mit der Kampagne. Dazu gehören Ausgänge, Ketten von hier und von den Zielen, aktive Jagdorte, Nennungen in Spielertext und letzter Antwort, Begleiter und Handelnde.
- **Gereihte Stufe:** gekappt (Orte 24, Ahnen 24, Dinge 16 voll, Verträge 6 ausführlich, Anwesende 12 voll).
- **Linearer Rest:** Kurzzeilen je gehaltenem Ding über 16 (etwa 40 Zeichen), je aktivem Vertrag über 6, je anwesender Person über 12. Dazu der Zähler der nicht gezeigten Orte. Das ist Inventar- bzw. Szenengröße, nicht Nachrichtenzahl.

**Nicht gemessen:** ein echter 5.000er-Lauf. Es gibt keine Chats, und Langläufe sind nach Nutzeranweisung ausgeschlossen. M-W ist per Kurzprobe auf den Zählgrößen der .279-Basis belegt.
