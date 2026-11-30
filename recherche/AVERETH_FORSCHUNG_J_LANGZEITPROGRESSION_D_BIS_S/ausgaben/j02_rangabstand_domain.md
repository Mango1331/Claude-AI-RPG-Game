# J02 · Relevanz niedrigerer Ränge und Rangunterdrückung (Ausgabe)

Produkt .277 (`cd5a9536`). Angreifer: Warrior-Blatt der Rangmitte (Fortschreibung nach Forschung E, Referenztechnik Heavy Slash P5, Waffe W1). Ziel: Bär (Normal) derselben Rangmitte. Schaden nach Produktformel `max(P − DEF, P × 0,1)` ohne Varianz und Deckung. **RECH, keine Kalibrierung.**

## T1 · Anteil der Ziel-HP je Treffer (Zeile Angreifer, Spalte Ziel)

| Angreifer \ Ziel | F | E | D | C | B | A | S |
|---|---:|---:|---:|---:|---:|---:|---:|
| F | 38.9 % (3) | 15.2 % (7) | 7.9 % (13) | 4.5 % (23) | 2.5 % (40) | 1.3 % (79) | 0.5 % (197) |
| E | 77.1 % (2) | 32.7 % (4) | 19 % (6) | 12.7 % (8) | 9 % (12) | 6.6 % (16) | 4.9 % (21) |
| D | 118.4 % (1) | 51.8 % (2) | 31.1 % (4) | 21.5 % (5) | 16 % (7) | 12.3 % (9) | 9.8 % (11) |
| C | 162.9 % (1) | 72.3 % (2) | 44.1 % (3) | 31 % (4) | 23.5 % (5) | 18.5 % (6) | 15.1 % (7) |
| B | 211.4 % (1) | 94.6 % (2) | 58.3 % (2) | 41.4 % (3) | 31.6 % (4) | 25.3 % (4) | 20.8 % (5) |
| A | 263.8 % (1) | 118.7 % (1) | 73.6 % (2) | 52.6 % (2) | 40.5 % (3) | 32.6 % (4) | 27.1 % (4) |
| S | 323.4 % (1) | 146.2 % (1) | 91 % (2) | 65.4 % (2) | 50.5 % (2) | 40.9 % (3) | 34.1 % (3) |

(In Klammern: Treffer bis zum Fall.)

## T2 · Beitrag niedrigerer Ränge gegen ein Ziel mit Rangunterdrückung

| Ziel | Angreifer | gleichrangig | ohne Unterdrückung: % / Horde | nur −20 %: % / Horde | core.19: % / Horde |
|---|---|---:|---|---|---|
| B | F | 283.2 | 8.1 % / 13 | 6.4 % / 16 | 1.2 % / 85 |
| B | E | 283.2 | 28.4 % / 4 | 22.7 % / 5 | 10.6 % / 10 |
| B | D | 283.2 | 50.4 % / 2 | 40.3 % / 3 | 22.1 % / 5 |
| B | C | 283.2 | 74.2 % / 2 | 59.3 % / 2 | 34.4 % / 3 |
| A | F | 353.4 | 3.9 % / 26 | 3.1 % / 33 | 1 % / 105 |
| A | E | 353.4 | 20.2 % / 5 | 16.2 % / 7 | 6.5 % / 16 |
| A | D | 353.4 | 37.9 % / 3 | 30.3 % / 4 | 15.6 % / 7 |
| A | C | 353.4 | 56.9 % / 2 | 45.5 % / 3 | 25.5 % / 4 |
| A | B | 353.4 | 77.6 % / 2 | 77.6 % / 2 | 77.6 % / 2 |
| S | F | 434.4 | 1.5 % / 68 | 1.2 % / 84 | 0.8 % / 129 |
| S | E | 434.4 | 14.4 % / 7 | 11.5 % / 9 | 3.6 % / 28 |
| S | D | 434.4 | 28.7 % / 4 | 23 % / 5 | 11.1 % / 10 |
| S | C | 434.4 | 44.2 % / 3 | 35.4 % / 3 | 19.1 % / 6 |
| S | B | 434.4 | 61 % / 2 | 61 % / 2 | 61 % / 2 |
| S | A | 434.4 | 79.3 % / 2 | 79.3 % / 2 | 79.3 % / 2 |

„%“: Schaden je Treffer im Verhältnis zu einem gleichrangigen Angreifer ohne Unterdrückung; „Horde“: Anzahl Angreifer für denselben Rundenschaden (lineare Summe).

## T3 · Verstärkung durch subtraktive Verteidigung (×0,65 vor DEF)

| Kraft/Verteidigung | ohne | mit ×0,65 | Minderung | mit zusätzlich −20 % |
|---:|---:|---:|---:|---:|
| 10 | 90 | 55 | 38.9 % | 51.1 % |
| 5 | 80 | 45 | 43.8 % | 55 % |
| 3 | 66.7 | 31.7 | 52.5 % | 62 % |
| 2 | 50 | 15 | 70 % | 76 % |
| 1.6 | 37.5 | 6.5 | 82.7 % | 86.1 % |
| 1.3 | 23.1 | 6.5 | 71.8 % | 77.5 % |
| 1.1 | 10 | 6.5 | 35 % | 48 % |

## T4 · Domaininhaber gegen niedrigere Ränge (Anteil Ziel-HP je Treffer)

Ziel: Warrior-Blatt der niedrigeren Rangmitte; core.19-Verstärkung nur gegen Ziele unter B (ab B: eigene Domain, keine Unterdrückung).

| Inhaber | Ziel | ohne Verstärkung | core.19 (×1,2 und +20 %) | Treffer ohne / mit |
|---|---|---:|---:|---|
| B | F | 164.8 % | 238.9 % | 1 / 1 |
| B | E | 75.3 % | 109.9 % | 2 / 1 |
| B | D | 46.1 % | 67.8 % | 3 / 2 |
| B | C | 32.4 % | 48 % | 4 / 3 |
| A | F | 206.5 % | 298.9 % | 1 / 1 |
| A | E | 95.1 % | 138.4 % | 2 / 1 |
| A | D | 58.8 % | 86.1 % | 2 / 2 |
| A | C | 41.7 % | 61.5 % | 3 / 2 |
| A | B | 31.9 % | 31.9 % | 4 / 4 |
| S | F | 253.9 % | 367.1 % | 1 / 1 |
| S | E | 117.6 % | 170.8 % | 1 / 1 |
| S | D | 73.2 % | 106.8 % | 2 / 1 |
| S | C | 52.3 % | 76.7 % | 2 / 2 |
| S | B | 40.2 % | 40.2 % | 3 / 3 |
| S | A | 32.3 % | 32.3 % | 4 / 4 |
