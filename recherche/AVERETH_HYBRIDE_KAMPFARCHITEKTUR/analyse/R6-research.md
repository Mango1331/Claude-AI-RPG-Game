# R6 – Prior research, user tests and decisions relevant to combat architecture

Scope: read-only review of the documentation repo `/home/user/Claude-AI-RPG-Game` (main) plus a few spot checks in the
product checkout `/home/user/a0/avereth-engine` (A0 .302, `8a79798b`). No product/doc changes, no model calls.
Two archived analysis scripts from the .298 architecture review were re-run locally (pure Python over archived chats,
no network) to recover per-input-kind numbers: `extract_yield.py`, `slack_kind.py`. II-B per-input numbers were
computed from `testrun_10b/openrouter-20261216-ui-naturtest/auswertung/*.inputs.json`.

Legend: **[V]** verified in source text / data / code by me; **[R]** reported by a document (not re-derived);
**[I]** my inference.

Short paths used below:
- `U34` = `testrun_10b/user-20261216-071037-298/REVIEW.md`
- `IIB/` = `testrun_10b/openrouter-20261216-ui-naturtest/`
- `GA/` = `recherche/AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/`
- `KMA/` = `recherche/AVERETH_KONTEXT_MODELLARCHITEKTUR/`
- `KANON` = `02_DESIGN_KANON.md`
- `REG` = `ideenregister/register.json`

---

## 1. Binding decisions and constraints for any combat redesign

### 1.1 Canon (KANON) – binding
- **Engine owns combat mechanics** [V] KANON §5 l.203: "Initiative, Reichweite, Deckung, Kosten, Treffer, Schaden, Tod und
  Flucht gehören der Engine. Keine heimliche Zielumdeutung oder Ressourcenabgabe für abgelehnte Handlungen."
  Capitulation gives no kill/defeat XP; enemy strength follows place/population/rank, never PC level.
- **Architecture ENT-409/410** [V] KANON l.9–20: Engine = mechanics + protected outcomes (time, rolls, combat,
  resources, money, possessions, XP, progression, quest status); Narrator = details, scenes, encounters, NPC initiative;
  engine stores plausible narration as world memory. Abgrenzung l.20: "Keine neue allgemeine Mikrogeografie, **keine
  Verpflichtung zu neuen Modellrollen oder zusätzlichen regelmäßigen Aufrufen**." Fehlertoleranz l.17: occasional
  reswipe OK, recurring blockade chains not.
- **§2 roles** [V] KANON l.38–47: Extractor/Firewall "zulässige erzählte Weltfolgen strukturiert übernehmen, keine
  freiwilligen PC-Entscheidungen nachträglich erfinden oder Engineautorität übernehmen"; integrity: "kein
  autoritativer Spielzug auf defektem Fold, kein stiller Doppelstart oder Doppelbuchung."
- **§5 combat rules (all [VERBINDLICH])** [V] KANON l.201–238: one shared position line (ENT-463, P03), relative
  retreat limit (ENT-464), target choice by actual reach (K3), sprint = whole-turn two band steps (ENT-369–372/381/382),
  no First Strike except true ambush (R2-05, .277), "Auch ein in der Antwort zugesagter NPC-Angriff wartet auf seinen
  Platz in der Initiative", main+minor per turn (.208), flight = whole turn. Danger display: show known group/level
  risks, no hidden values, no solo/flight guarantee.
- **§9 UI decisions** [V] KANON l.325–356:
  - ENT-465: stage figures, list and keyboard drive **one** combat draft with shared preview/check/send; "Eine
    Eingabe darf höchstens eine Buchung auslösen"; no second independent combat control.
  - ENT-469: animate booked results already during narration; only booked & player-known results; must not delay
    booking or next input.
  - ENT-470: ST revisions (Edit, Swipe, Regenerate, Stop, Reload) preserved; **no parallel storage, no automatic
    follow-up booking**, no extra save/rewind system.
  - ENT-471: explicit guild choice may be booked locally (precedent for local, narration-free bookings); PULSE,
    initiative, interruptions, free text keep regular narration; REG text adds "Keine Modellfrage zur Wahl des
    Antwortwegs" (the local-vs-narrated decision must not be a model call) [V REG ENT-471].
  - ENT-475: animation may start on confirmed input; arrival/hit/reward need booking; **no extra game effect, provider
    request or minimum waiting time**; skip/disable must exist; revisions end stale sequences incl. sound.
  - F2 .273 system actions without narration/planner/extraction; BUT since .276 with an immediate threat in the scene
    these are **not** silent system actions – they go through narration or combat control (KANON l.351). [V]
- **§10 unwanted** [V] KANON l.366: no temperament/flight loops, no "unnötige LLM-Aufrufe", no architecture/balance
  rebuilds as side effect of small bugs, no autonomous voluntary PC actions. §1 l.28: no extra mandatory
  confirmations or artificial intermediate steps.
- **Every input is a real ST message with a record; swipe/regenerate re-narrate the same booked mechanics without
  new roll** [R] GA/README §2.1 table (step 1, `runtime.js:935`).

### 1.2 Register decisions relevant to combat/latency (REG `entscheidungen`, all `gueltig: gilt`) [V]
| ID | Content (abridged) | Relevance |
|---|---|---|
| ENT-260 | Extractor A/B only after separate budget; **"Kein X-Skip bei erzählten Zügen, keine Firewall-Abschwächung"** | If a round is narrated, X must run. Only narration-free rounds can drop X. |
| TECH-22 (entry) | leitplanke: "Firewall und Weltfolgen unverändert, kein Extractor-Skip für erzählte Züge, keine Modellzusammenlegung" | same |
| ENT-27 | Combat-Extractor-lite **via dialog/uppercase heuristic** rejected; experiment itself open (TECH-06) | no text heuristics to decide what to extract |
| TECH-06 (entry) | Extractor-Skip/Combat-X-lite/compact X: "nur als isoliertes Experiment mit identischen Weltresultaten"; bedingung "gemessener Nutzen"; leitplanke "keine Heuristik aus Narratortext"; "nur kontrollierter Versuch mit Nutzerzustimmung" | the formal frame for any X change |
| ENT-268 | historically rejected deltas must not be treated as useless; X cuts checked on current product | |
| ENT-326 | paid X A/B deferred | |
| ENT-51 | (User07) "Keine Mikrooptimierung für wenige Tokens; **Streaming ist keine Wartezeitlösung**" | tension with ENT-256/.302 streaming; still listed as valid |
| ENT-256 | Narrator streaming as personal setting; incomplete P/X JSON never books; safe next input only after full processing | now in presets (.302) |
| ENT-257/263 | cacheable route comparison only with budget; separate offline CPU from real host wait | |
| ENT-19 | "Gegner-Intent jeden Zug als Großumbau" rejected; only announce strong attacks (KAMPF-04) | telegraphing must stay selective |
| ENT-43 | rejected: free step, main→minor swap, action type from tags/LLM, AP pool/terrain system, percent win chances, guaranteed flight | |
| ENT-28 | global temperament machine / flight loops rejected | |
| ENT-371/372 | no melee binding/intercept/opportunity attacks for now; flight rule and flight malus unchanged | |
| ENT-437 | keep combat balance (E3 A); no lowering of enemy strength from LLM runs | |
| ENT-449 | NPC combat help via existing NPC decision call (structured, `party_decision`), no new permanent model process | pattern for structured NPC decisions |
| ENT-78 | contract-specific non-violent outcomes later; capitulation never kill XP; no negotiation extra roll | |
| ENT-222/253/300 | sapience, species, body plan, rank, hostility and combat profile separate; species card alone gives no negotiation right | deterministic "talkable foe" criterion must use sapience feature, not species |
| ENT-15 | "Hybrid B/C1 als Produktpfad" archived – note: this "hybrid" is an old architecture prototype, **not** hybrid combat | avoid confusion |
| ENT-24 | "Engine bucht zuerst … Ankunft vor Erzählung" rejected (arrival rule) | combat already books before narration; unaffected |
- Register entries (REG `eintraege`) [V]: KAMPF-02 Flucht/Verfolgung "kein neues Chase-Minispiel"; KAMPF-04 signature
  kit (telegraphed attacks, boss phases) proposed, "nur mit Enginewirkung", first one counterable signature type;
  KAMPF-07 negotiation extra roll deferred; KAMPF-22 stealth→ambush deferred; UI-24 typed actions deferred
  ("keine Typisierung sozialer Handlungen, keine Spielerwürfe per Knopf"); TECH-09 wait targets 20/30/40/<60 s
  (User07/User12, unverbindlich); TECH-01 spielerwunsch User23 "Durchschnitt unter einer Minute, keine
  Drei-Minuten-Spitzen"; TECH-15 model-free system actions, rest "X-Skip als Versuch".
- No register entry yet for "mechanischer/hybrider Kampfmodus" as such; it exists only as U34-07 / AP-13 / N3 / GG-11.

### 1.3 Architecture review .298 + final problem list
- **N3** [V] GA/README.md l.540: "Mechanischer oder hybrider Kampf ohne Erzählung für geschlossene HUD-Züge (U34-07)?" →
  Empfehlung "**Ja zum Experiment, aber zuerst ein kostenloses Offline-Replay der archivierten Kampfzüge**". Reason:
  "Die Engine hat das Muster schon: lokale Routine mit Panel. 16 von 54 HUD-Kampfzügen liefern keine Deltas, aber
  48–70 % liefern welche. **Blindes Überspringen verliert NPC-Absichten.**" Refs D-05, C2-F2, D-06.
- **N4** l.541: prepare next action during world sync allowed, sending stays blocked; no auto-send except a revalidated
  single case like `#assign`.
- **AP-13** [V] GA/ABSCHLIESSENDE_PROBLEMLISTE.md l.334–351: "Hybrid-Kampf als getrenntes Experiment", **P2 as
  experiment, not new standard**. Lösung: (1) free offline replay of HUD combat turns – which deltas would be missing?
  (2) opt-in: local animated solo turns vs speechless foes; narration for group, intelligent foes, capitulation,
  pursuit, special consequences; (3) costs, hits, XP, loot, knowledge, PULSE, memory, save and swipe preserved.
  Abnahme: "Replay der 54 HUD-Kampfzüge: keine verlorenen relevanten Deltas; Rückkehr zur Erzählung nach dem Kampf."
  Nutzerentscheidung: "Ja: N3, Standard erst nach Versuch". Depends on UI branch (duel staging, wide combat view) and AP-12.
- **AP-12** l.314–332: waiting = model time; streaming (N1), measuring click→first text / end→release / host save
  time, preparing during block (N4); reuse UI-branch combat pre-marking ("Kampf-Vormerkung … als gemeinsames Muster
  übernehmen, nicht neu bauen"); extractor route comparison only after measurement with own budget (N2).
- **AP-18** (P3) l.429: balance signals (easy mage, early warrior death, retreat/pursuit); "Keine pauschale XP-Kürzung,
  kein Bossbuff"; pursuit only with justified situation; depends on AP-13.
- **AP-33** (P3) l.444: combat code scattered (C2-F4/F5/F6) – "Bei AP-13 gemeinsam ordnen".
- **E-list (open user decisions)** l.629–655: **E7** "Hybrid-Kampf als Opt-in-Experiment, Standard erst danach (N3)" →
  "Experiment nach Offline-Replay"; **E3** pre-marking with revalidation, no auto-send (N4); **E6** streaming (N1 yes),
  X route comparison (N2 only after measurement); **E10** balance direction: enemy roles, pursuit, danger display
  (after F/E fixes); E13 no big trade rework; E14 role-play default, no more local entry points without need (N9/N10).
  Bundle order (l.614–626): "3 · Wartezeit und Kampf · AP-12, AP-13 · Nach Messung und Nutzerentscheidung".
- **"Bewusst nicht tun"** l.471–478: no autoplay queue / blind sending of pre-marked actions; no role fusion, router
  models, tool-calling rebuild, snapshot/caching rebuild; no global XP cut / boss buff from one sample.
- **GPT GG-11** [V] GA/GPT_GESAMTGEGENREVIEW.md l.40: "P2 separates Experiment, **kein sofortiger Standardskip**".
  Offline replay first; closed mechanical solo actions animated/local; narration for party, intelligent actors,
  capitulation, pursuit, real consequences; preserve costs, hits, XP/loot, knowledge, PULSE/memory, save/swipe, return
  to narration. "Narrativ/hybrid/mechanisch optional erproben; Nutzerentscheid vor neuem Standard." GG-10: streaming
  separately; "kein automatischer Providerwechsel".
- **P4 "do not do"** [V] GA/README.md §7 l.471–485: no N+X fusion / JSON appendix by narrator / ST tool calling (.203
  worse); no router model or deterministic pre-classification of free text (H-07); no prompt-caching rebuild; no
  snapshots; no engine perf work (0.045 % of turn time).

### 1.4 Constraints from provider / platform
- **Featherless chat plan: 4 units; GLM-5.3-Flash costs 4 → all role calls run strictly sequentially** [V]
  KMA/03_MODELLE_UND_PROVIDER.md l.7; l.38 "2-Einheiten-Modelle bringen keine Parallelität". [I] Any design that
  narrates in the background while the next mechanical round proceeds, or overlaps N of round k with X of round k−1,
  will serialize on the user's personal provider.
- Featherless ToS exclude automated benchmarks → no automated calls on the user's Featherless access [V] KMA/03 l.7.
- 32K context on Featherless chat plan; X prompt ≈ 11.7K tokens [V] KMA/07 l.232.
- GLM-5.3(-Flash) chat template only knows `low`/`high`; any other/missing value = max reasoning [V] KMA/README l.62.
- `stream_openai: true` in all three narrator presets on .302 [V] `presets/Avereth Narrator*.json:18`. Only the
  narrator streams; planner, extractor, board, forge, party stay non-streamed [V] KMA/07 l.187. "Die Freigabe zum
  nächsten Zug kommt weiterhin erst nach der Extraktion" [V] KMA/07 l.196.
- Send block during world sync [V] `src/action_status.js:7` (`worldRunning` → blocked). Extraction skipped only for
  empty replies [V] `src/v4/runtime.js:1223`; comment "The next-turn barrier still waits for the commit" `:1229`;
  special negotiation extraction branch `:1243–1245` (`negotiationExtraction`); `runExtraction` `:1339` (has
  `compactOutput` flag); local routine panels `:608` (`panelUnlessOpen:!!routine`) and `:630`
  (`localTradePanel`/`localGuildPanel`) – same line numbers as cited for .298, still valid on .302.

---

## 2. Measured numbers

### 2.1 Natural personal play (Featherless, GLM-5.3-Flash low, non-streamed) – the reference for "feel"
GA declares personal runs the yardstick, runner numbers only for rare error patterns [V] GA/README l.43,
GA/MESSUNGEN l.13–20.
- Narrated turn model time **median 45.2 s** (N 23.9 s p90 38.5; X 16.6 s p90 37.0; P 5.8 s p90 17.2) [R]
  GA/MESSUNGEN l.25. Engine CPU 17 ms = 0.045 % [R] l.26. First visible text 26.6 s median, p90 70.3 s, no
  streaming [R] l.30. 1.84 calls/turn, planner only in 92/367 turns [R] l.27–28.
- **X latency ≈ output length**: 55 ms per completion token, r(completion)=0.74, r(prompt)=0.15; 0 deltas 7.1 s,
  1–2 deltas 13.7 s, 3–5 21.4 s, ≥6 27.2 s [R] GA/MESSUNGEN l.36, l.100. N ≈ 434 tokens × 55 ms ≈ 24 s [R] KMA/04 §4.
- **HUD combat turns (D-05)**: 8 dedup. archive runs (.270–.288), 80 HUD combat turns: 32 without accepted world
  event, 70 rejected deltas, **X median 12.9 s, N 24.3 s**; mid-fight 21/40 without accepted event (yield there:
  fact.asserted 9, memory.recorded 7, combat.intent 6, scene.position 5, thread.set 5); fight-ending 11/40 without
  (quest.ready 9, object.marked 15, entity.updated 14); rejections world_rule 43, quest_count 5, time_authority 4,
  dungeon_way 4, thread_change 4. Free text for comparison: 108 turns, X 19.3 s [R] GA/befunde/D.md l.181–220,
  GA/MESSUNGEN l.200.
- **Re-run of `extract_yield.py`** (9 personal campaigns .283–.290) [V, re-run]: 288 extractions applied; by input
  kind: planner 91, hud:go 78, **hud:attack 54 (16 with 0 deltas; 42 with / 12 without non-`extract.applied`
  events)**, quest.accept 17, quest.turn_in 15, trade.accept 10, hud:move 7, hud:phase 7, trade.ask 5, hud:flee 2.
  → HUD combat kinds (attack+move+phase+flee) = 70/288 ≈ **24 % of narrated turns**.
- **Re-run of `slack_kind.py`** [V, re-run]: combat transitions n=63, gap narration-end→next send **median 65.2 s**
  (free text 109 s, go 120 s), X median 12.9 s, slack 47 s, only 4/63 within 10 s of release. → combat is the
  fastest-paced activity; the block is felt more there, but still rarely hit (6 % overall, 17/280) [R] GA/MESSUNGEN l.33.
- **C2-F2**: 35 unique combat answers (.205–.288): all extracted; X median 15.8 s, p90 33.4 s, sum 674 s;
  mechanically relevant 4/35, soft facts only 14/35, nothing 17/35; 34/39 position deltas rejected (`delta.js:523`)
  [R] GA/befunde/C2.md l.58–71. 32/35 via HUD without planner [R] GA/MESSUNGEN l.166.
- Combat narrator context: median 2,120 tokens engine context vs 1,860 story; combat block median 133 tokens [R]
  GA/MESSUNGEN l.161. X request in combat ≈46–48 KB chars, system 38,199 constant, still contains GEAR MARKET, KNOWN
  CONTRACTS, THREADS, OBJECTS, QUEST OUTCOME CHECK [R] l.163.
- Call purposes over 21 test files: plan 235, extract 980, board 36, plan_repair 8, extract_repair 52,
  party_decision 6, forge 2 [R] l.164. encounter.started 54 / ended 50 [R] l.165.
- **User34 (.298, personal, Featherless)** [R] U34 §4 U34-07 l.52, §5 l.60: 39 inputs, 79 messages, 640 events;
  **10 combat inputs = 10 N/X pairs: N 298.228 s + X 153.515 s = 451.743 s** (≈45 s model time per combat input;
  avg N 29.8 s, X 15.4 s). Whole run: 24 N/X pairs, N total 739.295 s median 28.8 s max 60.7; X total 437.506 s
  median 16.8 s max 40.0; planner 3 calls 25.5 s. [I] Combat = 10/39 inputs (26 %), 10/24 N/X pairs (42 %),
  451.7/1176.8 s = **38 % of N+X model time**. 6 victories, 11 kills, only one hit taken (10 HP).
- User33 (.290) [R] `testrun_10b/user-20261215-024428-290/REVIEW.md` §3: N median 24.95 s (max 95), X 17.98 s;
  waiting time declared "neue Priorität des Nutzers" (U33-02). User32 (.290) [R] same folder pattern
  `user-20261214-180151-290/REVIEW.md` l.30: N median 27.0 s, X 13.6 s.

### 2.2 OpenRouter natural test II-B (.298, wafer/us, GLM-5.3-Flash low, Codex as player) – runner, not feel
- Totals [V] IIB/KOSTEN.json: 255 billed calls 0.157650 USD (key delta 0.158343); 3,362,304 input / 97,953 output
  tokens (1,589,632 cached, 34,398 reasoning). All calls median 4.13 s, p95 16.9 s, max 50.6 s.
  - narrator 106 calls, 0.069364 USD (≈0.00065/call), median 4.92 s p95 23.1 s, context median 13,563 tok.
  - extract 106 calls, 0.061405 USD (≈0.00058/call), median 3.47 s p95 11.3 s, context median 12,259 tok.
  - plan 41 calls, 0.026839 USD, median 1.70 s, context 15,494 tok.
  - party_decision 1 call, 0.000018 USD, 263 in / 39 out tok, 1.64 s; forge 1 call 0.000025 USD, 344 in, 0.5 s.
  - rates (USD/M tokens): prompt 0.042, cached 0.041, output 0.184.
- **Combat share in II-B (my computation from `auswertung/{ivo,mara,linn}.inputs.json`)** [V]: inputs containing
  encounter.started/updated/ended via HUD = **17 of 146 inputs (11.6 %)**, every one with exactly N+X, no planner.
  N median 4.55 s (mean 6.7, max 23.7), X median 2.05 s (mean 4.0, max 30.6); N output median 399 tok (input
  12,984); X output median 81 tok (input 11,620). Combat cost 0.01929 USD = **12.3 %** of cost (≈0.00113 USD per
  combat input); combat model time 181 s = 12.5 %. Runner wall time per combat input median 28.6 s (runner overhead
  incl. stability waits, save read, projection – not client latency). Many fights are 1–2 inputs (Ivo: 8 encounters
  in 13 combat inputs; Linn one-shot; Mara 3 inputs to death).
- Runner overhead dominates: Ivo's final send step with model median 29.9 s vs local 10.55 s; pure navigation step
  median grew 2.28 → 12.06 s; "Die langen Wartezeiten unterbrechen den Spielfluss im Versuch spürbar." "Vor einer
  Produktoptimierung die Zeit von Klick bis sichtbarer Antwort separat messen." [R] IIB/ABSCHLUSSBERICHT §Kosten l.69.
- Codex's time split (GPT summary): ≈127 min recorded play, ≈25 min model calls, 32 min player, 70 min runner/host
  [R] GA/GPT_GESAMTGEGENREVIEW l.19.

### 2.3 Model-architecture research (KMA) – OpenRouter replays of original requests
- Narrator reference `low`: prompt 13,739, output 434 (reasoning 56), first text 1.1 s, total 4.5 s, 0.00063 USD
  [V] KMA/04 §2. `high` +235 tok ≈ +13 s on Featherless → rejected.
- Extractor reference: output median 337 tok (128 reasoning), 2.7 s on OpenRouter; Featherless ≈ 16.6 s [V] KMA/04 §3–4.
  "Keine der geprüften Varianten verkürzt diese Phase verlässlich" – only N4 (prepare during block) helps; streaming
  does not change X/booking/send block [V] KMA/04 l.86–90.
- Streaming projection: first text ≈4–6 s without planner, ≈10–12 s with planner (not measured) [V] KMA/07 l.195.
- Error classes of narration (all variants incl. originals) [V] KMA/05 l.75–92: invented purchases/hits ≈38 ("Three or
  more stabs where engine books exactly two hits"), positions/movement vs engine ≈17 ("Imps fliehen, obwohl die Engine
  sie im Nahkampf hält"), engine terms in prose ≈17 ("still out at MEDIUM"), anticipated checks ≈16. → recommends
  clearer engine-block presentation over new word-list validators.
- Research cost total 0.964 USD [V] KMA/README l.49.

### 2.4 Older single-turn numbers
- .213 surrender sequence #22–28: 69,196 input / 2,825 output tokens; narrator request of the original combat round
  52,259 chars (engine block 6,764) [R] `recherche/AVERETH_214_SURRENDER_COMBAT_NEGOTIATION.md` l.58–60.
- .207 planner #41 for mixed HUD+text combat input: 13,522 in / 80 out, 45.557 s; board call 50.782 s [R]
  `recherche/ABNAHME_208_TAGESBOARD_UND_KAMPFAKTIONEN.md` l.9, l.40. ".208: Die Weltverarbeitung nach einem
  erfolgreichen eigenen Zug benötigt weiterhin Narrator und Extractor" (l.40).
- Combat simulation: 218 fights 0.46 s, ≈0.6 ms per fight; 13 % draws are a tool artifact (C2-F7) [R] GA/MESSUNGEN
  l.154–156.

---

## 3. What users said about combat feel

- **U34-05** (Mage easy) [V] U34 l.42–44: only one booked hit (10 HP); dungeon cleared via ambush ×1.5, INT focus,
  ranged initiative; MP, not HP, limited. "Keine pauschale XP-Kürzung oder Bossbuff allein aus dieser Probe".
- **U34-06** (retreat before active fight) [V] l.46–48: user wants believable pursuit; distinguish unnoticed /
  suspicious / aware vs actual threat; "kein Zwangskampf nur wegen Sichtkontakt"; "Keine Änderung jetzt".
- **U34-07** (mechanical combat mode) [V] l.50–52: user proposes solo hunts vs speechless creatures **without
  narrator**, and an optional fully mechanical mode for play/test; narrative exception for party, intelligent actors,
  capitulation, flight/pursuit, real interactions/consequences. "Große Leistungschance, nicht automatisch komplette
  Einsparung: mechanische Fakten, Kampfintention/telegraphierte Züge, Wissen, Loot, XP, PULSE-Folgen, Memory, spätere
  Narration aus gebuchten Records erhalten; keine neue Modellfreigabe. Nur geschlossen mechanische HUD-Züge im Opt-in
  lokal … Versuch gegen Testbias und Rückkehr zur Erzählung. Im Kampf bleibt PULSE derzeit pausiert; Verstärkungen …
  nur separate spätere Idee, begrenzte angekündigte auf konkreten Ort/Fraktion gestützte Verstärkung, kein zufälliger
  Eskalationsautomatismus."
- **U34-08** (animation/space) [V] l.54–56: short duels too abrupt; 4–5 figure fights pleasant; wants to prepare next
  action during the final world sync; "Nicht Schlafzeit künstlich verlängern; Animation an nachgewiesene Ereignisse
  binden"; combat area full stage width, compact char data under initiative.
- **Teil II S2/S5/S6** [V] l.98–138: richer duel staging instead of slowing down; **S5 three variants** Narrativ /
  Hybrid ("Routinemäßige mechanische Kämpfe animiert; besondere Situationen erzählerisch") / Mechanisch ("optional auch
  für Spieltests"); GPT prefers hybrid as possible later default, but variants to be tried first: "Zehn gewöhnliche
  Slimes müssen nicht zehn ähnlich ausführliche Niederlagenbeschreibungen erhalten. Bei einem bekannten Rivalen, einem
  gemeinsam kämpfenden NPC, Kapitulation, Verhandlungen oder besonderen Ereignissen ist erzählerische Reaktion
  hingegen wertvoll." S6: keep progression fantasy (one-shotting former threats OK), challenge from varied encounters
  (roles, ranged threats, announced abilities, situations where retreat makes sense); pursuit/reinforcements later.
  S8 priority list ranks "Mechanischer/Hybrid-Kampfmodus" #3 "Sehr hoch". "Kein Implementierungsauftrag".
- **User33 (.290)** [V] `user-20261215-024428-290/REVIEW.md` §3–4: waiting time is the new user priority; wants
  transitions during travel/world sync/trade; U33-03 unnatural transitions scene→targeting→normal→animation; U33-05
  Arcane Wave looks like three projectiles; U33-06 "Animiert ist Mindeststandard; bisheriges 1× schon schnell"; prefers
  calmer tempo; "Nicht rein künstlich Wartezeiten hinzufügen."
- **User32 (.290)** [R] `user-20261214-180151-290/REVIEW.md` l.20: U32-06 no visible combat animation, wolf gone too
  fast (encounter started and ended in the same turn).
- **II-B Mara** [V] IIB/ABSCHLUSSBERICHT l.53: faster enemies hit six times over two rounds before her next decision;
  "Die Aufregung kippt in Hilflosigkeit. Ein guter Todesfall für Tests, ein harter Einstieg für Spieler." Ivo: one
  spell ends the long Warden build-up (positive narrative arc with companion).
- Older wishes: TECH-09 wait targets 20/30/40/<60 s (User07, User12); User23 "Durchschnitt unter einer Minute, keine
  Drei-Minuten-Spitzen" (TECH-01) [V REG]. ENT-51 User07: streaming is no wait-time solution [V REG].

---

## 4. What was explicitly rejected earlier, and why

| Rejected | Where | Why |
|---|---|---|
| **Blind X-skip mid-fight (D-05 variant B, C2-F2 variant B)** | GA/befunde/D.md l.205 "Variante B ist wegen der in 48 % der Fälle vorhandenen Einträge (Erinnerung, Fakten, Position) nicht ohne Beleg zulässig"; Prüfhinweis "B bleibt ohne Beleg unzulässig"; C2-F2 "Variante B nur nach einer Nutzerentscheidung, weil sie verändert, wie NPCs im Kampf eigenständig auf die Erzählung reagieren"; N3 "Blindes Überspringen verliert NPC-Absichten" | X yields combat.intent, memory, facts, threads, positions; at fight end quest.ready/object.marked/entity.updated |
| X-skip for narrated turns generally | ENT-260, TECH-22 | firewall/world consequences must stay |
| Combat X-lite via dialog/uppercase heuristics | ENT-27, TECH-06 leitplanke | language heuristics on narrator text |
| Combat-specific X system-prompt cut (C2-F2 A) | C2-F2 Prüfhinweis | X latency depends on output length, not prompt; second X mode = complexity for unproven gain; "Ansetzen müsste man an der Ausgabelänge" |
| X `compact` output mode | KMA/02 §4 "gemessen, verwerfen" | median 325 vs 337 tokens – no shorter output |
| Smaller/faster X models (GLM-4.7-Flash, gpt-oss-20b, Qwen3-30B, Mistral-Small) | KMA/07 §5.4 | blind grades 2.2–3.2 vs 4.4; state-damaging bookings, loops, token-limit aborts |
| `minimal`/`medium` reasoning, narrator `high` | KMA/README table | = max reasoning on Featherless; `high` +13 s |
| Narrator emits structured appendix / N+X fusion / ST tool-calling (C2-F2 C, D-05 C) | GA/README P4; TECH-11; A-07/H-04 | .203 measurably worse; separation narration/bookkeeping |
| Router model / deterministic free-text pre-classification | GA/README P4 (H-07) | little saving, risk for player agency |
| Delivery table (D-06 A) as new layer | D-06 Prüfhinweis | new abstraction w/o defect; but "Quittung plus optionaler Knopf 'Szene erzählen'" flagged as separate user product question |
| Surrender via deterministic morale/HP (C2-F3 C); harder heuristics (A) | C2-F3 | target picture is B (structured `party_decision`-like NPC decision before narration, +1 call per offer) **only when surrender is touched again**; decision 215 (no extra call) stays valid until user re-confirms/revises |
| Enemy intent every turn as big rebuild | ENT-19 | only announce strong attacks (KAMPF-04) |
| AP pool/terrain, percent win chances, guaranteed flight, free step | ENT-43 | Kanon §5 |
| Temperament AI / flight loops | ENT-28, Kanon §10, C2-F1 (dead code `combat.js:1101,1145–1192`) | |
| Global XP cut / boss buff from one sample | AP-18, U34-05 | small sample |
| Autoplay queue / blind send of pre-marked actions | AP-03/AP-12, N4 | revision safety |
| Artificially longer waits/animations | U34-08, S2, ENT-475, U33-06 | "Eine gute Regie ersetzt künstliche Verlängerung" |
| Shortened narrator contract (situative) / history 2 or 6 | KMA/README | more engine violations / no gain |

---

## 5. Prior art inside the product that a redesign can reuse (per docs; code spot-checked)

- **Local panel pattern**: `executeMappedTurn` with `panelUnlessOpen:!!routine` (`runtime.js:608`) and
  `localGuildPanel`/`localTradePanel` (`:630`): local booking + panel, regular narration if PULSE open (ENT-471). [V code]
- **Negotiation special extraction**: `extractionRequest` returns a purpose-built `negotiationExtraction` request when
  `state.encounter.negotiation.stage==='offered'` (`runtime.js:1243–1245`) – precedent for a situation-specific X
  schema [V code]. .214: "Der kompakte Extractor für die erste NPC-Entscheidung erklärt den größten Unterschied"
  (−57,572 chars vs old two turns) [R].
- **Structured NPC decision**: `HELP_DECISION` in `src/v4/fight_help.js:68` (accept/decline/condition JSON) via
  `party_decision`; ≈263 input / 39 output tokens, 1.6 s on OpenRouter [V code + KOSTEN].
- **P03 stage interface** `src/ui/model/combat_view.js`: `combatView` (l.27), `preview` (l.76), `resultView` (l.109);
  "Ohne Beleg keine Animation"; timeline keys from revision+encounter+seq play once; stale drafts/animations discarded
  on swipe/edit/regenerate/load [V code exports; R semantics from P03 Umsetzung AP4].
- **Combat pre-marking ("Vormerken")** during world sync, merged with the living-stage branch into .301: marks skill and
  target, no sendable command, revalidated after sync, "Als Entwurf prüfen" hands to composer; no movement chains,
  no items, no automatic follow-up [V] `recherche/AVERETH_LEBENDIGE_SPIELBUEHNE/README.md` l.62,
  `INTEGRATION_301.md`; "Die Vormerkung im Weltabgleich verdient eine eigene Probe in einer realen
  SillyTavern-Sitzung" (l.9).
- **Surrender/negotiation** (.214/.215): HUD action for sapient hostile NPCs only (monsters lack it); narrator decides
  in prose, X reads short schema, engine checks offer ID, speaker binding, participants, material, verbatim evidence;
  natural usage in personal tests: **0** (C2-F3) [V].
- **Main+minor HUD combat without planner** (.208); planner only when typed text is action-relevant [V ABNAHME_208 l.19].
- Swipe/regenerate re-narrate booked mechanics w/o new roll (`runtime.js:935`) [R].

---

## 6. Inferences relevant to A/B/C (clearly my reading, not documented decisions)

1. [I] The binding rule set does **not** forbid narration-free combat rounds: ENT-260/TECH-22 forbid skipping X on
   *narrated* turns; a round without narrator prose has nothing to extract (like empty replies, `runtime.js:1223`,
   or local guild panels). The open requirement (AP-13/GG-11/N3) is evidence that nothing relevant is lost – the
   offline replay of the 54 (personal) / 80 (D-05) HUD combat turns.
2. [I] What X currently contributes mid-fight (combat.intent, memory, fact, thread, position, aware) is largely
   narrator-invented NPC flavour; in a mechanical round the engine would have to produce the equivalent
   deterministically (intent/telegraph from engine state, memory from booked events) or accept their absence – this is
   exactly the "verändert, wie NPCs im Kampf eigenständig reagieren" user decision (C2-F2).
3. [I] Fight-ending turns carry most hard consequences via X (quest.ready 9/40, object.marked 15/40, entity.updated
   14/40). A hybrid that narrates (and extracts) once at fight end – a "summary narration" over booked records – keeps
   the world-visibility requirement and drops N+X for intermediate rounds. Not yet proposed in this exact form in the
   docs (closest: D-05/C2-F2 variant B "am Kampfende folgt eine Sammelextraktion", rejected only *without evidence*).
4. [I] Since N time ≈ output tokens × 55 ms on Featherless, a deliberately short combat narration (e.g. 80–120 tokens)
   would cut N from ≈24 s to ≈5–7 s; D-06 noted this was "ungemessen". X at 0 deltas is still ≈7 s.
5. [I] Sequential Featherless (4/4 units) means background narration cannot overlap with the next player action's
   calls; a design relying on parallel calls will not deliver its latency win for this user.
6. [I] Combat share is large in personal play (≈24–26 % of narrated turns; 38 % of N+X time in User34) but small in
   the II-B runner (11.6 % of inputs, 12 % of cost) – Codex played more social/quest content. Personal data should
   drive the decision (GA weighting rule).
7. [I] With OpenRouter prices, combat N+X costs ≈0.0011 USD per input – cost is irrelevant; the decision is about
   latency and feel (KMA/05 §4 reaches the same conclusion for roles in general).
8. [I] Deterministic criterion needed for "when to narrate" (ENT-471: no model call to choose the answer path; H-07: no
   free-text pre-classifier). Existing engine facts that could serve: sapience feature (negotiation eligibility, .214),
   party/companion presence, open PULSE window, negotiation/flee/pursuit states, boss/guardian/elite profile type,
   free text vs pure HUD selection.

---

## 7. Open user decisions (as documented)
- **E7 / N3**: hybrid/mechanical combat as opt-in experiment; default only after the trial; prerequisite free offline
  replay (GA/ABSCHLIESSENDE_PROBLEMLISTE l.639).
- **E3 / N4**: revalidated pre-marking (combat "Vormerken", `#assign`) vs visible block only (l.635).
- **E6 / N1 / N2**: streaming – now in presets (.302) but the personal test S-1/S-2 is pending (KMA/07 §6.1); X route
  comparison only after measurement with its own budget.
- **E10**: balance direction – enemy roles, pursuit, danger display (AP-18); U34-06 pursuit "Keine Änderung jetzt".
- C2-F3: re-confirm or revise decision 215 (no extra model call for surrender) if surrender is reworked to a structured
  NPC decision.
- KAMPF-07 negotiation extra roll (deferred); KAMPF-04 first counterable signature/telegraph type (proposed);
  reinforcements (U34-07 "separate spätere Idee").
- TECH-06 condition: user consent for a controlled X experiment with identical world results.
- Unresolved tension: ENT-51 (User07, "Streaming ist keine Wartezeitlösung") is still `gilt` while ENT-256/.302 adopted
  streaming.
- U34 Teil II: "Spielgefühl II" creative round incl. hybrid combat as a possible follow-up, "Kein
  Implementierungsauftrag aus diesem Dokument" (l.160).
