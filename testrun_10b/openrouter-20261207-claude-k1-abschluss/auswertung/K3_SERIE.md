# K3-Serie (vor der ersten Provideranfrage festgelegt)

Zeitpunkt: nach der Entblindung der Gruppe blind-k1 (Lesungen vor der Entblindung festgeschrieben) und während der K2-Serie.
Von der K2-Serie lag nur das Ende von K2-24046 vor (Niederlage in Eingabe 26), keine Lesung.

| Lauf | Commit | Grund |
|---|---|---|
| K3-24041, K3-24042, K3-24046, K3-24049 | `ac67d8aa3677483713edea3df1743ed9fc51f615` | Schlusskandidat K3 = K1 + K2 + Brett-Ortsidentität. Ausgelöst durch K1-24046 (R01): Der Jagdort des Bretts war eine Namensvariante des Startorts. Die Hundepopulation lag an einem zweiten Ort, und jede Kreatur wurde verworfen. Die Klasse ist vorbestehend, A0 verwirft identisch. |

- Gleiche Seeds, Personas, Anleitung und Runner. Die Overlay-Hashes sind identisch mit K1/K2 und dem Codex-Manifest: driver `73dc2dd1`, run_live `aba59399`, blind_playability `232a245f`, guide `3c065189`.
- Gleiches Modell und gleiche Route, Reasoning low, Lesepause 2 s, 80 Eingaben, 150 Minuten.
- Start erst nach den beiden folgenden Bedingungen:
  - Die Release-Prüfung mit beiden Korpora ist auf `ac67d8aa` bestanden. Sie läuft nach Ende der K2-Serie und ohne laufende Läufe, damit die Latenz nicht verfälscht wird.
  - Der Push ist erfolgt, und der Remote-HEAD ist verifiziert.
- Anteil je Lauf 0,30 USD. Die globale Obergrenze bleibt 2,95 USD mit Schlussreserve 0,03; es gibt keine Erweiterung. Erwarteter Gesamtstand nach der Serie: etwa 2,3–2,4 USD.
- Alle vier Läufe starten gleichzeitig; es gibt keine Paarreihenfolge. Der Vergleich gegen A0 sowie K1/K2 desselben Seeds ist deskriptiv und keine Paarung im Sinne des Hauptvergleichs. Die A0/K1-Paare bleiben die Vergleichsgrundlage.
- Die Lesung erfolgt in der eigenen Blindgruppe blind-k3 nach `LESEAUFTRAG.md`.
- Gegenproben, ausgewertet mit `harness/k23-gelegenheiten.py`:
  - **K3:** Das Brett schafft oder nennt einen Ort als Attributvariante eines bekannten Orts (Jagd- oder Vertragsort). Bei K3 sollte daraus kein zweiter Ort entstehen; dann folgt keine `population`-Ablehnung auf einer Doppelpopulation.
  - **K2:** Betreten einer erzählten Gildenhalle ohne Niederlassung.
  - Fehlt eine Gelegenheit, wird das ausgewiesen.
