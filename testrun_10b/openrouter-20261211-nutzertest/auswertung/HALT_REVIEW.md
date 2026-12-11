# Prüfung der Wächter-Sperre (meter/halt.json) – Nutzertest 11.12.2026

## Halt 1 (00:53:27 UTC)

- **Auslöser:** Planeraufruf `N1-G-41004#1796949660064` (Lauf N1-G-41004, Zug 13, Rolle `plan`). HTTP 200 nach 9213 ms,
  aber der Antwortkörper bestand nur aus Leerzeichen und Zeilenumbrüchen (Keep-alive-Polster von OpenRouter, danach
  Verbindungsende ohne JSON). Damit gab es keinen Anbieter, keine Kennung und keine Kosten; der Wächter sperrte nach seiner
  Regel „200 ohne Anbieter“.
- **Wirkung im Produkt:** Der Planer meldete „Remote completion is unknown. No automatic retry was sent.“ und der Lauf
  endete als `planner_failed` nach 12 gewöhnlichen Eingaben (Meilenstein 1/2). Kein stiller Neuversuch, keine
  Doppelbuchung.
- **Folgen der Sperre:** N1-GX-41001 (alter Spieler, Zug 3) und N1-TX-41004 (alter Spieler, vor Zug 1) bekamen 402 und
  endeten (Klasse 6, Infrastruktur). Die Warteschlangen starteten keine weiteren Läufe (N1-B-41001, N1-H-41003,
  N1-T-41004 noch offen).
- **Abrechnungsprüfung** (`harness/billing_close.py`, Schlüsselstand über den Proxy, ohne Zugangsdaten):
  - Start 18.59987906, 00:54 UTC 18.75868717 → Zuwachs 0.158808 USD.
  - Ledger 0.160175 USD (376 abgerechnete Aufrufe). Differenz Schlüssel − Ledger −0.001367 (Schlüssel läuft nach).
  - Der unklare Aufruf hält seine Reserve 0.00296717 weiter im Ledger (`hold`); nichts wird zurückgesetzt.
  - Zweite Lesung siehe unten.
- **Route:** Alle 376 beantworteten Aufrufe mit Anbieter kamen von Wafer (keine `route_violation`).
- **Einordnung:** Transport/Anbieter (Klasse 6), kein Produkt- und kein Abrechnungsfehler. Die Sperre wird nach dieser
  Prüfung aufgehoben (Datei als `meter/halt-1-20261211T0053Z.json` archiviert), die betroffenen Läufe werden mit Suffix
  `-T1` neu gestartet; die abgebrochenen Läufe bleiben im Archiv.
- **Zweite Lesung 00:55:52 UTC:** 18.76005444 → Zuwachs 0.160175 USD = Ledger 0.160175 USD. Der unklare Aufruf wurde
  nicht zusätzlich berechnet. Sperre aufgehoben um 00:56 UTC.
