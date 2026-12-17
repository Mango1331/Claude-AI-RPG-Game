# Vertiefter OpenRouter-Vergleich A / C-offen / C-modified – Langläufe (04.12.2026)

Sieben KI-geführte Kampagnen in einer isolierten SillyTavern-1.19.1-Sandbox. Je Variante zwei Seeds (285, 286) mit 160 Eingaben, dazu ein technisch abgebrochener Lauf.

Bericht und Auswertung: [`recherche/AVERETH_ABC2_OPENROUTER_LANGLAUF.md`](../../recherche/AVERETH_ABC2_OPENROUTER_LANGLAUF.md).

Alle Stände liegen auf dem Branch `experiment/abc2-reise`.

| Ordner | Variante | Engine-Commit | Seed | Eingaben | Ende | Blindkennung |
|---|---|---|---|---|---|---|
| [`A2-seed285`](A2-seed285/) | A2 (`.285` + Promptpatch, streng) | `61de352fc69b3be150605b9f20e5ff9cb8d2c21d` | 285 | 159 | Spieler meldet „done“ | R2 |
| [`C2-seed285-abbruch`](C2-seed285-abbruch/) | C-offen2 | `caff68c496c1b8e043711f0dd4ab30b9cdbd337d` | 285 | 48 | `extractor_failed` (X-JSON) | – |
| [`C2-seed285b`](C2-seed285b/) | C-offen2 (Neustart) | `caff68c496c1b8e043711f0dd4ab30b9cdbd337d` | 285 | 160 | done | R3 |
| [`CM-seed285`](CM-seed285/) | C-modified | `bd870c47375f38b841ac1f0604d87468cc96b234` | 285 | 160 | done | R6 |
| [`A2-seed286`](A2-seed286/) | A2 | `61de352fc69b3be150605b9f20e5ff9cb8d2c21d` | 286 | 160 | done | R5 |
| [`C2-seed286`](C2-seed286/) | C-offen2 | `caff68c496c1b8e043711f0dd4ab30b9cdbd337d` | 286 | 160 | done | R4 |
| [`CM-seed286`](CM-seed286/) | C-modified | `bd870c47375f38b841ac1f0604d87468cc96b234` | 286 | 160 | done | R1 |

## Inhalt je Lauf

Originale des Runners sind unverändert und **xz-komprimiert** (`xz -d datei.xz`). xz statt gzip, weil die wiederholten Prompts sich damit um das Zwanzigfache besser packen lassen.

- `chat.jsonl.xz`: Chat mit allen Engine-Records;
- `avereth-events.json.xz`: Ereignisse;
- `chat-completions.jsonl.xz`: jeder tatsächliche Request mit Antwort von Planner, Narrator und Extractor, auch Reparaturen;
- `calls.json.xz`: Rolle, Modell, Reasoning, Providerroute und Tokens je Aufruf;
- `player.jsonl.xz`: Entscheidungen und Beobachtungen des LLM-Testspielers;
- `import.json.xz`, `evaluation.json.xz`, `report.md`, `run.json`: Runnerbericht mit Commit, Seed, Profilschutz und Geheimnis-Scan;
- `digest.md.xz` / `digest.json.xz`: Zugübersicht (`harness/digest2.mjs`), gefaltet mit der Engine des jeweiligen Laufs;
- `metrics.json.xz`: automatische Kennzahlen (`harness/metrics.mjs`).

## Nicht archiviert

- `server.log` / `server.timed.log` (je etwa 30 MB): Sie sind inhaltlich in `chat-completions` enthalten.
- `screens/`.
- Die Request-Kopien des Wächters: Sie sind identisch zu `chat-completions` bzw. `player.jsonl`.
- Die verblindeten Kopien für die Auswerter: Sie lassen sich mit `harness/blind.mjs` aus den Originalen neu erzeugen.

## `harness/`

- **Wächter:**
  - `budget_guard2.mjs`: ein Kostenwächter für alle Läufe. Harte Grenze 3,00 USD einschließlich laufender Aufrufe, Stopp nur an Zuggrenzen, feste Route, Wiederholung bei 429.
  - `budget.json`: Anteile.
  - `experiment_start.json`: Schlüsselverbrauch beim Start.
  - `ledger.jsonl.xz`: alle Aufrufe mit Kosten.
  - `guard.log.xz`.
- **Läufe:** `travel_abc2.json` (Leitfaden), `run_seed.sh`, `run_one.sh`.
- **Auswertung:**
  - `digest2.mjs`: behebt den Zuordnungsfehler des Pilots.
  - `metrics.mjs`, `blind.mjs`.
  - `rubric2.md`, `eval_prompt.md`, `check_prompt.md`, `judge_prompt.md`, `make_check.sh`.
  - `consolidate2.mjs`, `aggregate.mjs`.
- **Gegenprobe:** `counterfactual3.mjs` (drei Politiken auf identischen Eingaben), `cf_cases.mjs`, `audit_diff.mjs`.

## `patches/`

`git format-patch fcb0343e..2510b130` von `experiment/abc2-reise`:

1. Harness: OpenRouter-URL überschreibbar.
2. A2: Promptpatch.
3. C-offen (Cherry-Pick von `a22d03a5`).
4. C-modified (live).
5. C-modified v2 (nur offline).

Die sechste Änderung, **C-modified v3** (`2510b130`, Kandidat, nur offline), liegt nur auf dem Branch.

## `auswertung/`

- **Je Blindkennung R1–R6:**
  - `seg_*.json`: vier unabhängige Segmentauswerter;
  - `check.json`: adversarialer Prüfer;
  - `consolidated.json`: Korrekturen eingearbeitet.
- `blind_mapping.json`: Zuordnung Lauf → Blindkennung. Sie wurde vor den Auswertungen zufällig gezogen.
- `aggregate.json`: Vergleichstabelle.
- **Gegenprobe:**
  - `cf3_s285.json`, `cf3_s286.json`: drei Politiken mit der Live-Fassung v1;
  - `cf3_v2_all.json`, `cf3_v3_all.json`: dieselben Läufe mit v2 bzw. v3, v3 einschließlich Pilot;
  - `cf3_pilot_v1.json`: Pilot.
- **Urteil des verblindeten Prüfers:** `cf3_*_cases.json` (Fälle), `cf3_*_cases_key.json` (P1–P3 → Politik), `cf3_*_judged.json` (Urteile).
- `promptpatch_korpus_audit_diff.txt`: Moderne-Korpus, Ausgabe und Welt `.285` gegen A2, 0 Abweichungen in 298 Fällen.
- `a2_kernprofil_zusammenfassung.txt`, `a2_replayprofil_zusammenfassung.txt`.
- `movement_chain_rot_*.txt`: rote Fälle unter strict, open und checked.

## `konsole/`

Konsolenprotokolle aller Läufe.

## Prüfsummen

`MANIFEST.sha256`, prüfbar mit `sha256sum -c MANIFEST.sha256` in diesem Ordner.

> **Rohdaten aus dem Dateibaum entfernt (Dokumentationskonsolidierung, 17.12.2026).** 30 Dateien (5.0 MiB; `*.jsonl.xz`, `*.log`, `*.log.xz`) liegen nur noch in der Git-Historie. Letzter vollständiger Stand: Commit `cedc7aef`; Originalpfade, Größen und Blob-SHA stehen in [entfernt.tsv](../../recherche/AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/entfernt.tsv). Wiederherstellen: `git checkout cedc7aef -- <pfad>`. Auswertungen, Manifeste und Prüfsummen bleiben hier.
