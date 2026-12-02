# User23 – Claude-Gegenreview: eigene Proben

02.12.2026, zu [CODEX_GEGENREVIEW.md](../CODEX_GEGENREVIEW.md). Code `8e94fc3576ddb5663ca11d08c24c693ff00998d9`. Keine Provideraufrufe, keine Produktänderung.

```sh
gunzip -c ../originals/st_log_01.txt.gz > st_log.txt
python3 -I <main>/recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/st_log_parse.py st_log.txt calls.json
node probes.mjs <avereth-engine> <Runordner> calls.json > probe-results.json
```

Der Parser liest die Konsole als Daten (48 Paare, alle mit Antwort). `probes.mjs` liest daraus nur die zwei Brettantworten (Paare 11 und 12).

| Abschnitt in `probe-results.json` | Inhalt |
|---|---|
| `r1` | Originalextraktion M16 auf dem gefalteten Vorzustand: Ort, Anker, Story-`quest.ready`, formaler Stand, erzeugte und archivierte READY-Zeile, Korrekturen, Questnotizen |
| `travel`, `questTab`, `m15`, `m21` | Reiseliste des HUD vor M15, Ziel des Aufträge-Tabs, die beiden gewählten Reisen |
| `board` | erste Brettantwort mit und ohne Einstiegsjagd der Engine, Zahl der Generatoraufrufe im Produktpfad mit beiden aufgezeichneten Antworten |
| `timing` | je Antwort die Zeit bis zur sichtbaren Antwort, die Extraktionsdauer, der Abstand zur nächsten Eingabe und `wait_ms` |

Die Assertions bestätigen die beobachteten Abweichungen. Exitcode 0 ist eine Reproduktion, keine Abnahme.

```
a570f7cf0aca6d46fef4a1beb62f9600ebd8c4724bb3c59e2615febb744b7dce  probes.mjs
4ac5fccc23e133790d251dd84af28b5684800d3f9109a0c7d50720bac1dd6257  probe-results.json
```
