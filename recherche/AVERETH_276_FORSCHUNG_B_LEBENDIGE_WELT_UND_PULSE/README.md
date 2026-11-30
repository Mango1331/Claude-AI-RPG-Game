# Belege zu Forschung B (.276) · Lebendige Welt und PULSE

Gehört zum [Bericht](../AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md).

Alle Proben laufen gegen einen lokalen Worktree des Produktcommits [`d2a4ba58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443) (`.276`):
- ohne Netz
- ohne Modellaufruf
- ohne SillyTavern
- ohne Änderung am Produkt

Planner-Antworten sind geskriptet. Narratorantworten sind Einzeiler, wie in `tests/v4/patch8_lib.js`.

## Reproduktion

```bash
git worktree add --detach ../code276 d2a4ba580d5c4f5113994746bf5f48b801e61443
```

```bash
export ENG=$PWD/../code276/avereth-engine
```

```bash
cd recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/probes
```

Danach die Skripte wie in der Tabelle unten. Python-Skripte mit `python3 -I`. Den Zensus übergibt man als Pfad:

```bash
CENSUS=../../../testrun_10b/user-20261129-004725-268/claude_gegenreview/pulse_census.json.gz node sim276.mjs 2000
```

Der Zensus selbst bleibt unverändert im User19-Runordner. SHA-256 `409aa6fb5304897905b2be8fdf58281123e1c19d8b51a1fa165126acca6888b0`.

## Proben und Ergebnisse

| Skript | Frage | Ergebnis |
|---|---|---|
| [`frames276.mjs`](probes/frames276.mjs) | Welche Exposition, welcher Rahmen und welcher Ausschluss gilt in typischen Situationen (Stadtrand, Straße, Reise, Tor, Dungeon, Rast, kombinierter Rückweg)? | [`frames276.json`](ergebnisse/frames276.json) |
| [`combined276.mjs`](probes/combined276.mjs) | GO aus der Stadt in den Dungeon in einer Nachricht: Reisefenster oder DUNGEON AHEAD? Vier Fälle: zwei Wortlaute, vor und nach Etablierung | [`combined276.jsonl`](ergebnisse/combined276.jsonl) |
| [`backed.mjs`](probes/backed.mjs) | Haben Startorte Population oder Gebietsstufen (danger voll oder halb)? | Ausgabe im Bericht §3.5: keine |
| [`lines276.mjs`](probes/lines276.mjs) | Tokenmenge der PULSE-Zeilen, Hinweise und Envelope je Situation (`estimateTokens` der Engine, erzwungene Fenster nur über `rules.pulse.force` der Testhilfen) | [`lines276.json`](ergebnisse/lines276.json) |
| [`kind_replica.mjs`](probes/kind_replica.mjs) | Ist die nachgebildete Artenwahl gleich der Engine? | [`kind_replica.json`](ergebnisse/kind_replica.json): 400/400 |
| [`census_stats.py`](probes/census_stats.py) | Arten, Folgen, Wiederholung, Abstände, offene Stadtorte als `inside` im historischen Zensus | [`census_stats.json`](ergebnisse/census_stats.json) |
| [`sim276.mjs`](probes/sim276.mjs) | Modelle .268, .276 und Alternativen über die 87 historischen Folgen und drei synthetische Drei-Tage-Profile | [`sim276.json`](ergebnisse/sim276.json) |
| [`fold_state.mjs`](probes/fold_state.mjs) | Was enthält ein gefalteter Spielstand für Weltleben (Threads, Agenda, Claims, Wissen, Erinnerungen)? | [`fold_state.txt`](ergebnisse/fold_state.txt) für die Läufe .218 und .270 |
| [`proto_seeds.mjs`](probes/proto_seeds.mjs) | Forschungsprototyp: Welche Anknüpfung (offene Angelegenheit, bekannte Person) fände eine deterministische Auswahl vor jedem offenen Fenster archivierter persönlicher Läufe? | [`seeds_out.json`](ergebnisse/seeds_out.json): 18 Fenster, 8 mit Anknüpfung |

`proto_seeds.mjs` aus dem Repo-Wurzelverzeichnis starten. Als Argumente die Chats `testrun_10b/*/originals/chat.jsonl` und `testrun_10b/archiv/*/originals/chat.jsonl` übergeben.

## Externe Quellen

[`quellen_extern.md`](quellen_extern.md) ist die Recherche zu Storylets, Story Sifting, Talk of the Town, AI Director, RimWorld, Tabletop-Verfahren, Sandbox-Simulationen, Wiederholungsschutz und LLM-Arbeiten (englisch).
- Jede Aussage trägt ein Prüfkennzeichen: [P] Primärquelle gelesen, [P\*] Auszug, [S] Sekundärquelle, [U] ungeprüft.
- Am Ende stehen eine Übertragungsmatrix und eine Liste nicht prüfbarer Angaben.
- Die Recherche betraf nur externe Literatur, Vorträge und Regelwerke, nicht das Projekt selbst.

## Grenzen

- Der Zensus stammt aus Builds bis .268. Seine Chancen sind historisch, seine Arten und Folgen sind beschreibend verwertbar.
- Synthetische Profile sind Annahmen. Simulationen zeigen geöffnete Fenster, nicht die Erzählqualität.
- `proto_seeds.mjs` ist kein Produktcode. Seine Zuordnung von Art zu Angelegenheit ist eine Forschungsannahme (Bericht §9.4).
