# A/B/C-OpenRouter-Vergleich der Reisearchitektur (04.12.2026)

Sechs natürliche, KI-geführte Kampagnen in einer isolierten SillyTavern-1.19.1-Sandbox: je Architektur zwei Seeds (285, 286) mit identischem Leitfaden, identischer Klasse und identischen Grenzen. Bericht und Auswertung: [`recherche/AVERETH_ABC_OPENROUTER_REISEARCHITEKTUR.md`](../../recherche/AVERETH_ABC_OPENROUTER_REISEARCHITEKTUR.md).

| Ordner | Variante | Engine-Commit | Seed | Eingaben | Ende |
|---|---|---|---|---|---|
| [`A-285-seed285`](A-285-seed285/) | A · `.285` | `fcb0343e9105a89f6b8faeb3cc8508e40942bd9c` | 285 | 40 | done |
| [`A-285-seed286`](A-285-seed286/) | A · `.285` | `fcb0343e9105a89f6b8faeb3cc8508e40942bd9c` | 286 | 40 | done |
| [`B-284-seed285`](B-284-seed285/) | B · `.284` | `0fe1ba5371028100da6ed72fd8d30c2206f669a5` | 285 | 40 | done |
| [`B-284-seed286`](B-284-seed286/) | B · `.284` | `0fe1ba5371028100da6ed72fd8d30c2206f669a5` | 286 | 40 | done |
| [`C-open-seed285`](C-open-seed285/) | C · `.285` + `movement.authority: open` | `a22d03a589cf9ac0a06a8536d4e8c8cdcb30bef6` (Branch `experiment/285c-open-arrival`) | 285 | 40 | done |
| [`C-open-seed286`](C-open-seed286/) | C | `a22d03a589cf9ac0a06a8536d4e8c8cdcb30bef6` | 286 | 40 | done |

**Je Lauf** (gzip-komprimierte Originale des Runners, unverändert):
- `chat.jsonl.gz`: Chat mit allen Engine-Records;
- `avereth-events.json.gz`: Ereignisse;
- `chat-completions.jsonl.gz`: jeder tatsächliche Request und jede Antwort von Planner, Narrator und Extractor, auch Reparaturen;
- `calls.json.gz`: Rolle, Modell, Reasoning, Providerroute und Tokens je Aufruf;
- `player.jsonl.gz`: die Entscheidungen und Beobachtungen des LLM-Testspielers;
- `import.json.gz`, `evaluation.json.gz`, `report.md`, `run.json`: Runnerbericht mit Commit, Seed, Profilschutz und Geheimnis-Scan;
- `digest.md.gz` / `digest.json.gz`: Zugübersicht, aus den Originalen erzeugt mit `harness/digest.mjs` und gefaltet mit der Engine des jeweiligen Laufs.

**Nicht archiviert:**
- `server.log` und `server.timed.log` (je etwa 7–8 MB): Sie sind inhaltlich in `chat-completions.jsonl.gz` enthalten.
- `screens/`.
- Die Request-Kopien des Guards: Sie sind identisch zu `chat-completions` bzw. `player.jsonl`.

**`harness/`:**
- `budget_guard.mjs`: lokaler Kostenzähler mit harter USD-Grenze und Routenprüfung;
- `travel_abc.json`: Leitfaden des Testspielers;
- `runner_overlay.diff`: einzige Runneränderung, nicht committet;
- `digest.mjs`, `rubric.md`, `consolidate.mjs`, `counterfactual.mjs`: Auswertung;
- `ledger.jsonl`: alle Aufrufe mit Kosten; `experiment_start.json`: Schlüsselverbrauch beim Start.

**`auswertung/`:**
- je Lauf `eval_R*.json` (unabhängiger Auswerter) und `check_R*.json` (unabhängige Nachprüfung);
- `consolidated.json`: Zählung mit eingearbeiteten Korrekturen;
- `counterfactual.json`: Gegenprobe strict/open auf identischen Eingaben.

Zuordnung der Kennungen: R1/R2 = A, R3/R4 = B, R5/R6 = C (Seeds 285/286).

**`konsole/`:** Konsolenausgabe der sechs Läufe.

**Prüfsummen:** `MANIFEST.sha256` (SHA-256 jeder Datei dieses Ordners außer README und Manifest).

Kein API-Schlüssel und keine persönlichen Daten sind enthalten. Der Runner erhielt nur einen Platzhalterschlüssel; der reale Schlüssel wurde ausschließlich vom Netzwerkproxy der Arbeitsumgebung eingesetzt. Geheimnis-Scan des Runners je Lauf: sauber; zusätzliche Suche nach Schlüssel- und E-Mail-Mustern: 0 Treffer.

> **Rohdaten aus dem Dateibaum entfernt (Dokumentationskonsolidierung, 17.12.2026).** 25 Dateien (15.1 MiB; `*.jsonl.gz`, `*.log`, `*.jsonl`) liegen nur noch in der Git-Historie. Letzter vollständiger Stand: Commit `cedc7aef`; Originalpfade, Größen und Blob-SHA stehen in [entfernt.tsv](../../recherche/AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/entfernt.tsv). Wiederherstellen: `git checkout cedc7aef -- <pfad>`. Auswertungen, Manifeste und Prüfsummen bleiben hier.
