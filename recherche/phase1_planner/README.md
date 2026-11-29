# Phase 1 – Auswertungsskripte (Planner und räumliche Autorität)

Grundlage des Berichts [AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md](../AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md).

Die Skripte lesen nur die archivierten Originale in `testrun_10b/` und machen keine Modellaufrufe.

- **Python:** Python 3, nur Standardbibliothek; mit `-I` ausführen.
- **Zwischenergebnisse:** in ein eigenes Arbeitsverzeichnis schreiben, nicht ins Repository.

```bash
T=testrun_10b; D=recherche/phase1_planner; W=/tmp/phase1
mkdir -p $W
python3 -I $D/extract_turns.py $T > $W/turns.json
python3 -I $D/buckets.py $W/turns.json $W/labeled.json
python3 -I $D/classify.py $W/labeled.json $W/classified.json
python3 -I $D/presence.py $T
python3 -I $D/scene_ctx.py $T
python3 -I $D/go_modes.py $T $W/classified.json list
```

| Skript | Inhalt |
|---|---|
| `extract_turns.py`, `extract_turns_lib.py` | alle Planner-Züge (persönliche Läufe und Modellserien, `.jsonl`, `.gz`, Zip, Tar) mit Eingabe, Startort, Planner-Befehlen, Engine-Autorisierung, Narration und Extraktionsereignissen; Deduplikation über `sha1(seed, turn, Eingabe, Startort)` |
| `buckets.py` | Vorfilter: Bewegungswörter in den eigenen Worten des Spielers (Zitate ausgenommen) gegen Planner-Bewegungsbefehle; wählt aus, was gelesen wird |
| `classify.py` | manuelle Zuordnungen der gelesenen Züge (Indizes in die deterministischen Vorfilterlisten), Tabellen §2 |
| `presence.py` | angenommene und verworfene neue Personen, Kreaturen und Dinge je Band (§4) |
| `scene_ctx.py` | Einzelfälle der Szenenablehnungen .261–.269 mit Eingabe, GO und Ankunft (§4) |
| `go_modes.py` | GO-Schritte nach gespeicherter Schrittart und PULSE-Ergebnis, mit Ausgang (§5) |
| `labels.csv` | Ergebnis je Zug (Band, Lauf, Quelle, Klasse, Ursache, Planner-Bewegung, gebuchter Ort, Ablehnungen, Eingabe gekürzt) zur Gegenprüfung |

Die Nachrechnung am 29.11.2026 ergab für `classified.json` dieselbe Klassenzuordnung wie die Erstauswertung.
