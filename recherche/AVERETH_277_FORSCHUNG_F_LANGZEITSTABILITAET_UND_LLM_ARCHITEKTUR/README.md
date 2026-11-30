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
| `katalog_wachstum.mjs` | Ein Zug auf jeder Momentaufnahme; Abschnitte der physischen P/X-Nutzerteile | `node katalog_wachstum.mjs --engine $ENGINE --chats a.jsonl,b.jsonl` |
| `kontext_verdraengung.mjs` | Geliefert/verworfen/Überlauf und Ø Tokens je Abschnitt im Erzählerblock (Produktdiagnose) für die letzten K Züge, mit Kontrolle natürlicher Szenengröße | `node kontext_verdraengung.mjs --engine $ENGINE --chats a.jsonl,b.jsonl --k 30` |
| `x_gegenprobe_kompakt.mjs` | Spielt archivierte Extractor-Antworten eines natürlichen Laufs durch Parser und Firewall, einmal wie archiviert und einmal ohne Nullfelder; vergleicht Weltereignisse und Weltzustand | `node x_gegenprobe_kompakt.mjs --engine $ENGINE --chat <natürlicher chat.jsonl>` |
| `zugkosten_reihe.sh` | Engine-Arbeit eines erzählten Zuges (`zugprofil.mjs`) über mehrere Momentaufnahmen | `zugkosten_reihe.sh $ENGINE <out.jsonl> a.jsonl b.jsonl …` |
| `dungeon_kalibrierung.mjs` | Bytes und Ereignisse je Nachricht im Dungeon gegenüber außerhalb (natürliche Chats) | `ENGINE=$ENGINE node dungeon_kalibrierung.mjs <chat.jsonl>` |
| `szenengroesse.mjs` | Anwesende je Spielerzug (Kontrolle der Verdrängungsmessung) | `ENGINE=$ENGINE node szenengroesse.mjs <chat.jsonl>` |
| `langlauf_auswertung.sh` | Alle Messskripte über alle Momentaufnahmen der Langläufe | `langlauf_auswertung.sh $ENGINE <runs> <out>` |
| `langlauf_tabellen.py` | Markdown-Tabellen aus den Messergebnissen | `python3 -I langlauf_tabellen.py <out>` |
| `kerntabelle.py` | Kernwerte je Kampagnenlänge (Spanne über die Profile), Hostzeit je Zug und Kostentabelle §6.2 | `python3 -I kerntabelle.py <out> <zugkosten.jsonl>` |
| `promptwachstum.py` | Median der P/X-Nutzerteile um jede Momentaufnahme aus den Aufrufprotokollen der Läufe | `python3 -I promptwachstum.py rohdaten/langlauf/generator <out.json>` |

Die synthetischen Chats (bis 89 MB) werden nicht eingecheckt. Sie entstehen mit `kampagnen_regie.mjs` deterministisch neu (gleiche Engine, gleiches Profil, gleicher Seed, gleiche Länge; die Fülltexte stammen aus den archivierten Läufen im Repository).

## Rohdaten

| Datei | Inhalt |
|---|---|
| `prompt_anatomie_user22_277.json`, `prompt_anatomie_user21_276.json` | Ausgabe von `prompt_anatomie.py` |
| `prompt_abschnitte_quellen_user22.json` | Abschnitt, Mittel, Anteil, Fundstellen (Grundlage Beleg 03) |
| `spezifikationsgroessen_planner_extractor.json` | Zeichen je Befehls- und Deltaspezifikation |
| `extractor_korpus_zusammenfassung.json` | Zugarten, Deltatypen, Annahme, Null- und Verwurfsanteile der 1.082 Antworten |
| `mutationstest_quest107_500.json` | Mutationstest auf `quest`, 500 Nachrichten |
| `x_gegenprobe_kompakt_user22.json` | 24 User22-Antworten: Weltwirkung mit und ohne Nullfelder (24/24 gleich); das gespeicherte `extraction.raw` ist die normalisierte Antwort, deshalb weichen in 2/24 Fällen nur die Verwurfsprotokolle vom Original ab |
| `langlauf/promptwachstum_aus_calls.json` | Median der P/X-Nutzerteile je Länge und Profil aus den protokollierten Aufrufen (`promptwachstum.py`) |
| `langlauf/generator/<profil>_<seed>/` | Protokolle des Generators je Lauf: `calls.jsonl` (Größe jedes Modellaufrufs: Zug, Nachrichten, Rolle, Zeichen gesamt/System/Nutzer), `metrics_<n>.json` je Momentaufnahme (Szenen, Ergebnisse, Ablehnungen, Laufzeit), `summary.json` mit dem Endstand (fehlt bei `kampf`, dort bei 2.500 Nachrichten angehalten) |
| `langlauf/katalog_wachstum.json` | Abschnitte der P/X-Nutzerteile je Momentaufnahme |
| `langlauf/kontext_verdraengung.json` | Erzählerblock: geliefert, verworfen, Überlauf, mit Kontrolle kleiner Szene, Ø Tokens je geliefertem Abschnitt (`tokens_avg_per_turn`) |
| `langlauf/invarianten/*.json` | Invariantenprüfung der Langläufe |
| `langlauf/messung/*.json` | Messungen je Profil und Länge (`messung`, `speicher`, `fold`, `hypothese`) |
| `langlauf/zugkosten.jsonl` | Engine-Arbeit eines erzählten Zuges je Momentaufnahme (`zugkosten_reihe.sh`, vier Züge je Zeile; erste Zeile User22) |
| `langlauf/tabellen.md` | Vollausgabe aller Momentaufnahmen (`langlauf_tabellen.py`) |
| `langlauf/parallel_5000/` | Erste Messung bei 5.000 Nachrichten, parallel zu drei anderen Messungen ausgeführt (10–60 % höhere Zeiten); der Bericht nutzt die nacheinander wiederholte Messung in `messung/` |

## Langläufe (Parameter)

| Profil | Seed | Nachrichten | Momentaufnahmen |
|---|---:|---:|---|
| `mixed` | 101 | 5.000 | 100, 300, 500, 1.000, 2.500, 5.000 |
| `kampf` | 102 | 2.500 (bei 2.500 angehalten; 5.000 hätte das Zeitfenster überschritten) | 100, 300, 500, 1.000, 2.500 |
| `npc` | 103 | 2.500 | 100, 300, 500, 1.000, 2.500 |
| `reisen` | 104 | 2.500 | 100, 300, 500, 1.000, 2.500 |
| `party`, `handel`, `quest`, `gegenstaende`, `erinnerung` | 105–109 | 1.000 | 100, 300, 500, 1.000 |

Aufruf je Profil: `node werkzeuge/kampagnen_regie.mjs --engine $ENGINE --profile <p> --seed <s> --messages <n> --checkpoints <liste> --out <dir> --corpus <repo>`. Die Generierung selbst wächst quadratisch (jede Runde faltet den ganzen Chat mehrfach). Gemessene Laufzeiten auf diesem Rechner, teils mit parallelen Läufen: 1.000 Nachrichten 2–3 min, 2.500 Nachrichten 14–16 min (`kampf` 33 min), 5.000 Nachrichten (`mixed`) 78 min.

Endstand `mixed` bei 5.001 Nachrichten (`summary.json` des Generators): 2.507 Züge, Stufe 6, 656 Entitäten, 173 Orte, 56 Verträge, 4.016 Erinnerungen, 13 abgelehnte Deltas, keine Blockade, kein Tod.

## Hinweise

- Der SillyTavern-Quelltext 1.19.1 (Tag `82b64a45c`) wurde nur gelesen (öffentliches Repository) und nicht eingecheckt. Zitate im Bericht nennen Datei und Zeile dieses Tags.
- CPU-Zeiten stammen von diesem Cloud-Rechner (4 Kerne). Der Spielerrechner ist laut UI-Masterplan langsamer; Browserzeiten (Hauptthread, Netz) sind nicht enthalten.
