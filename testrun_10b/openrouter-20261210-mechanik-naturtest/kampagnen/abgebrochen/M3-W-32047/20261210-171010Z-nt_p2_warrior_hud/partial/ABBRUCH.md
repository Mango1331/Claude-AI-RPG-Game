# M3-W-32047 – technischer Abbruch

- Ursache: Neustart des Cloud-Containers um 17:25:54 UTC (Infrastruktur, kein Produkt- oder Spielerfehler). Guard, Warteschlange, Browser und SillyTavern-Instanz endeten gleichzeitig.
- Letzter Eintrag im Runnerprotokoll: turn 35: (Zeilen mit Zugbeginn: 35). Kein `run.json` (der Runner schreibt es erst am Ende).
- Unklarer Aufruf: der letzte Produktaufruf endete im Guard mit „fetch failed“ und hält seine Schätzung im Ledger (`hold`); er wird nicht wiederholt.
- Gesichert: der zuletzt von SillyTavern gespeicherte Chat (`chat.jsonl`, Stand 17:25:54 UTC) und das Runnerprotokoll.
- Technische Wiederholung mit eigener ID: M3-W-32047-T1 (gleicher Leitfaden, Seed und Startort) auf dem aktuellen Kandidaten.
