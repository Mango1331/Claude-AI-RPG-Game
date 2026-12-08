# Zielkorpus der Architekturtransformation (Paket 1)

Fachplan `recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md` §13.9 (Paket 1, Schritt 1–2) und §13.10.3 Stufe 1 auf `main`. Wiederverwendbar für die Pakete 2–5.

| Datei | Inhalt |
|---|---|
| `cases.json` | 44 Originalausgangspunkte: Lauf, Eingabe, Folgeeingabe, Fehlerklasse, P/D/V/S, Zielpaket, Spielerabsicht, Legitimität, A0-Befund der natürlichen Blindlesung bzw. Codex-Gegenprüfung, Zielverhalten, Münzwörter |
| `originals/<Lauf>.json.gz` | unveränderte Originale von `main` (`testrun_10b/…/chat.jsonl.xz` vollständig, aus `chat-completions.jsonl.xz` nur die Antworten der Korpus- und Folgeeingaben, ohne aufgezeichnete Anfragen), mit SHA-256 der Quelldateien |
| `a0_baseline.json` | Ausgangsmessung auf A0 `851f6278` im bisherigen Münzsystem: aufgezeichnete und nachgespielte Projektion, Folgezug auf dem neuen Zustand, gesendeter Kontext und sein geografischer Anteil |
| `klassifikation.json` | Deltatypen, Ablehnungsregeln und Testdateien nach P/D/V/S; Tests nach Dateiname und Inhalt (heuristisch, vor jedem Entfernen einzeln prüfen) |

Befehle im Ordner `avereth-engine`:

```bash
node tools/corpus/run.mjs --out <ergebnis.json>                 # Korpus auf diesem Build
node tools/corpus/run.mjs --engine <anderer Build> --case <id>  # einzelner Fall auf einem anderen Checkout
node tools/corpus/run.mjs --gold                                # Münzwörter des bisherigen Systems wertgleich als Gold (nach Paket 1C)
python3 -I tools/corpus/import_originals.py <main-Checkout>     # Originale erneut importieren
```

Der Runner spielt jede Eingabe mit den aufgezeichneten Modellantworten nach (kein Provider, keine Kosten), hängt die nachgespielte Antwort an und spielt die Folgeeingabe auf dem neuen Zustand. `exact` vergleicht nur die Projektion der Korpuseingabe mit dem aufgezeichneten Original; ob eine Abweichung erwünscht ist, entscheidet `expect` im Manifest.

Der geografische Anteil zählt beim Planner und Extractor die Abschnitte des Zustandskontexts mit Orts-, Wege- und Standortüberschriften (`PLACES`, `HERE`, `RECENT ROUTE`, `EXITS`, `JOURNEY READY`, `PLACE ANCESTRY`), beim Erzähler die gepackten Abschnitte `where`, `world_area`, `world_populations`, `dungeons_near`. Die statischen Regeln (Systemnachricht) sind nur mit einer Wortheuristik grob geschätzt und als Obergrenze zu lesen.
