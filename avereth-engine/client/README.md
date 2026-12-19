# Avereth – eigenständiger Client (Experiment `experiment/avereth-open-architecture`)

Avereth ohne SillyTavern: dieselbe Engine (`src/v4`, ereignisbasiert), dieselben Inhalte, dasselbe Speicherformat
(SillyTavern-Transkript mit Engine-Records) – gespielt in einem Browser-Tab. SillyTavern bleibt unverändert der
primäre Online-Host; dieser Client ist ein zweiter Host.

## Starten

Voraussetzung: Node.js ≥ 20. Keine Abhängigkeiten, kein `npm install`.

```bash
node client/serve.mjs
```

Danach öffnet sich `http://127.0.0.1:8417/` (sonst manuell öffnen). Unter Windows: `client\start.cmd`, unter
macOS/Linux: `client/start.sh`.

Optionen: `--port 8417`, `--host 127.0.0.1`, `--saves <Ordner>` (Standard: `saves/` neben `client/`), `--no-open`.

## Offline (Standard, kostenlos)

Ohne API-Schlüssel läuft das Spiel **offline**: Erschaffung, `#`-Befehle und jede GUI-Aktion löst die Engine auf.
Die Erzählung übernimmt die eingebaute Chronik (aus den gebuchten Ereignissen, nie erfunden), das Weltlesen der
Offline-Autor (beantwortet nur, was der Zug schuldet, und besetzt ein auf der Straße gezogenes Tier).

Getippter Text offline:

- Befehle, die mit einem Verb beginnen, werden gespielt, z. B. `go to the guild hall`, `walk to Glassmere`, `rest a
  while`, `attack the mouse`, `search for tracks`, `turn in the contract` oder `read the board`. Unter dem Feld steht,
  wie der Text gelesen wurde.
- Ein Satz, der nur einer Aktion ähnelt, wird vorgeschlagen; ein zweites `Enter` spielt ihn. Registrieren und einen
  Auftrag annehmen werden immer zuerst vorgeschlagen.
- Alles andere, etwa Gespräche, braucht ein Sprachmodell. Es wird am Eingabefeld erklärt und erzeugt keinen Eintrag in
  der Geschichte.

Der komplette Kernablauf ist offline spielbar: Gilde → Registrieren → Auftrag annehmen → Reisen → Suchen → Kampf →
Rückweg → Abgabe → Aufstieg.

## Online (Beta)

Am 19.12.2026 erstmals gegen ein echtes Modell gespielt (GLM 5.3 Flash über OpenRouter, rund 0,0015 $ pro erzähltem
Zug); die Befunde dieses Laufs sind behoben. SillyTavern bleibt der primäre Online-Host.

Der Schlüssel bleibt auf dem Rechner (Server), nie im Browser. Entweder Umgebungsvariablen

```bash
AVERETH_LLM_KEY=… node client/serve.mjs
```

(`AVERETH_LLM_ENDPOINT`, `AVERETH_MODEL_NARRATOR`, `…_PLANNER`, `…_EXTRACTOR`, `…_FORGE`, `…_COMMENT`)
oder `client/local.config.json` (git-ignoriert):

```json
{ "endpoint": "https://openrouter.ai/api/v1/chat/completions", "key": "…", "models": { "narrator": "…", "planner": "…", "extractor": "…" },
  "extraBody": { "provider": { "order": ["wafer/us"], "allow_fallbacks": true } } }
```

`extraBody` geht in jede Anfrage (z. B. die Anbieter-Wahl von OpenRouter). Jeder Aufruf trägt die Reasoning-Stufe des
Presets („low“); in den Einstellungen lässt sie sich für alle Rollen ändern. Ohne Stufe denkt ein Reasoning-Modell nach
eigenem Maß: Im ersten Online-Lauf liefen so alle Weltlesungen mit 4000 Denk-Tokens leer.

Achtung: Online-Züge kosten Modellaufrufe. Der Client spart sie, wo die Engine allein entscheidet (lokale Rückwege,
lokale Kampfrunden, Gilde, Suche), erzählt aber Erstbesuche, Freitext und Szenen mit offenem PULSE-Fenster wie bisher.

## Bedienung

| Taste | Wirkung |
|---|---|
| `1`–`7` | Aktion der Jetzt-Leiste (nur wenn kein Textfeld den Fokus hat) |
| `Strg`+`K` | Aktionssuche (alles, was jetzt möglich ist; Nachschlagen öffnet Panels, kostet keine Zeit) |
| `Enter` / `Umschalt`+`Enter` | Senden / neue Zeile |
| `Esc` | Erzählung stoppen (die Engine-Ergebnisse bleiben gebucht) |

Weitere Funktionen im Menü: Zeitleiste & Zurückspulen (legt vorher eine Abzweig-Sicherung an), Statistik pro Zug
(Modellaufrufe nach Rolle, Zeiten), Export als `.json` oder als SillyTavern-`.jsonl`, Import beider Formate.

## Speichern

Ein atomarer Schreibvorgang pro abgeschlossenem Schritt (Datei + Umbenennen). Jede Sicherung trägt Revision und
Zustands-Fingerabdruck; beim Laden wird der Zustand neu gefaltet und verglichen. Ein zweites Fenster auf demselben
Spielstand wird erkannt (409) und speichert nicht darüber.

## Testpaket bauen

```bash
tools/package_client.sh
```

erzeugt `avereth-client-<build>.zip` (ohne Bühnenbilder/Audio, die der Client nicht lädt).
