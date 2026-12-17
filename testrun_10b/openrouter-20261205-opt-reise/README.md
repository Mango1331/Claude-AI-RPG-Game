# Abschließende Optimierung der offenen Reisearchitektur – Läufe und Auswertung (05.12.2026)

Bericht: [`recherche/AVERETH_OPT_REISEKONTINUITAET.md`](../../recherche/AVERETH_OPT_REISEKONTINUITAET.md).

**Stände** (Branch `experiment/abc2-reise`):

| Stand | Commit | Inhalt |
|---|---|---|
| C-offen2 (Referenz) | `caff68c496c1b8e043711f0dd4ab30b9cdbd337d` | unverändert |
| K1 | `53b5b8c5cc38d0d5646171449f87d89f56159d09` | Kandidat Zyklus 1 |
| K2 | `337acff1e907799acb4b30d8de3d136192b6114d` | Kandidat Zyklus 2 |

**Modell:** `z-ai/glm-5.3-flash` über `wafer/us`, `allow_fallbacks: false`, `reasoning_effort: low`.

**Umgebung:** isolierte SillyTavern-1.19.1-Sandbox; Leitfaden `harness/travel_abc2.json`, unverändert aus dem Vorversuch.

## Läufe

| Ordner | Stand | Seed | Eingaben | Ende | Zweck | Blindkennung |
|---|---|---|---|---|---|---|
| [`K1-seed287-explorativ`](K1-seed287-explorativ/) | K1 | 287 | 160 | done | Exploration (Zyklus 2) | – |
| [`K1-seed288-explorativ`](K1-seed288-explorativ/) | K1 | 288 | 160 | done | Exploration | – |
| [`K2-seed289`](K2-seed289/) | K2 | 289 | 160 | done | Abschlussvergleich | F3 |
| [`C2-seed289`](C2-seed289/) | C-offen2 | 289 | 160 | done | Abschlussvergleich | F1 |
| [`K2-seed290`](K2-seed290/) | K2 | 290 | 160 | done | Abschlussvergleich | F2 |
| [`C2-seed290-abbruch145`](C2-seed290-abbruch145/) | C-offen2 | 290 | 145 | Harness: Browser-Tab abgestürzt | Abschlussvergleich | F4 |

**Inhalt je Lauf:** die Originale des Runners, xz-komprimiert (`xz -d`):
- `chat.jsonl`
- `avereth-events.json`
- `chat-completions.jsonl` (jeder Request mit Antwort)
- `calls.json`
- `player.jsonl`
- `import.json`, `evaluation.json`
- `digest.json`, `digest.md` (gefaltet mit der Engine des Laufs)
- `metrics.json`

Unkomprimiert liegen `report.md` und `run.json` (Commit, Seed, Profilschutz, Geheimnis-Scan sauber).

**Nicht archiviert:** `server.log`, `screens/` und die verblindeten Kopien. Die verblindeten Kopien lassen sich mit `harness/blind.mjs` neu erzeugen.

## `auswertung/`

- **`offline/`**, die Gegenproben ohne Modellaufrufe:
  - `issues.json.xz`: die bereinigte Problemliste der Vorläufe (229 verschiedene Probleme), dazu `prompt_normalize.md`.
  - `cfe_*`, `cfp_*`, `diff_*`: Extractor- und Planner-Gegenproben Referenz gegen K1/K2.
    - auf allen Vorläufen (`*_all`, `cfp_ref`, `cfp_k1`, `cfp_k2`);
    - auf den Abschlussläufen (`*_final_*`).
  - `cf3_assert_on/off.json.xz`: Decision-Ownership mit und ohne Testassertion (3 bzw. 0 Fehler in 301 Zügen).
- **`abnahme/`:**
  - Release-Profil gegen `caff68c4` (`release_*_vs_ref.txt`, `release_*_korpus.txt`);
  - Smoke-Protokolle (`smoke_k2.log`: 70/70; `smoke_k2_travel271.log`: 53/53).
- **`final/`**, die verblindete Abschlussauswertung:
  - je F1–F4 die vier Segmentauswertungen (`seg_*.json`), der adversariale Prüfer (`check.json`), die Zusammenführung (`consolidated.json`) und alle Prompts;
  - `blind_mapping_PRIVATE.json` mit Ziehzeit in `blind_mapping_drawn_at.txt`;
  - `aggregate.json`;
  - `nogo_probe_*.txt` (Herkunft der `no_go`-Ablehnungen).

## `harness/`

- **Wächter:**
  - `budget_guard2.mjs`, `budget.json` (Anteile), `experiment_start.json` (Schlüsselverbrauch 6,7437 USD beim Start);
  - `ledger.jsonl.xz` (alle Aufrufe mit Kosten, Summe 2,1784 USD), `guard.log.xz`.
- **Läufe:** `run_opt.sh`, `travel_abc2.json`, `archive_run.sh`.
- **Gegenproben:**
  - `cf_engine.mjs`, `cf_plan.mjs`, `cfe_diff.mjs`;
  - `q1_cf.mjs`, `name_scan.mjs`, `wild_climb.mjs`, `a1_where.mjs`, `nogo_probe.mjs`, `catalog_probe.mjs`;
  - `probe_turn.mjs`, `do_probe.mjs`, `counterfactual3.mjs` (Produktmodus);
  - `quick_replay.mjs`, `quick_dump.mjs`, `tap_diff.mjs`.
- **Auswertung:**
  - `digest2.mjs`, `metrics.mjs`, `auto_scan.mjs`, `blind.mjs`, `make_eval3.sh`;
  - `rubric3.md`, `eval_prompt3.md`, `check3_prompt.md`;
  - `consolidate3.mjs`, `aggregate3.mjs`.
  - Die Fassungen des Vorversuchs (`rubric2.md`, `consolidate2.mjs` …) sind zum Vergleich beigelegt.

## `patches/`

- `git format-patch 2510b130..337acff1`: K1 und K2.
- `kandidat_K2_gegen_C-offen2_caff68c4.diff`: der Kandidat als reiner Unterschied zur Referenz.

## `konsole/`

Die Konsolenprotokolle aller sechs Läufe.

## Prüfsummen

`MANIFEST.sha256`, prüfbar mit `sha256sum -c MANIFEST.sha256` in diesem Ordner.

> **Rohdaten aus dem Dateibaum entfernt (Dokumentationskonsolidierung, 17.12.2026).** 28 Dateien (4.9 MiB; `*.jsonl.xz`, `*.log`, `*.log.xz`) liegen nur noch in der Git-Historie. Letzter vollständiger Stand: Commit `cedc7aef`; Originalpfade, Größen und Blob-SHA stehen in [entfernt.tsv](../../recherche/AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/entfernt.tsv). Wiederherstellen: `git checkout cedc7aef -- <pfad>`. Auswertungen, Manifeste und Prüfsummen bleiben hier.
