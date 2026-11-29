# User19 · Claude-Gegenreview · Skripte und Daten

Zum [Gegenreview](../CODEX_GEGENREVIEW.md). Keine Produktänderung, kein Providerrequest. Alle Proben laufen auf `67d39aad` mit den archivierten Modellantworten.

| Datei | Zweck |
|---|---|
| `st_answers19.py` | ordnet die 27 physischen Antworten des wiederhergestellten ST-Logs den Nachrichten zu (Erzählungen textgleich, Prompttokens geprüft) |
| `replay19.mjs` | treue Reproduktion aller Schritte durch die echte Runtime (20/20 eventgleich) |
| `states19.mjs` | gefalteter Save nach M14–M22: Ort, `approaching`, Threads, Features |
| `probe19_personat.mjs` | M16 mit korrigiertem `person.new.at` (verschachtelt oder `null`) gegen Original |
| `probe19_standpoint.mjs` | warum der T9-Standpunkt nicht übernommen wurde (Zitatprüfung von Gesamt- und Teilzitat) |
| `continue19.mjs` | Fortsetzungsprobe: M20-Prosa ohne Mossback-Behauptung, T11 mit eigenständiger Treppe vs. archivierte Antwort |
| `route19.mjs` | ob `#go loc.mossback_warrens` vom Endstand aus als bekannte Route gilt |
| `probe19_rod.mjs` | R6: ob ein TAKE des Messstabs auf der Theke mechanisch gelingt |
| `pulse_scan.py` · `pulse_stats.py` · `pulse_sim.py` | PULSE-Erhebung über alle Archive auf main, Auswertung und Variantensimulation |
| `pulse_quellen.txt` · `pulse_census.json.gz` · `pulse_sim_ergebnis.txt` | durchsuchte Dateien, deduplizierte Würfe (494), Simulationsergebnis |

```bash
python3 -I ../restore_log.py                          # schreibt ST_REDACTED_RECONSTRUCTED.txt (nicht einchecken)
python3 -I st_answers19.py ../originals/chat.jsonl ../ST_REDACTED_RECONSTRUCTED.txt <out>
node replay19.mjs <engine-root> ../originals/chat.jsonl <out>/answers.json -
python3 -I pulse_scan.py <repo-root> pulse_quellen.txt > census.json
python3 -I pulse_stats.py census.json rows.json && python3 -I pulse_sim.py rows.json
```
