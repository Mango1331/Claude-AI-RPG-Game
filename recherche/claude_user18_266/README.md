# User18 (.266-Fortsetzung) · Offline-Reproduktion und Gegenproben

Zum [Gegenreview](../AVERETH_USER18_266_CLAUDE_GEGENREVIEW.md). Kein Providerrequest, keine Produktänderung. `fix_settlement_line.analysis.diff` ist ein Machbarkeitsbeleg hinter `U18_FIX=1`, kein Produktpatch.

| Datei | Zweck |
|---|---|
| `st_answers266.py` | ordnet die 69 physischen Antworten des ST-Logs (`ST_2026-11-28_20-30-27`) den Nachrichten ab der neu extrahierten M28 zu. Erzählungen textgleich, Prompttokens geprüft. Schreibt `answers.json` und `requests.json` (gesendete Prompts) |
| `replay266.mjs` | treue Reproduktion ab M28 durch die echte Runtime auf `89a0989f` (`FROM` wählt den Start) |
| `settlement_line266.mjs` | gibt die TURNS-IN-Zeile von M37 aus, ohne und mit Analyse-Diff |
| `probe266_across.mjs` | Restlücke `across` am Zwischenhalt vor Old Crown (M48): Sichtung mit `across` gegen Kontrolle ohne |

```bash
A=../../testrun_10b/user-20261128-163231-265
python3 -I $A/restore_log.py --restore                     # Pfade der redigierten Logs
gunzip -c $A/originals_266/chat.jsonl.gz > chat.jsonl
python3 -I st_answers266.py chat.jsonl <redigiertes-266-log> .
node replay266.mjs <engine-root> chat.jsonl answers.json -    # 58/58 eventgleich
node settlement_line266.mjs <engine-root> chat.jsonl answers.json
U18_FIX=1 node settlement_line266.mjs <analyse-root> chat.jsonl answers.json
node probe266_across.mjs <engine-root> chat.jsonl answers.json
```

`<engine-root>`: `avereth-engine` auf `89a0989f`; `<analyse-root>`: Kopie mit dem Analyse-Diff. Die Redaktion betrifft nur den Logkopf.
