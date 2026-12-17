# Avereth · Codekonsolidierung Phase 1 (.305) · Umsetzungsbericht

**17.12.2026 · Claude · A0 `experiment/211-openrouter-helper-single-runner` · Ausgangsstand [`15c56899`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/15c56899) (Testarchitektur 2.0 auf .304) · Abschluss [`17460c01`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/17460c01) (Produktstand `f6070062`) · Engine `4.3.0-c.6.6.305`**

Grundlage: [Bestandsaufnahme](README.md), [Befunde](02_BEFUNDE.md) und [GPT-Gegenreview](04_GPT_GEGENREVIEW.md). Ziel war echte Vereinfachung. Es gab keine neue Mechanik, keine neue Architektur und keine Modellaufrufe.

| Etappe | Commit | Inhalt |
|---|---|---|
| 1 · Historische Parallelarchitekturen | [`9671c386`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9671c386) | V3-Pipeline, Pfad A/Interpreter, Report-Nachfrage, Altkontextplan, wirkungslose Einstellungen |
| 2 · Alte Regeln und Kompatibilität | [`10fd7c61`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/10fd7c61) | Ruleset 1, private Quests, Alt-Save-Pfade, Protokollgrenze .305 |
| 3 · Allgemeine Bereinigung | [`f6070062`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f6070062) | GK-05, V3-Laufzeitzweige, Totcode, identische Helfer, Kommentare/Doku |
| ST-Prüfung | [`17460c01`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/17460c01) | Smoke-Prüfung `plannerOnByDefault` → `plannerWithoutSwitch` (nur Werkzeug) |
| Nachtrag GK305-01 | [`004374b8`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/004374b8) | Revisions-/Restore-Hooks lassen abgewiesene Kampagnen unberührt; `tools/p0` historisch ([Nachtrag](07_NACHTRAG_GK305.md)) |

## 1 · Protokoll .305

Seit .305 gibt es genau ein Kampagnenprotokoll: **Runtime V4, Planner-Pfad C, Ruleset 2, `private_quests: false`**. `startCampaign` schreibt dieses Protokoll fest in den Startrecord. `campaignSupport` (`src/v4/runtime.js`) weist jeden anderen Chat mit einer von drei Begründungen ab:

- Startbuild fehlt oder ist unlesbar;
- Start vor `4.3.0-c.6.6.305`;
- anderes Protokoll.

Das ist der vereinbarte saubere Kampagnenneustart. Alte Produktstände und Originalarchive bleiben unverändert erreichbar.

**Nicht verändert** und weiterhin geprüft:

- Save, Reload und Fold;
- Swipe, Regenerate und Edit;
- Greeting-Start (`startOnGreeting`), `#`-Befehle einschließlich `#pay`;
- Erstellung und Tod über die Steuerroute (`route: 'v3'` → `engine.playerTurn`, GK-01/GK-02);
- Recovery, `reportToEvents` als aktiver Adapter (GK-04), `storedAuth` (GK-03), `validateState` (GK-10);
- klassische ST-Ansicht (GK-11), `shopKind`, `roleTrade` und `offer.accept` (GK-07).

## 2 · Umgesetzte Befunde

| Paket | Umgesetzt | Teilweise (Rest siehe §3) |
|---|---|---|
| P1 · V3-Pipeline | K-01, K-04, C-02, C-03, C-04, C-10, K-07, L-02 | K-02: Adapter bleibt aktiv (GK-04). C-12: V3-Zweige entfernt, die `MISS`-Zeile für Kampfrecords vor V3 (`context.js`) bleibt. |
| P2 · Pfad A / Interpreter | L-01, L-17 | L-14: `interp` im Record bleibt. K-03 und K-10 bleiben für die Steuerroute. |
| P3 · Ruleset 1, private Quests | K-05, K-06, M-07, M-08, L-04, L-05, Z-02, H-03, H-16 | Z-01, W-01, R-08: Ruleset-Zweige entfernt, c-Flag bleibt |
| P4 · Alt-Save-Zweige | L-03, M-12, U-11 | Z-05 (`legacyMap`/`oldQuest` entfernt, `oldSteps` bleibt), W-13 (`CONTRACT_SINCE` = .305, `COMPACT_SINCE` bleibt), H-02 (`nonphysicalDelivery` entfernt) |
| P5 · Totcode | R-02, W-15, C-14 (`sameActionInput`) | R-09 (`foundEvents` entfernt; `FOUND_STAGES` und der Applier-Zweig `anchor.found` bleiben), R-15, H-11, L-16, L-19, U-16, Z-06, K-17: tote Exporte entfernt, test-only Exporte bleiben |
| P6 · identische Helfer | W-08, L-08 (`CLIENT_BONUS`) | M-13 (`after`), H-12 (`clearKey` tot entfernt, `deliveriesOf` = `deliveryObjectives`) |
| P7 · Kontext | C-01 (nur Kontextplan v2, GK-06) | C-07 (1400er-Budgets entfernt), C-17 (unbenutzte Register entfernt) |
| GK-05 · Namensvergleich | Z-07, nur der Fehlerteil | – |

### GK-05

`trade.sameGoods` verglich Objektattribute. `recovery.namesThing` und `unlisted.contractThing`/`thingDecision` übergaben aber Strings. Die Korrektur besteht aus zwei Teilen:

- `sameStack` heißt jetzt der Stapelvergleich, mit Objektschutz.
- Das neue `sameName` vergleicht Namen nach `normText` exakt.

Die eigenen Identitätsregeln der Leser stehen danach unverändert: Kopfnomen plus Merkmal. Ein exakter Name ist darin enthalten, also wird nichts lockerer. Neuer Schutztest: `tests/unit/gk05_names.test.js` mit drei Tests. Er deckt die Negativfälle „knife“ ≠ „Hessa's gutting knife“ und den Gleichstand ab.

## 3 · Bewusst ausgelassen (mit Grund)

| Befund | Grund |
|---|---|
| L-10, Z-08, M-02 · c-Flag/`cPath` | Das Flag hat eine echte Funktion: Es unterscheidet Steuerzüge (`#`, Erstellung, Tod) von Story-Zügen. `applyWorld` läuft nach Steuerzügen mit `cPath = false`. Es gibt über 115 Stellen in der 5.350-Zeilen-Closure. Das Nicht-C-Kampfmodell liegt in `combat.js` (Kampfmechanik ausgeschlossen). → Phase 2 zusammen mit dem Zuschnitt von `applyWorld`. |
| H-01, H-13, H-15, M-19 · Vertrag v1 (`isV2`) | 55 Aufrufer in 13 Dateien. `isV2` trennt auch Verträge von anderen Questarten. Sieben Testdateien bauen Verträge ohne `terms_v`. Das ist mit Gilden- und Questfamilien verflochten (Questfamilien ausgeschlossen). |
| R-07 · Alt-Räume `sections.js`, R-04 · PULSE `legacyBase` | Reiseberechnung und Living Dungeons sind ausgeschlossen. Nicht nachweisbar, dass ohne Sektionen besuchte Orte nie entstehen. |
| `oldSteps`, `INTERPRETER_VERSION`, `interpreterSystem`, `RECORD_VERSION` | `oldSteps` trägt auch neue Züge ohne `mode`. Die Interpreter-Teile dienen noch der Steuerroute und `tools/p0`. Die Record-Version wird geschrieben; ein Entfernen hätte keinen Nutzen. |
| Ruleset-Schlüssel in den Content-Daten | `campaign_start.json` (`rulesets` 1/2), `npc_templates.json` (`legacy`), `rules_text.json` und die R1-Klassen in `classes.json`. Die Leser erhalten immer Ruleset 2 (`rulesetOf()` ist konstant). Das Umbauen der Datenformate würde Content und ST-Pakete ändern → Phase 2. |
| X-03, X-04, X-06, X-09, M-14, W-14, Z-15, Z-16, H-19 (`share`), `offerOf` | Nicht wortgleich: etwa `share` mit `?? 0` gegen `undefined` als Seed oder `offerOf` über verschiedene Angebotslisten. Eine Vereinheitlichung wäre Regel- oder Formatänderung (GK-08). Alaric bleibt hartkodiert (GK-08). |
| C-06, X-08 · Handelskontext | Gehört zur Handelsarchitektur (P8), ausdrücklich nicht Teil des Auftrags. |
| K-15 · Record-Version, M-16 · Retrieval-Haken, `routeTurn`, `clusterOf` | Test-only oder folgenlos. Kein Vereinfachungsgewinn ohne Testumbau. |
| `world.js` Re-Exporte (`keyWords`, `HALL_NAME` …, Z-06) | Nach dem Release-Lauf als tot erkannt (5 Zeilen). Nicht mehr eingebaut, damit der getestete Stand dem Abschlusscommit entspricht. |
| `STATE_KINDS` (`ownership.js`) | Ohne Codeleser, aber die erklärte Eigentumstabelle der Architektur (Gen 3.5 §2.2). Als Referenz behalten. |
| P8–P14 | Laut Auftrag und GK ausgenommen: Handel, Zustimmung, Modulzuschnitt, Performance, UI. |

## 4 · Entfernte Altarchitekturen und wesentliche Vereinfachungen

- **Runtime V3:**
  - `prepareGeneration`/`processReply`/`onEdited`, Faktenbericht-Nachfrage, `narratorReply`, `trackerDrift`, `combatSpeech`;
  - Report-Warten in `index.js`, `turnPanel`-Reportteil, `parseSwaps`/`swapWords`;
  - in Etappe 3 alle Prüfungen `runtime === 'v4'` in 16 Modulen: `legacyAttitude`, V3-Karte, `PRESENT`-Kopf, V3-Gefährtenzeile, Lore-Schlüssel, Ziele über `targetLabel`.
- **Pfad A:** `interpretMessage`, `LLM.interpret`/`board`, `campaignPath`, die Interpreter-Requestfunktionen, `tools/st_live/run.mjs`/`setup.mjs`/`run_v4.mjs` sowie die npm-Skripte `smoke:st` und `smoke:st:v4`.
- **Alter Kontextplan:** Altpackung, `LEGACY_ORDER`, `DEFAULT_BUDGET`/1400er-Budgets, `v2`-Quellflag, unbenutzte Register (`CATALOG_HEADS`, `mandatoryFields`, `MANDATORY_FIELDS`).
- **Einstellungen:** `budget`, `contextPlan`, `boardVariable`, `wordSwaps`, `runtime`, `planner` und `legacyPlanner`. Gespeicherte Werte verwirft `migrateSettings` (`RETIRED_SETTINGS`).
- **Ruleset 1:**
  - `LEGACY_RULESET`, 196 Regelvergleiche aufgelöst;
  - Planner-Prompt plan-c0.5 (`PLAN_C05_*`, `MECH_RULES_C05`) mit den Zeilen LOCAL REACH/CURRENT HABITAT;
  - Ruleset-Parameter von `effectFactor`/`effectValue`/`flatEffectValue`;
  - übersehener Alias `deliveryRuleset` in `guild.js`, mit totem Lieferzweig.
- **Private Quests:**
  - `private_jobs.js`;
  - `world.js` `privateMode`/`questOffer`/`finishPayment`/`recordJobWork`/`evidenced`;
  - Delta `quest.offer`, `worldVocab`. Das Vokabular ist jetzt fest in `content/deltas.json`, byte-gleich gesendet, Version unverändert `delta-2.4-trade`.
- **Alt-Save-Pfade:** `FLAGLESS_SINCE`, `legacyMap`/`oldQuest`, `sameInvitationSituation`, `legacyLeg`, Filter für `expected_keys` vor .304 und `canonical_npc_refs`.
- **Totcode:**
  - 46 tote Exporte, darunter `openWay`, `sceneRelation`, `boundMark`, `namesPlace`, `realizedBy`, `reportedTarget`, `livingAt`, `foundEvents`, `endClass`, `guildSide`, `clearKey`, `huntObjectives`, `goldMentions`, `goldFromWords`, `optionCard`, `confirmRow`, `TOLD`, `COMMENT_MODES`, `INTENT_STATUS`, `LIFE_STAGES`, `FEATURE_*`, `OWNERSHIP_VERSION` und `engineOwned`;
  - 10 tote lokale Helfer;
  - in Etappe 3 allein über 40 ungenutzte Importe.
- **Zusammengeführt (wortgleich):**
  - `after`/`inFight` (`growth.js`);
  - `safe`/`plain` (`skill_growth.js`);
  - `plain(v, max)` (`skills.js`);
  - `CLIENT_BONUS` (`ownership.js`);
  - `deliveriesOf` = `delivery.deliveryObjectives`.
- **Kommentare/Doku:**
  - Hinweise auf V3, Ruleset 1, private Jobs, Altpackung und „legacy campaign“ in 15 Modulen;
  - README und `docs/TESTS.md`;
  - `docs/DATENMODELL.md`: `path`, `last`;
  - Notiz in `campaign_start.json`.

## 5 · Codeumfang

| Bereich | Vorher `15c56899` | Etappe 1 | Etappe 2 | Nachher `f6070062` |
|---|---|---|---|---|
| Produkt `index.js` + `src/**/*.js` | 78.015 Zeilen · 277 Dateien | 77.283 | 76.875 · 276 | **76.450 Zeilen · 276 Dateien** (−1.565 netto; +659/−2.224) |
| Werkzeuge `tools/` | 30.985 · 168 | 29.631 | 29.629 | **29.629 · 163** (−1.356) |
| Tests `tests/` (JS) | 25.336 · 155 Testdateien | 25.287 | 25.131 | **25.180 · 156** (+1 GK-05) |

Die Bestandsaufnahme schätzte P1–P5 und P7 auf etwa 4.200–4.700 Zeilen. Umgesetzt sind im Produkt brutto 2.224 entfernte Zeilen, netto −1.565, dazu −1.356 Zeilen Werkzeuge. Den größeren Rest halten das c-Flag (Teil von P3) sowie Vertrag v1 und die Alt-Räume (P4). Sie wurden bewusst nicht ohne Mechanikprüfung angefasst (§3).

## 6 · Tests (Testarchitektur 2.0, keine OpenRouter-Aufrufe, keine HUD-Matrix)

| Zeitpunkt | Befehl | Ergebnis | Laufzeit |
|---|---|---|---|
| Nach Etappe 1 | `npm run test:quick -- host save vertraege spielerhoheit` (17 Dateien laut `--list`) | 150/150 bestanden | 6,8 s (Wand 7,2 s) |
| Nach Etappe 2 | `npm run test:quick -- regeln kampf quests welt save` (77 Dateien laut `--list`) | Lauf 1: 23 Fehler, davon 18 in `rules.test.js` (R1-Kit), je 1 in `coverage`, `runtime` und `arch4_failsoft`. Nach Anpassung: 514/516, 2 bekannte Fehler, Status bestanden | 27,0 s |
| Nach Etappe 3 | `npm run test:release` (156 Dateien laut `--list`) | Lauf 1: 1.006/1.020, 14 Fehler: 2 bekannte, 11 in `action_input`, 1 in `memory_way_commands` | 68,9 s |
| Diagnose | `node tools/test_profile.mjs release --json`, einmalig, weil der Runner nur 10 Fehler zeigt | 1.017/1.020: 2 bekannte und 1 in `memory_way_commands` | 64,1 s |
| Gezielt | `node --test tests/v4/action_input.test.js` / `memory_way_commands.test.js` | 18/18 · 4/4 | – |
| ST-Integration | `npm run smoke:st:isolated` (neue Sandbox `/tmp/avereth-st-sandbox`, Mockprovider, SillyTavern 1.19.1, Chromium 158, Checkout `f6070062`) | `campaign_current` 76/77, 0 Seitenfehler. Fehlgeschlagen nur `plannerOnByDefault`: Die Prüfung erwartete den in Etappe 1 entfernten Schalter `avereth_planner`. Die Engineprüfungen `campaignV4AtGreeting`, `campaignPinnedToC` und `creationWithoutPlanner` bestanden. | 164 s gesamt, Modus 142 s |
| ST gezielt | Prüfung angepasst (`plannerWithoutSwitch`: kein Schalter, keine gespeicherte Einstellung), nur `campaign_current` wiederholt | **77/77 OK**, 0 Seitenfehler. Start, Gilde, Party, Reise, Kampf, Speichern, Neuladen, Fortsetzung, Swipe, Regenerate und Edit. | 139 s, Modus 138 s |

Bekannte Fehler laut `tests/suite.json`: `living_world` „Scarp Hold…“ und `quest_families` „the real walk from the hall takes 15 minutes…“. Referenz vorher: 155 Dateien, 1.024 Tests, 65,1 s.

**Anpassungen an Tests:**

- **Entfernt** wurden Tests der bewusst entfernten Architektur: R1-Kit-Regeln in `rules.test.js`, der `quest.offer`-Firewalltest und die Interpreter-, Report- und V3-Teile in `runtime` und `living_world`.
- **Minimal ersetzt** wurden die mechanischen Schutzfälle:
  - Verteidigungsuntergrenze, Treffer, Deckung, Reichweite, Hinterhalt, Initiative, Wahrnehmung, NPC-Politik, DefeatXP und Levelaufstieg mit Warrior und Mage aus Ruleset 2;
  - Bettpreis gleich Enginepreis;
  - `pulseStop`.
- **`action_input`** scheiterte seit Etappe 2. Die Datei liegt im Thema `spielerhoheit`, das in Etappe 2 nicht im Filter war. Die Fixture wählte mit Arcane Burst einen Startskill, der unter Ruleset 2 nicht im Startpool liegt. Außerdem eröffnet unter Ruleset 2 ein Story-Wort allein keinen Kampf. Sie wählt jetzt Arcane Wave und eröffnet mit Alarics eigenem Grundangriff.
- **`memory_way_commands`** prüfte im Quelltext die entfernte Runtime-Weiche.

## 7 · Verbliebene größere Architekturprobleme (Grundlage für Phase 2)

1. **`world.js` `applyWorld`** (≈ 5.300 Zeilen) und **`commands.js`** (≈ 3.300 Zeilen): Closure mit über 115 `cPath`-Stellen. Zuerst die Steuerroute als eigenen kleinen Applier abtrennen, dann `cPath` auflösen (L-10, Z-08, M-02, GK-09).
2. **Vertrag v1/v2** (`isV2`, 55 Aufrufer): Adapter `blocksOf`, Nicht-v2-Zweige in `contractReady`/`catalog.questInfo`/`party_rewards`. Ein Vertragsmodell mit `terms_v: 2` für alle Gildenaufträge (H-01, H-13, H-15, M-19).
3. **Steuerroute „v3“:** `ir.readTurn` und die `parseIntent`-Regexmaschine dienen nur noch `#`, Erstellung und Tod. Kandidaten sind die Umbenennung und das Verkleinern des Parsers (K-03, K-10).
4. **Content nach Ruleset geschlüsselt:** `campaign_start` `rulesets`, `npc_templates` `legacy`/`ruleset_2`, `rules_text`, R1-Klassen und `ruleset_kits`. Die Leser (`templateFor`, `rulesetDef`, `kitOf`, `rulesTextFor`, `actionsOf`, `weaponAttackOf`) tragen den Ruleset-Parameter noch.
5. **Reise und Dungeon:** `sections.js` Alt-Räume (R-07), PULSE `legacyBase` (R-04), `oldSteps` und die Kommentare zu „older campaigns“ in Reise und Dungeon.
6. **Grundhelfer nicht wortgleich:** Escape, Zeit/Uhr, Zahlwörter, `BANDS`, Kernwerte, Versionskonstanten (X-04, X-06, X-09, M-14, W-14, Z-15). Eine Vereinheitlichung braucht Regelprüfung nach GK-08.
7. **Handelskontext und Zustimmung** (C-06, X-08, P8/P9) sowie Performance (P13) und UI-Entscheidungen (P14), wie im Gegenreview beschrieben.
8. **`tools/p0`:** Der v4-Arm `s1_interpreter` lädt seit Etappe 1 nicht mehr. Er ist ein Forschungswerkzeug außerhalb der Testarchitektur. Laut Gegenreview ist er seit [`004374b8`](07_NACHTRAG_GK305.md) als historisch gekennzeichnet und wird nicht repariert.

## 8 · Abschluss und ST-Neuimporte

- **Abschlusscommit A0:** [`17460c01`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/17460c01). Der Produktcode entspricht `f6070062`; danach wurde nur die ST-Smoke-Prüfung angepasst. Engine, `package.json` und `manifest.json` sind `4.3.0-c.6.6.305`.
- **ST:** nur den Erweiterungsordner `avereth-engine/` vollständig ersetzen und **eine neue Kampagne beginnen**. Ältere Chats werden mit Begründung abgewiesen.
  - Erzählerkarte, die drei Presets und das Lorebook sind seit .302 unverändert; **kein Neuimport**.
  - `content/deltas.json` gehört zum Erweiterungsordner; das Extraktorvokabular ist byte-gleich zu .304.
- Verträge unverändert: Planner `plan-c2.0-book` (`cmd-2.0-trade-book`), Extractor `extract-6.3-atlas`, Deltas `delta-2.4-trade`, Narrator `4.3.0-c.6.6.295`. `CONTRACT_SINCE` ist jetzt `4.3.0-c.6.6.305`.

Bereit zur unabhängigen GPT-Gegenprüfung.

**Nachtrag:** Der Befund GK305-01 aus dem [GPT-Gegenreview](06_GPT_GEGENREVIEW_PHASE_1.md) ist in [`004374b8`](07_NACHTRAG_GK305.md) behoben: Revisions- und Restore-Hooks lassen eine abgewiesene Kampagne unberührt. Geprüft wurde gezielt, 10 Dateien 65/65. Der Stand A0 ist jetzt `004374b8`.
