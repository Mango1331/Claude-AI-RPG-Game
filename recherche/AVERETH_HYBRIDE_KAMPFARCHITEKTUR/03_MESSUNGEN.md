# 03 · Messungen und Vergleich der Modellaufrufe

[← Übersicht](README.md) · Daten: [daten/](daten/README.md) · Werkzeuge: [werkzeuge/](werkzeuge/README.md)

**Es gab keine bezahlten Modellaufrufe.** Getrennt wird durchgehend zwischen:
- **[gemessen]** am Prototyp gezählt oder gestoppt (Node, Sandbox, Tests),
- **[Replay]** der echte Regie-Code über das Archiv; gezählt wird, was im **erzählten** Archiv geschehen ist. Das ist ein Kontrafaktum, keine Messung eines Hybridlaufs (§6.2),
- **[aufgezeichnet]** Zeit, Tokens oder Kosten, die frühere echte Läufe protokolliert haben,
- **[geschätzt]** Wirkung, die aus aufgezeichneten Zeiten hochgerechnet ist.

**Stand:** Experimentierbranch `796b7155`, also nach Behebung der Prüfbefunde ([08](08_PRUEFUNG.md)). Die Korrekturen der Regie (Eröffnungsrunde gegen volle Stärke, Gruppierung je Kampf, neuer Modus `hybrid_strict`) verändern die Zahlen gegenüber dem Berichtsentwurf. Die Replay-Zahlen (§3–§5) stammen aus `werkzeuge/cue_replay3.mjs` über die 93 Kampfeingaben (§1), §2 aus Node-Läufen, Sandbox-Probe und Tests. Sitzungssummen (§3.2), die 17 Verwerfungen (§5) und ausdrücklich so bezeichnete Werte stammen aus der ersten Messrunde R7 (95 Kampfzüge), die Narrator-Eingabe (§3.3) aus R4.

---

## 1. Datengrundlage

| Quelle | Inhalt | Verwendung |
|---|---|---|
| **II-B** (`testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/{mara,linn,ivo}.gz`, .298, OpenRouter, GLM-5.3-Flash low) | 146 Eingaben, je Aufruf Rolle, ms, Tokens, USD | Aufrufe, Zeiten, Kosten |
| **Fixtures** (`avereth-engine/tests/v4/fixtures/user20…user30`, .270–.288, persönliches Spiel) | 389 Eingaben, Records mit `narration.ms`, `extraction.llm[]` | Aufrufe, Zeiten (N ohne Tokens) |
| **Szenario-Fixtures** (`tests/ui/fixtures/scenarios.json.gz`: s01_stadt, s07_kampf, s09_party) | echte Kampfzustände | Prototyp-Läufe (Node und Sandbox) |

- `pilot.gz` ist ein identisches Präfix von `ivo.gz` (gleiche Kampagnen-ID, 25/25 Nachrichten, 13/13 Aufrufe) und ist **ausgeschlossen**.
- **Kampfeingabe:** Vor der Eingabe lief ein Kampf, oder die Spielernachricht bucht `encounter.*`. Nicht mitgezählt sind zwei Story-Züge, deren **Antwort** über X einen Kampf eröffnete (`start_by_reply`). Daher 93 statt 95 Züge in R7.
- **Lücke u28:** Die Fixture u28 (.287) hat 64 erzählte Antworten ohne Narrator-Telemetrie. 12 davon sind Kampfeingaben. Es liefen also **93** Narrator-Aufrufe, **81** davon mit Zeitmessung. Wo unten „N mit Zeit“ steht, sind die 81 gemeint.

## 2. Gemessen am Prototyp

### 2.1 Rechenzeit [gemessen]

| Schritt | Zeit |
|---|---|
| `runCombat` (eine Eingabe inkl. aller NPC-Züge) | ≈ 0,1 ms (Median 0,08–0,19 ms) |
| ganzer Kampf im Engine-Lauf inkl. XP, Beute, Quest, Erinnerung | 26 ms |
| `combatCue` (Regie) inkl. Zustand nach der Runde | 1–4 ms (`r.combat_local.ms` in der Probe: 2–4 ms) |
| `prepareGenerationAsync` des Kampfzugs inkl. Fold (Node, Fixtures) | 50–120 ms |

### 2.2 Modellaufrufe auf echten Kampfzuständen [gemessen, Node, Mock-LLM]

| Kampf | erzählt | hybrid | mechanisch |
|---|---|---|---|
| s07:75 Boss „Ossuary Lord“ + Begleiter, 3 Eingaben | 3 N + 3 X | L · N[`champion`] · N[`closing`,`growth`] → **2 N + 2 X** | L · L · N[`growth`] → **1 N + 1 X** |
| s09:31 Gruppe (Sera, Dann, 4 Gnasher), 2 Eingaben | 2 N + 2 X | N[`last`] · N[`closing`] → **2 N + 2 X** | L · L → **0** |
| s01:95 Wolfsrudel (6), danach ein zweiter Kampf | je Zug N + X | wie erzählt bis auf ruhige Runden | L · L · L → **0**; der nächste erzählte Zug erhält **beide** Kämpfe getrennt ([08](08_PRUEFUNG.md)) |

- L bedeutet lokal: Panel und Bühne, 0 Aufrufe. Die Tests zählen dafür jeden Modellaufruf, nicht nur Erzähler und Extraktor.
- In s09 tötet die Eröffnungsrunde drei von vier Echsen. Seit der Korrektur zählt die Eröffnung gegen volle Stärke, deshalb erzählt hybrid diese Runde (`last`).
- Zu `growth`-Zügen kommen wie heute Forge-Aufrufe zur Benennung.

### 2.3 SillyTavern-Sandbox [gemessen, isoliert, Mock-Antworten]

- **Ablauf:** `node tools/st_live/isolated.mjs --mode base`, dann `tools/st_live/kampfregie_probe.mjs` in `/tmp/avereth-st-sandbox` (ST 1.19.1, markierte Sandbox, keine persönlichen Daten, kein Schlüssel im Browser).
- **Kampfregie-Probe:** **OK, 17/17 Prüfungen**, Einzellauf (n = 1).

| Prüfung | Bedeutung |
|---|---|
| `hybridAskOffered` | Schalter „Runde erzählen“ bei Kampfentwurf sichtbar |
| `hybridLocalNoModel` | lokale Runde: **kein Modellaufruf irgendeines Zwecks** (auch kein Forge) |
| `hybridLocalBooked` | lokale Runde gebucht (Record, Panel, Spielernachricht `is_system`) |
| `hybridReloadUntold` | Speichern und Neuladen **während die Runde noch unerzählt ist**: ausgeblendete Spielernachricht, `combat_local`, Paneltext und der Block `combat_since` sind danach identisch |
| `hybridRegenerateKeepsPanel` | ST-Regenerate auf das Panel: ST löscht es, die Engine postet es wieder; kein Aufruf, keine neue Buchung |
| `hybridBeatTold` | Boss-Beat → erzählter Zug |
| `hybridPromptCarriesUntold` | Narrator-Prompt enthält `COMBAT SINCE …` mit Runde 1 und `COMBAT BEAT` |
| `hybridEndTold` | Kampfende erzählt |
| `hybridReload` | nach Kampfende und Neuladen identischer Zustand |
| `mechanicalNoModel` / `mechanicalEndLocal` | mechanischer Gruppenkampf bis zum Ende ohne irgendeinen Modellaufruf |
| `mechanicalReload` | Neuladen nach einem ganz unerzählten Kampf: Record, Panel und `combat_since` unverändert |
| `askTold` / `askNotSticky` | Schalter erzählt genau eine Runde |
| `narratedAsProduct` | Modus `narrated` verhält sich wie das Produkt |
| `noKeyInBrowser`, `noUnexpectedBrowserError` | Sandbox-Hygiene |

Die Zeiten je Zug stehen in [04 §2.1](04_SPIELGEFUEHL_UND_SPIELERFREIHEIT.md#21-gemessen-in-der-sandbox-mock-antwortet-sofort). **Kernaussage (n = 1):** Im selben Kampf (s07, Runde 1) ist die lokale Runde **≈ 2,7–3,0 s** früher ruhig als die erzählte (5,1 s gegenüber 7,7–8,0 s), schon ohne Modellzeit.

### 2.4 Tests [gemessen]

- `tests/v4/kampfregie.test.js`: **11/11 grün**.
- Gezielte Auswahl (Filter `combat context runtime host narrator party loot stage kampfregie action`, 97 Dateien):
  - Experiment: 545/546.
  - Unverändertes .302: 534/535 (96 Dateien, ohne `kampfregie`).
  - Der eine Fehlschlag ist **auf beiden Ständen identisch und vorbestehend**: `r281_context_register` „F5a switch off“ (Digest `b16-rogue-sale#5@1400`, auf beiden Ständen derselbe Hash `6e10534e…`).
- `r277_places` (nicht in der Auswahl) schlägt auf beiden Ständen gleich fehl (erwartet „Hauptstadt · nur durch Bericht bekannt“, erhalten mit „· 60 Min.“); ebenfalls vorbestehend und ohne Bezug zum Kampf.
- UI-Profil (`node tools/test_profile.mjs ui`, 92 Dateien): **516/516**.
- Modus `narrated` gegen .302 **byte-gleich** (Kontexttext und Spieler-Record über zwei Kämpfe, mit und ohne Einstellung).
- Die vollständige historische Testsuite lief **nicht** (auftragsgemäß).

## 3. Kampfregie-Replay über das Archiv

**Methode:** `werkzeuge/cue_replay3.mjs` wendet den **echten** `combatCue` des Experimentierbranchs auf jede archivierte Kampfeingabe an.
- Grundlage sind der Zustand vor und nach der Spielernachricht (inkrementeller `foldChat`), der Record und die gespeicherte `action_input`.
- Je Modus wird gezählt, welche Eingaben lokal geblieben wären. Die Bühne gilt als aktiv.
- Zeit, Tokens und Kosten der entfallenden Aufrufe sind die **aufgezeichneten** Werte genau dieser Züge.
- `combat_since`-Blöcke entstehen wie im Host nur an einem Zug mit erzählender Antwort (nicht an einem Systempanel oder einer `#system`-Antwort).

### 3.1 Ergebnis [Replay · Zeiten aufgezeichnet · Einsparung geschätzt]

| | **gesamt** | II-B | Fixtures |
|---|---|---|---|
| Kampfeingaben / Kämpfe | **93 / 50** | 17 / 10 | 76 / 40 |
| aufgezeichnet N | 93 Aufrufe (81 mit Zeit), 2 167 s | 17, 113 s | 76 (64 mit Zeit), 2 054 s |
| aufgezeichnet X | 93 Aufrufe, 1 232 s | 17, 68 s | 76, 1 164 s |
| Kosten (nur II-B bekannt) | 0,0193 USD | 0,0193 USD | – |
| **hybrid: lokal / erzählt** | **21 / 72** | 5 / 12 | 16 / 60 |
| hybrid: entfallen N / X | 21 / 21 (20 N mit Zeit) | 5 / 5 | 16 / 16 (15 N mit Zeit) |
| hybrid: entfallene Modellzeit | **719 s = 21 %** | 39 s = 21 % | 680 s = 21 % |
| hybrid: entfallener Prompt (erfasst) | 325k Tokens = 23 % | 121k = 29 % | 204k |
| hybrid: entfallene Kosten | 0,0055 USD = 29 % der II-B-Kampfkosten | | |
| **hybrid_strict (N3): lokal / erzählt** | **11 / 82** | 2 / 15 | 9 / 67 |
| hybrid_strict: entfallene Modellzeit | **426 s = 13 %** | 9 s = 5 % | 417 s = 13 % |
| hybrid_strict: entfallener Prompt | 174k = 12 % | 49k | 125k |
| **mechanisch: lokal / erzählt** | **78 / 15** | 16 / 1 | 62 / 14 |
| mechanisch: entfallen N / X | 78 / 78 (68 N mit Zeit) | 16 / 16 | 62 / 62 (52 N mit Zeit) |
| mechanisch: entfallene Modellzeit | **2 462 s = 72 %** | 154 s = 85 % | 2 308 s = 72 % |
| mechanisch: entfallener Prompt | 1,20M = 85 % | 398k = 94 % | 806k |

**Gründe für erzählte Züge**

| Modus | Gründe | Beats (mehrere je Zug möglich) |
|---|---|---|
| hybrid (72) | `beat` 57, `own_words` 12, `always` 1 (Maras Tod), `refused` 1, `growth` 1 | `closing` 46, `last` 7, `champion` 5, `peril` 1, `growth` 1 |
| hybrid_strict (82) | wie hybrid, dazu `scope` 10 | zusätzlich `minds` 22, `company` 5, `flight` 3 |
| mechanisch (15) | `own_words` 12, `always` 1, `growth` 1, `refused` 1 | `closing` 1 (Maras Tod), `growth` 1 |

- `refused`: Alarics Angriff war unzulässig, die Gegner handelten trotzdem. Solche Züge bleiben erzählt.
- `opening`, `talker`, `cast` und `ally` feuerten im Archiv nie. Dort gibt es keine ansprechbaren Gegner, keine Verstärkung, keinen Seitenwechsel und keinen fallenden Begleiter (Datenlücke, §6).

**Lage der lokalen Züge:**
- hybrid: 13 Kampferöffnungen, 8 Runden in der Kampfmitte.
- hybrid_strict: 8 Eröffnungen, 3 Mitte.
- Ein-Zug-Kämpfe und Kampfenden bleiben in beiden Hybridmodi erzählt.

**Erzählte Kampfeingaben je Kampf:**

| erzählte Züge | 0 | 1 | 2 | 3 | 4 | 6 | Mittel | genau eine Erzählung |
|---|---|---|---|---|---|---|---|---|
| erzählt | – | 22 | 17 | 9 | 1 | 1 | 1,86 | 44 % |
| **hybrid** | – | **32** | 15 | 2 | 1 | – | **1,44** | **64 %** |
| hybrid_strict | – | 30 | 12 | 6 | 1 | 1 | 1,64 | 60 % |
| mechanisch | 40 | 7 | 2 | – | 1 | – | 0,30 | 14 % |

22 der 50 Kämpfe haben schon heute genau eine Erzählung, weil sie nur eine Eingabe lang sind. Die Kampfregie hebt diesen Anteil im Hybridmodus von 44 % auf 64 %.

### 3.2 Einordnung [geschätzt]

- **Je lokaler Runde** entfallen im Mittel:
  - Fixtures: ≈ 44 s Modellzeit (N 381 s über 15 Runden mit N-Zeit, dazu X 300 s über 16 Runden).
  - II-B: ≈ 8 s (39 s über 5 Runden).
  - Dazu kommen ≈ 3 s Ablaufzeit (§2.3).
- **Modellzeit ist Sperrzeit, aber nicht ganz Wartezeit.**
  - Der Composer ist gesperrt, solange N erzählt **und** X läuft („Weltabgleich läuft“). Die nächste Eingabe lässt sich in dieser Zeit nur vormerken.
  - Die Barriere `index.js:463–470` ist nur Rückfallsicherung. In den persönlichen Aufnahmen hat sie nie gewartet (`wait_ms` wird nur bei einer Wartezeit geschrieben und fehlt in allen Records); II-B trägt keine `perf`-Telemetrie.
  - N läuft seit .302 gestreamt; der Spieler liest also schon während N. N + X seriell ist deshalb die **Obergrenze** der gefühlten Wartezeit und zugleich etwa die Sperrzeit bis zur Freigabe. Wie viel davon als Warten empfunden wird, ist nicht aufgezeichnet.
  - Fixture-N-Zeit ist Host-Wandzeit (Übergabe des Engine-Blocks an ST bis `MESSAGE_RECEIVED`; Aufnahmen vor .302, nicht gestreamt). II-B-N-Zeit ist die Anbieterzeit. Beide sind verschiedene Größen; die **relativen** Einsparungen (21 % in beiden Quellen) sind davon unberührt.
- **Je Sitzung** ist der Effekt klein, weil Kampf im Archiv nur 13–19 % der Modellzeit ausmacht (R7, alle Rollen):

| | Sitzungs-Modellzeit | hybrid spart | hybrid_strict spart | mechanisch spart |
|---|---|---|---|---|
| II-B | 1 454 s | 39 s = **2,7 %** | 9 s = 0,6 % | 154 s = 10,6 % |
| Fixtures | 17 292 s* | 680 s = **3,9 %** | 417 s = 2,4 % | 2 308 s = 13,4 % |

\* ohne die 64 Narrator-Aufrufe von u28 ohne Zeit; die Summe ist also zu niedrig, die Anteile leicht zu hoch.

- **Der fühlbare Gewinn liegt in der Taktzeit des Kampfes, nicht in der Sitzungssumme.**
  - Im Hybridmodus haben 64 % der Kämpfe genau eine Erzählung (heute 44 %).
  - Längere oder abwechslungsreichere Kämpfe (Gegnerrollen, Bosse, Gruppen; S6, AP-18) vergrößern den Hebel: Jede zusätzliche Routinerunde kostet lokal etwa 3,5–5 s Ablauf statt höchstens ≈ 15–53 s (≈ 8 s Ablauf + 7–45 s Modell, Obergrenze).
- **Kosten** sind mit OpenRouter-Preisen bedeutungslos (≈ 0,001 USD je Kampfeingabe). Es geht um Wartezeit und Spielgefühl.

### 3.3 Zusatzkosten an erzählten Zügen [Replay]

| | Blöcke `combat_since` | Tokens gesamt | Mittel | Maximum | Kappe |
|---|---|---|---|---|---|
| hybrid | 61 | 4 495 | 74 | 215 | 420 |
| hybrid_strict | 59 | 3 395 | 58 | 215 | 420 |
| mechanisch | 47 | 10 464 | 223 | 363 | 420 |

- Der Block allein kostet gegenüber dem entfallenen Prompt ≈ 1,4 % (hybrid) bzw. ≈ 0,9 % (mechanisch).
- **Gesamter Mehraufwand an erzählten Zügen** (Schätzung der Prüfung, [08](08_PRUEFUNG.md) M6): Mit dem veränderten Engine-Block und dem anderen Verlaufsfenster sind es im Hybridmodus ≈ 2 % des entfallenen Prompts, nicht nur der Block.
- **Nicht modelliert:** längere N-Ausgabe an erzählten Zügen, weil N die stillen Runden in ein bis zwei Sätzen nachholen soll.
- Zum Vergleich: Ein erzählter Kampfzug hat ≈ 13,5–14,5k Tokens Narrator-Eingabe (Schätzung R4 für die Fixtures mit dem Kontext von .302, `estimateTokens` wie der Block; II-B aufgezeichnet 12,0–14,5k Anbieter-Tokens, Median 13,0k).
- **Kappe:** Der Block bleibt seit der Korrektur unter der registrierten Kappe, solange die Kampfenden hineinpassen (erst weniger Runden einzeln, dann weniger aufgeführte Schlagabtausche). Ein synthetischer Gruppenkampf mit zehn Kämpfern über acht Runden bleibt im Test unter 420 Tokens, das Kampfende bleibt dabei erhalten. Kampfenden werden nie gekürzt: Zwei lokal beendete Kämpfe zwischen zwei Antworten (nur `mechanical`) können die Kappe überschreiten. Im Versuch mit zusammengesetzten Records ergaben zweimal s09 414 Tokens (unter der Kappe), s07 + s09 474 und zweimal s07 535 Tokens; die Packung kürzt dann nicht, sie meldet `overCap` ([02 §5.4](02_VARIANTEN_UND_EXPERIMENT.md#54-anschluss-an-die-erzählung-combat_since)). Im Archiv-Replay lag das Maximum bei 363 Tokens.

## 4. Was auf lokalen Runden verloren ginge

**[Replay, kontrafaktisch]**

**Methode aus [R7](analyse/R7-measure.md):** Jede archivierte X-Antwort wird offline zweimal durch die Produkt-Extraktion gespielt: einmal **wie aufgezeichnet** und einmal **als `nothing`**. Die Differenz ist der Beitrag von X.
- Reproduziert wurden II-B 17/17 und Fixtures 67/76 Kampfeingaben (R7 zählte über 95 Kampfantworten 18/18 und 67/77).
- Gezählt wird auf dem Verlauf des **erzählten** Archivs. Spätere Züge, die auf einen solchen X-Beitrag aufbauen, gäbe es in einem echten Hybridlauf so nicht (§6.2). Die Zahlen sind deshalb Näherungen.
- „Weltwert“ heißt hier: `thread.set`, `memory.recorded`, `knowledge.gained`, `object.created/moved`, `quest.detailed`, `entity.created/updated`. Nicht dazu zählen Position, Wahrnehmung, Kampfabsicht, Taktik, Szenenwechsel, Fakten, Zeit und `quest.ready`; diese sind getrennt genannt.

### 4.1 Hybrid: 21 lokale Züge

**13 Züge ohne jeden X-Beitrag.** 8 Züge mit Beitrag:

| Zug | Beitrag | Wirkung |
|---|---|---|
| ivo #43, u21 #65 | `combat.intent attack` | keine (Angriff ist auf dem C-Pfad der Normalfall) |
| u20 #19, u26 #19 | `fact.asserted` („unbewaffnet“, Gift) | kosmetisch |
| u21 #65, u29 #23 | `scene.position/awareness` (Zuschauer, Helfer) | keine |
| **u20 #19** | `object.created` „rusted old sword“ | Weltobjekt aus der Prosa |
| **u29 #97 / #99** | `object.created` „goblin horn“, `thread.set` Hornsignal aus der Tiefe | Weltobjekt und **Haken** ohne Spielerimpuls |
| **u29 #31** | `memory.recorded` Holzfäller fasst Respekt | **soziale Erinnerung** eines Helfers |

**Bewertung:**
- Beiträge mit Weltwert hätten **4 von 21** Zügen verloren. Eine mechanisch wirksame NPC-Absicht geht **nicht** mehr verloren: Der junge Wolf (u28 #135, `hold`) wird seit der Korrektur erzählt, weil er der letzte Gegner ist (`last`).
- Alle vier Weltbeiträge sind **Erfindungen des Erzählers**, keine Folgen gebuchter Mechanik. Ein erzählter Wendepunkt- oder Endzug kann sie ebenso hervorbringen, garantiert ist das nicht.
- Das Abnahmekriterium aus AP-13 „keine verlorenen relevanten Deltas“ und die vorgeschlagene Bedingung von TECH-06 „mit gleichen Weltresultaten“ sind damit **nicht erfüllt**. Die Abweichung ist klein und benannt. Ob sie hinnehmbar ist, ist eine Nutzerentscheidung ([07 E11](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)).

### 4.2 hybrid_strict (N3-Umfang): 11 lokale Züge

- 7 ohne Beitrag, 4 mit Beitrag: u20 #19 (Schwert, Weltwert), u21 #65 und u29 #23 (wirkungslos), u26 #19 (kosmetisch).
- **1 von 11** Zügen verliert einen Weltbeitrag. Keine wirksame Absicht geht verloren.

### 4.3 Mechanisch: 78 lokale Züge

- 34 Züge mit irgendeinem Beitrag, **19 mit Weltwert**, überwiegend am Kampfende:
  - Haken 9, soziale Erinnerungen 6 (+1 Wissen), Objekte 4 (3 neu, 1 bewegt), Questnotizen 2,
  - neue Wesen 4 Ereignisse in 2 Zügen (drei geflohene Goblin-Überlebende als Population, eine rufende Suchende),
  - dazu 7× `quest.ready` aus der Prosa bei Kampfenden von Gildenaufträgen.
- **Eine wirksame NPC-Absicht** geht verloren (u28 #135, junger Wolf `hold`).
- **Aufgeschobene Engine-Buchung:** 44 Kämpfe endeten mechanisch lokal. Bei 17 davon setzte die Antwort im Archiv das Gildensiegel „READY“ auf den Auftragszettel (`object.marked`, gebucht von `slipMarks` in der antwortseitigen `applyWorld`, `world.js:3376`). Ohne Antwort geschieht das erst beim nächsten erzählten Zug. Ob jede Abgabe ohne das `quest.ready` der Prosa gelingt, ist **nicht geprüft**.
- Der mechanische Modus **verliert also das Weltgedächtnis der Kampfenden**, soweit es aus der Prosa stammt. Tote, XP, Beute, Gold, Jagd- und Dungeonzähler und die Kampferinnerung bucht die Engine weiter selbst.

### 4.4 Kampfende im Hybridmodus

- 44 Züge werden nur wegen `closing` erzählt.
- 22 davon tragen irgendeinen X-Beitrag, **15 einen mit Weltwert** (Haken, Erinnerungen, Wissen, Objekte, Questnotizen, neue Wesen), 4 weitere nur `quest.ready`.
- Das stützt die Entscheidung, das Kampfende im Hybridmodus immer zu erzählen.

## 5. Vergleich nach den Kriterien des Auftrags

| Kriterium | C · erzählt | **B · hybrid** | B′ · hybrid_strict (N3) | A · mechanisch |
|---|---|---|---|---|
| Modellaufrufe je Kampfeingabe [Replay] | 2,00 | **1,55** | 1,76 | 0,32 |
| Prompt-Tokens (erfasst 1,41M) [Replay] | 100 % | **−23 %** (II-B −29 %) | −12 % | −85 % (II-B −94 %) |
| Modellzeit im Kampf [geschätzt] | 100 % | **−21 %** | −13 % | −72 % |
| genau eine Erzählung je Kampf | 44 % | **64 %** | 60 % | 14 % |
| Wartezeit je lokaler Runde [gemessen + geschätzt] | – | ≈ 3,5–5 s statt höchstens ≈ 15–53 s (≈ 8 s Ablauf + 7–45 s Modell) | wie hybrid | wie hybrid |
| mechanische Zuverlässigkeit | Engine bucht; X verwirft Mechanik aus Prosa (17 Verwerfungen in 15 von 95, davon ≥ 5 Überlesungen von X) | gleiche Buchungen der Spielerrunde; weniger Prosa, also weniger Verwerfungsanlässe | gleich | gleich; Gildensiegel aufgeschoben |
| Spielerfreiheit | voll | voll durch eigene Worte und Schalter; lokale Rollenspielsätze ausgeblendet | gleich | gleich |
| NPC-Initiative im Kampf | jede Runde | an Wendepunkten und am Ende; dazwischen keine | wie hybrid, zusätzlich jede Runde mit Personen, Gefährten, Flucht | nur bei eigenen Worten, Tod, Entwicklung |
| Weltgedächtnis aus Prosa [Replay] | voll | 4/21 lokale Züge verlieren etwas; Enden erhalten | 1/11 | 19/78, v. a. Kampfenden |
| Erzählqualität | gezählt in früherer Forschung an aufgezeichneter Prosa (KMA/05): ≈ 38 erfundene Treffer, ≈ 17 Engine-Begriffe | **nicht beurteilbar** → Naturtest | nicht beurteilbar | nicht beurteilbar |
| Spielgefühl | langsam, redundant („zehn Slimes“) | **Hypothese:** Takt + Höhepunkte | Hypothese: wie heute bis auf Solojagden | Hypothese: schnell, nüchtern |
| Architekturkomplexität | Bestand | ein Modul (297 Zeilen), 44 Zeilen Anbindung ohne Kommentare und Leerzeilen (59 mit), 0 neue Pfade | gleich | gleich |
| Erweiterbarkeit | Erzähler improvisiert | neue Mechanik = ein Beat-Eintrag mit Gewicht | gleich | gleich |
| entfallender Code | – | keiner sicher (C bleibt Modus) | keiner | keiner |

- **Aufrufe:** Jede archivierte Kampfeingabe hatte N + X. Die Werte sind „erzählte Eingaben × 2 / 93“. Nur mit den zeitgemessenen N-Aufrufen ergeben sich 1,87 / 1,43 / 1,65 / 0,30.
- **„Erfasst“:** Prompt-Tokens liegen für X überall vor, für N nur in II-B (N 223k + X 199k = 422k). Die N-Prompts der Fixtures (≈ 13,5–14,5k je Zug, R4) fehlen. Mit ihnen stiege die **absolute** Einsparung (hybrid etwa +220k, mechanisch etwa +870k), die **Anteile** sänken leicht, weil die Fixtures einen geringeren Anteil lokaler Züge haben als das Gesamtarchiv.
- **„17 Verwerfungen“:** Die Zahl stimmt (quest_goal 1, quest_count 5, time_authority 4, engine_owned_combat 2, creature.new 2, Fakten 3). Mindestens 5 davon sind aber Überlesungen des Extraktors bei korrekter Prosa, keine Erfindungen des Erzählers ([08](08_PRUEFUNG.md) M4).

## 6. Grenzen der Messung

1. **Kein echtes Modell.**
   - Erzählqualität, die Reaktion von N auf `combat_since` und `COMBAT BEAT` sowie die wirkliche Wartezeit mit Featherless sind **nicht gemessen**.
   - Gemessene Ablaufzeiten stammen aus einer Sandbox mit sofort antwortendem Mock, je Bedingung ein Lauf.
2. **Kontrafaktische Drift.** Das Replay bewertet jeden Zug auf dem Zustand des **erzählten** Archivs. In einem echten Hybridlauf:
   - wären frühere X-Beiträge nicht gebucht; spätere Züge verweisen teils auf sie (u29 #97/#99 Horn und Haken, u30 #127 eine Suchende),
   - würfelte die nächste Runde anders (X verbraucht Würfel, `world.js:440/484`),
   - wäre die Erzählung eine andere.
   Die Regie-Folge selbst ist robust; die Einzelzählungen der Verluste sind Näherungen.
3. **Kleine Stichprobe, wenig Vielfalt.**
   - 93 Eingaben und 50 Kämpfe, Median 2 Eingaben je Kampf.
   - Keine Verhandlung, keine Kapitulation, kein sapienter Gegner (alle Gegner im Archiv und in den Szenario-Fixtures sind Kreaturen), keine Verstärkung, kein fallender Begleiter.
   - Die Beats `opening`, `talker`, `cast` und `ally` sind nur in synthetischen Tests geprüft.
4. **Fixture-Zeiten** stammen aus älteren Builds und gemischten Anbietern. Sie sind etwa 6–7× langsamer als II-B (Median N + X 37,3–41,3 s gegenüber 6,1 s) und näher am persönlichen Featherless-Spiel; User34 liegt noch höher (≈ 45 s je Kampfeingabe). Der Fixture-Median von N + X je Kampfeingabe (37,3 s) enthält 12 u28-Eingaben nur mit X-Zeit; ohne sie sind es 41,3 s (R7: 37,9 s über 77 Fixture-Kampfzüge, 41,8 s ohne u28).
5. **II-B-Spieler** war ein Stub, der im Kampf nie eigenen Text schrieb. Den Bedarf an Erzählung unterschätzt II-B also.
6. **X-Kontrafaktum:** Fixtures 67/76 reproduziert. Für die übrigen 9 gilt die Differenz des .298-Replays.
7. **Antwortseitige Engine-Schritte** (Wahrnehmung, Selbstvorstellung, offene Beitritte, Gildensiegel) laufen nur an einer Antwort. Im Replay ist davon nur das Gildensiegel gezählt (§4.3).
