# G2/G3 – Skripte und Fälle (begrenzte Szenenautorität)

Grundlage der [Entscheidungsvorlage](../AVERETH_G2G3_SZENENAUTORITAET_ENTSCHEIDUNG.md).

- Gelesen werden nur archivierte Originale aus `testrun_10b/`: gespeicherte Chats und die in jeder Antwort gespeicherte Rohextraktion (`extra.avereth.extraction.raw`).
- Es gibt keine Provider- oder Modellaufrufe.
- Die Engine wird als Pfad übergeben: eine unveränderte .269-Kopie oder eine Kopie mit angewandtem Prototyp-Diff.

```bash
git worktree add --detach /tmp/e269 957876512408e64923ecd1b9ab04f3e21c1576d6
git worktree add --detach /tmp/eg23 957876512408e64923ecd1b9ab04f3e21c1576d6
git -C /tmp/eg23 apply "$PWD/recherche/g23_szenenautoritaet/prototype_gegen_95787651.diff"
D=recherche/g23_szenenautoritaet
node $D/repro.mjs /tmp/e269/avereth-engine testrun_10b $D/cases.json > /tmp/base.json
node $D/repro.mjs /tmp/eg23/avereth-engine testrun_10b $D/cases.json > /tmp/proto.json
python3 -I $D/find_candidates.py testrun_10b > /tmp/candidates.json
node $D/repro.mjs /tmp/eg23/avereth-engine testrun_10b /tmp/candidates.json
node $D/repro.mjs /tmp/eg23/avereth-engine testrun_10b $D/cases_negative.json
```

Ohne `node_modules` laufen Suite und Replays in der Engine-Kopie mit `npm test`, `npm run replay:check` und `npm run replay:modern`.

| Datei | Inhalt |
|---|---|
| `find_targets.py` | Szenenablehnungen neuer Personen in .261–.268 mit Quelle, GO, PULSE und Rohextraktion (Phase-1-Zielmenge) |
| `find_candidates.py` | alle archivierten Antworten, auf die G2 (offenes Reise-PULSE, GO, kein `arrive`) oder G3 (verortete Person vor einem `arrive`) wirken kann |
| `repro.mjs` | wendet die gespeicherte Extraktion auf dem archivierten Präfix erneut an. Ausgabe: Endort, angelegte Orte und Personen samt Platz, Anwesende, Ablehnungen, Ortsduplikate. Prüft Swipe (gleiche Ereignisse bei erneuter Anwendung) und Reload (gleicher Zustand nach Neufaltung). |
| `cases.json` | Zielfälle Z1–Z4 und Kontrollen K1–K4 |
| `cases_negative.json` | Negativproben N1–N8: Rohantwort von Z2 mit anderer Szene, anderem Personenort oder ohne Personen |
| `prototype_gegen_95787651.diff` | lokaler Machbarkeitsprototyp. Nicht freigegeben, kein Produktstand, keine Version. |
