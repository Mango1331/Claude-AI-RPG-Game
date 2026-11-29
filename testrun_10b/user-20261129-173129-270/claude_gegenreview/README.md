# User20 · Claude-Gegenreview · Skripte

Zum [Gegenreview](../CODEX_GEGENREVIEW.md). Keine Produktänderung, kein Providerrequest. Die Proben laufen auf `5ae062b9` (.270) mit den archivierten Modellantworten.

| Datei | Zweck |
|---|---|
| `st_answers20.py` | ordnet die 55 physischen Antworten des wiederhergestellten ST-Logs den Nachrichten zu (Narrationen textgleich, Prompttokens geprüft) |
| `replay20.mjs` | originalgetreue Reproduktion aller Schritte durch die echte Runtime (47 von 47 mit denselben Ereignissen); optional die Ausgabe des Chats |
| `states20.mjs` | gefalteter Save an gewählten Nachrichten: Ort, Dungeonteile, Wege, Features, Aufträge, Autorisierung |
| `probe20_check.mjs` | Ereignisse gewählter Nachrichten eines reproduzierten Chats |
| `probe20_plan.mjs` | Anweisungen an den Narrator für eine vorgegebene Planner-Antwort an einer Stelle (Gegenproben A und B) |
| `probe20_inv.mjs` | Inventar, Ausrüstung und Objekte am Ort (R4) |
| `probe20_ui01.mjs` | UI-01-Prototyp: Zugkarte M50 und Ziele von Wege & Ziele; braucht die Prototyp-Engine aus `recherche/ui01_design/prototype_ui01_gegen_5ae062b9.diff` |
| `probe_fix_r3.diff` | lokale Probekorrektur (Zeit über den Halt hinaus, keine Kopie bekannter Fallen); kein Produktstand |

```bash
python3 -I ../restore_log.py /tmp/ST_user20.txt
python3 -I st_answers20.py ../originals/chat.jsonl /tmp/ST_user20.txt /tmp/u20
node replay20.mjs <engine-root> ../originals/chat.jsonl /tmp/u20/answers.json - /tmp/u20/chat.json
node states20.mjs <engine-root> ../originals/chat.jsonl 48 49
node probe20_plan.mjs <engine-root> ../originals/chat.jsonl 48 "Zum Ausgang" '{"commands":[{"seq":1,"type":"go","to":"loc.old_crown_catacombs","quote":"Zum Ausgang"}]}'
```
