# Notiz Korrekturrunde (Aufgabe E), 2026-12-16

Arbeitsbaum `experiment/trade-architecture:avereth-engine`, Zweig `experiment/trade-architecture`, Ausgang HEAD `4fadad15`.

## Vorgehen
- Vorzustand gesichert: `vorher/` (out/v5x/*.json, rows/adversarial.json).
- Eine Korrekturrunde K1–K13 nach KRITIK §8; nur Grundmechanismus, keine Wortlisten, kein Prosa-Regex. Nicht korrigiert:
  F19 (Fragesperre bräuchte PRICE_QUESTION-Regex), Testbias außer S5, „OFFERS nur im Handelszug“ (strukturell).
- Latenter Fehler gefunden: angenommene Verkaufsquote nicht buchbar (A0 bookSale verlangt festes Gebot) → Materialisierung
  als festes Gebot je Gegenpartei.
- Bench (`tools/v5x/bench.mjs`) musste die Summe nennen („Yes, 123 gold for the lot.“), sonst quotet die Blindgrenze.
- `code_measure.mjs`: SONDER-Regeln für 7 neue Verzweigungen ergänzt (countOf, line.qty === 1, quoted, no/ambiguous).

## Ergebnisse
- tests/v5x 146/146 (24 Dateien); gegenproben 105 Läufe; adversarial 44 Läufe.
- X0: `test_profile current` 5070/5051/19, Fehlermenge = Basis (0 neu, 0 weg), 216,8 s → out/v5x/x0_final.json.
- Fehlerkatalog: v5x K27 N37 D2 P4 (vorher K27 N36 D2 P4); geändert nur T88 gut (+Tresenfassung) und T88 F6 ohne Wächter K→N.
- Adversarial v5x: K7 N18 P9 (vorher K1 N13 P16). A0 K2 N3 P3; .300 K2. S0b A0 N→K.
- X4: Markt Erzähler +452 → Stopp; Ort +169; Planner S3 −899 (vorher −615); statisch −1188 / −760.
- X5: T88 ohne Betrag 9/3/1 (vorher 6/2/0); Tresen 5/2/0.
- X6: 765/597 (vorher 677/538); Sonderlogik 103/67 (vorher 90/58), 13 Kategorien.
- X7: T88 1,29/1,91 ms; L77 0,39/0,50 ms.
- Korpusskripte erneut: byte-gleich.

## Dokumente
- docs/v5x/ERGEBNISSE.md neu; MESSUNG.md mit Abschnitt „Korrekturrunde“ und Vorher-Werten; README.md Verweis, Module, API;
  KRITIK.md Stand-Hinweis.
