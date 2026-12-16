# 03 · Modelle, Provider und Reasoning je Rolle

Daten: `daten/featherless_verfuegbarkeit.tsv`, `daten/routen/*.json` (OpenRouter-Endpunkte, Abruf 2026-12-16).

## 1. Featherless (Produktumgebung des Nutzers)

- **Tarif:** Chat-Plan mit 4 Einheiten. GLM-5.3-Flash kostet 4 Einheiten → alle Rollenaufrufe laufen nacheinander.
  Die Tarifbedingungen schließen automatisierte Benchmarks aus; deshalb gab es in diesem Auftrag **keinen
  einzigen Aufruf über Featherless-Zugänge des Nutzers**. Alle Featherless-Zahlen stammen aus früheren natürlichen
  Spielmessungen (.298) oder aus dem Featherless-Endpunkt über OpenRouter (eigener Zugang von OpenRouter, nicht der
  Tarif des Nutzers).
- **Geschwindigkeit (.298, natürliches Spiel, `AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/MESSUNGEN.md`):**
  Zug-Median 45,2 s Modellzeit (Narrator 23,9 s, Extractor 16,6 s, Planner 5,8 s); sichtbarer Text erst nach
  26,6 s (Planner + Narrator, **ohne Streaming**); Extractor ≈ 55 ms je Ausgabetoken, r(Ausgabe) 0,74,
  r(Prompt) 0,15. Die Wartezeit auf Featherless ist also fast ausschließlich **Ausgabelänge × ≈ 55 ms**.
- **Caching:** Im Chat-Tarif meldete Featherless in .298 überall `cached_tokens: 0`. Im .203-Lauf (Developer-Zugang)
  gab es Narrator-Cachetreffer nur, wenn sich die Lore nicht geändert hatte (18/18 gegen 0/19,
  `AVERETH_203_FEATHERLESS_CACHE_ZYKLUS2_2026-11-19.md`). Ursache: Die veränderliche World-Info-Lore steht in der
  ST-Reihenfolge **vor** dem 39.279 Zeichen langen, konstanten Vertrag. Für cachefähige Routen wäre „Lore hinter den
  Vertrag“ die wirksamste Prompt-Reihenfolgeänderung (06, offene Frage).

### Verfügbarkeit der geprüften Modelle

| Modell (Featherless-ID) | Einheiten | Featherless-Endpunkt bei OpenRouter | Rolle im Experiment |
|---|---:|---|---|
| zai-org/GLM-5.3-Flash | 4 | nein (Referenz über wafer/us) | Referenz alle Rollen |
| zai-org/GLM-5.3 | 4 | ja | Narrator D |
| deepseek-ai/DeepSeek-V4.1-Flash-1214 | 4 | ja (fp8) – **so gemessen** | Narrator, Extractor, Planner D |
| Qwen/Qwen4-35B-A3B | 4 | ja (bf16; zur Laufzeit Status −2, daher deepinfra/fp4) | Extractor, Planner D |
| XiaomiMiMo/MiMo-V2.6-Flash | 4 | ja (fp8) – **so gemessen** | Narrator D |
| moonshotai/Kimi-K3.1-Pro | 4 | nein | Narrator D |
| google/gemma-4-31B-it | 2 | nein | Narrator D |
| openai/gpt-oss-120b | 2 | nein | Extractor D |
| zai-org/GLM-4.7-Flash, openai/gpt-oss-20b, MiniMaxAI/MiniMax-M3.1-Flash | 2 / 2 / 4 | – | nicht gemessen |

Alle sind im Featherless-Katalog (55.890 Modelle) als „warm“ und aktiv geführt. **Folge für Rollenmodelle:** Jedes
zusätzliche Modell muss bei Featherless bereitstehen; „warm“ ist kein „hot“, ein Rollenwechsel kann Ladezeit
kosten, und 2-Einheiten-Modelle bringen keine Parallelität, solange der Narrator 4 Einheiten belegt.

## 2. OpenRouter (Messumgebung)

- Referenzroute `z-ai/glm-5.3-flash` über **wafer/us**, `reasoning_effort: low`, `provider.only` +
  `allow_fallbacks: false` + `max_price`, Preis 0,042 / 0,184 USD je Mio. Token (Ein-/Ausgabe).
- Jede Antwort wurde auf den tatsächlich bedienenden Provider geprüft; ein Abweichen hätte den Lauf gestoppt
  (kam nicht vor).
- wafer/us cacht Präfixe; in unseren Wiederholungen wurde dieselbe Anfrage mehrfach geschickt, daher meldet
  OpenRouter fast vollständige Cachetreffer (Median 13.376 von 13.424 Token). **Die OpenRouter-Zeiten sind deshalb
  für den Prefill zu günstig** und dürfen nicht als Featherless-Geschwindigkeit gelesen werden (04).

## 3. Reasoning: was die Modelle tatsächlich annehmen

| Modell / Route | Befund |
|---|---|
| GLM-5.3(-Flash), Originalvorlage (Featherless) | nur `low` und `high`; alles andere oder fehlend = **max** |
| GLM-5.3-Flash, wafer/us | `none` → HTTP 400 („Reasoning is mandatory“); `minimal` ≈ `low`; weggelassen ≈ 1.850 Reasoning-Token (9,4 s); `high` 104–277 Token in Stichproben, Narrator-Median 266 |
| DeepSeek-V4.1-Flash-1214, featherless/fp8 | `low` angenommen; Narrator-Reasoning Median 193–207, Extractor Median 440 mit Ausreißern bis 4.000 Token ohne Inhalt |
| Qwen4-35B-A3B | `low` angenommen; Extractor-Reasoning Median 544, p90 2.527 |
| Kimi-K3.1-Pro, Gemma-4-31B | Narrator-Reasoning Median 368 bzw. 696 – zu langsam |

**SillyTavern:** Für die Quelle `custom` sendet ST die Preset-Einstellung „Reasoning effort“ nicht; Reasoning kommt
nur über die YAML-Zeilen der Verbindung (`custom_include_body`) zum Anbieter. Die Rollenmodelle schreiben deshalb
`reasoning_effort` in den Include-Body der jeweiligen Anfrage. ST selbst kennt keine Modellwahl je Rolle; das
leistet nur der Avereth-Mechanismus aus 02.

## 4. Ergebnis je Rolle

| Rolle | Empfehlung | Begründung |
|---|---|---|
| Planner | GLM-5.3-Flash, `low` | höchste Übereinstimmung (F1 0,74), kürzeste Ausgabe (55 Token); Alternativen 3–4× länger |
| Extractor | GLM-5.3-Flash, `low` | Alternativen mit geringerer Übereinstimmung, längerer Ausgabe oder Ausreißern; `minimal` und `compact` ohne Gewinn |
| Narrator | GLM-5.3-Flash, `low` | Qualität aller GLM-Varianten innerhalb der Bewertungsstreuung; `high` kostet sicher ≈ 12 s je Zug, der Qualitätsgewinn ist nicht gesichert; DeepSeek nicht stabil besser |
| Board, Forge, Party Decision | unverändert | selten (je 1 Aufruf in II-B), kein Hebel |

Damit bleibt die heutige Modellwahl richtig. Der Wert der Rollenmodelle liegt nicht in einem besseren Modell,
sondern darin, eine Wahl **sichtbar, abschaltbar und ohne Code** treffen zu können, falls Featherless ein Modell
verliert oder ein neues erscheint.
