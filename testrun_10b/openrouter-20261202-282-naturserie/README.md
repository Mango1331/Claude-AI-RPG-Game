# Avereth .282 · natürliche OpenRouter-Spieltestserie (02.12.2026) · Rohdaten

Zusammenfassender Bericht: [recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md](../../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md)

Produktcommit `920d1d7b8e4e5bcf0927bbdf91431c52473b4310` (Build `4.3.0-c.6.6.282`), isoliertes SillyTavern 1.19.0 (`7e8663cd9c184a550b37238218bdd32c6efc68e9`), `z-ai/glm-5.3-flash` über OpenRouter, Provider `wafer/us` ohne Fallback, Reasoning low. Leitfaden `npc_pulse_test`, reguläre Startwerte, Engine-Standardeinstellungen (Kontextbudget 2.400, Regeln 800, vier Schalter an).

| Ordner | Kampagne | Abschnitt | Eingaben | Ende | Requests | USD |
|---|---|---|---:|---|---:|---:|
| [a1-warrior](a1-warrior/) | A · Warrior, `npc-sociable`, Seed 7 | 1 (neu) | 34 | technischer Abbruch (Verbindungsabbruch Spieleraufruf, abgeglichen) | 141 | 0,071625146 |
| [a2-warrior-fortsetzung](a2-warrior-fortsetzung/) | A | 2 (Fortsetzung von a1) | 70 | Limit 70 | 277 | 0,146482930 |
| [a3-warrior-fortsetzung](a3-warrior-fortsetzung/) | A | 3 (Fortsetzung von a2) | 70 | Limit 70 | 298 | 0,168604184 |
| [b1-mage](b1-mage/) | B · Mage, `npc-inquisitive`, Seed 9 | 1 (neu) | 70 | Leitfaden erfüllt | 287 | 0,152923124 |
| [b2-mage-fortsetzung](b2-mage-fortsetzung/) | B | 2 | 70 | Limit 70 | 298 | 0,176344540 |
| [b3-mage-fortsetzung](b3-mage-fortsetzung/) | B | 3 | 70 | Limit 70 | 296 | 0,172668882 |
| [c1-rogue](c1-rogue/) | C · Rogue, `npc-wary`, Seed 8 | 1 (neu) | 70 | Leitfaden erfüllt | 290 | 0,154013782 |
| [c2-rogue-fortsetzung](c2-rogue-fortsetzung/) | C | 2 | 70 | Limit 70 | 277 | 0,156604250 |
| [c3-rogue-fortsetzung](c3-rogue-fortsetzung/) | C | 3 | 70 | Limit 70 | 288 | 0,162521548 |
| – | Verbindungsprobe vor a1 | – | – | – | 1 | 0,000001350 |
| **Summe** | | | **594** | | **2.453** | **1,361789736** |

## Inhalt je Abschnitt

- `vollarchiv.tar.xz`: vollständiger Laufordner. Darin:
  - `runner/<run-id>/`: Export des Live-Runners mit `chat.jsonl` (vollständiger ST-Chat mit allen Engine-Records und Events, Endzustand), `chat-completions.jsonl` (alle Chat-Completion-Requests des Hosts), `server.log`/`server.timed.log` (ST-Konsole mit Zeitstempeln), `player.jsonl` (Spieleraufrufe, sichtbarer Bildschirm, Entscheidungen), `avereth-events.json`, `calls.json`, `evaluation.json`, `npc-pulse.json`, `run.json`, `import.json`, `report.md`, `screens/` sowie `console.log`;
  - `ledger/physical.jsonl`: physische Upstream-Requests dieses Abschnitts mit Originalkörper (inkl. Provider-/Reasoning-Parametern), Reservierung, Usage, Kosten, Generation-ID, Latenz;
  - `ledger/raw/raw-NNNNN.json.gz`: unveränderte Originalantworten des Providers;
  - `manifest.json`, `gate282.py`, `endpoints_20261202.json`, `SHA256SUMS` (über alle Dateien des Archivs).
- `MANIFEST.json`: Kopie des Archivmanifests (Commit, Modell, Provider, Preise, Klasse, Seed, Abschnitt, Fortsetzungsquelle mit SHA256, Kosten je Rolle).
- `runner_report.md`, `npc_pulse.md`: lesbare Berichte des Runners. Bei Fortsetzungen werten sie den **gesamten** bis dahin gespielten Chat aus; Zugnummern im Runnerbericht zählen ab dem Abschnittsbeginn.

## Serienebene

- `journal_kompakt.jsonl`: das gemeinsame physische Journal aller 2.453 Requests (ohne Nachrichtentexte; diese liegen in den Abschnittsarchiven), einschließlich des `settle`-Abgleichs für Request 142.
- `kennzahlen_rollen_abschnitte.md`: Aufrufe, Tokens, Reasoning, Latenz und Kosten je Rolle, gesamt, je Abschnitt und je Kampagne.
- `gate282.py`: lokales Budget-Gateway (Anpassung von `recherche/openrouter_party_222/gate.py`).
- `runner_local_adaptation.diff`: lokale, nicht committete Runner-Anpassung (Gateway-URL, `--resume-chat`).
- `endpoints_20261202.json`: Endpunkt- und Preisdaten von OpenRouter vor dem ersten bezahlten Request.

Prüfen: `sha256sum -c SHA256SUMS` in diesem Ordner; nach dem Entpacken eines Archivs `sha256sum -c SHA256SUMS` in dessen Wurzel.

## Unabhängige GPT-Reviews

- [Run A – Warrior (A1–A3)](GPT_REVIEW_A_WARRIOR.md): Originaldaten, Befunde A01–A08, Kosten, Fortsetzungsintegrität. Keine Produktfreigabe.

- [Run B – Mage (B1–B3)](GPT_REVIEW_B_MAGE.md): Originaldaten, Befunde B01–B08, Kosten, Fortsetzungsintegrität. Keine Produktfreigabe.

- [Run C – Rogue (C1–C3)](GPT_REVIEW_C_ROGUE.md): Originaldaten, Befunde C01–C08, Kosten, Fortsetzungsintegrität. Keine Produktfreigabe. Gemeinsamer Abgleich A–C abgeschlossen, siehe unten.

## Gemeinsamer Abgleich mit Claude

[Ergänzungsteil §12 im unverändert erhaltenen Claude-Serienbericht](../../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#12-gemeinsamer-abgleich-mit-den-unabhängigen-gpt-reviews-ac) mit vollständiger Zuordnung A01–C08, abweichenden Bewertungen, eigenen Archiv-/Foldprüfungen, Registerbezügen und empfohlener Bearbeitungsfolge. Der Abgleich ist abgeschlossen. Ursachenprüfung, Nutzerentscheidungen und ein späterer Produktauftrag stehen aus.

## Neubewertung nach menschlicher Spielweise

[§13 im Serienbericht](../../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#13-neubewertung-nach-menschlicher-spielweise-hud-und-tatsächlicher-fehlerursache) ersetzt die Priorisierung aus §12.4. Originaldaten, eigene Offlineproben mit vorhandenen Handlern/HUD-Modellen, vier empfohlene Pflichtpunkte in Wirtschaft/Bewegung und herabgestufte Beobachtungen. [Prüfwerkzeug](neubewertung/probes.mjs) · [Ergebnisse](neubewertung/results.json). Reviewerempfehlung, weiterer Produktauftrag ausstehend.

## Eigene Neubewertung und Korrektur (Claude)

[§14 im Serienbericht](../../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#14-eigene-neubewertung-und-gezielte-korrektur-or282-claude): Einordnung aller Befunde, Berichtigung des eigenen Berichts, Produktkorrektur `825860c6` (C01, C03, A01/B01, B03/C05) und Werkzeugkorrektur `643fc298` (A07, A08). Die korrigierte Auswertung der Fortsetzungsabschnitte steht als neue Ableitung in [`neubewertung/claude_auswertungskorrektur.md`](neubewertung/claude_auswertungskorrektur.md); die Originalberichte bleiben unverändert.

[Restkorrektur C01 §16](../../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#16-restkorrektur-c01-nach-dem-gpt-codegegenreview-claude) nach dem GPT-Codegegenreview §15: Produkt `8e94fc35`; eigene Gegenprobe in [`neubewertung/claude_restkorrektur_c01/`](neubewertung/claude_restkorrektur_c01/README.md).

> **Rohdaten aus dem Dateibaum entfernt (Dokumentationskonsolidierung, 17.12.2026).** 10 Dateien (17.9 MiB; `*.tar.xz`, `*.jsonl`) liegen nur noch in der Git-Historie. Letzter vollständiger Stand: Commit `cedc7aef`; Originalpfade, Größen und Blob-SHA stehen in [entfernt.tsv](../../recherche/AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/entfernt.tsv). Wiederherstellen: `git checkout cedc7aef -- <pfad>`. Auswertungen, Manifeste und Prüfsummen bleiben hier.
