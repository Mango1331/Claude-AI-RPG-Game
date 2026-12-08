# Ergebnis der Probe „Reparaturrückmeldung mit Fundstelle“ (08.12.2026, ca. 01:06 UTC)

Die Probe umfasste 16 Anfragen über den Studienwächter (Lauf `J-probe`) und kostete 0,0105 USD. Zwei Anfragen endeten mit HTTP 429; sie zählen nicht. Die Rohantworten liegen in `probe-results.jsonl`.

| Fall | Arm | gültig (`tolerantJson`) | Struktur von Delta 1 richtig (`by`, `how`, `where` auf Deltaebene) |
|---|---|---|---|
| A0-24041 E16 | allgemein (Produkt) | 3/4 | 2/4: einmal zusätzlich ein fremdes Feld `"false"` (Schemafehler); einmal stehen `by`, `how`, `where` in `place` |
| A0-24041 E16 | mit Fundstelle | 4/4 | 3/4: einmal stehen `by`, `how`, `where` in `place` |
| K3-24049b E5 | allgemein (Produkt) | 3/3 | – |
| K3-24049b E5 | mit Fundstelle | 3/3 | – |

Einordnung:

- **Die ursprünglichen Fehlschläge waren zum Teil Zufall.** In der Wiederholung gelingt die allgemeine Reparaturbitte des Produkts in 6 von 7 Fällen, die Variante mit Fundstelle in 7 von 7.
- **Kein belastbarer Unterschied.** Der Unterschied zwischen den Armen ist bei dieser Fallzahl nicht belastbar. Beide Arme legen in je einem Fall Felder in den falschen Container. Das bestätigt, dass die Engine die Klammer nicht selbst setzen sollte.
- **Wirksamere Linie: wiederholen statt abbrechen.** Wirksamer als eine andere Formulierung wäre wohl eine zweite Reparaturrunde bei Strukturfehlern statt des Laufendes. Das kostet einen zusätzlichen Modellaufruf je Fehlerfall: 7 Fälle in 3.728 Extractoraufrufen. Für eine Umsetzung bräuchte es einen eigenen Kandidaten.

**Abweichung vom Plan.** Die Probe lief nicht wie in `PROBE.md` vorgesehen nach allen K3-Läufen, sondern zeitgleich mit K3-24042c. Siehe `K3_SERIE_NACHTRAG.md`, Ergänzung 4.
