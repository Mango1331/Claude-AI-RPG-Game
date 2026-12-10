# Endabnahme am Kandidaten K14 (`11d7ab1b` = K13 `2d7332ea` + KR2-14)

Gemessen im sauberen Arbeitsbaum `.wt/FA` (detached `11d7ab1b51db4a93e6a4a2c125f46c8a2840fb0b`). Release und Tools liefen um 04:49 UTC neben den letzten Live-Läufen mit niedriger Priorität. Host-Smoke und Revisionsprobe liefen erst nach dem Ende aller Live-Läufe (Regel aus `../abnahme/sandbox_incident/README.md`). Rückgabecodes stehen in `rc.txt`.

| Prüfung | Ergebnis | Protokoll |
|---|---|---|
| `npm run test:release` | 436 Testdateien + 2 Korpusvergleiche, 4.335/4.335, 244,9 s, OK. Gegenüber K13 kommen 2 KR2-14-Tests hinzu (4.333 + 2) | `release.log` |
| darin Batch-Replay | Referenz `b7e4dc9a`, 2.235 Fälle, 0 abweichend | `release.log` |
| darin Modern-Replay / Gebietsprobe K1-07 | 298 Fälle, 0 offen; K1-07 ok | `release.log` |
| `npm run test:tools` | 37 Dateien, 250/250 | `tools.log` |
| `npm run smoke:st:isolated` (`campaign_current`) | OK, 72/72 | `st_isolated.log` |
| `isolated.mjs --mode both`, Teil Failsoft | 404/406; rot nur `pilot01_r2DisplayStaysOnSale` und `pilot01_r2SaveReload`. Das sind Altbefunde, schon auf A0 rot; Paket 5 hatte Failsoft 403/406 mit denselben zwei Fällen und einmal `noPageErrors` | `st_isolated_both.log`, `st_isolated_both_out/report.{json,md}` |
| `isolated.mjs --mode both`, Teil Standard | erster Lauf FAILED 0/0. Ursache war die Umgebung: Die Fixture `testrun_10b/user-20261121-171341-204/ORIGINAL_CHAT_PHASE2.jsonl` liegt in Commit `fc9e17936dcc78ba21e86b910948f9669b1a1747`, und der fehlte im flachen Klon. Nachgeladen mit `git fetch --depth=1 origin fc9e1793…`, danach neu gestartet | `st_isolated_both.log` |
| `isolated.mjs --mode standard` (neu) | 397/400; rot `pilot01_r2DisplayStaysOnSale`, `pilot01_r2SaveReload` und `noPageErrors`. Die Seitenmeldung ist der bekannte Speicherschutz „Stale origin or records before write“ (TECH-17); der Status zeigt `integrity: OK`. Paket 5: Standard 398/400, Failsoft 403/406 mit demselben Fehler einmal | `st_isolated_standard.log`, `st_isolated_standard_out/report.{json,md}` |
| Revisionsprobe (`harness/revision_probe.mjs`) über alle 39 natürlichen Läufe | 2.142/2.142, 0 Fehler, 64 nicht messbar; Kalibrierung 12/12; keine Modellanfrage | `revision_probe.log`, `../revision_probe_final.{json,md}` |

Kern und Replays vor dem Commit (Arbeitsbaum `.wt/arch`): Kern 385 Dateien OK; Batch 2.235/0; Modern 298/0 (Experimentregister KR2-14).

Die Smoke-Berichte melden `dirty: true`, weil im Arbeitsbaum nur das unversionierte `avereth-engine/node_modules` liegt (`git status --short`); die versionierten Dateien entsprechen `11d7ab1b`.
