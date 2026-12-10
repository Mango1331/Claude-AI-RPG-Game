# Avereth Live-Test 20261210-011047Z-nt_a_tavern-stub

> **STUB-SELBSTTEST — kein echter Livetest.** Planner, Extraktor, Board und Erzähler antwortet ein Stub ohne Modell (tools/st_live/live/stub_provider.mjs). Geprüft wird nur der Runner: isolierte Instanz, Schlüsselweg, Logs, Exporte, Bericht.

## Kurzfassung

- **Ergebnis:** **unvollständig**: nicht alle Pflicht-Etappen von der Engine nachgewiesen — the player reported done; 1/2 required reached; open: open_run_duration
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** mage (mage.flame_lance, mage.blink) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_a_tavern („Naturtest A: an inn, its people and a return“)
- **Spieler:** LLM stub-model (127.0.0.1:36799, Temperatur 0.8), Stil: Warrior: a friendly, talkative traveller who remembers names and likes to keep small promises.
- **Züge:** 4 · **Dauer:** 0:42 min · **LLM-Aufrufe der Engine/des Erzählers:** 8
- **Beobachtete Abdeckung:** 0 unterschiedliche gebuchte Reiseziele · 0 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 2
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 0b51b0e15229 (experiment/287-architecture-simplification) — **nicht committete Änderungen:** vereth-engine/tests/live_runner/openrouter_single.test.js, avereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/players.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/guides/nt_a_tavern.json, avereth-engine/tools/st_live/live/guides/nt_b_town.json, avereth-engine/tools/st_live/live/guides/nt_c_travel.json, avereth-engine/tools/st_live/live/guides/nt_d_hunt.json, avereth-engine/tools/st_live/live/guides/nt_e_dungeon.json, avereth-engine/tools/st_live/live/guides/nt_f_trade.json, avereth-engine/tools/st_live/live/guides/nt_g_object.json, avereth-engine/tools/st_live/live/guides/nt_h_encounter.json |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8130, Start 11.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:36799/v1 · Modell stub-model · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** Stub-Provider statt des Endpoints deines Profils |
| Preflight (GET /models) | http://127.0.0.1:36799/v1/models: 1 Modell(e) (stub-model), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Kampagne | Chat „Avereth Live 20261210-011047Z-nt_a_tavern-stub“, Seed 31001 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | Mage | Engine (Menü/Rückfrage) | creation_complete | pick the Base Class Mage | public roadside verge outside Alderwatch | 80/60 | 2.8 s |
| 2 | Flame Lance + Blink | Engine (Menü/Rückfrage) | creation_complete | pick the two skills | public roadside verge outside Alderwatch | 80/72 | 2.7 s |
| 3 | *i walk into the city ahead and look for the adventurers guild* |  | guild_registered | find the Guild | public roadside verge outside Alderwatch | 80/72 | 3.0 s |
| 4 | *i look around for the front desk* |  | guild_registered | find the front desk | public roadside verge outside Alderwatch | 80/72 | 3.0 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): stub run: the narrator only echoes

## Kämpfe

Kein Kampf.

## Quests

Keine angenommen.


## Auffälligkeiten

- Zug 3, Nachricht 6 (extraction_failed): the extractor failed: line 1: no "type"
- Zug 4, Nachricht 8 (extraction_failed): the extractor failed: line 1: no "type"
- Einrichtung: reload restored test chat "Avereth Live 20261210-011047Z-nt_a_tavern-stub" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 2.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 0/5 Erstantworten ungültig (0.0 %); 0 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 2 | 0 | 0.1 s | 0.1 s | 13651 | – | 4 | – | stop 2 | 0 |
| narrator | 2 | 0 | 0.1 s | 0.1 s | 12792 | – | 35 | – | stop 2 | 0 |
| extract | 4 | 0 | 0.1 s | 0.1 s | 6597 | – | 7 | – | stop 4 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 0:42 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 11.0 s) | 0:28 min |
| 4 Züge, Spiel (Senden bis HUD nach der Extraktion) | 0:11 min — Median 2.9 s, p90 3.0 s, max 3.0 s |
| 4 Züge, Spieler-Entscheidung | 0:00 min — Median 0.1 s |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 0:00 min / 0:00 min / 0:00 min / 0:00 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 2.9 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 1:57 min, 80 Züge ≈ 3:54 min (ohne Einrichtung) |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (373 Dateien, Größe und Zeit): unverändert
- `secrets.json` des Profils wurde nicht gelesen; der Schlüssel kam aus der Umgebungsvariable und lag nur in der isolierten Instanz, deren `secrets.json` am Ende gelöscht wurde.
- Geheimnis-Scan des Laufordners (10 Textdateien): kein Schlüssel, kein Bearer-Token, kein api_key-Feld.
- Isolierte Instanz: gelöscht.

## Dateien

- `chat.jsonl` — der vollständige Chat, wie SillyTavern ihn speichert
- `avereth-events.json` — die Ereignisse der Engine (Format des Buttons „Export event log“)
- `server.log` — die Konsole der isolierten SillyTavern-Instanz (alle Requests und Antworten)
- `server.timed.log` — dieselbe Konsole mit Uhrzeit je Zeile
- `chat-completions.jsonl` — jeder Chat-Completion-Request mit seiner Antwort
- `calls.json` — je Aufruf: Rolle, Modell, Zeit, Tokens, finish_reason, Reparatur
- `player.jsonl` — jede Entscheidung des Spielers mit dem Bildschirmtext, den er sah
- `evaluation.json` — die Auswertung (Etappen, Kämpfe, Quests, Auffälligkeiten)
- `run.json` — Ablauf des Laufs: Züge, Zeiten, Hinweise, Seitenfehler, Statuszeile
- `import.json` — was aus dem Profil übernommen wurde (ohne Schlüssel)
- `report.md` — dieser Bericht
- `screens/` — Bildschirmfotos (Ende, Probleme)
