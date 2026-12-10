# Abnahme am Kandidaten K13 (`2d7332ea` = `d75211ce` + KR2-13)

Gemessen im sauberen Arbeitsbaum `.wt/FA` (detached `2d7332ea`), mit niedriger Priorität neben laufenden Live-Kampagnen
(keine Host-/ST-Tests parallel zu Live-Läufen, siehe `../abnahme/sandbox_incident/README.md`).

| Prüfung | Ergebnis | Protokoll |
|---|---|---|
| `npm run test:release` | 436 Testdateien + 2 Korpusvergleiche, 4.333/4.333, 244,2 s, OK (am Vorstand `d75211ce`: 4.331, Differenz = 2 KR2-13-Tests) | `release.log` |
| darin Batch-Replay | Referenz `b7e4dc9a`, 2.235 Fälle, 0 abweichend | `release.log` |
| darin Modern-Replay / Gebietsprobe K1-07 | 298 Fälle, 0 offen; K1-07 ok | `release.log` |
| `npm run test:tools` | 37 Dateien, 250/250 | `tools.log` |
| Kern und Replays vor dem Commit (Arbeitsbaum `.wt/arch`) | Kern 385 Dateien OK; Batch 2.235/0; Modern 298/0 | Experimentregister KR2-13 |
| isolierter Host-Smoke (`smoke:st:isolated`, `--mode both`) | erst nach dem Ende aller Live-Läufe | `st_isolated*.log` |
