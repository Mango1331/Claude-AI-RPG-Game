# 03 · Messungen und Vergleich der Modellaufrufe

[← Übersicht](README.md) · Daten: [daten/](daten/README.md) · Werkzeuge: [werkzeuge/](werkzeuge/README.md)

**Es gab keine bezahlten Modellaufrufe.** Getrennt wird durchgehend zwischen:
- **[gemessen]** am Prototyp oder in Daten gezählt bzw. gestoppt,
- **[aufgezeichnet]** Zeit, Tokens oder Kosten, die frühere echte Läufe protokolliert haben,
- **[geschätzt]** Wirkung, die aus aufgezeichneten Zeiten hochgerechnet ist, nicht in einem Hybridlauf gemessen.

---

## 1. Datengrundlage

| Quelle | Inhalt | Verwendung |
|---|---|---|
| **II-B** (`testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/{mara,linn,ivo}.gz`, .298, OpenRouter, GLM-5.3-Flash low) | 146 Eingaben, je Aufruf Rolle, ms, Tokens, USD | Aufrufe, Zeiten, Kosten |
| **Fixtures** (`avereth-engine/tests/v4/fixtures/user20…user30`, .270–.288, persönliches Spiel) | 389 Eingaben, Records mit `narration.ms`, `extraction.llm[]` | Aufrufe, Zeiten (N ohne Tokens) |
| **Szenario-Fixtures** (`tests/ui/fixtures/scenarios.json.gz` s07_kampf, s09_party) | echte Kampfzustände | Prototyp-Läufe (Node und Sandbox) |

- `pilot.gz` ist ein identisches Präfix von `ivo.gz` und ist **ausgeschlossen**.
- **Korrektur während der Prüfung:** Die erste Fassung des Kampfregie-Replays hatte `pilot` mitgezählt (2 doppelte Eingaben, 1 doppelter Kampf). Alle Zahlen unten stammen aus der korrigierten Fassung `cue_replay2.mjs`.
- **Kampfeingabe** heißt: Vor der Eingabe lief ein Kampf, oder die Spielernachricht bucht `encounter.*`.
  - Nicht mitgezählt sind zwei Story-Züge, in denen erst die **Antwort** (über X) einen Kampf eröffnete (`start_by_reply`). Sie betrifft die Kampfregie nicht.
  - Daher 93 statt 95 Züge in R7.

## 2. Gemessen am Prototyp

### 2.1 Rechenzeit [gemessen]

| Schritt | Zeit |
|---|---|
| `runCombat` (eine Eingabe inkl. aller NPC-Züge) | ≈ 0,1 ms (Median 0,08–0,19 ms) |
| ganzer Kampf im Engine-Lauf inkl. XP, Beute, Quest, Erinnerung | 26 ms |
| `combatCue` (Regie) | 1–3 ms (`r.combat_local.ms` in der Probe: 2 ms) |
| `prepareGenerationAsync` des Kampfzugs inkl. Fold (Node, Fixtures) | 50–120 ms |

### 2.2 Modellaufrufe auf echten Kampfzuständen [gemessen, Node, Mock-LLM]

| Kampf | erzählt | hybrid | mechanisch |
|---|---|---|---|
| s07:75 Boss „Ossuary Lord“ + Begleiter, 3 Eingaben | 3 N + 3 X | L · N[`champion`] · N[`closing`,`growth`] → **2 N + 2 X** | L · L · N[`growth`] → **1 N + 1 X** |
| s07:53/57/63/69 Ein-Zug-Kämpfe | je 1 N + 1 X | je N[`closing`] | je L → **0** |
| s09:31 Gruppe (Sera, Dann, 4 Gnasher), 2 Eingaben | 2 N + 2 X | L · N[`closing`] → **1 N + 1 X** | L · L → **0** |

- L bedeutet lokal: Panel und Bühne, 0 Aufrufe.
- Zu `growth`-Zügen kommen wie heute Forge-Aufrufe zur Benennung.

### 2.3 SillyTavern-Sandbox [gemessen, isoliert, Mock-Antworten]

- **Ablauf:** `node tools/st_live/isolated.mjs --mode base`, dann `tools/st_live/kampfregie_probe.mjs` in `/tmp/avereth-st-sandbox` (ST 1.19.1, markierte Sandbox, keine persönlichen Daten, kein Schlüssel im Browser).
- **Grundlauf** mit Experimentcode: **OK 26/26**.
- **Kampfregie-Probe:** **OK, 15/15 Prüfungen**.

| Prüfung | Bedeutung |
|---|---|
| `hybridAskOffered` | Schalter „Runde erzählen“ bei Kampfentwurf sichtbar |
| `hybridLocalNoModel` | lokale Runde: 0 Narrator-, 0 Extraktoraufrufe |
| `hybridLocalBooked` | lokale Runde gebucht (Record, Panel, Spielernachricht `is_system`) |
| `hybridBeatTold` | Boss-Beat → erzählter Zug |
| `hybridPromptCarriesUntold` | Narrator-Prompt enthält `COMBAT SINCE …` mit Runde 1 und `COMBAT BEAT` |
| `hybridEndTold` | Kampfende erzählt |
| `hybridReload` / `mechanicalReload` | nach Neuladen identischer Zustand |
| `mechanicalNoModel` / `mechanicalEndLocal` | mechanischer Gruppenkampf bis zum Ende ohne Modell |
| `askTold` / `askNotSticky` | Schalter erzählt genau eine Runde |
| `narratedAsProduct` | Modus `narrated` verhält sich wie das Produkt |
| `noKeyInBrowser`, `noUnexpectedBrowserError` | Sandbox-Hygiene |

Die Zeiten je Zug stehen in [04 §2.1](04_SPIELGEFUEHL_UND_SPIELERFREIHEIT.md#21-gemessen-in-der-sandbox-mock-antwortet-sofort). **Kernaussage:** Eine lokale Runde ist schon ohne Modellzeit 3–4,5 s früher ruhig als eine erzählte (3,9–5,3 s gegenüber 8,1–9,2 s).

### 2.4 Tests [gemessen]

- `tests/v4/kampfregie.test.js`: **8/8 grün**.
- Gezielte Auswahl von 117 Testdateien (Kampf, Bühne, HUD, Party, Kontext usw.):
  - Experiment 673 Tests, 2 Fehlschläge.
  - Unverändertes .302 665 Tests, 2 Fehlschläge.
  - Die beiden Fehlschläge sind **auf beiden Ständen identisch und vorbestehend**: `r277_places` „a report of a place …“ und `r281_context_register` „F5a switch off“ (Digest `b16-rogue-sale#5@1400`). Ein Kontext-Diff zwischen beiden Ständen zeigte für diesen Fall keinen Unterschied.
- Die vollständige historische Testsuite lief **nicht** (auftragsgemäß).

## 3. Kampfregie-Replay über das Archiv

**Methode:** `werkzeuge/cue_replay2.mjs` wendet den **echten** `combatCue` aus dem Experimentcode auf jede archivierte Kampfeingabe an.
- Grundlage sind der Zustand vor und nach der Spielernachricht (inkrementeller `foldChat`), der Record und die gespeicherte `action_input`.
- Je Modus wird gezählt, welche Eingaben lokal geblieben wären.
- Zeit, Tokens und Kosten der entfallenden Aufrufe sind die **aufgezeichneten** Werte genau dieser Züge.

### 3.1 Ergebnis [Zählung gemessen · Zeiten aufgezeichnet · Einsparung geschätzt]

| | **gesamt** | II-B | Fixtures |
|---|---|---|---|
| Kampfeingaben / Kämpfe | **93 / 50** | 17 / 10 | 76 / 40 |
| aufgezeichnet N | 81 Aufrufe, 2 167 s | 17, 113 s | 64 (+12 ohne Zeit), 2 054 s |
| aufgezeichnet X | 93 Aufrufe, 1 232 s | 17, 68 s | 76, 1 164 s |
| Kosten (nur II-B bekannt) | 0,0193 USD | 0,0193 USD | – |
| **hybrid: lokal / erzählt** | **28 / 65** | 6 / 11 | 22 / 54 |
| hybrid: entfallen N / X | 25 / 28 | 6 / 6 | 19 / 22 |
| hybrid: entfallene Modellzeit | **900 s = 26 %** | 43 s = 24 % | 856 s = 27 % |
| hybrid: entfallener Prompt | 432k Tokens | 147k | 285k |
| hybrid: entfallene Kosten | 0,0067 USD (35 % der II-B-Kampfkosten) | | |
| **mechanisch: lokal / erzählt** | **78 / 15** | 16 / 1 | 62 / 14 |
| mechanisch: entfallen N / X | 68 / 78 | 16 / 16 | 52 / 62 |
| mechanisch: entfallene Modellzeit | **2 462 s = 72 %** | 154 s = 85 % | 2 308 s = 72 % |
| mechanisch: entfallener Prompt | 1,20M Tokens | 398k | 806k |

**Gründe für erzählte Züge (hybrid, 65):**
- `beat` 50, `own_words` 12, `always` 1 (Maras Tod), `no_round` 1, `growth` 1.
- **Beats:** `closing` 46, `last` 4, `peril` 1, `champion` 1, `growth` 1.
- `opening`, `wavering`, `cast` und `ally` feuerten im Archiv nie, weil es dort keine ansprechbaren Gegner, keine Verstärkung und keinen fallenden Begleiter gibt (Datenlücke, §6).

**Gründe für erzählte Züge (mechanisch, 15):** `own_words` 12, `always` 1, `growth` 1, `no_round` 1.

**Lage der hybrid-lokalen Züge:** 20 Kampferöffnungen, 8 Runden in der Kampfmitte. Ein-Zug-Kämpfe und Kampfenden bleiben im Hybridmodus erzählt.

**Erzählte Kampfeingaben je Kampf:**

| erzählte Züge | 0 | 1 | 2 | 3 | 4 | 6 | Mittel |
|---|---|---|---|---|---|---|---|
| erzählt | – | 22 | 17 | 9 | 1 | 1 | 1,86 |
| **hybrid** | – | **39** | 8 | 2 | 1 | – | **1,30** |
| mechanisch | 40 | 7 | 2 | – | 1 | – | 0,30 |

### 3.2 Einordnung [geschätzt]

- **Je lokaler Runde** entfallen im Mittel ≈ 39 s Modellzeit (Fixtures, 856 s / 22) bzw. ≈ 7 s (II-B, 43 s / 6), dazu die gemessenen 3–4,5 s Ablaufzeit (§2.3).
- **Je Sitzung** ist der Effekt kleiner, weil Kampf im Archiv nur 13–19 % der Modellzeit ausmacht:

| | Sitzungs-Modellzeit | hybrid spart | mechanisch spart |
|---|---|---|---|
| II-B | 1 454 s | 43 s = **3,0 %** | 154 s = 10,6 % |
| Fixtures | 17 292 s | 856 s = **5,0 %** | 2 308 s = 13,3 % |

- **Der fühlbare Gewinn liegt in der Taktzeit des Kampfes, nicht in der Sitzungssumme.**
  - Im Hybridmodus bleiben 78 % der Kämpfe bei genau einer Erzählung.
  - Längere oder abwechslungsreichere Kämpfe (Gegnerrollen, Bosse, Gruppen; S6, AP-18) vergrößern den Hebel: Jede zusätzliche Routinerunde kostet lokal etwa 4–5 s statt 15–53 s.
- **Kosten** sind mit OpenRouter-Preisen bedeutungslos (≈ 0,001 USD je Kampfeingabe). Es geht um Wartezeit und Spielgefühl.

### 3.3 Zusatzkosten des Blocks `combat_since` [gemessen, Replay]

| | Blöcke | Tokens gesamt | Mittel | Maximum | Kappe |
|---|---|---|---|---|---|
| hybrid | 54 | 4 801 | 89 | 247 | 420 |
| mechanisch | 48 | 10 012 | 209 | 370 | 420 |

- Gegenüber dem entfallenen Prompt (432k bzw. 1,20M) ist das ≈ 1 %.
- Zum Vergleich: Ein erzählter Kampfzug hat ≈ 13,5–14,5k Tokens Narrator-Eingabe.
- Gemessen wurden die Blöcke in der Reihenfolge des Archivs. Im Modus mechanisch hängt ein Block nach Kampfende am nächsten erzählten Zug, oft einem Story-Zug.
- Die Kappe von 420 Tokens wurde im Archiv nie erreicht. Längere mechanische Kämpfe prüft [08](08_PRUEFUNG.md).

## 4. Was auf lokalen Runden verloren ginge

Methode aus R7: Jede archivierte X-Antwort wird offline zweimal durch die Produkt-Extraktion gespielt, einmal **wie aufgezeichnet** und einmal **als `nothing`**. Die Differenz ist der Beitrag von X. Reproduziert wurden II-B 18/18 und Fixtures 67/77 Kampfantworten.

### 4.1 Hybrid: 28 lokale Züge [gemessen]

**17 Züge ohne jeden X-Beitrag.** 11 Züge mit Beitrag:

| Zug | Beitrag | Wirkung |
|---|---|---|
| ivo #43, u21 #65, u28 #53 | `combat.intent attack` | keine (Angriff ist der Normalfall) |
| **u28 #135** | `combat.intent hold` (junger Wolf) | **mechanisch wirksam:** Der Wolf hätte eine Runde abgewartet; lokal greift er an. |
| ivo #121, u20 #19, u26 #19 | `fact.asserted` (Wunde eines gleich toten Gegners, „unbewaffnet“, Gift) | kosmetisch |
| u21 #65, u29 #23 | `scene.position/awareness` (Zuschauer, Helfer) | keine |
| **u20 #19** | `object.created` „rusted old sword“ | Weltobjekt aus der Prosa |
| **u29 #97 / #99** | `object.created` „goblin horn“, `thread.set` Hornsignal aus der Tiefe | Weltobjekt und **Haken** ohne Spielerimpuls |
| **u29 #31** | `memory.recorded` Holzfäller fasst Respekt | **soziale Erinnerung** eines Helfers |

**Bewertung:**
- Beiträge mit Weltwert hätten **4 von 28** Zügen verloren, eine mechanisch wirksame Absicht **1 von 28**.
- Alle vier Weltbeiträge sind **Erfindungen des Erzählers**, keine Folgen gebuchter Mechanik. Im Hybridmodus kann der erzählte Wendepunkt- oder Endzug sie ebenso hervorbringen; garantiert ist das nicht.
- Das Abnahmekriterium aus AP-13 „keine verlorenen relevanten Deltas“ ist damit **nicht vollständig erfüllt**. Die Abweichung ist klein, sie ist benannt und betrifft Erzählerinitiative, nicht Mechanik.
- Für die eine wirksame NPC-Absicht schlägt [05](05_ZIELARCHITEKTUR.md) keinen Ersatz vor. Eine Moral-Automatik wäre eine Nutzerentscheidung ([07 E5](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)).

### 4.2 Mechanisch: 78 lokale Züge [gemessen]

- 34 Züge mit irgendeinem Beitrag, **19 mit Weltwert**, überwiegend am Kampfende:
  - neue Wesen (3 geflohene Goblin-Überlebende als Population, eine rufende Suchende)
  - Haken (8), soziale Erinnerungen (5), Objekte (3), Questnotizen (2)
- Der mechanische Modus **verliert also das Weltgedächtnis der Kampfenden**, soweit es aus der Prosa stammt.
- Die Engine-Folgen bleiben vollständig: Tote, XP, Beute, Gold, Quest- und Dungeonfortschritt, Kampferinnerung.

### 4.3 Kampfende im Hybridmodus [gemessen]

- 44 Züge werden nur wegen `closing` erzählt.
- 22 davon tragen irgendeinen X-Beitrag, **15 einen mit Weltwert**.
- Das stützt die Entscheidung, das Kampfende im Hybridmodus immer zu erzählen.

## 5. Vergleich nach den Kriterien des Auftrags

| Kriterium | C · erzählt | **B · Kampfregie hybrid** | A · Kampfregie mechanisch |
|---|---|---|---|
| Modellaufrufe je Kampfeingabe | 2,00 (N+X) | 1,40 [Replay] | 0,32 [Replay] |
| Tokens (Prompt, erfasst) | 1,41M | −432k ≈ −31 % (II-B −35 %) [Replay] | −1,20M ≈ −85 % (II-B −94 %) [Replay] |
| Wartezeit je Kampf | 100 % | −26 % Modellzeit; 78 % der Kämpfe mit einer Erzählung [geschätzt] | −72 % [geschätzt] |
| Wartezeit je lokaler Runde | – | 3,9–5,3 s statt 8–9 s + 15–53 s Modell [gemessen + geschätzt] | wie hybrid |
| mechanische Zuverlässigkeit | Engine bucht; Prosa erfindet Mechanik (17 Verwerfungen in 15 von 95) | gleiche Buchungen; weniger Prosa, also weniger Erfindungsgelegenheit | gleiche Buchungen |
| Spielerfreiheit | voll | voll durch eigene Worte und Schalter; lokale Rollenspielsätze ausgeblendet | voll durch eigene Worte und Schalter |
| NPC-Initiative im Kampf | jede Runde | an Wendepunkten und Ende; dazwischen keine | nur bei eigenen Worten, Tod, Entwicklung |
| Weltgedächtnis aus Prosa | voll | 4/28 lokale Züge verlieren etwas; Enden erhalten | 19/78 verlieren etwas, v. a. Kampfenden |
| Erzählqualität | gemessen: erfundene Treffer, Engine-Begriffe (KMA/05) | **nicht beurteilbar** → Naturtest | **nicht beurteilbar** |
| Spielgefühl | langsam, redundant („zehn Slimes“) | **Hypothese**: Takt + Höhepunkte | **Hypothese**: schnell, nüchtern; für Spieltests |
| Architekturkomplexität | Bestand | +≈ 250 Zeilen Produktcode, ein Modul, 0 neue Pfade | gleich |
| Erweiterbarkeit | Erzähler improvisiert | neue Mechanik = ein Beat-Eintrag | gleich |
| entfallender Code | – | keiner sicher (C bleibt Modus) | keiner sicher |

- **Aufrufe:** Jede archivierte Kampfeingabe hatte N+X. Die Werte für hybrid und mechanisch sind „erzählte Eingaben × 2 / 93“. Ohne die 12 N-Aufrufe von u28, die keine Telemetrie haben, ergibt die Aufzeichnung 1,87 / 1,30 / 0,30.
- **„Erfasst“:** Prompt-Tokens liegen für X überall vor, für N nur in II-B (N 223k + X 199k = 422k). Die N-Prompts der Fixtures (≈ 13,5–14,5k je Zug, R4) fehlen. Die Prozentwerte unterschätzen die Einsparung deshalb leicht.

## 6. Grenzen der Messung

1. **Kein echtes Modell.**
   - Erzählqualität, die Reaktion von N auf `combat_since` und `COMBAT BEAT` sowie die wirkliche Wartezeit mit Featherless sind **nicht gemessen**.
   - Gemessene Ablaufzeiten stammen aus einer Sandbox mit sofort antwortendem Mock.
2. **Kontrafaktische Drift.** Das Replay bewertet jeden Zug auf dem Zustand des **erzählten** Archivs. In einem echten Hybridlauf:
   - wären frühere X-Beiträge nicht gebucht,
   - würfelte die nächste Runde anders (X verbraucht Würfel, `world.js:440/484`),
   - wäre die Erzählung eine andere.
   Einzelzählungen sind deshalb Näherungen.
3. **Kleine Stichprobe, wenig Vielfalt.**
   - 93 Eingaben und 50 Kämpfe, Median 2 Eingaben je Kampf.
   - Keine Verhandlung, keine Kapitulation, kein sapienter Gegner, keine Verstärkung, kein fallender Begleiter.
   - Die Beats `opening`, `wavering`, `cast` und `ally` sind nur in synthetischen Tests geprüft.
4. **Fixture-Zeiten** stammen aus älteren Builds und gemischten Anbietern. Sie sind etwa 5× langsamer als II-B und näher am persönlichen Featherless-Spiel; User34 liegt noch höher (≈ 45 s je Kampfeingabe).
5. **II-B-Spieler** war ein Stub, der im Kampf nie eigenen Text schrieb. Den Bedarf an Erzählung unterschätzt II-B also.
6. **X-Kontrafaktum:** Fixtures 67/77 reproduziert. Für die übrigen 10 gilt die Differenz des .298-Replays.
