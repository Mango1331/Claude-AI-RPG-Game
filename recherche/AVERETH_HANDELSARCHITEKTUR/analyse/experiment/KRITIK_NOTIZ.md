# Notiz adversariale Prüfung (Experiment Handel)

- Geprüft auf e1f1361d; neu: tests/v5x/adversarial.test.js (17 Tests, 38 Läufe), docs/v5x/KRITIK.md. src/v5x nicht geändert.
- Proben: probe2–probe17.mjs (Prototyp-Szenarien, A0-Vergleich, Stufe 0 auf Branch und .300, Korpus-Scan).
- Rohzeilen Gegenproben: rows_all.json (V5X_OUT), neue Läufe: adversarial_rows.json.
- Neue P im Prototyp: F11 falsche Zeile, F12 Menge/Verkauf ohne Menge, F13 Verkauf statt Kauf, F15 pay andere Zahl,
  F16 pay+propose, F17 Labelvariante (Dienst ohne Objekt; Dolch unter Fenster), F18 Übergabe über A0-Gabepfad,
  F19 Preisfrage, F20 (ohne Wächter), F25 vertauschte Antworten.
- Stufe 0: S0a (hingelegter Brief unerreichbar), S0b (Korpus User30 M90 ring of keys, Besitzer tot) – .300 nimmt beides.
- Messungen reproduziert (code_measure, bench, sechs Korpusskripte byte-gleich). X4 ohne Marktplatz/Nicht-Handelszug am
  Handelsort gemessen; OFFERS auf T88 + 4 Sitze: 2.245 Tok.
