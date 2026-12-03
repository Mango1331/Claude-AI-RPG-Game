# Belegordner: Avereth .283 – vertiefte Performanceforschung (Claude)

Gehört zu [AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE.md](../AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE.md). Stand 02.12.2026. Prüfstand Produkt `606540fb841791beb6498a2f0c5109d1f349f640` (Engine .283). Keine Produktänderung, keine Providerrequests, keine persönlichen Daten in den Messungen.

## Werkzeuge (`werkzeuge/`)

| Datei | Zweck | Aufruf |
|---|---|---|
| `st_hostzeit.mjs` | Hostzeit ganzer Züge im echten SillyTavern 1.19.1: isolierte, markierte Sandbox (`npm run smoke:st:isolated` aus dem Produkt), Mock-Provider (optional mit fester Modellzeit je Rolle), Klick auf „Senden“ bis zur Freigabe, Ressourcen-Timings, Inhaltshash jeder Speicherung, Einzelkosten (Fold, Klon, Signatur, JSON), optional CPU-Profil per DevTools-Protokoll | `node st_hostzeit.mjs --engine <avereth-engine> --chats name=<chat.jsonl>,… --turns N --saves N [--delays plan=ms,narrator=ms,extract=ms] [--profile name] --out <json>` |
| `hostzeit_auswertung.py` | Zusammenfassung der `st_hostzeit`-Ausgaben (Segmente, Speicherzahl, inhaltsgleiche Speicherungen) | `python3 -I hostzeit_auswertung.py serie*.json` |
| `chat_zuschnitt.mjs` | schneidet einen synthetischen Kampagnenchat auf die letzte angewandte Erzählung zu (sauberer Ausgangszustand für ganze Züge) | `node chat_zuschnitt.mjs --engine <avereth-engine> --in a.jsonl --out b.jsonl` |
| `speicherform_probe.py` | Prototyp-Kopien schlankerer Speicherform: `f121` (F12-1, Anzeigen älterer Nachrichten und Swipe-Kopien) und `f121t` (zusätzlich `narration.context` außer den letzten K) | `python3 -I speicherform_probe.py <in> <out> f121|f121t [K]` |
| `speicherform_foldgleich.mjs` | prüft Ereignisgleichheit und gefalteten Zustand (10 Prüfpunkte) der Prototyp-Kopien gegen das Original | `node speicherform_foldgleich.mjs <engine> <orig> <kopie>…` |
| `hostluecken_282.py` | Hostlücken zwischen Modellaufrufen im Journal der .282-Naturserie | `python3 -I hostluecken_282.py <journal_kompakt.jsonl> [out]` |
| `reparaturquote.py` | Reparaturquote und -zeitanteil des Extractors in allen archivierten persönlichen Chats | siehe Kopf der Datei |
| `user23_auswertung.py` | User23: Rollen, Tokens, Dauern, Reasoninganteile, Latenzmodell aus dem ST-Log | siehe Kopf der Datei |

## Rohdaten (`rohdaten/`)

- `st_hostzeit/pilot.*`: Pilot User23.
- `st_hostzeit/serie1.*`: User23, m300, m500, m1000, m2500; 3 Züge, 3 Einzel-Speicherungen; CPU-Profil eines m2500-Zugs (`turns[2].cpu`).
- `st_hostzeit/serie2.*`: Wiederholung User23, m1000, m2500 sowie die Speicherform-Prototypen `_f121` und `_f121t`; 2 Züge; Inhaltshash jeder Speicherung, Schlüsselreihenfolge über den ST-Roundtrip (`plain_roundtrip_equal`).
- `st_hostzeit/serie3_langsam.*` und `serie3_schnell.*`: mit fester Modellzeit (langsam: P 2 s, N 6 s, X 10 s; schnell: P 0,6 s, N 3 s, X 3,5 s).
- `st_hostzeit/serie4.*`: ohne Generatorlast: m1000 (Gegenprobe), m5000, m5000 `_f121t`; 1 Zug, 2 Speicherungen.
- `st_hostzeit/zusammenfassung_*.json`: Ausgabe von `hostzeit_auswertung.py`.
- `kampagne_metrics_*.json`: Kennzahlen der synthetischen Kampagne (Generator) je Prüfpunkt.
- `speicherform_foldgleich.jsonl`: Zustandsgleichheit der Prototypen (m1000, m2500, m5000).
- `hostluecken_282.json`, `reparaturquote.json`, `user23_auswertung.json`.

`<scratchpad>` in Rohdaten steht für das temporäre Arbeitsverzeichnis der Sitzung.

## Nachtrag: anbieterunabhängige Hebel (Bericht §16)

Isolierter Forschungsprototyp, **kein Produktcode**. Er wird nur auf eine Kopie der in der Sandbox installierten Erweiterung angewandt. Nach jeder Messung setzen die Skripte das Original zurück (`trap`), `backup_probe.sh` zusätzlich die ST-Konfiguration.

| Werkzeug | Zweck |
|---|---|
| `paket_patch.py` | patcht eine Kopie der Erweiterung: K1 (Extractor parallel zu #3, Anwendung erst nach bestätigter #3), K2 (ein Klon, keine Signatur vor dem Prior-GET, Textvergleich mit kanonischem Rückfall), A2c (#2 parallel zum Narrator, Antwort erst nach bestätigter #2). Gemessen ist `K1,K2`; `K1,K2,A2c` nur in Matrix 1 |
| `paket12_prototyp.diff` | Unterschied K1+K2 zur installierten Erweiterung auf `606540fb` (Matrix 2) |
| `paket_prototyp.diff` | Unterschied K1+K2+A2c (Matrix 1, nicht tragfähig, Bericht §16.4) |
| `k2_annahmemenge.mjs` | Gegenproben: gleiche Rücklesefälle gegen Original- und Prototypmodul; Annahme und Ablehnung müssen übereinstimmen |
| `matrix.sh` | Matrix 1: heute / K1+K2+A2c × Route × Chat; abgebrochen, belegt das Hängen von A2c |
| `matrix2.sh` | Matrix 2: heute / K1+K2 × Route (langsam / schnell, simulierte Modellzeit) × Chat; Umgebungsvariablen `CHATS`, `ROUTES`, `VARIANTS`, `TAG` |
| `matrix_tabelle.py` | Tabelle aus Matrix 2: mittlere Zugzeit, Host auf dem Pfad (Zugzeit − simulierte Modellzeit), Einzelspeicherung |
| `backup_probe.sh` | Matrix-2-Messung mit abgeschalteten ST-Chat-Backups (`backups.chat.enabled: false`), schnelle Route, m1000 und m5000 `f121t` |

**Rohdaten** (`rohdaten/prototyp/`). In den Dateinamen steht `orig` für heute und `paket12` für K1+K2:

- `k2_annahmemenge.json`: 9 von 9 Fällen gleich.
- `m2_<variante>_<route>.json/.log`, `m2_run.log`, `m2b_run.log`: Matrix 2. `m2b` ist der nach einem Containerneustart nachgeholte Teil (heute, schnell). Für heute, langsam, m5000 `f121t` gibt es nur einen Zug.
- `m2_tabelle.json`: Ausgabe von `matrix_tabelle.py`.
- `smoke12_paket12_schnell.*`: Vorprobe K1+K2 an User23.
- `matrix_<variante>_<route>.*`, `matrix_run.log`: Matrix 1. Jeder Zug mit Dirty-Speicherung hängt mit „Stale origin or records before write“.
- `bk_<variante>_schnell.*`, `bk_run.log`: Backup-Messung.

## Synthetische Zustände

Erzeugt mit `kampagnen_regie.mjs` aus dem [Belegordner von Forschung F](../AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/) unverändert gegen die Engine auf `606540fb`: `--profile mixed --seed 101 --messages 300|5000 --checkpoints 500,1000,2500,5000`. Die Chats selbst (5–53 MB) sind nicht abgelegt; sie sind mit diesen Parametern reproduzierbar. Größen: 300 → 5,7 MB, 500 → 10,0 MB, 1.000 → 20,8 MB, 2.500 → 52,6 MB, 5.000 → 105,4 MB (Erzeugung 59 min). Der 300er-Zustand stammt aus einem eigenen Lauf mit `--messages 300`.

## Umgebung und Grenzen

Linux-Container, 4 Kerne, Chromium headless (Playwright), Node 22, ST 1.19.1 in eigener Sandbox mit Port 8123, Mock-Provider Port 5001. In den Reihen 1–3 lief der Kampagnengenerator auf einem Kern mit; Reihe 4 ohne Last bestätigt die Werte (m1000). Gemessen ist Hostzeit, kein Modell. Ein Spielerrechner unter Windows kann abweichen.

## Quellen

Siehe Bericht §11 (alle abgerufen am 02.12.2026).
