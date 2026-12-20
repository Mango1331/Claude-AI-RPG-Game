# tools/gd – Game-Design-Experiment (Zwischenstand)

Werkzeuge und Proben des Game-Design-Experiments auf Basis A0 .324 `c3c9b121`. **Kein Produktcode**, nichts davon wird vom Spiel geladen.

Der vollständige Zwischenbericht liegt auf `main` unter `recherche/AVERETH_GAME_DESIGN_EXPERIMENT/ZWISCHENBERICHT.md`. Dort stehen Befunde, Ideenpool, verworfene Ideen, Plan GD2–GD4 und die Fortsetzungsanleitung (§11).

## Inhalt

- `probes/gd1/<linse>/` – lesende Proben der GD1-Linsen kampf, progression, wirtschaft, gilde, welt, sozial, erlebnis, kanon und simulation, dazu kleine Rohdaten.
- `probes/gd1/verify_<linse>/` – Gegenproben der Verifier.
- Wichtigste Keimzellen für GD3:
  - `kampf/h.mjs`: Harness mit Politiken.
  - `kampf/p6b.mjs`: Bruchpunkte als Overlay.
  - `kampf/p6c.mjs`: Gegnerverben und Telegraphie.
  - `simulation/depth/depth.mjs`: Lookahead-Entscheidungsgewicht.
  - `simulation/session/session.mjs`: Sitzungsablauf.
  - `erlebnis/sim/`: Abnutzung und Unruhe-Uhr.
  - `sozial/p8_breakpoint.mjs`: Kapitulation bei Menschen.
- `workflows/gd1-understand.js` – Workflow-Skript der Phase GD1 (Reader → Verifier je Linse).

## Hinweise

- Die Skripte verwenden absolute Pfade (`/home/user/Claude-AI-RPG-Game/avereth-engine`) und teils den Scratch-Pfad der Ursprungssitzung (`/tmp/claude-0/…/scratchpad/gd1/…`). Vor dem Lauf anpassen.
- Weggelassen wurden Engine-Kopien (`port324/`, `engine_copy/`), die Adventure-Lab-Kopie (`simulation/lab/`, aus `origin/experiment/adventure-simulation-lab` reproduzierbar), Dateien über 300 KB und Bilder.
- Ausführen immer ohne Schlüssel. Beispiel:

```bash
env -u OPENROUTER_API_KEY -u AVERETH_LLM_KEY -u AVERETH_LIVE_API_KEY node tools/gd/probes/gd1/simulation/depth/depth.mjs 4 60
```
