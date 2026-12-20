# GD1 · Linse „simulation“ – Spiel billig und deterministisch durchspielen

Stand 20.12.2026 · Produkt A0 .324 (`4.3.0-c.6.6.324`, HEAD `c3c9b121`) · Labor `origin/experiment/adventure-simulation-lab` (.314, `9762b0ab`) per `git archive` nach `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/simulation/lab/` entpackt · keine Produktänderung, keine Modellaufrufe. Alle Skripte und Rohdaten liegen unter `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/simulation/`.

**Kurzurteil.** Avereth hat mehr und bessere Simulationswerkzeuge als die meisten Indie-RPGs: echte Engine-Aufrufe, gepaarte Seeds, Content-Varianten im Speicher, Laufbahnen in Sekunden. Für **Spielspaß-Experimente** sind sie aber falsch kalibriert: Sie messen Überleben, Tage, Gold und Eingaben, nicht **Entscheidungsgewicht, Spannung, Vielfalt und Risiko-Lohn**. Der A0-Harness (`npm run sim:combat`) ist zudem teilweise defekt (12,9 % der Baseline-Kämpfe enden mit einem Harness-Fehler) und testet per Voreinstellung den schwächsten Build. Das Labor läuft nach einem Hash-Abgleich auch auf .324 (Proben unten), hängt aber an .314-Spielerpolitiken. Empfehlung: ein dreistufiger **Spaß-Prüfstand** (Kampfzelle · Laufbahn · Sitzung) mit sechs zusätzlichen Kennzahlen, die alle aus vorhandenen Daten berechenbar sind (§8, C1).

---

## 1 · Wie es wirklich funktioniert

### 1.1 Die vorhandenen Simulatoren

| Werkzeug | Ort | Was es rechnet | Engine-Treue | Tempo (gemessen) |
|---|---|---|---|---|
| **Kampf-Harness 10B** | A0 `tools/sim/combat.mjs` (85 Z.), `baseline.json` (218 Szenarien), `npm run sim:combat` | Einzelkampf PC gegen Anker-Monster oder Klassen-Duell; Sieg/Niederlage/Remis/Flucht, Runden, Schaden, Ressourcen, Skill-Zählung | echte Funktionen (`startCampaign`, `selectClass/selectSkills`, `awardXp`, `assignStat`, `scaleCreature`, `initEncounter`, `runCombat`), aber **Kernpfad** ohne `playerTurn`/HUD; Level 1–29 (`combat.mjs:21`) | 21.800 Kämpfe in 21 s (~1 ms/Kampf) |
| **Balance-Matrix** | A0 `tools/sim/balance/engine.mjs`, `run.mjs`, `followup.mjs` | wie oben plus Ausrüstungsqualität/-rang, Proficiency, NPC-Abenteurer (`materialise`), Bogen, Taktik `max` über `damagePreview`; **Vorher/Nachher zweier Checkouts** (`run.mjs --engine … --before …`, `run.mjs:12-13`) | wie oben | 30 Kämpfe je Zelle in ms |
| **Adventure Simulation Lab** | Branch `experiment/adventure-simulation-lab`, `tools/sim/cli.mjs` + `core/ tactics/ travel/ econ/ progression/ adventure/` (≈8.400 Z.) | Gilde (Registrierung, Tagesbrett, Annahme, Abgabe, Beförderung), Einkauf/Verkauf über den HUD-Handelsweg, Reise mit PULSE II, Kampf über `playerTurn`, Rast, Entwicklung (`withGrowth`-Kette), Tod mit Rücksprung oder Ende; Journal mit Invarianten | Produktwege, Laboranteile markiert (Händlerbesetzung, Laborbrett, Jagdgruppengröße 1–3, Flucht-/Kaufheuristik); Kreuzprobe Kern- vs. Spielzugpfad 25/25 (`09_ABSCHLUSSBERICHT`) | 336 Laufbahnen L1→15 in 40–46 s (4 Kerne) |
| **Frontier / Frontier II** | Branch `experiment/gesamtbalancing-fe-codex`, `tools/sim/fe`, `tools/sim/f2` (+ Python-Auswerter) | Laborregeln als Kandidat, später als .315 ins Produkt übernommen (ENT-520) | Labor + 396 Falltypen gegen das aktivierte Produkt verglichen (`FRONTIER_II/README.md`) | 223.094 Jobs in 1 h 43 min |
| **Host-Pfad-Kette** | A0 `tests/v4/chain_lib.js`, `patch8_lib.js`, `harness.js` (`Chat4`) | eine Kampagne durch `prepareGenerationAsync` mit geskriptetem Planner-JSON und geskripteten Extractor-Zeilen; prüft Modellaufrufe je Schritt, Fold, Save/Reload, Goldbuchungen | **vollständiger Produktpfad** inkl. Planner-/Extractor-Vertrag (Mock) | eine Sitzung mit 14 Eingaben in 0,6 s |
| Live-Kampagne | `npm run campaign`, `tools/st_live/live/*` | echte Modelle in SillyTavern | echt, aber bezahlt und nicht deterministisch | außerhalb dieser Linse |

### 1.2 Was die Werkzeuge wirklich messen

- **combat.mjs:** `summary.csv` mit `pc_wins, opponent_wins, draws, escapes, mean_rounds, errors`; `results.jsonl` je Kampf mit HP-Schaden je Akteur, Restressourcen, Skill-Zählung. Politik: erste ausführbare Fähigkeit in fester Reihenfolge (`choose`, `combat.mjs:49-59`); vier Taktiken `basic/skill/defensive/resource`. **Keine** Belohnung, Beute, Progression, Rast.
- **Labor:** je Laufbahn `days, minutes, idle_minutes, inputs, inputs_by{trade,equip,fight,travel,rest,contract,site,field,reload}, deaths, reloads, lost_inputs, gold, gear_gold, contract_log[{pay,xp,window,pc_level…}], encounters[Gegner, Anzahl, Levelabstand, Ausgang], by_source{guild,lab}, at_e`; Bericht mit Median/p25–p75, gepaarten Differenzen und McNemar. „Eingaben“ sind eine Laborzählung modellierter Spielerhandlungen, keine echte Spielzeit.
- **Fehlende Spaßgrößen überall:** Kein Werkzeug misst, ob eine Entscheidung den Ausgang verändert, wie knapp ein Sieg war (außer Rest-HP), wie viele Optionen dem Spieler offenstanden oder ob Risiko belohnt wird. Frontier II sagt es selbst: „Menschliches Spieltempo und Freude sind offen“ (`FRONTIER_II/README.md`, „Was gerechnet wurde“).

### 1.3 Bedienung (geprüft)

```bash
# A0, Produktbaum (nur lesen)
cd /home/user/Claude-AI-RPG-Game/avereth-engine
npm run sim:combat -- --smoke --out <dir>                              # 4 Kämpfe, 0,27 s
node tools/sim/combat.mjs --seed 100 --runs 100 --out <dir>             # 218 × 100, 21 s
# Labor, entpackt (nie git worktree)
git -C /home/user/Claude-AI-RPG-Game archive origin/experiment/adventure-simulation-lab avereth-engine | tar -x -C <scratch>
cd <scratch>/avereth-engine && node tools/sim/cli.mjs run tools/sim/configs/e9_pulse.json --workers auto --out <dir>
```

Labor auf .324: `src/` und `content/` von A0 neben die Labor-`tools/sim` kopieren; der Reiseadapter verweigert dann bewusst den Start (`travel/atlas.mjs:13-15`, Hash von `routes.js`). Für die Probe habe ich den Hash **nur in der Scratch-Kopie** ersetzt; der Diff .314→.324 in `routes.js` ist additiv (Weg `local`, `chartedAncestor`, `nearby`), die drei Anker des Adapters bestehen. Das ist ein Proben-Port, keine geprüfte Portierung.

---

## 2 · Entscheidungen des Spielers – was die Simulation darüber verrät

### 2.1 Kampf: wenige Entscheidungen, viele davon ohne Gewicht

Probe P9 (`depth/depth.mjs`): An jedem eigenen Zug werden alle legalen Kandidaten auf privaten Kopien mit vier **frischen** Würfelströmen ausgespielt (keine Hellsicht) und mit den vier festen Politiken verglichen. 3 Klassen × L5/L10 × 5 Gegnerlagen × 60 Seeds, Start SHORT, AoE-Kit, Favored-Werte.

| Befund | Zahl |
|---|---|
| Eigene Entscheidungen pro Kampf | **1,0 bis 3,3** (Median ≈ 2,8) |
| Optionen je Entscheidung | 3 (Einzelgegner) bis 9 (drei Gegner) |
| Einzelgegner gleichen Levels (Wolf, Geist): Gewinn durch beste Wahl gegenüber bester fester Politik | **≈ 0** (−2,6 bis 0 HP-Punkte, Rauschen); alle Politiken gewinnen 100 % |
| Anteil Entscheidungen mit ≥ 20 HP-%-Unterschied zwischen bester und schlechtester Option | Warrior gegen Einzelgegner 0–6 %; Mage/Rogue L10 gegen Einzelgegner 29–61 %, aber die Standardpolitik trifft die richtige Wahl schon (offensichtliche Entscheidung); 80–100 % nur in Kämpfen am Kipppunkt |
| Lookahead weicht von der Standardpolitik ab, ohne Ergebnisunterschied | 42–90 % der Züge bei Warrior/Rogue gegen Wolf oder Geist ×1 → **Scheinentscheidungen** |
| Versteckte Tiefe | Mage L5 gegen 2 Eber: feste Politiken 15 % Sieg, Lookahead **93 %**; Mage L5 gegen 2 Geister: 32 % → **100 %** |

Lesart: Für Krieger und Schurke ist „immer den Klassenangriff“ fast optimal. Nur der Magier hat eine echte, aber unsichtbare Lösung in Gruppenkämpfen. Typisch ist ein Kipppunkt: Entweder gewinnen alle Politiken, oder alle verlieren (Mage L5 gegen 3 Goblins: 9 Optionen, 0 % für alle).

### 2.2 Build: die stärkste Entscheidung ist eine Falle

Probe P12 (`curve/build2x2.mjs`), 2 gleichstufige Eber, 30 Seeds je Zelle:

| Klasse, Level | Favored-Werte (wie in der Klassenwahl angezeigt) | ausgewogen (+VIT) | alles in Hauptwert |
|---|---|---|---|
| Mage L10, Flame Lance + Arcane Wave | **1/30** | 30/30 | 30/30 |
| Mage L20, gleiches Kit | **0/30** | 30/30 | 30/30 |
| Rogue L20, Fan of Blades + Evasive Step | **0/30** | 30/30 | 30/30 |
| Warrior L20, Cleave + Guard | 30/30 | 30/30 | 0/30 |

Die Klassenwahl zeigt „Favored Stats INT / WIL“ bzw. „AGI / PER“ (`src/commands.js:117`, `:261`); `favored_growth_per_level` ist 0 (`content/rules.json`, `progression`), Favored bringt nur +1 beim Start (`src/npcgen.js:181`, `src/state.js:178`). Wer der Anzeige folgt, baut für Mage und Rogue den **schwächsten** Build. Der A0-Harness benutzt genau diesen Build als Voreinstellung (`combat.mjs:26`).

### 2.3 Brett und Risiko: die echte Lebensentscheidung fällt am Aushang

Labor auf .324 (P6, `e7_rise`, 336 Laufbahnen): Tode häufen sich bei Jagden **4 bis 8 Level über dem Spieler**: Geist einzeln +5: 85 Kämpfe, 33 Siege, 44 Tode; +6: 61/25/35; +4: 119/86/24; +2: 121/111/7. Gleichstufige Normalgegner sind dagegen eine Formsache (§4.2).

**Risiko lohnt nicht:** `draufgaenger` gegen `sofortkaeufer`, gleiche Seeds: auf .314 einen Tag schneller (5,2 gegen 6,2 Tage) bei 36 gegen 13 Toden; auf .324 **Median 0,0 Tage schneller** bei **118 gegen 42 Toden** (83 % gegen 50 % Laufbahnen mit Tod). Für das Spielgefühl heißt das: Wer mutig ist, wird nur bestraft. (Vorbehalt §5 S8: Laborpolitik kennt die .315-Nebenaktion nicht.)

**Sparen ist keine Entscheidung:** `zielsparer` liegt gegenüber `sofortkaeufer` bei 0,0 Tagen Unterschied (P6, .324). Das bestätigt den Laborbefund von .311 („auf dem F-Tresen nichts, wofür sich Sparen lohnt“, `08_REIHEN.md`).

---

## 3 · Wechselwirkungen mit anderen Systemen (was nur die Schleife zeigt)

| Wechselwirkung | Beleg | Bedeutung für Spaß |
|---|---|---|
| Brett ↔ Wartezeit | Hunt-only-Spieler auf .324: **84 %** der Weltzeit Warten, Rang E nach **23,7** Welttagen, 181 Eingaben; mit Laborbrett als Ersatz 6,2 Tage, 121 Eingaben (P13, `e8_views`) | Hauptlücke der Simulation **und** Hinweis auf ein Tempo-Risiko, falls Spieler Erzählaufträge meiden |
| Brett ↔ Simulationsabdeckung | 13.094 Aushänge in `e7_rise` .324: BRING 3.645, hunt 2.671, CLEAR 1.988, REACH+RECOVER 1.089, FREE+KEEP 933, DISABLE 848, TARGET 738, SUPPLY 606, DRIVE 576 (`out_rise_324/REPORT.md`) | hunt 20 %, mit DRIVE 25 % der Aushänge ohne Erzählung spielbar (e7 spielt nur hunt); im Median 3 von 7 Aufträgen einer Laufbahn stammen vom **Laborbrett** |
| Quest-XP ↔ Kampf-XP | Median 6.595 Quest-XP bis Rang E bei 10.500 benötigten XP (P7, .324) | ≈ 63 % des Fortschritts kommt aus Abgaben, nicht aus Kämpfen |
| Eingaben-Mix | .324 `sofortkaeufer`: fight 25 %, contract 20 %, travel 17 %, trade 14 %, rest 10 %, site 5 %, reload 5 %, equip 4 % | nur jede vierte Spielerhandlung ist Kampf; Verwaltung (contract + trade + equip + rest) ≈ 48 % |
| Ausrüstung ↔ Überleben | `beobachtet` (kauft nichts) gegen `sofortkaeufer`: 57 gegen 42 Tode, −13 Eingaben, +812 Gold (P6, .324) | Kaufen schützt, ist aber keine spürbare Wahl (§2.3) |
| Gefährten ↔ Tempo | `gruppe1` +5,0 Tage, `gruppe2` +9,1 Tage bis E, Tode 5/6 statt 42 (P6, .324) | Gruppenspiel ist Sicherheits-, nicht Tempowahl; bestätigt B10 aus `09_ABSCHLUSSBERICHT` |
| Proficiency/Ausrüstung ↔ Augenhöhe | Mage L29 gegen 2 Eber: Starter P1 16/30, Starter P5 30/30, superior P1 30/30 (P11, `curve/gear.mjs`) | ohne Ausrüstungs- und Meisterschaftsmodell sind Kampfzellen ab L10 irreführend |

---

## 4 · Skalierung auf höhere Ränge

### 4.1 Was definiert ist

- **Ränge F–S** als Levelbänder 1–14, 15–29, 30–44 … 90–104, Gildenränge Novice–Legend mit Machtrang, `rank_gap`-XP-Faktoren −2…+3, Ausrüstungsskala `per_rank_index 0.75` für F–S, Dungeonkapazität und Reset je Rang (`content/rules.json`: `ranks`, `guild.rank_levels`, `xp.rank_gap`, `living.*`; `content/gear.json` `rank_scaling`).
- **Nur F und E inhaltlich:** `skill_design` hat `f_rank` und `e_rank`, Lernquellen nur `rank_values.E` (stone 800, manual 240). Kein D-Skill, keine D-Lernquelle.
- **XP ist skalenfrei:** Ein gleichstufiger Normalgegner gibt `L × 12 × 5 = 60·L` XP (`src/progression.js:23-27`), ein Level kostet `100·L` (`xp_to_next_per_level`). Also **1,67 gleichstufige Kills je Level auf jeder Stufe**; ein Standardauftrag gibt `L × 15 × 2 × 5 = 150·L` (`progression.js:79-81`), also 1,5 Level. Sprung an der Ranggrenze: Ein L14-Spieler (F) bekommt für einen L15-Gegner (E) den Faktor 2.
- **Kein Levelcap:** `awardXp` steigt über 29 hinaus, das Produkt meldet Rang D und rechnet linear weiter (`AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md` §13).

### 4.2 Was die Simulatoren jenseits von E können

- `combat.mjs` und Labor-`core/character.mjs` erlauben nur Level 1–29 (`combat.mjs:21`). D ist nicht simulierbar, nur linear extrapolierbar, und das gehört gekennzeichnet (Simulator V2 macht das mit `dCross`).
- **Augenhöhe-Kurve** (P10, `curve/curve.mjs`, gleichstufige Gegner, Starterausrüstung, Favored, P1, 30 Seeds):

| Gegner | Warrior | Mage | Rogue |
|---|---|---|---|
| Wolf ×1 L1 → L29 | 100 %, 98 → 87 % HP übrig, 2–3 Runden | 100 %, 93 → 73 % | 100 %, 88 → 73 % |
| Eber ×2 | 100 %, 88 → 40 % HP | 100 % (L1) → 13 % (L5) → **0 % ab L8** | 100 % (L1) → 80 % (L10) → **0 % ab L14** |
| Panzerbestie ×1 | 100 %, 86 → 40 % | 100 % → 87 % (L10) → 0 % (L22) | 100 % → 7 % (L10) → 0 % |

  Mit ausgewogenen Werten (INT 2 : WIL 1 : VIT 2) und Kit „single“ gewinnt der Mage dagegen bis L22 mit Starterausrüstung 23–30 von 30 und bis L29 mit P5 oder superior-Ausrüstung 30 von 30 (P11). Die Skalierung **trägt nur, wenn der Spieler die richtigen Werte setzt und Ausrüstung/Proficiency nachzieht**. Das ist eine gültige Designidee (Ausrüstung zählt), wird aber dem Spieler nicht gezeigt und vom A0-Harness nicht modelliert.
- **Spät-E ist zahnlos:** Codex V_path (.314): 0 von 87 Einsatzkämpfen ab L22 mit einem Gegner auf Augenhöhe, 87/87 Siege, Endgold 5.565,5 (`AVERETH_GESAMTBALANCING_F_E_CODEX/VALIDIERUNG.md`, V_path). Frontier II bringt feste Reviere: 1.424 Einsatzkämpfe in E mit 32 Rückzügen und 10 Toden (`FRONTIER_II/README.md`).

---

## 5 · Schwachstellen mit Belegen

| Nr. | Schwachstelle | Beleg | Schwere |
|---|---|---|---|
| S1 | **A0-Harness: veraltete Absicht.** `choose()` wählt vor `runCombat`, das zuerst die schnelleren Gegner handeln lässt. Ist ein Wolf schon herangekommen, scheitert der „Schritt näher“: „Already ENGAGED. No step is possible.“ | `combat.mjs:59, 63`; `src/combat.js:2026`; Fehlertext `src/party_line.js:109`. Baseline 218 × 100: **2.816 von 21.800 Kämpfen (12,9 %)** mit Fehler, **27 von 218** Szenarien zu 100 % fehlerhaft (alle Warrior-MEDIUM außer L10, Rogue-MEDIUM L1) | hoch |
| S2 | **Taktik mit Level verschränkt.** `baseline.json` rotiert die Taktik mit dem Level (warrior-0-1 basic, -5 skill, -10 defensive, -14 resource, -15 basic) | Probe P2; eine Levelkurve ist aus der Baseline nicht ablesbar | mittel |
| S3 | **Voreinstellung = schwächster Build.** Ohne `stats` verteilt der Harness alle Punkte auf Favored (`combat.mjs:26`) | P12: Mage L10 1/30 statt 30/30; erklärt Baseline „mage-0-10-boar 0 %“ | hoch für Aussagen |
| S4 | **README veraltet.** „Verification 2026-10-24 … 1275/1275“, Levels „1/5/10/14/15“ | `tools/sim/README.md`; das Produkt ist inzwischen .324 | niedrig |
| S5 | **Labor hängt an .314** (vor Frontier II/.315). Auf .324: Hash-Sperre; nach Proben-Rehash **55/69** Werkzeugtests grün. Rot: Rücksprung-Tests (4, 7, 9), Lebendfang (14), Laborregeln, die jetzt Produkt sind (19 Nebenaktion, 20 relative Heilung, 21 Skalierung, 22 Banditensignatur), `lab3.test`, Ferryman's Due (38), Ward-Probe (40), Kreuzprobe (43), BAL-II-Sicht (53), Umkehr (56); Ursache u. a. Startstile („No starting style holds Flame Lance and Arcane Ward together“) | P5 | hoch für .324-Aussagen |
| S6 | **Abdeckung des Bretts ≈ 25 %.** Nur hunt/catch/drive sind ohne Erzählung spielbar; der Rest fällt aufs Laborbrett | P6/P13 | hoch für Tempoaussagen |
| S7 | **Keine Spaßkennzahlen.** Entscheidungsgewicht, Knappheit, Optionen, Risiko-Lohn fehlen in allen Berichten | §1.2 | hoch für dieses Experiment |
| S8 | **Politiken kennen .315+ nicht.** Nebenaktion (Trank/Schutz/Schritt), Storm Step, Thunderstone, neue Startstile; Labor-Kits bleiben `aoe/single` | `core/character.mjs:23-26`; P5-Testfehler | mittel |
| S9 | **Kampfausgang fast deterministisch** (Designbefund, vom Harness sichtbar gemacht): **165 von 191** gültigen Baseline-Zellen sind binär (≤ 5 % oder ≥ 95 % Sieg), **149 von 191** haben über 100 Seeds höchstens zwei verschiedene Rundenzahlen, 58 genau eine | P2 | hoch (Spannung) |
| S10 | **Host-Pfad ist quadratisch.** `Chat4.state()` faltet jedes Mal den ganzen Chat (`tests/v4/harness.js`, `state(end)`); Extractor-Zeilen müssen von Hand geskriptet werden | P8 | mittel |
| S11 | **Rücksprung verdeckt Gefahr.** Mit `reload` erreichen alle E; der Preis steckt in `lost_inputs`. Codex: „Neuladen entfernt tote Versuche aus dem fortgeschriebenen Zustand“ | `VALIDIERUNG.md` V_path | mittel |

---

## 6 · Kanon-Schranken und frühere Entscheidungen

- **Kanon §„Spielerhoheit“** (`02_DESIGN_KANON.md` Z. 85): „Spielerhoheit, bedeutsame Entscheidungen, Spaß, Tempo … gehen vor Simulationsbürokratie.“ Ein Prüfstand darf keine Pflichtschritte ins Spiel tragen.
- **Keine PC-Skalierung** der Welt (Kanon Z. 230); Gegnerlevel kommen aus Gebiet/Population (Labor seit .314 ohne `danger_level`, `12_PULSE_II_314.md`). Szenarien relativ zum Spieler sind nur **Messgeometrie**, kein Produktvorschlag.
- **XP-Formeln bleiben** für E (Faktor 5, Schwelle 100 × Level, Kanon Z. 232); kein automatischer Farmnerf.
- **Eine Haupt- und eine Nebenaktion** pro Zug (Kanon Z. 247): Politiken müssen sie modellieren.
- **ENT-394:** keine zusätzlichen Vollkampagnen oder Simulationen allein wegen eines neuen Builds; **U37-Review** (`testrun_10b/user-20261218-221805-315/REVIEW.md` Z. 80): „kleine deterministische Vergleichslaufbahnen mit unterschiedlichen Builds, keine erneute große Balancekampagne“. → Prüfstand klein halten (Sekunden bis eine Minute).
- **ENT-164 / O-A3-C:** mehrere realistische Spielweisen als Vergleichsband; **ENT-191:** Startband-Annahmen von Produktregeln trennen.
- **ENT-470:** kein zusätzliches Rücksprungsystem im Produkt; der Labor-`reload` ist eine Nachbildung von Swipe/Regenerate und muss als solche gekennzeichnet bleiben.
- **ENT-520:** Frontier II ist als .315 nur für den persönlichen Spieltest übernommen; Balanceentscheidung nach Feedback.
- **Labor-Auftragsgrenzen:** kein `src/`/`content/`/`tests/`, keine Integration (`AVERETH_ADVENTURE_SIMULATION_LAB/README.md`). D/C offen (`O-V2-1-A+C`).

---

## 7 · Frühere Arbeiten und ihre Ergebnisse

| Arbeit | Kernergebnis |
|---|---|
| Simulator V2 (.277) | Spielweise ist der größte Hebel; Notfalltrank als Hauptaktion schadet; mit Rast sind obere F-Etagen für starke Solisten kaum gefährlich; E-Solisten enden bei L30–32 (Rang D); 0 PP in E gegen Inhalte 2–6 Level darunter (`AVERETH_277…` §0, §13, §15) |
| Adventure Lab (.311) | Geister als häufigste Todesursache der Nahkämpfer (174 von 237 Toden, aber 164 davon in 8 Läufen am Rücksprunglimit, `10_GPT_GEGENREVIEW` §2.1); F→E ≈ 6 Tage, 8 Aufträge; Gefährte +5 Tage; Goldüberhang ab E; Effekte am Tresen kostenlos; B1–B13 |
| GPT-Gegenreview Lab | „Eine korrekte Buchung beweist weder eine sinnvolle Spielerentscheidung noch einen korrekten Gruppenvergleich“; ASL-01…10 korrigiert (Paare, Rücksprung-Einheiten, Gruppenanteile, Aktionsprotokoll) |
| Codex Frontier (.314) | V_path: aktiv F/E 3,95/14,03 Tage, Eingaben 139,5/307,5, Endgold 5.565,5, späte Passive 2/24; Frontier: 4,21/8,67, 297,5, 3.396,5, 24/24; Anfänger ohne Käufe/Reload 7/12 → 5/12 am Ziel |
| Frontier II (.315) | 192/192 regulär bis 29 mit Reload; Anfänger ohne Flucht/Käufe/Reload 30/96 statt 54/96 (.314) – „größtes Risiko: frühe Gefahr“; 148/192 steigern eine Starttechnik auf P2; 444/480 Passive ändern einen Kampfwert, nur 5 füllen alle Plätze |
| Balancing I–III (Lab-Branch, `balance1-3`) | Lanchester-Bedrohungsindex, schaltbare Krit-/Treffer-/Klassenregeln, Hinterhaltsmodi; Grundlage der Frontier-Krits |

---

## 8 · Chancen

### C1 · „Spaß-Prüfstand“ in drei Stufen (Kernempfehlung)

- **Problem:** Neue Mechaniken werden heute auf Überleben und Tempo geprüft, nicht auf Spaß; der A0-Harness ist teilweise defekt, das Labor hängt an .314.
- **Mechanik (Werkzeug, kein Produkt):**
  1. **Stufe A · Kampfzelle (≤ 30 s).** A0-Harness mit drei kleinen Korrekturen: Wahl erst nach den Gegnerzügen bzw. Neuwahl bei `illegal` (S1); Taktik als eigene Achse (S2); `stats` als Build-Achse `favored | balanced | focus` statt stiller Voreinstellung (S3). Dazu der Lookahead aus `depth/depth.mjs` als fünfte Politik. Raster: 3 Klassen × Kit {aoe, single} × Build {favored, balanced} × Gegnerlage {Wolf ×1, Eber ×2, Geist ×1, Geist ×2, Goblin ×3, Panzerbestie ×1, Bandit ×2} × Abstand {−2, 0, +2, +5} × Start {SHORT, MEDIUM} × Level {5, 10, 20, 28} × 40 Seeds ≈ 107.520 Kämpfe ≈ 2 min; Schnellraster ohne Kit-/Build-Achse ≈ 27.000 Kämpfe in 30 s.
  2. **Stufe B · Laufbahn (≈ 1 min).** Labor `adventure.run` auf einem .324-Port (C7): 3 Klassen × {`vorsichtig`, `sofortkaeufer`, `draufgaenger`} × 16 Seeds × Todesregel {`reload`, `end`} = 288 Laufbahnen L1→15 (≈ 45 s) plus eine Spät-E-Reihe ab L22 mit E-Ausrüstung bis 29.
  3. **Stufe C · Sitzung (Sekunden).** Host-Pfad-Skript wie `session/session.mjs`, nur für den neuen Befehl/HUD-Weg: prüft „keine zusätzlichen Modellaufrufe“, Fold, Save/Reload, Goldsumme und zählt Eingaben.
- **Kennzahlen (alle aus vorhandenen Zeilen berechenbar):**

| Kennzahl | Definition | Ist .324 (Proben) |
|---|---|---|
| Entscheidungsgewicht | Anteil eigener Züge, bei denen beste und schlechteste Option ≥ 20 HP-% auseinanderliegen (Lookahead, frische Würfel) | 0–6 % bei Einzelgegnern, 80–100 % nur am Kipppunkt |
| Geschicklichkeitsspielraum | Score(Lookahead) − Score(beste feste Politik) | ≈ 0, Ausnahme Mage L5 gegen 2 Eber +88,6 |
| Umkämpftheit | Anteil Zellen mit 5 % < Sieg < 95 % | 26 von 191 (14 %) |
| Knappheit | Siege mit < 25 % HP übrig / alle Siege | z. B. Rogue (Favored, AoE-Kit) gegen einen gleichstufigen Geist L22–29: 30 von 30 Siegen knapp; Warrior gegen Wolf: 0 |
| Ausgangsvielfalt | verschiedene Rundenzahlen über 100 Seeds | 149 von 191 Zellen ≤ 2 |
| Risiko-Wechselkurs | (Tage `vorsichtig` − Tage `draufgaenger`) / (Tode `draufgaenger` − Tode `vorsichtig`) je 48 Laufbahnen | .314: 1,8 Tage für 25 zusätzliche Tode; .324: 0,2 Tage für 108 zusätzliche Tode → **praktisch null** |
| Leerlauf | `idle_minutes / minutes` | 0,56 (gemischt), 0,84 (nur Gilde, nur Jagd) |
| Verwaltung | Anteil `contract+trade+equip+rest` an Eingaben | ≈ 48 % |
| Herkunft des Fortschritts | Quest-XP / XP bis E | ≈ 63 % |

- **Vorher/Nachher-Protokoll:** gleiche Seeds; Variante als Content-Patch (`core/variants.mjs`: `set/mul/add` auf `<datei>.json:<pfad>`) oder als zweiter Quellbaum (Muster `balance/run.mjs --engine <B> --before <A>`); gepaarte Differenzen, McNemar für Ja/Nein-Größen, Wilson-Bänder; Ergebnis **je Rangband** F1 (1–7), F2 (8–14), E1 (15–22), E2 (23–29). Eine Änderung gilt als spaßpositiv, wenn Entscheidungsgewicht oder Umkämpftheit steigt, Eingaben bis E höchstens ±10 % wandern, der Anteil Laufbahnen mit endgültigem Tod in F nicht steigt und keine Kennzahl in einem Rangband kollabiert.
- **Sitzungsskript** (Stufe C, Produktweg je Schritt):

| Schritt | Befehl/Funktion | gemessen |
|---|---|---|
| Stadt | `GO` zur Halle, Begrüßung `PERSON` | Minuten |
| Gilde | `pay … Guild registration`, `board.read` | Aushänge, Familien, Level, Lohn |
| Auftrag | `quest.accept` | Levelabstand zum Spieler |
| Reise | `GO` ins Jagdgebiet (PULSE ruhig oder erzwungen über `withForce`) | Minuten, Halte |
| Kampf | `CREATURE`-Zeile, dann `use_skill` je Zug | Züge, HP-Verlust, Optionen je Zug |
| Beute | `lootEvents` nach dem Kampf (Labor: Spielzugpfad) | Wert |
| Verkauf | `counterOffers → tradeDraft → offer.accept` (Labor `econ/shop.mjs`) | Gold |
| Abgabe | `GO` Halle + `quest.turn_in` | Lohn, Quest-XP |
| Aufstieg | `assignStat`, `development.accept/decline` | Punkte, Angebote |

  Ist-Probe .324 (Seed 11, Alderwatch, Mage): Registrierung 20 G, erste Jagd (Cider Vole L1) mit **1 Zug, 0 HP Verlust**, 71 Minuten, +30 G, +75 XP → Level 2; danach drei Tage **kein** Jagdaushang (Brett: clear@5, capture@1, guard@1, reclaim@4, drive@1). 14 Eingaben, 31 Modellaufrufe im Mock, 0,6 s.
- **Regelaufwand:** keiner im Produkt; Werkzeug: S1–S3 je wenige Zeilen, Lookahead ≈ 60 Zeilen (vorhanden), Kennzahlen ≈ 100 Zeilen Auswertung.
- **Spaßgewinn:** hoch, weil jede spätere Mechanik-Idee in Minuten auf Entscheidungsgewicht und Spannung geprüft werden kann.
- **Skalierung:** Raster in Levelabstand und Rangindex statt fester Level; dieselbe Konfiguration läuft in F, E und, sobald D-Inhalte existieren, in D. Bis dahin D nur markiert extrapoliert.
- **Inspiration:** Slay-the-Spire/Into-the-Breach-Telemetrie (Siegquote je Karte/Einheit), XCOM-2-Trefferanalysen, D&D-5e-Begegnungsbudget (CR/XP-Schwellen als Spannungsband), Battle-Brothers-Kampfwertvergleiche.
- **Test:** S1-Korrektur gegen Baseline (Fehler 2.816 → 0); Lookahead gegen Szenarien mit bekannter Lösung (Mage L5 gegen 2 Eber); Port gegen 69 Labortests.

### C2 · Entscheidungsgewicht als Standardausgabe

- **Problem:** Scheinentscheidungen (§2.1) bleiben unsichtbar.
- **Mechanik:** Jede Kampfzeile trägt `decisions`, `options`, `spread`, `big_share`, `look_gain`.
- **Regelaufwand:** klein (Werkzeug). **Spaßgewinn:** mittel bis hoch (zeigt, wo Taktik fehlt). **Skalierung:** rangunabhängig, da HP-%-basiert.
- **Inspiration:** „Meaningful choice“-Kriterium nach Sid Meier; Into the Breach (jede Wahl sichtbar folgenreich).
- **Test:** muss bei Einzelwolf ≈ 0 und bei Mage gegen 2 Eber hoch sein (P9).

### C3 · Spannungsband je Begegnungsart

- **Problem:** 86 % der Zellen sind binär (S9); gleichstufige Normalgegner sind Formsache, +5 ist Münzwurf mit Todesfolge.
- **Mechanik (Messung):** Zielbänder je Art festlegen, z. B. „Routine“ 95–100 % Sieg mit 50–90 % HP, „Herausforderung“ 70–95 % Sieg mit Knappheit 20–40 %, „Gefahr“ 30–70 % mit Fluchtoption. Jede Designidee wird gegen diese Bänder gerechnet.
- **Regelaufwand:** keiner im Produkt. **Spaßgewinn:** hoch als Kompass. **Skalierung:** Bänder sind rangneutral.
- **Inspiration:** D&D-5e-Schwierigkeitsstufen, PbtA-„7–9“ als Ziel für Teilerfolg, Darkest Dungeon (Stress als Zwischenzustand).
- **Test:** Augenhöhe-Kurve P10 je Rangband einordnen.

### C4 · Risiko-Wechselkurs als Pflichtgröße

- **Problem:** Mut wird bestraft (§2.3).
- **Mechanik (Messung):** gepaart `vorsichtig`/`draufgaenger` mit `reload` und `end`; Kennzahl „Tage gespart je zusätzlichem Tod“ und „Gold/XP-Mehrertrag je Tod“.
- **Regelaufwand:** keiner (Reihen existieren). **Spaßgewinn:** hoch als Prüfgröße für jede Belohnungsidee (z. B. Bonus für höherstufige Aufträge). **Skalierung:** je Rangband.
- **Inspiration:** Darkest Dungeon (Beute gegen Rückzug), Monster Hunter (drei Ohnmachten als Budget), roguelite „elite nodes“.
- **Test:** .314 → .324 zeigt den Kurswechsel von positiv auf negativ.

### C5 · Erzählstummel für Nicht-Jagd-Familien

- **Problem:** ≈ 75 % des Bretts (BRING, CLEAR, RECOVER, FREE+KEEP, DISABLE, TARGET, SUPPLY) sind unsimuliert; Tempoaussagen hängen am Laborbrett.
- **Mechanik:** je Familie eine markierte Laborauflösung aus vorhandenen Produktteilen: Reise zum Anker (`travelPlan`), eine Probe der Feldwahl wie bei Fang/Vertreiben (`fieldOptions`), optional ein Kampf aus der Gefahrentabelle des Ortes, Abgabe über `quest.turn_in`. Ergebniszeile `narrated_stub: true`.
- **Regelaufwand:** mittel (Werkzeug), null im Produkt. **Spaßgewinn:** mittel (ehrliches Tempo, Vielfalt messbar). **Skalierung:** Familien sind rangneutral.
- **Inspiration:** Battle-Brothers-Verträge als abstrakte Aufgaben mit Kampfanteil.
- **Test:** `e8_views` guild-only: Leerlauf 84 % → erwartbar deutlich niedriger; Anteil Laborbrett → 0.

### C6 · A0-Harness reparieren (S1–S4)

- **Problem:** 12,9 % Fehlkämpfe, verschränkte Taktik, schwächster Build als Standard.
- **Mechanik:** in `simulate` bei `r.illegal` einmal mit frischem `choose` nachwählen oder vor jeder Wahl `playerTurn` nutzen; Baseline als echtes Raster; `stats` Pflichtfeld.
- **Regelaufwand:** winzig. **Spaßgewinn:** indirekt (richtige Daten). **Skalierung:** unverändert 1–29.
- **Test:** `npm run sim:combat -- --seed 100 --runs 100` ohne Fehlerzeilen.

### C7 · Labor auf .324 portieren

- **Problem:** Labor-Zahlen beschreiben .314; .324 enthält Frontier II, Mechanik-Verknüpfung (.317), Munition (.318), Pfeilwahl (.319).
- **Mechanik:** Hash nach Ankerprüfung erneuern, 14 rote Tests klären (Laborregeln, die Produkt geworden sind, entfernen; Kits auf Startstile umstellen), Politiken um Nebenaktion (Trank/Schutz/Schritt) und neue Starttechniken erweitern, Kreuzprobe erneut 25/25.
- **Regelaufwand:** mittel (Werkzeug). **Spaßgewinn:** Voraussetzung für C1 Stufe B. **Skalierung:** wie Labor.
- **Test:** `node tools/sim/cli.mjs test` 69/69; `e2_crosscheck` 25/25; `e7_rise` gegen die Probe P6.

### C8 · Rangneutrale Szenariosprache

- **Problem:** Szenarien nennen feste Level; der Wunsch nach dynamischer Skalierung ist so nicht prüfbar.
- **Mechanik:** Szenario = {Klasse, Rangindex r, Position im Band p ∈ {Anfang, Mitte, Ende}, Gegnerabstand Δ, Anzahl, Typ, Start}; der Runner rechnet `level = band(r).min + p·(band.max−band.min)`. Gleiche Konfiguration für F, E, später D.
- **Regelaufwand:** klein. **Spaßgewinn:** mittel (Regressionsschutz der Augenhöhe). **Skalierung:** genau dafür gebaut.
- **Inspiration:** Pathfinder-2e-Begegnungsbudget relativ zur Gruppenstufe.
- **Test:** P10 als erste Kurve; Warnung, wenn eine Zelle zwischen Rangbändern um > 30 Punkte Sieg kippt.

### C9 · Designbefunde zur Weitergabe an andere Linsen

| Befund | Beleg | Vorschlag mit geringem Regelaufwand |
|---|---|---|
| „Favored Stats“ führen in die Falle | §2.2 | Anzeige umformulieren („Klassenaffinität, Schutz kommt aus VIT“) oder Favored real belohnen (z. B. +1 alle 5 Level); im Prüfstand als Build-Achse messen |
| Kämpfe sind binär und kurz | S9, §2.1 | gezielte Varianz statt globalem Fehlwurf: Zwischenzustände wie „angeschlagen“, Fluchtfenster; messen mit C3 |
| Mut wird nicht belohnt | §2.3 | Belohnung für freiwillig höheren Aushang innerhalb des Rangs (heute nur Rangsprung ×2); messen mit C4 |
| Warten auf das Brett | §3 | Messen mit C5, bevor am Brett gedreht wird |

---

## 9 · Proben (ausgeführt, Ergebnisse)

| Nr. | Befehl / Skript | Ergebnis |
|---|---|---|
| P1 | `node tools/sim/combat.mjs --smoke --out …/smoke` (A0) | 4/4 PC-Siege (Warrior, Mage, Rogue gegen Wolf L1; Warrior gegen Mage), 3/3/2/6 Runden, 0,27 s |
| P2 | `node tools/sim/combat.mjs --seed 100 --runs 100 --out …/baseline100` | 21.800 Kämpfe, 21 s; **2.816 mit Fehler**; 27 Szenarien vollständig fehlerhaft; 165/191 gültige Zellen binär; 149/191 ≤ 2 Rundenzahlen; Auswertung `baseline100_analysis.txt` |
| P3 | `dbg_medium.mjs` | Wolf vor PC in der Initiative; Angriff mit Annäherung aus MEDIUM illegal („1 more band to close“), Wahl fällt auf „move closer“, nach dem Wolfszug illegal |
| P4 | Labor `.314`: `cli.mjs run configs/e9_pulse.json` | 9/9 ok, 1,5 s, 0 Zustandsverletzungen, 25/25 PULSE-Kämpfe passend; L15–16 nach 4,6–5,7 Tagen, ≈ 100 Eingaben |
| P5 | Labor auf A0 .324 kopiert | Start verweigert (Hash `routes.js`); nach Proben-Rehash e9 9/9 ok in 2,1 s; `cli.mjs test` **55/69** |
| P6 | `e7_rise` (336 Laufbahnen) auf .314 und .324, gleiche Seeds | 336/336 ok je Stand, 40 s / 46 s. `sofortkaeufer` .314 → .324: Tage 6,2 → 7,1; Eingaben 112 → 119; Laufbahnen mit Tod 19 % → 50 %; Todesereignisse 13 → 42; Gold bei E 907 → 682; Ausrüstungswert 480 → 761. `draufgaenger`: 35 % → 83 % mit Tod, 36 → 118 Tode, Tage 5,2 → 7,2. Klassen .324: Warrior 90, Mage 80, Rogue 100 Todesereignisse je 80 Laufbahnen |
| P7 | Auswertung `out_rise_*/results.jsonl` | Leerlauf 0,44 → 0,56; Quest-XP-Median 6.415 → 6.595; Eingabenmix siehe §3 |
| P8 | `session/session.mjs 11 4` (A0 Host-Pfad, Mock-Planner/Extractor) | siehe C1; zuerst scheiterte die strenge Modellaufrufprüfung von `chain_lib.only` im Schlaf-Zweig an einem zusätzlichen `extract_emergency`, danach ohne diese Prüfung gelaufen |
| P9 | `depth/depth.mjs 4 60` (30 Zellen × 5 Politiken × 60 Seeds, Lookahead K = 4) | §2.1, Rohdaten `depth/depth_k4_s60.json` |
| P10 | `curve/curve.mjs 30` (5 Gegner × 3 Klassen × 13 Level × 30) | §4.2, 5,5 s, `curve/curve.txt` |
| P11 | `curve/gear.mjs` (Balance-Adapter, Ausrüstung × Proficiency, 2 Eber gleichstufig) | Mage L29 Starter P1 16/30, P5 30/30, superior P1 30/30; Warrior L29 Starter P1 23/30; Rogue L22 Starter P1 9/30, P5 30/30 |
| P12 | `curve/build2x2.mjs` | §2.2 |
| P13 | `e8_views` auf .324-Port (24 Laufbahnen, 4,8 s) | guild-only: 23,7 Tage, 181 Eingaben, Leerlauf 0,84; gemischt: 6,2 Tage, 121 Eingaben, 0,52 |

**Vorbehalte:** Die Labor-Zahlen auf .324 laufen mit .314-Politiken auf einem ungeprüften Port (S5, S8) und zeigen Richtungen, keine Sollwerte. Die Kampfproben nutzen Starterausrüstung und P1, wenn nicht anders genannt. Alle Proben sind seedfest wiederholbar.

---

## Prüfung

Gegenprüfung 20.12.2026 gegen A0 .324 (`c3c9b121`), `origin/experiment/adventure-simulation-lab` (`9762b0ab`), main-docs und die Rohdaten des Lesers. Eigene Läufe und Skripte liegen unter `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/verify_simulation/` (`baseline100/`, `an.py`, `s1.mjs`, `builds.mjs`, `port324/test_out.txt`, `out_views_mix/`). Es gab keine Produktänderung und keine Modellaufrufe.

| ID | Urteil | Begründung und entscheidender Beleg |
|---|---|---|
| SIM-01 | **bestätigt** (präzisiert) | Nachgerechnet: 2.816 von 21.800 Kämpfen mit Fehler, 27 von 218 Szenarien vollständig. Alle Fehler lauten „Already ENGAGED. No step is possible.“ (`src/party_line.js:109`) und landen als `draw`. **Präzisierung:** Veraltet ist nur die **Eröffnungswahl** (Runde 0). Danach hält `runCombat` bei `startTurn(pc)` an (`src/combat.js` ca. 2117–2119), sodass `choose()` im eigenen Zug wählt. In `warrior-0-5-wolf-0-1-MEDIUM` traten 100 von 100 Fehlern bei „call1 round0 act=move“ auf. Eine einzige Neuwahl bei `illegal` ergibt 100/100 PC-Siege und 0 Fehler (`s1.mjs`). Korrektur der Liste: Betroffen sind Warrior-Wolf-MEDIUM auf allen Stufen außer `warrior-0-10`, Warrior-Eber-MEDIUM auf L5–15 (nicht L1) sowie zwei Rogue-L1-Wolf-MEDIUM-Szenarien. |
| SIM-02 | **bestätigt** (mit Ausnahme) | `combat.mjs:26` (Voreinstellung Favored), `rules.json progression.favored_growth_per_level = 0`, Favored wirkt nur einmal +1 (`src/state.js:178`, `src/npcgen.js:181`). Nachgerechnet mit 20 Seeds: Mage L10 gegen 2 Eber, AoE-Kit: Favored 1/20, ausgewogen 20/20, nur INT 20/20. Breiter (`builds.mjs`, 7 Gegnerlagen × L5/10/20): Favored ist bei Mage und Rogue nie die beste Wahl. Gegen **Einzelgegner** gewinnen alle Builds 20/20, die Falle zeigt sich also nur in Gruppenkämpfen. Einzige Gegenzelle: Rogue L5 gegen 2 Geister, Kit „single“, Favored 16/20 gegen ausgewogen 9/20. Entschärfend wirken PER als Kritquelle (+1 pp je 5 PER über 5, max. 12; `src/fe_combat.js:52-53`) und die `#assign`-Vorschau mit abgeleiteten Werten (`src/commands.js:519-531`). |
| SIM-03 | **bestätigt** | Jede PC-Kennung in `baseline.json` hat genau eine Taktik (Ausnahme `warrior-0-15` basic+skill), kein Szenario setzt `stats`. Die README nennt die Baseline aber ein „editable configuration example“ und schreibt „No large statistical series or balance conclusions have been produced“ (`tools/sim/README.md`). Es handelt sich also um ein Fehlbenutzungsrisiko, keinen versteckten Defekt. Eher niedrig als mittel. |
| SIM-04 | **bestätigt** | `travel/atlas.mjs:13-15` erwartet `a6772efe…`, A0 `routes.js` hat `a2ae265a…`. Lauf auf der Port-Kopie des Lesers: **55/69**. Rot sind 4, 7, 9, 14, 19, 20, 21, 22, `lab3.test` (Dateifehler), 38, 40, 43, 53 und 56 (`port324/test_out.txt`). Die Sperre ist gewollt („The hash is never swapped blindly“, GPT-Gegenreview ASL-07) und kein Defekt. |
| SIM-05 | **unsicher** (teilweise widerlegt) | (a) Die Summe ist falsch: Es sind **13.630** Aushänge. `REACH+KEEP 536` fehlt in der Tabelle des Lesers (13.094 = 13.630 − 536). Hunt hat 19,6 %, hunt+DRIVE 23,8 %. (b) „Nur hunt und drive“ stimmt nicht. Das Labor spielt auch **catch**, also BRING eines Tiers (`adventure/guild.mjs:84-93`, `configs/e8_catch.json`, `e8_mix.json`). e7/e8_views liefen nur mit `kinds:["hunt"]`. (c) Der Laboranteil in e7 .324 liegt gepoolt bei 43,7 % der Aufträge (46 % solo) und 48 % der Auftrags-XP. Das ist eine Konfigurationsfolge. Gegenlauf auf .324 nur mit Gilde (`out_views_mix`, 4 Reps × 3 Klassen): hunt-only 21,3 Tage, Leerlauf 0,81; hunt+catch+drive **10,0 Tage**, Leerlauf 0,59, gepaart −11,8 Tage; catch bringt 34 von 131 Gildenaufträgen. |
| SIM-06 | **unsicher** (teilweise widerlegt) | Entscheidungsgewicht und Knappheit sind tatsächlich keine Standardkennzahlen, und das Frontier-II-Zitat stimmt (`FRONTIER_II/README.md:33`). Vielfalt wurde aber gemessen („GPT-FE-05 · Tatsächlich erlebte Vielfalt“, `FRONTIER_II/BEFUNDE.md:11`). Risikoreihen gibt es ebenfalls (`configs/e7_risk.json` mit reload/end, „Risikofreudig“ in `F2-Vpassiv.md:11`, „Risiko · Glassmere“ in `F2-brettdaten.md:14`). `SPIELTEST.md` fragt menschliche Tester gezielt nach Entscheidungsmomenten. Laborzeilen enthalten mehr als Überleben, Zeit, Gold und Eingaben: `encounters` mit Ausgang, Abstand und Tränken, `contract_log`, `developments`, `skills_end`, `avoided`. Rest-HP und Optionszahl fehlen tatsächlich. |
| SIM-07 | **bestätigt** (für Einzelkämpfe ab voller HP) | Nachgerechnet: 165 von 191 Zellen binär, 149 von 191 mit ≤ 2 Rundenzahlen, 58 mit genau einer. Median 2 PC-Aktionen je Kampf (Mittel 2,74), Median 3 Runden. Ursache in den Regeln: kein Trefferwurf, Schaden ±10 % (`rules.json damage.variance_*`), Kritchancen 4–18 % je Technik (`src/fe_combat.js:3-16`). Einschränkungen: Die Binärquote ist durch SIM-02 aufgebläht (Favored-Mage-Niederlagen). In der Laufbahn trägt HP über (`progression.refill_on_level_up: false`, `combat.no_in_combat_regeneration: true`). Lab e7 .324: bis Abstand +1 ≥ 97 % Siege, bei +4 bis +7 umkämpft (+5: 170 Kämpfe, 93 Siege, 58 Tode, 19 Fluchten). |
| SIM-08 | **unsicher** (Nebenaktion widerlegt, Kits bestätigt) | Die Laborpolitik modelliert die Nebenaktion: Trank + Angriff, Angriff + Schutz und Annäherung unter Schutz (`tactics/policies.mjs:214-247, 270-296`). Den Platz liest sie aus dem **Produkt** (`combatSlot`, `tactics/view.mjs:8,108`). Test 19 scheitert, weil er das Produkt **ohne** die Regel erwartet (`balance2/rules.test.mjs:24-31`), nicht an der Politik. Bestätigt sind die starren Kits (`core/character.mjs:23-26`): Das „single“-Mage-Kit Flame Lance + Arcane Ward ist auf .324 kein gültiger Startstil (Fehler in Tests 40 und 43). Die .321-Pooltechniken fehlen in allen Kits: stormstep, thunderstone, folded_road, forked_ember, blink, bell_catch, wake_cut, blind_angle, twin_fang, reedline_shot und feint. Der Vorbehalt in §2.3 („Laborpolitik kennt die .315-Nebenaktion nicht“) ist damit nicht gedeckt. |
| SIM-09 | **bestätigt** (Vergleichsbasis korrigiert) | Gepaart .324: 0,0 Tage (−0,0 bis 2,1), schneller in 25 % der Paare, +23 Eingaben, Tode 118 gegen 42 (`out_rise_324/REPORT.md:58`). Auf .314 betrug der gepaarte Wert aber nur **−0,1 Tage** (−1,2 bis 0,2), schneller in 50 %, −3 Eingaben (`out_rise_314/REPORT.md:58`). „Einen Tag schneller“ beruht auf ungepaarten Medianen. Mut hat also schon auf .314 kaum gelohnt; .324 macht ihn teuer. Strukturelle Ursache siehe „Übersehen“ Nr. 3. Außerdem unterscheidet sich `draufgaenger` in mehr als dem Risiko: `dungeon_share 0.3`, `potion_stock 3`, `comfort 0.3` (`econ/sim/strategies.mjs:43-46`). |
| SIM-10 | **bestätigt** (niedrig, Ursache liegt tiefer) | `tests/v4/harness.js:124-126` `state()` ruft `foldChat` ab Index 0 auf (`src/host.js:180-188`), je Zug mehrfach (Z. 52, 76, 117). Auch der autoritative Produktpfad faltet je Zug den ganzen Chat („the authoritative turn path never passes one“, `host.js:182-184`). Das O(n²) betrifft also nicht nur den Harness. Eine gemessene Verlangsamung ist nicht belegt (14 Eingaben in 0,6 s). Die Extractor-Antworten sind bewusst geskriptet (`Chat4.reply(prose, answer)`). |

**Übersehen oder falsch, wichtig für Designer** (höchstens 8):

1. **Startstil = Ausrüstung.** Auf .324 bestimmen die zwei gewählten Techniken den Startstil und damit Waffe und Rüstung (`src/creation.js:63-68`; `content/campaign_start.json rulesets.2.starter_styles`, zwei Stile je Klasse, z. B. Runebook gegen Staff). Jede „Kit“-Achse in Harness und Labor vermischt daher Technik und Ausrüstung. Die README beschreibt noch den „.130 AoE pool“.
2. **Fang ist der Tempohebel.** Mit `kinds:["hunt","catch","drive"]` halbiert sich der Weg nur über die Gilde von 21,3 auf 10,0 Tage, der Leerlauf sinkt von 0,81 auf 0,59 (`out_views_mix`). Die „84 % Warten“ in §3 sind ein Artefakt von `kinds:["hunt"]`, nicht des Bretts.
3. **Der XP-Gap-Faktor hängt am Rang, nicht am Level** (`src/progression.js:23-27`, `rules.json xp.rank_gap`). Innerhalb eines Rangs bringt ein Gegner +5 nur (L+5)/L XP, und Farmen tieferer Gegner bleibt bis zur Ranggrenze unbestraft. Das ist die mechanische Wurzel von SIM-09.
4. **Varianzquellen heute:** kein Trefferwurf, Schaden ±10 %, Krit nur über die Technik- und Waffentabelle (4–18 %) plus PER (max. 12 pp, Deckel 35 %), Hinterhalt ×1,5 (`src/fe_combat.js:3-60`, `rules.json damage/crit`). Das erklärt SIM-07 direkt.
5. **Harness-Fehler zählen als Remis.** Alle 2.816 Fehlkämpfe stehen in `summary.csv` als `draws`. Wer die Baseline ohne die Spalte `errors` liest, sieht Patt statt Defekt.
6. **Spannung entsteht über Kampfketten, nicht im Einzelkampf.** Es gibt keine Regeneration im Kampf und kein Auffüllen beim Levelaufstieg. Der menschliche Lauf (Build .95, `testrun_10b/archiv/20261026-063907Z-current_test/REVIEW.md:79`) warnt ausdrücklich: „30/30 Siege darf nicht als ‚Kämpfe zu leicht‘ gelesen werden“ (23 HP bzw. 1 HP übrig). Kampfzellen ab voller HP messen diese Ebene nicht.
7. **Der Risiko-Wechselkurs für .314 ist ungepaart.** Gepaart beträgt er −0,1 Tage statt −1,0 (siehe SIM-09). Die Kennzahl in C1 und C4 muss gepaart gerechnet werden, sonst zeigt sie einen Kurswechsel, den es kaum gab.
8. **Favored ist ein Textversprechen ohne Code.** `rules_text.json:437` sagt „Favored assignments remain defined for class mechanics“, aber außer dem Start-+1 und der Anzeige nutzt kein Code `favored` (grep in `src/`). NPC-Abenteurer verteilen ihre Punkte nach `priority` der Vorlage, nicht nach Favored (`src/npcgen.js:139-141`).
