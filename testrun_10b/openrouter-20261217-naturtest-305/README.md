# Avereth .305 · OpenRouter-Naturtest · 17.12.2026

[Abschlussbericht](ABSCHLUSSBERICHT.md) · [Befunde](BEFUNDE.md) · [Testabdeckung](TESTABDECKUNG.md) · [Kosten](KOSTEN.json) · [Betriebsnotizen](BETRIEBSNOTIZEN.md) · [Requestvergleich](diag/REQUESTVERGLEICH.md)

## Herkunft und Abgrenzung

- **Produkt:** A0 `experiment/211-openrouter-helper-single-runner` auf `004374b8c5ed41af05048f100067b34067d7086e`, vor dem Lauf remote geprüft. Engine `4.3.0-c.6.6.305`, Planner `plan-c2.0-book`, Extractor `extract-6.3-atlas`, Delta `delta-2.4-trade`, Narrator-Vertrag `4.3.0-c.6.6.295`. Die Versionsstempel (inkl. Hashes von src, content, host, preset und runner) stehen im Kopf jeder Aufnahme unter `head.versions`. Alle 21 Spielaufnahmen haben denselben Runner-Hash `cc535887…`. Produktdateien wurden nicht verändert.
- **Laufzeit:** Node 24.22.3, markierte SillyTavern-Sandbox 1.19.1 `82b64a45c34facbc98ff4b9f33c067d3ccab6a17`, vier Kopien unter `/tmp/avereth-st-sandbox{,-2,-3,-4}`. Chromium aus Playwright. Kein persönliches Profil.
- **Modell:** `z-ai/glm-5.3-flash` über OpenRouter, ausgeliefert ausnahmslos als `z-ai/glm-5.3-flash-20260826`.
  - Provider: `order/only [wafer/us]`, `allow_fallbacks:false`, `max_price {prompt 0.042, completion 0.184, request 0}`.
  - `reasoning_effort:"low"` gilt für alle Rollen, auch für den Testspieler.
  - Alle 3.593 abgerechneten Generationen kamen von Wafer.
- **Testspieler:** Bezahlte GLM-Testspieler mit den Personas Ivo (Magier), Bero (Krieger) und Tavi (Schurke), in Phase B zusätzlich Linn und Mara.
  - Sie kennen weder die Engine-Interna noch frühere Fehler oder gewünschte Ergebnisse.
  - Sie sehen nur den Bildschirmtext und die Schaltflächen.
  - Die Spielfigur heißt im Spiel immer „Alaric“; die Persona-Namen sind nur Spielerpersönlichkeiten. Das war am 16.12. genauso.
- **Runner:** Grundlage ist die II-B-Architektur vom 16.12. Nur `tools/st_live/live` wurde angepasst, siehe [werkzeuge/adapter.patch](werkzeuge/adapter.patch) und die zehn Punkte in den [Betriebsnotizen](BETRIEBSNOTIZEN.md). Die Import-Hooks `timeout.mjs` (Klickfrist 30 s) und `rawchat.mjs` (roher ST-Chat je Checkpoint) ändern keine Runner-Datei.
- **Kosten:** Hartes Limit 3,00 USD, Runner-Deckel 2,95 USD. Verbraucht wurden **1,270542 USD**. Drei unabhängige Quellen stimmen exakt überein: Ledger, Summe der Generationsbelege und Zuwachs der Schlüsselnutzung.
- **Keine freigegebenen Referenzen.** Aufnahmen und Replay-Empfehlungen sind Testmaterial und keine Referenzabnahme.

## Inhalt

| Ordner | Inhalt |
|---|---|
| `kampagnen/phase_a/` | 12 Aufnahmen (Magier `ivo-*`, Krieger `bero-*`, Schurke `tavi-*`), Format `avereth-stage-2` (verkettete gzip-JSONL: head, step, end). `*.rawchat.json.gz` ist der rohe ST-Chat beim letzten Checkpoint (ab 13:48, daher fehlt er bei ivo-a, ivo-b, bero-a und tavi-a). |
| `kampagnen/phase_b/` | B1 Handel, B2 Quest ohne Kampf, B3 Reisen, B4 Gefährten, B5 und B5b Dungeon, B6 Fortsetzen (setzt B2 nach einer Pause fort, dieselbe Kampagnen-ID). |
| `kampagnen/praefix/` | `ivo-d` und `bero-c`: angehaltene Präfixe, die per `resume` als `ivo-d2` und `bero-c2` fortgesetzt wurden (kostenlos rekonstruiert). |
| `auswertung/` | Pro Kampagne: `inputs` (jede verarbeitete Eingabe mit Planner-Befehlen, Ergebnissen, Gold, Quest, Antwort), `trade`, `combat`, `state`, `summary`. Übergreifend: `intent.json` (alle 209 Freitexte klassifiziert), `perf.json` (Rollen, Latenzen), `combat-voices.json`, `world.json`, `costs.json`, `aggregate.json`. |
| `messung/` | `account.jsonl` (Reservierung und Abrechnung je Aufruf), `generationen.json.gz` (3.593 OpenRouter-Belege), `balance.log` (Schlüsselnutzung Start und Ende), `logs/` (Runner-Logs je Kampagne, `cap.log` Quotenstopps). |
| `werkzeuge/` | `adapter.patch`, Start-, Fortsetzungs- und Quotenskripte, `cfg/` (exakte Kampagnenkonfigurationen inkl. Rollenbudgets und Briefs), `tools/` (Offline-Auswertung, Hooks). Pfade sind auf `/home/user/run305` und `/home/user/a0` geschrieben. |
| `technische_vorlaeufe/` | vorlauf1–4 (Runner-Anpassungen vor Phase A), `wiederaufnahmen/` (gescheiterte Resume-Versuche ivo-a2, bero-a2, tavi-d2), `pending/` (Reservierungsmarker abgebrochener Läufe, alle abgerechnet). |
| `diag/` | Requestvergleich mit dem 16.12. (offline), Vergleichsskripte, Extractor-Systemprompts beider Stände. |

## Offline nachvollziehen

Im Checkout des A0-Commits aus dem Wurzelverzeichnis `git apply <Archiv>/werkzeuge/adapter.patch` ausführen. Danach im Ordner `avereth-engine` mit gesetztem `AVERETH_ST_DIR` einer sauberen Sandbox arbeiten. Es ist kein Netzwerk nötig.

```sh
unset OPENROUTER_API_KEY
C=tools/st_live/live/campaign.mjs
R=/absoluter/pfad/zu/testrun_10b/openrouter-20261217-naturtest-305
node "$C" verify "$R/kampagnen/phase_b/B6-fortsetzen.gz"
node --import "$R/../openrouter-20261216-ui-naturtest/werkzeuge/engine-stage.mjs" "$C" engine "$R/kampagnen/phase_b/B6-fortsetzen.gz"
(cd "$R" && sha256sum -c MANIFEST.sha256)
```

| Aufnahme | verify (Audit) | engine (mit Ankunfts-Hook vom 16.12.) | Abschluss-Reload live |
|---|---|---|---|
| B6-fortsetzen | ok, 104 Schritte, 32 Eingaben | **vollständig**, Endzustand `9e586213…` = Aufnahme | identisch; 67 Präfixschritte im frischen Browser strikt rekonstruiert |
| B1-handel | ok | weicht ab S49 ab (erste lokale Kampfrunde) | identisch |
| B4-gefaehrten | ok | weicht ab S58 ab (lokale Kampfrunde) | identisch |
| B5b-dungeon | ok | weicht ab S29 ab (lokale Kampfrunde) | identisch |
| ivo-d2 | ok | weicht ab S21 ab (lokale Kampfrunde) | identisch |
| B2, B3 | ok (regulär beendet) | nicht einzeln geprüft | identisch |
| übrige Phase A, B5 | unvollständig (Abbruch oder Quote), `verify` lehnt ab | – | – |

Die Abweichung an lokalen Kampfrunden ist Befund F2: `revisionRecord` entfernt die Zeitfelder aus `combat_local` nicht. Deshalb ist auch eine Wiederaufnahme nach einer lokalen Kampfrunde unmöglich. Unvollständige Aufnahmen bleiben mit `read` aus `campaign_trace.mjs` beziehungsweise `werkzeuge/tools/export.mjs` vollständig lesbar. Die Auswertung in `auswertung/` lässt sich mit den Skripten in `werkzeuge/tools/` aus den Aufnahmen, `account.jsonl` und `generationen.json.gz` offline neu erzeugen: `export.mjs`, `intent.mjs`, `perf.mjs`, `combat.mjs`, `world.mjs`, `costs.mjs`, `agg.py`.

**Empfohlene Replay-Basis:**
- **B6-fortsetzen:** kampffrei, vollständig engine-replaybar, Fortsetzung über eine Pause.
- **B4-gefaehrten:** Gruppe, gemeinsamer Kampf, Belohnungsteilung.
- **B1-handel:** Kauf, Verkauf, Sammelkauf, Engine-Preis gegen Erzählpreis.

Die Belegaufnahmen tavi-a (Handelsdoppelbuchung) und bero-c2 (Belohnungsausreißer) sind wertvoll, aber unvollständig. B1, B4 und B5b sind erst nach einer Behebung von F2 voll engine-replaybar.

## Lesehinweise

- `step` zählt ab 1. Eine Eingabe ist ein tatsächlich verarbeiteter Spieler-Input, also ein Chat-Eintrag aus einem HUD-Absenden oder aus Freitext. Reine Navigation (Bücher öffnen, Ziel wählen) zählt als lokaler Schritt.
- `calls[*].request` enthält den versendeten Request, `response.text` die verarbeitete Antwort, `response.usd`, `tokens`, `ms`, `servedBy`, `finish` und `generation`. Die Reasoning-Tokens stehen in `account.jsonl` (`usage.reasoning`) und in `generationen.json.gz`.
- Spieler-Aufrufe (`role:"player"`) sind hier echte bezahlte Modellaufrufe. Am 16.12. waren sie lokal.
