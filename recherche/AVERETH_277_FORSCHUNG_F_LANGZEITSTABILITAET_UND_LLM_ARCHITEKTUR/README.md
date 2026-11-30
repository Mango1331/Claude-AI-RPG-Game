# Forschung F – Belege, Werkzeuge und Rohdaten

Zum [Bericht](../AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md). Produktbasis .277 `cd5a9536642524b8cb8e47140aae1e6258445928`. Alle Werkzeuge sind Forschungsprototypen: Sie lesen den Produktcode aus einem losgelösten Worktree, verändern ihn nicht und senden keine Providerrequests.

## Inhalt

| Pfad | Inhalt |
|---|---|
| [`belege/01_ORIGINALDATEN_USER21_USER22.md`](belege/01_ORIGINALDATEN_USER21_USER22.md) | Requests, Tokens, Reasoning, Extractor-Latenzmodell, Speicherzusammensetzung, Invariantenbefund aus den Originalen |
| [`belege/02_FACHPLAENE_ZUSTANDSLAST.md`](belege/02_FACHPLAENE_ZUSTANDSLAST.md) | Hypothetische Zustandslast der Fachpläne B–E, G mit Zeilenangaben |
| [`belege/03_PROMPT_ZUORDNUNG.md`](belege/03_PROMPT_ZUORDNUNG.md) | Alle gemessenen dynamischen Promptabschnitte mit Fundstellen im Code |
| `rohdaten/` | JSON-Ergebnisse der Messungen (siehe unten) |
| `werkzeuge/` | Skripte (siehe unten) |

## Werkzeuge

Vorbereitung einmalig: `git worktree add --detach /tmp/p277 cd5a9536642524b8cb8e47140aae1e6258445928` (Node ≥ 20). `ENGINE=/tmp/p277/avereth-engine`.

| Skript | Zweck | Aufruf |
|---|---|---|
| `st_log_parse.py` | ST-Konsolenlog (UTF-16/UTF-8, cp850-Mojibake) → JSON der physischen Requests/Antworten, ohne Code auszuwerten | `python3 -I st_log_parse.py <st_log> <calls.json>` |
| `prompt_anatomie.py` | Je Rolle: Größe, Tokens, gemeinsames Präfix, statische/dynamische Zeilen, Abschnitte, Doppelungen | `python3 -I prompt_anatomie.py <calls.json> --json <out>` |
| `x_korpus.py` | Archivierte natürliche Extractor-Antworten mit ihrem Zug (testrun_10b, Builds ≥ .222) | `python3 -I x_korpus.py <repo> <out.jsonl>` |
| `kampagnen_regie.mjs` | Synthetische Langkampagnen durch den echten .277-Laufzeitpfad, geskriptete Modellantworten, 9 Profile | `node kampagnen_regie.mjs --engine $ENGINE --profile mixed --seed 101 --messages 5000 --checkpoints 100,300,500,1000,2500,5000 --out <dir> --corpus <repo>` |
| `messung.mjs` | Speicherzusammensetzung, Fold, Zustand, Ganzchat-Pässe, Kataloge, Laden, Speichern/Neuladen, Edit, Swipe | `node --expose-gc messung.mjs --engine $ENGINE --chat <chat.jsonl> --calls <calls.jsonl>` |
| `speicherkosten.mjs` | CPU-Kosten einer verifizierten Speicherung (`action_persistence.js`) | `node --expose-gc speicherkosten.mjs --engine $ENGINE --chat <chat.jsonl>` |
| `zugprofil.mjs` | Ein erzählter Zug auf einer bestehenden Kampagne, für `--cpu-prof` | `node --cpu-prof zugprofil.mjs --engine $ENGINE --chat <chat.jsonl>` |
| `fold_varianten.mjs` | Produkt-Fold gegen semantisch gleiche Varianten mit Bytevergleich an allen Grenzen | `node fold_varianten.mjs --engine $ENGINE --chat <chat.jsonl>` |
| `invarianten.mjs` | Universelle Invarianten L1–L4, S1–S7 und metamorphe Prüfungen M1–M4 (+ `validateState`, `checkEvents`) | `node invarianten.mjs --engine $ENGINE --chat <chat.jsonl>` |
| `mutationen.mjs` | Mutationstest des Invariantenprüfers mit acht Defektklassen | `node mutationen.mjs --engine $ENGINE --chat <chat.jsonl> --tmp <dir>` |
| `hypothese_bg.mjs` | Hypothetische Zusatzlast B–E/G auf einer gemessenen Kampagne | `node hypothese_bg.mjs --engine $ENGINE --chat <chat.jsonl>` |

Die synthetischen Chats (bis ≈ 85 MB) werden nicht eingecheckt. Sie entstehen mit `kampagnen_regie.mjs` deterministisch neu (gleiche Engine, gleiches Profil, gleicher Seed, gleiche Länge; die Fülltexte stammen aus den archivierten Läufen im Repository).

## Rohdaten

| Datei | Inhalt |
|---|---|
| `prompt_anatomie_user22_277.json`, `prompt_anatomie_user21_276.json` | Ausgabe von `prompt_anatomie.py` |
| `prompt_abschnitte_quellen_user22.json` | Abschnitt, Mittel, Anteil, Fundstellen (Grundlage Beleg 03) |
| `spezifikationsgroessen_planner_extractor.json` | Zeichen je Befehls- und Deltaspezifikation |
| `extractor_korpus_zusammenfassung.json` | Zugarten, Deltatypen, Annahme, Null- und Verwurfsanteile der 1.082 Antworten |
| `mutationstest_quest107_500.json` | Mutationstest auf `quest`, 500 Nachrichten |

Weitere Rohdaten der Langläufe folgen mit dem Abschluss von Abschnitt 2/6.

## Hinweise

- Der SillyTavern-Quelltext 1.19.1 (Tag `82b64a45c`) wurde nur gelesen (öffentliches Repository) und nicht eingecheckt. Zitate im Bericht nennen Datei und Zeile dieses Tags.
- CPU-Zeiten stammen von diesem Cloud-Rechner (4 Kerne). Der Spielerrechner ist laut UI-Masterplan langsamer; Browserzeiten (Hauptthread, Netz) sind nicht enthalten.
