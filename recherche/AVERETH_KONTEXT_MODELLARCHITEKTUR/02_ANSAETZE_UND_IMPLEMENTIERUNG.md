# 02 · Ansätze, Implementierung und verworfene Wege

Branch `experiment/context-model-architecture` (Basis `6a32b6ca`), drei Commits:

| Commit | Inhalt |
|---|---|
| `17c7a230` | Rollenmodelle und situativer Erzählervertrag (beides opt-in, Standard = Referenz) |
| `cf30f3b2` | Gemeinsamer Budget-Guard und OpenRouter-Runner (`tools/cma/`), nur für Experimente |
| `53fc3f3e` | Hinweis zum GLM-Reasoning in den Einstellungen |

Keine Produktintegration: Ohne Änderung der Einstellungen verhält sich der Branch wie die Baseline. Getestet mit
`test:quick` (209/209), `test:host` (8/8), den Host-Tests, die `index.js` laden (54/54), sowie den neuen Tests
`tests/v4/cma_role_models.test.js` (10/10) und `tests/live_runner/cma_guard.test.js` (10/10, offline mit Fake-Fetch).

## 1. Rollenmodelle und Reasoning je Rolle — implementiert

**Dateien:** `src/v4/role_models.js` (neu), `index.js` (Einstellungen und Einhängepunkte).

- Rollen: Planner (`plan`, `plan_repair`, `plan_recovery`, `interpret*`), Extractor (`extract*`), Narrator,
  Board, Forge, Party Decision. Je Rolle optional **Modell-ID** und **Reasoning** (`''` = wie ST, `none`,
  `minimal`, `low`, `medium`, `high`) sowie zusätzliche YAML-Zeilen.
- Strukturierte Rollen: `routeRoleRequest()` im vorhandenen globalen Fetch-Hook. Er erkennt die Rolle an
  `averethPhase` und ersetzt `model` bzw. die betroffenen YAML-Blöcke in `custom_include_body`. `v4Llm` bleibt
  bytegleich (Tests lesen seinen Quelltext).
- Narrator: `narratorExperiment(data)` am Anfang des Handlers `CHAT_COMPLETION_SETTINGS_READY`.
- **Wiederverwendung der bestehenden Verbindung:** Es wird nur `model` und der Include-Body verändert. Schlüssel,
  Endpunkt und Provider bleiben die der ST-Verbindung. Avereth liest und speichert keinen Schlüssel; Einträge mit
  Schlüssel-artigen Namen werden abgewiesen.
- **Keine stillen Wechsel:** Funktioniert die Rollenangabe nicht (ungültige ID, Quelle nicht `custom`), bricht der
  Aufruf sichtbar ab (`ROLE_MODEL`-Fehler bzw. Toast und leere Narrator-Nachrichtenliste). Es gibt keinen Rückfall
  auf ein anderes Modell oder einen anderen Provider. Fehlt eine Angabe, gilt das ST-Standardmodell.
- **Einstellungen:** einklappbarer Bereich „Experiment: Kontext und Rollenmodelle“ mit Vertragsmodus, je Rolle
  Modell und Reasoning, Statuszeile („NICHT WIRKSAM …“, wenn die Quelle nicht `custom` ist) und Knopf
  „Referenz wiederherstellen“ (löscht Rollenmodelle, Vertrag `full`, Verlauf 4). Bewusst schlicht, weil der
  UI-Branch parallel am Einstellungsbereich arbeitet.

**Befund für GLM-5.3-Flash (wichtig):** Die Chatvorlage des Modells (Hugging Face, `zai-org`) lautet

```jinja
{%- set effective_reasoning_effort = reasoning_effort if reasoning_effort is defined and reasoning_effort in ['low', 'high'] else 'max' -%}
```

Nur `low` und `high` sind gültig; **jeder andere oder fehlende Wert bedeutet maximales Reasoning**. Auf einem
Anbieter, der die Originalvorlage nutzt (Featherless), wären `minimal`, `medium` oder `none` also langsamer als
`low`. OpenRouter/wafer verhält sich anders (`none` → HTTP 400 „Reasoning is mandatory“, `minimal` ≈ `low`,
weggelassen ≈ 1.850 Reasoning-Token). Deshalb steht der Hinweis direkt in den Einstellungen.

**Empfehlung: übernehmen als Experteneinstellung — aber erst nach der Featherless-Prüfung M-1 (06).** Der Mechanismus
ist klein, abschaltbar und die Voraussetzung für jede rollenspezifische Modell- oder Reasoningwahl. Als
Standard bleibt GLM-5.3-Flash mit `low` in allen Rollen.

## 2. Situativer Erzählervertrag — implementiert, Empfehlung verwerfen

**Datei:** `src/v4/contract_modules.js` (neu). Modus `full` (Standard) oder `situational`. Sieben Vertragsmodule
werden nur mitgeschickt, wenn der Engine-Block ihren Anlass enthält: Suche, Questreibung, Kampffokus, Angriffsform,
Beute, Handel, Auswahllisten. Die Module werden an festen Markierungen aus dem unveränderten Vertrag geschnitten;
fehlt eine Markierung, bleibt der Vertrag vollständig.

| Messung (112 II-B-Anfragen offline, 12 Situationen live) | Wert |
|---|---|
| eingesparte Zeichen je Anfrage | Median 4.213 (2.435–7.334) |
| Prompt live | 12.636 statt 13.739 Token (−8 %) |
| Ausgabe / erster Text / Gesamtzeit (OpenRouter) | 411 vs 434 Token · 1,3 vs 1,1 s · 5,1 vs 4,5 s |
| Blindbewertung gesamt, gepaart gegen A | −0,33 (3 besser, 7 schlechter, 2 gleich) |
| Engine-Note ≤ 2 | 3 Fälle (A: 0) |

Die Ersparnis ist auf Featherless praktisch zeitlos (Prefill ≈ 2 s je Anfrage insgesamt; 1.100 Token sind ein
Bruchteil davon), die Qualität sinkt messbar. Die Fehler betreffen genau die entfernten Schutzregeln (erfundene
Beute-/Kampfdetails, Treffer- und Positionsfehler in Kampf und Szene). **Verwerfen.** Stattdessen gezielt echte
Doppelungen entfernen (unten, Abschnitt 7).

## 3. Verlaufstiefe — gemessen, Empfehlung verwerfen

Verlauf mit 2 bzw. 6 wörtlichen Zügen statt 4 (sonst identisch, nachgebaut aus dem Chat):

| Variante | Prompt | Gesamt gepaart gegen A |
|---|---:|---|
| H2 (2 Züge) | 13.045 | −0,25 (6 besser, 6 schlechter) |
| A (4 Züge) | 13.739 | – |
| H6 (6 Züge) | 14.469 | −0,17 (3 besser, 7 schlechter) |

Keine Verbesserung der Kontinuität in die eine oder andere Richtung. **Bei 4 bleiben** (berührt AP-31/N14 des
Parallelstroms: das Experiment ist hiermit für diese Route erledigt).

## 4. Kompakter Extractor-Modus — gemessen, verwerfen

Der vorhandene `COMPACT`-Hinweis reduziert die Ausgabe nicht (Median 325 vs 337 Token, p90 786 vs 721). Die
Übereinstimmung schwankt im Rahmen der Wiederholungsstreuung. **Verwerfen.**

## 5. Reasoning-Stufen — gemessen

| Rolle | `minimal` gegen `low` | `high` gegen `low` |
|---|---|---|
| Extractor | gleich (Reasoning 148 vs 128, Kern-F1 0,63 vs 0,58 – innerhalb der Streuung) | nicht gemessen |
| Planner | gleich (Reasoning 20 vs 26, F1 0,72 vs 0,74) | nicht gemessen |
| Narrator | gleich (61 vs 56; Qualität innerhalb der Streuung) | Runde 1 +0,50, Wiederholung +0,08 (zusammen +0,29, 95 %-Intervall −0,33 … +0,88); +≈ 210 Ausgabetoken |

`minimal` bringt auf OpenRouter nichts und wäre auf Featherless (Originalvorlage) **maximales** Reasoning. **Verwerfen.**
`high` für den Narrator: Der Vorsprung der ersten Runde hat sich in der Wiederholung nicht bestätigt; der Effekt
liegt unter dem Rauschboden der Bewertung, die Mehrkosten (≈ +12 s je Zug auf Featherless, 06) sind dagegen sicher.
**Nicht übernehmen**; nur als persönliche Einstellung denkbar, falls der Nutzer im eigenen Spiel einen Unterschied
bemerkt (die Rollenmodelle erlauben das ohne Code).

## 6. Alternative Rollenmodelle — gemessen

- Extractor: Qwen4-35B-A3B, DeepSeek-V4.1-Flash-1214, gpt-oss-120b – alle mit geringerer Übereinstimmung, längerer
  Ausgabe oder Ausreißern (DeepSeek: 3 von 24 Läufen mit 4.000 Reasoning-Token ohne Inhalt). **Verwerfen.**
- Planner: DeepSeek (F1 0,67, Ausgabe 191) und Qwen (0,62, 158) schlechter und länger als GLM (0,74, 55). **Verwerfen.**
- Narrator: DeepSeek-V4.1-Flash-1214 (Featherless-Endpunkt über OpenRouter) lag in Runde 1 vorn (+0,71, n = 7),
  in der Wiederholung auf allen 12 Situationen hinten (−0,29; zusammen +0,08) und hatte die meisten Ausreißer
  (5 von 31 Antworten mit Gesamtnote ≤ 4, 1 leere Antwort im Kampf). Dazu ≈ 150 Ausgabetoken mehr. Kimi-K3.1-Pro
  ordentlich, aber sehr langsam und ≈ 14× so teuer; Gemma-4-31B signifikant schlechter (−1,06), MiMo schlechter;
  GLM-5.3 (groß) ohne Vorteil. **Alle verwerfen**; DeepSeek allenfalls später erneut, wenn GLM-Flash auf
  Featherless ausfällt.

## 7. Kleine, deterministische Kontextverbesserungen — empfohlen, nicht implementiert

Diese berühren den Engine-Block und damit Parallelaufträge; deshalb nur als Empfehlung:

1. `REPORT`/`OUTPUT`-Abschnitt (158 Token, immer gleich) gegen das Preset-Ausgabeformat abgleichen und einmal führen.
2. `RELEVANT` nicht zitieren lassen, was wörtlich im Verlauf steht (Zitate der letzten 4 Züge ausschließen, nicht nur
   deren Ereignisse).
3. Personen einmal mit Rolle, sichtbarer Ausrüstung und Verwahrung führen, die übrigen Stellen verweisen nur
   (deckt sich mit AP-20).
4. Weltpopulationen nur außerhalb von Siedlungen, Gildenregeln nur bei Gildenbezug (Gating schärfen).
5. Extractor: `GEAR MARKET` wie beim Planner stufen.

Erwartete Wirkung: wenige hundert Token und weniger Gewichtung von Nebensachen, keine Verhaltensänderung der
Schutzregeln. Vor Übernahme mit denselben Blindpaketen prüfen.

## 8. Langzeiterinnerung — Prüfung, kein Umbau

Die vorhandene Erinnerung ist bereits identitäts-, orts- und beziehungsgebunden (01, Abschnitt 5). In den Paketen
fanden die Bewerter keine Fehler aus vergessenen Personen oder Abmachungen, wohl aber aus fehlenden Systemzügen
(AP-04) und aus Erfindungen im aktuellen Zug. Eine Zusammenfassungsschicht hätte das Risiko neuer, ungebuchter
Tatsachen. **Verworfen** zugunsten der Punkte 2 und 3 oben und AP-04.

## 9. Bewusst nicht verfolgt

- **Rollenverschmelzung** (Planner + Extractor oder Narrator + Extractor) und **Router-Modelle**: laut Auftrag nur
  bei außergewöhnlichen Ergebnissen; keine Messung deutete darauf hin.
- **Planner-Prompt-Gating:** Der Planner antwortet in ≈ 55 Token; jede Kürzung seiner Befehlsregeln riskiert die
  Befehlssicherheit. Auf Featherless wäre der Prefill-Anteil zwar relevant (≈ 15.500 Token), aber eine Kürzung
  braucht einen eigenen Sicherheitsnachweis. Zurückgestellt.
- **Narrator-Streaming als Code:** Die Engine unterstützt Streaming bereits (`narrator_stream.test.js`); nur das
  Preset schaltet es ab (`stream_openai: false`, AP-12). Das ist eine Einstellung, kein Code.
- **Hybridkampf:** eigener Strang, nicht berührt.
