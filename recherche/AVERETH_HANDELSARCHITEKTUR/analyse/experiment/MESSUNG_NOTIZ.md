# Notiz Aufgabe D · Messungen (Arbeitsstand, deutsch)

- Werkzeuge im Worktree: tools/v5x/{code_measure,prompt_measure,bench,metrics}.mjs; Ergebnis out/v5x/v5x_metrics.json; Bericht docs/v5x/MESSUNG.md.
- X0: test_profile current zweimal (212,0 s und 207,9 s): 5.070/5.051, 19 Fehler = Basis c5ba68ec (0 neu, 0 weg). tests/v5x 128/128; `node --test tests/v5x/` (Verzeichnis) scheitert unter Node 22 (Cannot find module).
- X4 [E]: Planner statisch −1.197 Tok, je Handelszug −615 (S3, lange OFFERS-IDs) bis −1.085; Erzaehler-Handelsblock −102 bis −949; Extractor statisch −760, je Zug −989 bis −1.216; Reise −1.197/0/−1.047. Erfuellt, Extractor knapp. Empfindlich: doppelter PROTO_PLANNER -> S3 −232 (unter −500); Kurz-IDs helfen (+259 statt +582).
- X5: nicht erfuellt. Pflicht roh: S1-Freitext 9>4, S11 18>10, S5 nicht vergleichbar (100 vs 5 Swipes). Zaehlasymmetrie: A0-Arme ohne Abschlusserzaehlung; normiert S1-Freitext 9>6, S11 18>12, Rest <=. Ursachen: Blindgrenze/gesehen (U7), Feilschen als Zug, Bindung beim Erstkontakt, Eigentum-Quote.
- X6: src/v5x 677 Zeilen (538 Code), 1 Regex (SUPPLY auf Gegenstandsnamen), 0 Regex auf Prosa in Buchungsentscheidungen; ersetzte Spannen kern 2.004 (Soll 1.700–2.400), +408 erweitert. Erfuellt.
- Sonderlogik: 13 Kategorien (5 aus §2.4 + 8 weitere, davon 4 Adapterkosten der A0-Buchungsfunktionen), 58/90 Verzweigungen -> Ziel <=8 nicht erfuellt.
- X7: T88 Median 1,38 ms, p95 2,13 ms (Einzellauf 1,25/1,57); A0 bookSale inkl. Klon 1,17/1,83; structuredClone dominiert. Erfuellt.
- Wortmuster [E]: vorher 245 (+9 rules words), nachher 127 kern / 92 erweitert (Ziel 110–140).
- Probe tools/v5x/_probe_capture.mjs nach exp/messung verschoben (nicht committet).
