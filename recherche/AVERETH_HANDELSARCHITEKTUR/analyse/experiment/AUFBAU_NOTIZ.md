# Aufgabe A · Prototyp src/v5x (Notiz)

- Stufe 0: Commit 236ccf07. X0 5051/5070, 19 Fehler = Baseline-Menge. TAKE-Wächter V2, Begründung in exp/x0/X0_notiz.md.
- Prototyp: 9 Module, 667 Zeilen gesamt (533 ohne Leer- und Kommentarzeilen). Kein Regex auf Prosa in Buchungsentscheidungen.
- Tests: tests/v5x, 10 Dateien, 50/50 grün (`node --test tests/v5x/*.test.js` oder `node tools/test_profile.mjs v5x`).
  - `node --test tests/v5x/` läuft unter Node 22 nicht, weil das Verzeichnis als Modul gelesen wird.
- Nachlauf `current` mit Prototyp (out/v5x_current.json): 5051/5070, 19 Fehler, identisch mit der Baseline (0 neu, 0 weg). 598 Dateien; v5x ist nicht in `current`.
- Funde beim Testen:
  - Die Annahme einer Quote ohne Menge buchte 1 Stück statt der quotierten Menge. Behoben in consent.js; die Quote gilt für ihre Menge.
  - Die OFFERS-Zeile hieß „he sells/he buys“ mit unklarem Subjekt; jetzt „Alaric sells/buys“.
  - Unter .301 sind die Records der II-B-Chats ohne plan.raw und extraction.raw. Nur T88 lässt sich mit Originalantworten nachspielen.
  - Der A0-Arm auf T88 M180–M198: Geldereignisse wie im Lauf bis auf M192 (nur Felder des Angebots) und M196. In M196 behält .301 elf Gebotszeilen und lässt t196.7 nicht verfallen. Das ist ein Verhaltensunterschied der Engine, kein Fehler des Helfers.
  - Skripte: exp/v5x/a0arm_t88.mjs, a0arm_192.mjs.
