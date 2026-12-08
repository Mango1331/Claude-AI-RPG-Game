# Probe „Reparaturrückmeldung mit Fundstelle“ (vor der ersten Anfrage festgelegt)

Weiterer Kandidat, keine Produktänderung. Die Probe läuft erst nach dem Ende aller K3-Läufe, damit sie keine Kampagne belastet.

- **Fälle.** Die beiden Extractorantworten dieser Studie, deren Reparatur scheiterte und die den Lauf beendeten:
  - A0-24041, Eingabe 16, Delta 1 (`place.reported` mit verschachteltem `place.new`);
  - K3-24049b, Eingabe 5, Delta 5 (`memory` mit `regard`).

  Anfrage, Modell, Route, Temperatur und Reasoning sind unverändert aus dem Original (`case-*.json`).
- **Arme.**
  - Kontrolle: die allgemeine Reparaturbitte des Produkts, wörtlich.
  - Variante: dieselbe Bitte mit Fundstelle. Sie nennt das Delta, das beim Beginn des nächsten noch offen ist, und die dort offenen verschachtelten Objekte. Sie wird allgemein aus der Parserposition berechnet (`repair_probe.mjs where()`). Die richtige Stelle der Klammer wird nicht geraten.
- **Umfang.** n = 4 je Arm und Fall, also 16 Anfragen über den Studienwächter (Lauf `J-probe`, Anteil 0,03 USD).
- **Messung.**
  - Gültigkeit nach `tolerantJson` des Produkts.
  - Struktur bei A0-24041: `by`, `how` und `where` liegen auf Deltaebene. Das prüfe ich händisch am Text.
- **Aussage.** Die Probe ist ein Hinweis auf die Wirksamkeit, kein Nachweis. Eine Umsetzung bräuchte einen eigenen Kandidaten mit Release-Prüfung und natürlicher Gegenprobe.
