# Belege zum Fachplan B · Welt und PULSE

Gehört zum [Fachplan](../AVERETH_FACHPLAN_B_WELT_UND_PULSE.md).

Zwei Machbarkeitsproben auf dem Produktcommit [`d2a4ba58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443) (.276). Die Läufe sind offline und ohne Modell; Planner und Extractor sind geskriptet. Ein offenes Fenster wird nur über `rules.pulse.force` der Testhilfen erzwungen. Am Produkt wird nichts geändert.

| Probe | Frage | Ergebnis |
|---|---|---|
| [`u1_passing.mjs`](u1_passing.mjs) | Wohin wird eine harmlose Begegnung auf einer Reiseetappe heute gebucht, wenn die Antwort bis zum Ziel weitergeht (U1-Ziel)? Vier Extraktionsvarianten | [`u1_passing.json`](u1_passing.json): A am Startort (Gildenhalle) · B verworfen (`scene_context`) · C korrekt am Zwischenort, danach Ziel · D Person ohne Ort, Thread am Startort |
| [`u2_order.mjs`](u2_order.mjs) | Welche Events bucht der Spielerzug bei „I head into the Old Crown Catacombs“ aus der Gildenhalle, und was macht PULSE (erzwungenes Gefahrenfenster)? | [`u2_order.json`](u2_order.json): `dungeon.established` und `dungeon.ahead` vor PULSE; PULSE `dungeon_ahead`, nicht gewürfelt |

## Reproduktion

```bash
git worktree add --detach ../code276 d2a4ba580d5c4f5113994746bf5f48b801e61443
```

```bash
ENG=$PWD/../code276/avereth-engine node recherche/AVERETH_FACHPLAN_B_WELT_UND_PULSE/u1_passing.mjs
```

```bash
ENG=$PWD/../code276/avereth-engine node recherche/AVERETH_FACHPLAN_B_WELT_UND_PULSE/u2_order.mjs
```

Weitere Proben der Forschung B (Rahmen, Simulation, Anknüpfungsprototyp) liegen im [Belegordner der Forschung B](../AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/README.md).
