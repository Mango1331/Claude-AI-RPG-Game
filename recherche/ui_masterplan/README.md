# UI-Masterplan – Werkzeuge und Messergebnisse

Gehört zum [UI-Masterplan](../AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md). Kein Produktstand: Alle Skripte lesen nur. Sie laufen gegen eine losgelöste Kopie von .270 (`5ae062b93819102ac056a87f4a4e15c6f1f6749c`) und die archivierten Chats unter `testrun_10b/`. Es gibt keinen Providerrequest und keinen Zugriff auf ein SillyTavern-Profil.

## Ergebnisse

| Datei | Inhalt |
|---|---|
| [`ergebnisse/fold_messung_270.txt`](ergebnisse/fold_messung_270.txt) | Kosten von Fold, Präfix-Folds, Zwischenständen und Revisionsstempel an sieben archivierten Chats (53 bis 843 Nachrichten) |
| [`ergebnisse/folds_je_zug_user20.txt`](ergebnisse/folds_je_zug_user20.txt) | Zahl der Folds im Zugpfad an sechs aufgezeichneten User20-Zügen: 2 bei der Vorbereitung, 1 bei der Antwort, 3 beim Weltabgleich |
| [`ergebnisse/suite_replay_270.txt`](ergebnisse/suite_replay_270.txt) | Node-Suite 3702/3702 in 103 s; historisches Replay 2235 Fälle, 0 nicht akzeptiert, 106 s; modernes Replay 298 Fälle, 0 geändert, 19 s |

## Werkzeuge

| Datei | Zweck |
|---|---|
| `tools/scan.mjs` | Inventar aller archivierten Chats mit Engine-Records (auch in `tar.gz`- und `zip`-Archiven) |
| `tools/check.mjs` | prüft, ob die längsten Chats auf der gegebenen Engine fehlerfrei falten |
| `tools/measure.mjs` | die Messung: voller Fold, 12 und 24 Präfix-Folds, ein Durchlauf mit Zwischenständen, ein Zug auf einem Zwischenstand, `actionPrefix`, Größe des Zustands. Der Durchlauf mit Zwischenständen ist eine Nachbildung der Schleife von `foldChat` im Skript; das Skript vergleicht ihr Ergebnis mit `foldChat` |
| `tools/run_all.sh`, `tools/summary.mjs` | ein Prozess je Chat und die Ausgabe als Tabelle |
| `tools/verify_folds.mjs` | zählt die Folds eines aufgezeichneten Zuges, offline mit den im Record gespeicherten Antworten |
| `tools/purity.mjs` | prüft, dass `foldChat` den Chat nicht verändert, und findet geteilte Referenzen zwischen Zustand und Records |
| `tools/extras.mjs` | Nebenkosten (`validateState`, `renderHud`, `availableActions`) und Anteil des gespeicherten HUD-Markups am Chat |
| `tools/verify_handlers.mjs` | Gegenproben zum Aktionskatalog: Charaktererstellung, Formen von `#rest`, `untilMinutes`, Reihenfolge der Handelspartner, Befehlsvokabular gegen Handler |
| `tools/probe_map.mjs` | `#map`, bekannte Räume und Wege, spielersichtbare gegen alle Features, Abschnittsregel an einem archivierten Stand |
| `tools/probe_town.mjs` | Anwesende mit ihren Bezeichnungen, Party-Steuerung und -Ansicht, Ortsstruktur, `#npc` an einem archivierten Stand |

`probe_map.mjs` und `probe_town.mjs` geben zur Analyse auch Daten aus, die der Spieler nicht kennt (Länge einer Ebene, ungetroffene Begegnungen, NPC-Werte). Sie sind Prüfwerkzeuge, kein Vorbild für eine Anzeige.

## Wiederholung

```bash
git worktree add --detach /tmp/p270 5ae062b93819102ac056a87f4a4e15c6f1f6749c
```

```bash
mkdir -p /tmp/fold_out && sh recherche/ui_masterplan/tools/run_all.sh /tmp/p270/avereth-engine "$PWD/testrun_10b" /tmp/fold_out
```

```bash
node recherche/ui_masterplan/tools/summary.mjs /tmp/fold_out
```

```bash
node recherche/ui_masterplan/tools/verify_folds.mjs /tmp/p270/avereth-engine testrun_10b/user-20261129-173129-270/originals/chat.jsonl 6
```

```bash
node recherche/ui_masterplan/tools/probe_map.mjs /tmp/p270/avereth-engine testrun_10b/user-20261129-173129-270/originals/chat.jsonl 31
```

Die Gegenprobe zum kombinierten Rückweg (Fachplan E1 §7) nutzt das vorhandene Skript des User20-Gegenreviews:

```bash
node testrun_10b/user-20261129-173129-270/claude_gegenreview/probe20_plan.mjs /tmp/p270/avereth-engine testrun_10b/user-20261129-173129-270/originals/chat.jsonl 48 "I leave the catacombs and walk back to the Guild hall" '{"commands":[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I leave the catacombs and walk back to the Guild hall"}]}'
```

Die Messwerte schwanken zwischen Läufen um etwa ±30 %. Rechner und Browser des Spielers sind langsamer als dieser Node-Lauf.
