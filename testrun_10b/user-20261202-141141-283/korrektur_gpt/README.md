# User23 R1/S14 – unabhängige GPT-Prüfung

02.12.2026 · Produkt `63c3aaf922f03638149156bcb95edd6a9f4bd0f6`, Basis `8e94fc3576ddb5663ca11d08c24c693ff00998d9`. [Bewertung](../KORREKTUR_R1_S14.md#gpt-gegenreview).

## Selbst ausgeführt

| Prüfung | Ergebnis |
|---|---|
| `r283_user23.test.js` + `fix159_board.test.js` auf Kandidat | 13/13 grün, [Log](targeted-tests.txt) |
| `r281_contract_v2`, `r281_contract_settle`, `r282_k3`, `unit/context` auf Kandidat | 25/25 grün, [Log](protection-tests.txt) |
| neue `r283_user23` auf Basis `8e94fc35` (nur Testdatei/Fixture übernommen) | erwartete 4/6 rot, 2/6 grün, Exit 1, [Log](baseline-red.txt) |
| eigene Original-/Fixture-/Verlaufsprobe | Originalkorrekturen bestätigt; verbleibender R1-Assert rot, Exit 1, [Log](remaining-r1.txt), [Daten](probe-results.json) |

Die 38 grünen Prüfungen sind selbst ausgeführte Produktregressionen. Die ursprünglichen 3660/3660 Core und Replay-OK sind Implementiererangaben und wurden nicht vollständig wiederholt. Keine Providerrequests, kein ST-/Browserlauf, keine natürliche Spielabnahme.

## Eigene Probe reproduzieren

Die `calls.json` wird aus dem entpackten redigierten ST-Original mit dem vorhandenen nicht ausführenden Parser erzeugt; Anleitung unter [gegenreview](../gegenreview/README.md).

```sh
node probes.mjs <avereth-engine> <User23-Runordner> <calls.json>
```

[Quelle](probes.mjs). Schreibt `probe-results.json` neben die Probe; Exit **1 ist auf diesem Kandidaten erwartet**, weil der abschließende Assert den verbliebenen Kontextwiderspruch nach erneutem Offen erkennt. Vorher prüft die Probe die Originale M16/M22, den einzelnen Brettaufruf sowie die Fixture gegen die echten archivierten Zustände/Antworten. Der zusätzliche RECOVER-Verlauf startet eine neue Kampagne über den geskripteten Produkthost. Nur das erneute Ablegen des Gegenstands wird als mechanische Vorbedingung durch das gültige Event `object.moved` nach `{loc: ...}` hergestellt; kein Test eines natürlichen Drop-/Verkaufssatzes. Zustandsvalidierung ist leer und Neufalten eines JSON-Roundtrips ergibt denselben Zustand.

Fachliches Soll des roten Asserts: Ein aktuell offener formaler Baustein wird im Narratorgedächtnis nicht unmarkiert als erledigt präsentiert. Gültige vergangene Leistungen dürfen als Geschichte erhalten bleiben. Das ist derselbe Zustands-/Projektionsfehler wie R1, kein Wortlauttest gegen einen bestimmten Spielersatz.
