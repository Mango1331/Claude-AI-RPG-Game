# GD1 – Befunde, Chancen und Prüfurteile je Linse

Automatisch aus `gd1_results.json` erzeugt (Reader- und Verifier-Ausgaben der Workflows `wf_69e9ef1b-842` und `wf_6c6e51c1-45f`). Grundlage A0 .324 `c3c9b121`. Die ausführlichen Linsenberichte liegen unter [`linsen/`](linsen/). Prüfurteile: **confirmed** bestätigt, **uncertain** offen, **refuted** widerlegt, **ungeprüft** = Verifier nicht gelaufen (Wirtschaft, Gilde, Welt).

Sprache: Die Reader-Ausgaben sind teils deutsch, teils englisch, so wie die Agenten sie geliefert haben. Sie sind hier unverändert übernommen.

## Kampf (`kampf`) – geprüft

Bericht: [linsen/kampf.md](linsen/kampf.md)

**Zusammenfassung.** Der Kampf ist eine Rechnung, kein Spiel: 88 % der gemessenen Zellen enden mit 0 % oder 100 % Siegen, die Runden streuen um ±0,2. Im Kampf gibt es eine gelöste Rotation: stärkster Angriff plus Guard oder Sidestep (2 070:0 und 408:0 gepaarte Kämpfe). Gegner haben einen Angriff und kein Verhalten außer Heranrücken. Elite und Boss sind nur Multiplikatoren. Ressourcen binden im Kampf nie. Echte Entscheidungen liegen vor dem Kampf: kämpfen oder fliehen, Hinterhalt (kippt Kämpfe 0→100 %), Abstand, Kit. Ab E kommen keine neuen Verben hinzu. Empfehlungen: Bruchpunkte mit Bezwingen-XP, Wuchtschlag mit Vorbereitung als Antwort, Haltung statt Steuer, ein engine-eigener Hinterhalt und Lauern. Ein Baukasten aus fünf Gegnerverben wächst mit jedem Rang um eine Stufe.

### Schmerzpunkte

| ID | Gewicht | Befund | Beleg | Urteil | Prüfnotiz |
|---|---|---|---|---|---|
| K-P1 | high | Determinismus ohne Spannung | P1: 1577/1800 Zellen 0 % oder 100 %; Runden 4,7–5,0 ±0,2; P3: in 186/330 Paarungen ändert die Streuung die Trefferzahl nicht (rng.js:86, combat.js:489) | confirmed | p1.json reproduces 1577/1800 cells at 0 % or 100 %, and the median SD within a cell is 0.18 rounds. Initiative is also deterministic: it sorts by stat and only rolls ties (combat.js:355-367). Two corrections. The per-policy round means are 4.82-5.15, not 4.7-5.0, and cell means range from 2 to 14 rounds. P3 also cuts the other way: in 144 of 330 pairings the variance extremes do change the hit count. |
| K-P2 | high | Gegner ohne Verben; Elite/Boss nur Multiplikatoren | monsters.json: 17/19 Anker Nahkampf mit 1 Angriff; Planerpfad nur angreifen/heranrücken (combat.js:1248-1256); elite_boss_text nicht umgesetzt (TSL 04) | confirmed | In monsters.json 17 of 19 anchors attack ENGAGED/physical and 2 attack MEDIUM/magical, each with one attack. On the planner path a creature only attacks or closes (combat.js:1252-1256). No src code reads elite_boss_text. Missing detail: Elite/Boss also scale DEF/MDEF (x1.1/x1.2) and Init (+2/+3). The carapace rule applies to ogre and armored_beast (npcgen.js:23-27). Person NPCs have npcTactic. |
| K-P3 | high | Guard und Sidestep als Pflichtsteuer der Nebenaktion | P7: Guard 2070 besser/0 schlechter; P8: Sidestep 408/0; reale Spieler greifen zu 85 % an (TSL) | confirmed | P7 (2070/0/810) and P8 (408/0/132) reproduce, but the claim is narrower than stated. Guard is only in the Bell Ward pool (campaign_start.json:10). The baseline was no minor action at all, not a step, potion or swap. In P7, STA reaches 0 against bear-elite and ogre at L10/15. The '85 % attack' figure comes from TSL data before .309, so before Guard became a minor action (TSL README: no .309+ observations). It cannot show that players skip Guard. |
| K-P4 | medium | Tote Optionen: defensive Hauptaktionen, Feint/Aim, Ressourcen sparen | P1: defensive 52,6 % < skill 56,5 %; resource identisch mit skill in allen 360 Gruppen; Feint lohnt erst ab DEF ≥ 65 % Raw (combat.js:1591) | uncertain | 'resource = skill' is a policy artifact: the switch to basic attacks only fires below 30 % (tools/sim/combat.mjs:56), which practically never happens before the pool is empty. Example: runebook L1 vs bear-boss is identical under both policies and ends at MP 8/72. The 'defensive' policy blindly casts a defence every other turn. P2 contradicts the claim directly: dagger vs bear-elite is only winnable with Blind Angle as opener (0.27/0.31 vs -1). The 65 % threshold is an NPC heuristic (combat.js:1591) and ignores +10 pp crit for prepared attacks (fe_combat.js:55). At creation Feint is only in the bow pool; Focus Aim comes only from manuals, and Brace belongs to the legacy Guardian class. |
| K-P5 | high | Keine Wendepunkte: jeder kämpft bis zum Tod, Temperamente ignoriert | combat.js:1204 temper=null auf Planerpfad; Flucht nur aus Erzählabsicht; 3 von 664 Kämpfen mit Gegnerflucht (TSL 04) | confirmed | combat.js:1204 sets temper=null on the planner path. Flight and surrender come only from narrated intents (combat.js:1240-1246), and TSL README reports 3 of 664. It is worse than stated: the default mode is 'adaptive' (settings.js:17), where a turning point without people only gets a non-binding commentary (combat_director.js:66). Without the player's own typed words, a creature never gets a flee intent. |
| K-P6 | medium | Perverser XP-Anreiz: Kapitulierte töten lohnt | combat.js:577 afterSurrender gibt volle XP beim späteren Kill; Kapitulation selbst 0 XP (Kanon §5) | confirmed | afterSurrender books the defeat XP on a later kill (combat.js:576-597 and 2171; validate.js:137f). Nuance: even then there is no loot (loot.js:108) and no feat credit (feats.js:48). TARGET contracts count surrender or flight as the end (quests/blocks.js:74-78). So mercy costs only combat XP, not the contract reward. |
| K-P7 | medium | Extreme Kit-Spreizung und Matchups | P1 L10: Schild 83 %, Dolch 34 %; P3: Wolf braucht 85 Bisse gegen Schild L1; Schild L5 gegen 2 Schamanen 0 % | uncertain | P1 always starts at MEDIUM. A re-probe (L10, smart policy, 20 seeds) gives dagger 64 % at ENGAGED, 35 % at MEDIUM and 57 % at LONG; runebook 33/65/65 %; shield a constant 83 % (verify_kampf/v4.txt). The '85 bites' figure holds only at L1 (26 at L5, 19 at L10, p3.txt). 'Shield L5 vs 2 shamans 0 %' is true. The kit can be corrected after creation via manuals and Skill Stones (rules.json:260, fe_market.js:70) and weapon swaps. The shield's dominance itself is robust. |
| K-P8 | medium | Stärkster Hebel (Hinterhalt) hängt an Extraktor-Awareness | P5: Hinterhalt 0→100 % (Bogen gegen Bär-Elite); KAMPF-22 zurückgestellt; Ambush nur bei unaware | confirmed | Ambush requires unaware (combat.js:234), and KAMPF-22 is deferred. Correction: the engine already owns the stealth roll. A success moves suspicious to unaware and aware to suspicious (checks.js:59), so the md's claim that a suspicious target can never be ambushed again is wrong. The lever is brittle because the extractor may book 'aware' at any time (delta.js:531-543). P5 shows 0->100 % only at MEDIUM/LONG and 0->83 % at ENGAGED/SHORT. |
| K-P9 | high | Ab E keine neuen Verben, D–S undefiniert | skills.js:49-55 Kalibrierung D+ null; class_growth.js:219 D–S nicht implementiert; E-Habitate sind Neuanstriche alter Anker | confirmed | skills.js:48-52 calibration returns null for D-S, and class_growth.js:219 says D-S are not implemented. The E class trait is a numeric budget only (rules.class_growth.budgets: stat_bonus, max_bonus, cost_reduction, resist). The 6 E habitats are reskins of existing anchors (fe_habitats, f2_habitats). |
| K-P10 | medium | Ressourcenspannung fehlt | P1 STA-Rest 71–83 %, MP-Rest 51–96 %; P4: STA bindet nur über Guard (Tod bei 4 % STA); Rast füllt STA mit 50 %/h | uncertain | 71-83 % STA left holds only for the skill/defensive policies. Under smart the mean is 60.5 %, and 26 winning cells end below 30 % (shield L22 vs 3 goblins: 9 %). In P7, STA hits 0 against elites, and MP drops to 6-11 % in L1 boss and group fights. In P4 the bow dies with 4 % STA without using Guard, so 'STA binds only via Guard' is false. Across chained fights HP is the real currency (rest heals 10 %/h). Rest is also not free: PULSE can interrupt it outside safe lodging (pulse.js:48-68). |

### Chancen

| ID | Idee | Löst | Regelaufwand | Spaßgewinn | Skalierung | Test |
|---|---|---|---|---|---|---|
| K-O4 | Bruchpunkte ohne Moralzahl (Rudel bricht beim Leittier oder der Hälfte, Kapitulationsangebot) und XP für Bezwingen statt Töten | Keine Wendepunkte, Mord als beste Moral, Temperamente ungenutzt | small | high | E: Anführer sammelt einmal neu; C: disziplinierte Gruppen brechen erst beim Anführer | P6-B Overlay über enc.intents; Langschwert gegen 4 Wölfe 28→100 %; zusätzlich Chase-Kosten für Verfolgung messen |
| K-O2 | Angekündigter Wuchtschlag bei Elite/Boss (x2), Antwort: ausweichen, Guard oder vorbereitete Unterbrechung | Bosse sind lange Kämpfe ohne Entscheidung | small | high | E: trifft auch SHORT (Ausweichen kostet Sprint); D: Parade/Konter | P6-A: ignorieren 0 % Sieg, antworten 100 % (Langschwert gegen Bär-Elite/Keiler-Boss); auf Gruppen und SHORT erweitern |
| K-O3 | Vorbereitete Treffer (next_attack_buff) unterbrechen Wucht und ignorieren Panzer | Feint/Aim/Bell Catch sind Fallen; Stagger über Schaden lösen Burst-Kits automatisch aus | tiny | medium | E: fängt Ansturm ab; D: Vorbereitung für Verbündete | Rollout-Optimierer auf P6-A: Anteil Vorbereitungszüge gegen Elite/Boss von ~0 auf 15–30 % |
| K-O5 | Guard/Deckung als dauerhafte Haltung statt Pflichtklick je Zug | Versteckte Optimalität, leere Nebenaktion | small | medium | E: Haltungsvarianten über Evolution; D: Linie halten für andere | P7/P8 mit Haltung; P4-Kette auf neue STA-Spannung prüfen |
| K-O7 | Erklärte, gelungene Schleichannäherung gibt engine-eigen den Hinterhalt; Geländedeckung als Nebenaktion | Stärkste Entscheidung bricht an der Awareness-Buchung | small | high | E: Wahrnehmungsprofile; C: Eröffnung der Gruppe | P5 als Wirkungsrahmen; Eröffnungsquote in Spieltestprotokollen |
| K-O6 | Lauern: bereitgehaltener Angriff löst aus, wenn ein Gegner in Reichweite tritt | Nutzerwunsch, Gegner kommen zu lassen; Gegenmittel zu Ansturm | small | medium | D: Parade/Riposte als Reaktionsfamilie | Engine-Variante nötig; Bogen/Schild gegen Ansturm-Keiler von MEDIUM, gepaart |
| K-O1 | Baukasten aus 5 Gegnerverben (Wucht, Ansturm, Rudel, Abstand, Panzer); 0–1 je Anker auf F, Elite +1, Boss 2 und Phase | Gegner unterscheiden sich nur durch Zahlen | medium | high | Jeder Rang bringt eine Ausbaustufe je Verb; die Liste bleibt fünf Verben lang | Overlay je Verb, dann Engine-Experiment; Maß: Abstand ignorieren gegen antworten |
| K-O8 | Schwung: Kill/Krit/Ausweichen gibt Punkte (max 3), Ausgabe als Nebenaktion | Kein Kampfbogen, keine Belohnung guten Spiels im Kampf | small | medium | Neue Ausgaben je Rang (Unterbrechen, Verbündete, Gruppe) | Harness-Overlay mit Puffern; prüfen, ob Sparen gewählt wird; Schneeball-Obergrenze |
| K-O9 | Schlanke Wunde: Schnitte hinterlassen einen späteren Impuls; später als Gegnerverb mit Abbinden | Ganzzahlklippen, keine Zielzustände | medium | low | E als Gegnerverb, volle Zustände ab D | P6-D: Dolch L15 gegen Oger 58→88 %, Runden-Streuung 0,16→0,63; Wunde am Spieler testen |
| K-O10 | Rangleiter der Entscheidungsarten: F lesen, E Kombination/Preis, D Reaktion/Verbündete, C Raum, B+ Felder | Fortschritt nur über Zahlen | tiny | high | Ist selbst die Skalierungsregel für alle Verben | Je Rang ein gepaarter Vergleich: entsteht eine neue gewählte Option? |

### Kanongrenzen

- Engine besitzt alle Kampfmechanik, LLM entscheidet nichts (Kanon §2/§5)
- Kein Trefferwurf; Krit nur über Technik/Waffe/Passiv, Cap 35 % und x2,4 (.315)
- Kein First Strike; nur echter Hinterhalt eröffnet mit x1,5 (ENT-116)
- Haupt- plus Nebenaktion; Flucht/Sprint ganzer Zug (.208/.315/.316)
- Eine Linie, keine Gelegenheitsangriffe/kein Abfangen (ENT-463/464, ENT-371)
- Keine PC-Level-Skalierung der Gegner (ENT-05)
- Kapitulation gibt kein XP (Kanon §5) – hinterfragt
- Keine Moral-/Temperamentzahl (ENT-22); Rückzugsanlässe nur im Labor (TSL D7)
- Gewöhnliche Monster ohne MP/STA; Elite/Boss/Magische erhalten Zusatzoptionen
- Erste Signaturen Ansturm/Rudel (ENT-238); Ankündigung erst mit D-Antworten (J04) – teilweise hinterfragt
- Kontrolle über Wirkungsschwellen, kein Zugdiebstahl zuerst (ENT-249)
- Keine kostenlosen Zyklen (ENT-248); Schwierigkeit bleibt (ENT-437)
- Keine Gegner-KI-/Pathfinding-Simulation (Kanon §10, KAMPF-09)
- F/E-Endkalibrierung nur gemeinsam mit Wirtschaft; D+ nicht freigegeben
- Figur-/Animations-/Bühnendateien nicht anfassen

### Durchgeführte Proben

- Smoke tools/sim/combat.mjs: Krieger L1 gegen Wolf 50/50 Siege, 3 Runden, 2 HP Schaden
- P1 54 000 Kämpfe: 88 % der Zellen 0/100 %; basic 42,7, skill 56,5, defensive 52,6, resource 56,5, smart 69,4 % Sieg
- P2 Rollouts je Zug: 12,3 Optionen, 3,8 gleichwertig beste; Heuristik 37/54 optimal
- P3 Trefferzahl in 186/330 Paarungen streuungsunabhängig; Schild L1 braucht 85 Wolfsbisse
- P4 Ketten: Schild L5 4,1 Kämpfe (Tod bei 4 % STA), Dolch 1,35; mit 1 h Rast Schild 10,2
- P5 Hinterhalt kippt Kämpfe 0→100 %; Band entscheidet gegen Gruppen
- P6-A Wuchtschlag: ignorieren 0 %, antworten 100 % Sieg; Stagger 15 % hebt die Entscheidung auf
- P6-B Rudelbruch: Langschwert gegen 4 Wölfe 28→78→100 %
- P6-D Wunde: Dolch gegen Oger 58→88 %, Runden-Streuung 0,16→0,63
- P7 Guard-Steuer 2070:0; P8 Sidestep-Steuer 408:0
- Fund: orderedPhase ersetzt ctx.enc per Object.assign (combat.js:1952); gehaltene Kämpferreferenzen veralten, Zahlen korrigiert

### Vom Verifier ergänzt (übersehen)

- The start band reorders the kits: at ENGAGED the dagger (64 %) beats bow (51 %) and runebook (33 %). There are non-monotonic cliffs: dagger L10 vs 2 goblins wins 85/0/85 % at ENGAGED/MEDIUM/LONG, so 'approach costs a turn' does not explain it (p5.txt, verify_kampf/v4.txt).
- The heuristic is suboptimal in 17 of 54 P2 turns, sometimes by a lot: Blind Angle vs bear-elite is worth about +1.3; a basic attack instead of Thunderstone vs ogre scores 0.29 vs -0.28. 'Solved from turn 1' holds for the shield, not in general (p2.json).
- A prepared attack also gets +10 pp crit if the attack can crit (fe_combat.js:55). That is an existing lever for K-O3 without a new rule.
- A 'champion' beat at 50 % HP for elite/boss already exists and is explicitly reserved as the place for a boss mechanic to announce itself later (combat_director.js:55, 164-167). K-O1/K-O2 can hook into it.
- In the default adaptive mode, a creature's turning point is only a non-binding commentary (combat_director.js:13, 66; settings.js:17). Narrated creature flight is structurally almost unreachable, which strengthens the case for engine triggers in K-O4.
- Surrender is not a pure loss today: a TARGET contract counts it as met, and a kill after surrender gives no loot and no feats (quests/blocks.js:74-78, loot.js:108, feats.js:48). Only the combat-XP gap remains.
- Defeat XP includes a strength factor (rules.xp.strength, combat.js:97-103), so heavy body plans already give more XP. The formula in §1.1 leaves this out.
- Rest is not cheap: HP regenerates only 10 %/h (rules.recovery), and PULSE can interrupt rest in the wild and in dungeons (pulse.js:48-68). P4 did not model this; 'rest is cheap' holds only for STA.

## Progression (`progression`) – geprüft

Bericht: [linsen/progression.md](linsen/progression.md)

**Zusammenfassung.** Die drei Wachstumsachsen laufen nicht im gleichen Takt. Level kommen schnell und schubweise (U37: 16 Level-ups aus 19 XP-Ereignissen). Die Meisterschaft friert ein, weil das PP-Gate am Level hängt (nach L10 keine PP mehr, Endstand P3/P3). Evolution, Klasse und Passive hängen an diesem stehenden Strang: Zwischen L5 und L14 gab es kein einziges Angebot. Ein Level bringt nur +5 Punkte; die Punkteverteilung hat eine dominante Lösung (Hauptwert+VIT). Die E-Klasse ist großteils eine Scheinentscheidung (Swift ohne Wirkung, Iron und Keen beim Rogue identisch, Iron Mage durch Zählfehler). Der Ascendant-Rangschritt bringt weniger als ein Level-up (+6–9 %). D–S ist nicht definiert, flache Boni verlieren bis L104 80–90 % ihres Werts. Größte Hebel: PP-Gate an den Rangboden binden, alle 5 Level ein belegbasierter Meilenstein, Budgets mit dem Faktor 0,75 pro Rang skalieren, E-Klasse mit Signaturtechnik.

### Schmerzpunkte

| ID | Gewicht | Befund | Beleg | Urteil | Prüfnotiz |
|---|---|---|---|---|---|
| S-1 | high | Level-ups leer und gehäuft; kaum Entwicklungsmomente | U37: 16 Level-ups, 19 XP-Ereignisse, 3 Doppel-Level durch Quests, nur 2 Angebote (L3/L4); derived.js:180 Level = +5 Punkte +5 HP | confirmed | Bestätigt: 16 Level-ups, 19 XP-Ereignisse, 13 Kämpfe, 2 Angebote vor L15 (probes/u37_timeline.txt). Zu korrigieren: Es gab 4 Doppel-Level, nicht 3 durch Quests – 2 aus Kämpfen (i67, i141), 2 aus Quests (i147, i235); die 900-XP-Quest (i101) gab nur 1 Level. U37 lief mit xp_multiplier 1,5 (U37 REVIEW.md Z.14), was das Tempo verstärkt. Ein Level-up bringt auch ±2 % Schaden je Levelabstand, gedeckelt bei 6 (fe_combat.js:81–85, combat.js:544), also nicht 'sonst nichts'. |
| S-2 | high | Meisterschaft läuft dem Level davon (PP-Gate an Level gekoppelt) | skills.js:450/563 Gate PC-4; U37 nach L10 keine PP, LL P3 26/50, RC P3 44/50; U30 6 PP bis L11; Fachplan E E-K2-A hatte es vorhergesagt | confirmed | Die Schranke steht in skills.js:449–451/564; nach i141 gab es keine PP mehr; E-K2-A steht in REGISTER.md:3887. Nicht eingerechnet: Übung ohne Levelschranke, 12×Affinität PP je Skill und Tag (rules growth.train_pp, v4/growth.js:526–536, skills.js:618). Evolutionsbelege brauchen aber weiter Kämpfe (skill_growth.js:155–161). Ab Rang E wird die Schranke für F-Skills STRENGER (PC−2), weil fOffense einen PC auf Rang F verlangt. U30 lief auf .288, U38 auf .320, U37 mit ×1,5. |
| S-3 | high | Ascendant-Rangschritt F→E schwächer als ein Level-up | P6: Ascendant +6,1–8,7 % (L29 3,7–6,0 %) vs Level-up +6,5–9,6 %; skill_composer.js:215 skaliert nur die Basis | refuted | P6 vergleicht mit einem Level-up, bei dem alle 5 Punkte in den Hauptwert gehen, obwohl der Build 1:1 Hauptwert/VIT verteilt. Realistisches Level-up: +4,6/4,8/3,2 % (L15) und +2,8/2,9/2,2 % (L29). Ascendant: +6,1/6,5/8,7 % bzw. +3,7/3,9/6,0 %, also 1,3–2,7 realistische Level-ups (verify_progression/v1_out.txt). Beim Rogue liegt der Ascendant schon in P6 vorn (8,7 vs 6,5). Er behält P5 (state.js:485). Richtig bleibt: scaleToE skaliert nur die Basis (skill_composer.js:215) und der Schritt ist bescheiden – eher medium. |
| S-4 | high | E-Klasse: Scheinentscheidung, tote Swift-Option, Iron-Mage-Zählfehler | S4 80 Seeds: Swift = keine Klasse; Iron Rogue = Keen Rogue +10,1 %; class_growth.js:38 zählt offense für jeden Angriff | confirmed | Iron Mage: feats.js:68 bucht jeden Angriff als offense, class_growth.js:50 gewichtet ×4. Quelle ist Adventure Simulation Lab B12, nicht U31. Iron Rogue = Keen Rogue, Swift Normal = keine Klasse (s4_current_L15.txt). Falsch ist 'nur Steadfast wirkt': Keen/Iron Rogue Elite-Bär 70→100 %, Iron Warrior 55→69 %, Wolf ×3 HP −89→−64 %. Swift ist nur bei Normal tot; Rare gibt DEF +6, STA +35, −15 % (class_growth.js:103). |
| S-7 | high | D–S undefiniert; flache Boni verfallen | skills.js:50 calibration null; class_growth.js:219; commands.js:568; S3 Trait +8: 8,7 %→1,8 % bis L104 | confirmed | skills.js:49–52 (null für D–S), class_growth.js:219, commands.js:568. D–S ist laut Kanon PROG-02/13/14 bewusst vertagt; Forschung J liefert eine Richtung, 'kein Plan' ist also überzogen. Die Verfallszahlen über L29 sind Extrapolation, denn tools/sim/combat.mjs:21 lehnt Level > 29 ab. |
| S-5 | medium | Attributpunkte: dominante Lösung, Fallen, PER/WIL schwach, Favored-Hinweis irreführend | P3: main+VIT dominiert, Spread verliert ab L5 gegen Wolf ×3, Favored-Paare Mage/Rogue 0–3 % gegen Rudel; U32 20 Punkte unverteilt | uncertain | Bestätigt: Spread ist eine Falle; Favored-Paare von Mage/Rogue gewinnen ab L10 nur 0–3 % gegen Rudel. Bei L5 gewinnen Favored-Mage und Spread-Mage aber zu 100 %. Widerlegt 'dominant': Tank (VIT 3:1) gewinnt Rudel ebenfalls zu 100 % mit weniger HP-Verlust; Mage-Tank schlägt main+VIT gegen den Elite-Bären bei L10 (78 vs 52 %); Rogue-Dump gewinnt Wolf ×3 auf jedem Level zu 100 % (p3_table.txt). PER ist für Rogue NICHT schwach: Piercing Thrust PER 1,0 > AGI 0,75, Bow Shot und Reedline vor allem PER (classes.json); Level-up ganz in PER +8,7 % gegen 6,5 % in AGI. WIL ist schwach (17/19 Anker physisch). Der U32-Beleg stammt aus einem Snapshot direkt nach einem Questsprung. |
| S-12 | medium | Kämpfe auf gleichem Level sind levelinvariant (Tretmühle) | P3: Warrior main_vit vs Goblin 3,92 Runden, −29 % HP von L10 bis L25 | confirmed | Rechnerisch richtig: 3,92 Runden, −29/−29/−29/−30 % (p3_table.txt). Gegner auf gleichem Level gibt es aber kaum: Kreaturenlevel hängen am Gebiet (npcgen.js:73–77, fe.foes.roads bis L6), dazu kommen +2 % Schaden je Levelabstand. In F wächst der PC der Welt davon; das eigentliche Problem liegt bei S-2/S-9. |
| S-6 | medium | Ordinary-Passive als Slot-Falle | passive_growth.js acceptPassive: Ordinary ersetzt nichts; core +2 kostet ~20 h und bringt +2,6–3,9 % | refuted | passive_growth.js:316–320: Rare und Legendary dürfen JEDEN gehaltenen Passive ersetzen, also auch einen Ordinary. Ein Ordinary blockiert keinen Rare-Platz. Die echte Grenze: Bei 4/4 Slots kommt kein Ordinary mehr hinzu und Kernwerttraining wird abgewiesen (v4/growth.js:661–662). Die ~20 h für core +2 stimmen. |
| S-8 | medium | MP bindet nie; Cost- und STA-Effekte wertlos | P8: MP 48–63 von 152–352, STA 27–47/100 | uncertain | P8 misst nur einen Kampf. Erholung: MP 15 %/h und 5 % je Reiseetappe, STA 50 %/h (rules.json recovery). Bei L5 reichen 152 MP für etwa 2–3 Kämpfe; U32 hatte im echten Spiel MP 31 vor der Rast (snapshot_02/REVIEW.md Z.11). Für L15 ist die Aussage plausibel. |
| S-9 | medium | Gates hängen am Levelabstand statt an der Gefahr | P7: Wolf +8 immer 100 %, Oger +6 immer 0 %, Goblin +8 L5 13–72 % | confirmed | PP-Schranke (skills.js:451), giant (feats.js:79, gap 5) und Trial (passive_growth.js:84) hängen am Levelabstand. Übersehen: Der Insight-Weg nutzt schon ein Gefahrenmaß, defeat_xp > 1,15×Standard (passive_insight.js:81–87). C8 würde also ein vorhandenes Muster verallgemeinern. |
| S-10 | medium | Bogen-Waffenangriffe erzeugen keine PP | U38 Bogen-Rogue: 3 PP-Ereignisse bis L9 | refuted | Veralteter Beleg: U38 lief auf .320. Die Lücke U38-07 wurde in .321 behoben (CLAUDE_U38_UMSETZUNG_321.md Z.29): Bogentechniken bringen PP. Bow Shot gibt absichtlich keine PP (Schutz gegen Farmen, skills.js:433–438), bricht aber nach 3 harten Kämpfen zu einer eigenen Technik durch (skill_growth.js:140) und zählt als Precision (feats.js:27/73). Offen bleiben nur U38-GPT-321-02/03. |
| S-11 | low | Angebote unbemerkt (UI-Hinweis, außerhalb der Linse) | U37: Angebote 58 Züge unbemerkt, Spielerzitat | refuted | U37-13 wurde in .316 mit 9e433fbf6 behoben, der Commit ist Vorfahr von HEAD: rewards-model.js:94/111/145 zeigt benannte Angebote im Sieges- und Level-up-Fenster. Der U37-Beleg liegt vor dem Fix; ob der Fix im Spiel wirkt, hat noch kein Spieltest geprüft. |

### Chancen

| ID | Idee | Löst | Regelaufwand | Spaßgewinn | Skalierung | Test |
|---|---|---|---|---|---|---|
| C1 | Übung zählt im eigenen Rang: PP-Gate = min(PC-4, Rangboden) | S-2 Meisterschaft friert ab L10 ein | tiny | high | automatisch über Rangbänder (F1, E15, D30 …) | S1-Wiederholung U37: P5 bei L15/L17 statt P3/P3; Farm-Check |
| C2 | Meilenstein alle 5 Level: belegbasiertes Entwicklungsangebot, Evolution mit Muster ab P3 | S-1 leere Level, 2 Angebote in 17 Leveln | small | high | 3 Meilensteine je Rang, 21 bis S | S5: U37 erhält 5 statt 2 Momente; Kanon ENT-228 bleibt gewahrt (kein Beleg, kein Angebot) |
| C3 | Rangfaktor auf Technik-Rohkraft (auch Koeffizienten skalieren) | S-3 Ascendant schwächer als ein Level | small | medium | Faktor (1+0,15×Rangindex) | p6 mit geändertem scaleToE; Ziel +15–25 % |
| C4 | Passive-, Klassen- und Effektbudgets × (1+0,75×Rangindex) | S-7 Verfall flacher Boni, Grundlage D–S | tiny | medium | S3: Trait 9,8–15,3 % über alle Ränge | S3 plus Kappenprüfung passiveTotals |
| C5 | E-Klasse als Spielweise: Richtungen korrigieren, Swift ersetzen, V2-Traits mit Strike-Primitiven, Signaturtechnik | S-4 Scheinentscheidung und Zählfehler | medium | high | Signaturschritt je Rangaufstieg; Traits über C4 | S4 mit GD_TRAITS=v2: Keen 83 % vs Iron 100 % gegen Elite |
| C6 | Attribute mit Profil: STA aus VIT, PER/WIL aufwerten oder Rangschwellen | S-5, S-8 dominante Verteilung, tote Werte | medium | medium | Schwellen 15×(Rangindex+1) | P3 mit PER-Rogue/WIL-Mage; Ziel ≥2 Builds je Klasse ≥90 % gegen Rudel |
| C7 | Ordinary darf Ordinary ersetzen; Kernwerttraining stapelt sich in einem Slot | S-6 Slot-Falle | tiny | medium | neutral | Unit-Probe acceptPassive; J-O9 bleibt gewahrt |
| C8 | Herausforderung = defeatXp / normaler Gegner gleichen Levels als Gate für PP, Taten, Insights | S-9 Levelabstand misst die Gefahr schlecht | small | medium | dimensionslos, rangunabhängig | P7 mit Quotient: Wolf +8 keine giant-Tat mehr, Oger +6 schon |

### Kanongrenzen

- Keine höhere Fähigkeit allein durch Levelaufstieg (ENT-228, J-O1)
- Attributwachstum 5+0 seit .195 (Kanon §5)
- Evolution = P5 + 2 Kämpfe (Kanon §5)
- E-XP-Faktor 5 bleibt; XP nicht zu knapp (ENT-48)
- Passive-Qualität folgt der Bedeutung des Ereignisses, nicht Farmzählern; 4 Slots unter B (Kanon §8)
- Klassen-Trait außerhalb der Slots; erste Klasse höchstens Rare; keine festen Klassenbäume (ENT-03)
- Keine Umschulung per Knopf (J-O9)
- Taten noch ohne Klassenwirkung (O-B1 offen)
- D+ nicht freigegeben (PROG-02/13/14); Waffen ×1,4 und Wirtschaft ×2,5 nur als Richtung
- Meisterschaftstempo beobachten, erst bei Beleg neu entscheiden (E-K2-A)
- Keine Änderungen an Figuren-, Animations- und Bühnendateien; keine Produktintegration

### Durchgeführte Proben

- P1 Zeitachsen U37/U30/U38: U37 L17, 16 Level-ups aus 19 Ereignissen, 17 PP, 2 Angebote
- P2 XP-Kurve: 0,6 Level je Kill auf gleichem Level auf jedem Rang; P5 nach 12/17/23 Kämpfen
- P3 Attribut-Builds (60 Seeds): main+VIT dominiert, gleichstufige Kämpfe levelinvariant
- P5 E-Klassenoptionen: Iron Mage falsch, Iron = Keen Rogue, Swift +0 %
- P6 Upgrade-Werte: Ascendant +6–9 % < Level-up +6,5–9,6 % < P5 +20 %
- P7 giant-Bedingung: Wolf +8 100 %, Oger +6 0 %
- P8 Ressourcen: STA 27–47/100, MP bindet nie
- S1 U37 unter 4 PP-Regeln: rank_floor P5 bei L15/L17 als bester Kompromiss
- S3 Verfall flacher Boni: Trait 8,7 %→1,8 % bis L104; mit Rangfaktor stabil
- S4 Klassenoptionen fe_combat (80 Seeds): aktuell vs V2-Traits
- S5 Meilenstein-Ableitung U37: 5 statt 2 Entwicklungsmomente

### Vom Verifier ergänzt (übersehen)

- Level wirkt direkt im Kampf: ±2 % Schaden je Levelabstand, Deckel 6 (rules.json fe.combat.gap 2, fe_combat.js:81–85, combat.js:544). 'Level bringt sonst nichts' (Abschnitt 1.1) ist falsch.
- Die Welt skaliert nicht mit dem Spieler: Kreaturenlevel kommen aus Gebiet und Straße (npcgen.js:73–77, fe.foes.roads höchstens L6). Das treibt S-2 und widerspricht der 'Tretmühle' aus S-12.
- Klassen haben mehrere Hauptwerte: Piercing Thrust PER 1,0 > AGI 0,75, Bow Shot PER 0,75, Reedline PER 1,125, Wake Cut AGI 0,875 > STR 0,75 (content/classes.json). P3/P6 rechnen mit nur einem Hauptwert und unterschätzen PER.
- Übung ist ein ungesperrter Meisterschaftsweg: 12×Affinität PP je Skill und Tag (rules growth.train_pp, v4/growth.js:526–536). Für C1 wäre 'Übung sichtbar machen' billiger; Evolutionsbelege brauchen weiter Kämpfe (skill_growth.js:155–161).
- Die PP-Schranke springt bei L15 auf PC−2 für F-Skills, weil fOffense einen PC auf Rang F verlangt (skills.js:449–451). C1 muss diesen Rangwechsel abdecken.
- Rare-Klasse ist billig: Eine giant-Tat (Abstand ≥ 5) reicht für Rare (feats.js:144, offensiv +12, 3 Effekte); mit Wolf +8 bei 100 % Sieg ist das trivial. Mit #class later/renew (commands.js:35, class_growth.js:163–176) lässt sich die Wahl aufschieben – ein ungenannter Entscheidungshebel und Exploit.
- Ascendant behält P5 (state.js:485, skill_growth.js:292) und öffnet E-kalibrierte Folgeevolutionen. Er ist 1,3–2,7 realistische Level-ups wert (verify_progression/v1_out.txt); 'schwächer als ein Level-up' gehört aus Kurzfazit und C3.
- Fehlende Klassenparität: Mage main+VIT schlägt den Elite-Bären +2 zu 42–90 %, Warrior zu 0–3 %, Rogue zu 0 % (p3_table.txt). Bei L15 ohne Klasse: Mage 100 %, Warrior 55 %, Rogue 70 % (s4_current_L15.txt).

## Wirtschaft (`wirtschaft`) – UNGEPRÜFT (Verifier abgebrochen oder nicht gestartet)

Bericht: [linsen/wirtschaft.md](linsen/wirtschaft.md)

**Zusammenfassung.** Gold is booked cleanly but carries little play. Guild contracts bring in 92–98 % of all gold. From about L6 on, gold stops being a decision. The only real big purchases are one E weapon (930–1,480 G) and learning sources. Loot is sell-fodder worth 1–4 % of a contract per fight, and nothing uses materials, so hunt -> material -> gear does not exist. Story-made crafted gear even comes out weaker than market gear of the same name. Potions are the best value in the game since they became a minor action: one 24 G potion turns a 2 % win into 98 %. Above E the economy breaks in five places: wages freeze at L29, loot grows ×3 per rank, D weapons are weaker than E, effects stop at E, and potion healing stops scaling. Top recommendations: material as the key that picks the effect of a commissioned piece; material quality from how the creature was killed (area attack gives crude, single-target gives fine); and one gold measure per rank.

### Schmerzpunkte

| ID | Gewicht | Befund | Beleg | Urteil | Prüfnotiz |
|---|---|---|---|---|---|
| W1 | high | Gold stops mattering after ~L6 and piles up by the end of E | U36: 759 G at L14, never traded (REVIEW Z.165). Fährte end-gold medians 1,551–5,714 G (F2-kasse.md). No gear purchase in 246 campaigns after .287 (WIRTSCHAFTSSIMULATION). | ungeprüft |  |
| W2 | high | Loot is sell-fodder with no use or excitement | 4 wolves sell for 40 G against a 380 G contract (p08). Raw materials are 5.5 % of income. counter.js:179 pays a flat 75 % everywhere. | ungeprüft |  |
| W3 | high | No hunt->material->gear loop; story crafting yields gear weaker than the market's | commands.js:1903 craft only consumes material. items.js:436-446: 'fine wolf-fang dagger' gets ATK 8 against market 14; 'runed bone sword' ATK 12 against 22 (p08b). | ungeprüft |  |
| W4 | high | No shared rank curve: 5 breaks beyond E | core.js:103 bands.at(-1): every contract from L30 pays 700. Loot ×3 per rank: S wolf = 6,562 G. D exceptional ATK 29 < E 31 (580 G < 1,200 G). gear.js:22/62 allows effects only at F/E. items.js:753 heals by percent only at F/E (p02/p07). | ungeprüft |  |
| W5 | medium | Contract pay is decoupled from effort and risk | U36: 525 G and 2,700 XP for 350 min of travel plus a 90.9 % check, against 145 G for a dungeon queen (REVIEW Z.188). | ungeprüft |  |
| W6 | medium | Small gear steps barely change fights; flat effects shrink with level | p03: vs 3 wolves L8, 7.00 rounds for every weapon quality up to superior. Weapon share of raw damage falls from 25 % (L8) to 14 % (L22) (p08c). +2 effects never scale. | ungeprüft |  |
| W7 | medium | Haggling has no mechanical effect | ENT-505. U37-20: 862 G in the pouch, dagger costs 930 G, no way to negotiate. | ungeprüft |  |
| W8 | low | Income dip at F->E | p02: L14 pays 490 G, L15 pays 355 G (PROG-12) | ungeprüft |  |
| W9 | low | Inns and services carry no weight | 90 G on lodging and food over a whole career (F2-kasse). Rest is free (rules recovery). An inn only makes rest safe (pulse.js:183). | ungeprüft |  |
| W10 | medium | Monotonous consumables; the scroll has no engine price | gear.json item_effects lists 3 potions and 1 scroll. priceOf returns null for kind attack (p01). | ungeprüft |  |
| W11 | low | Canon text 'no price premiums for effects' conflicts with code premiums of 40/75/140 G (×2 in E) | 02_DESIGN_KANON.md line 340 vs items.js:554 | ungeprüft |  |
| W12 | medium | Fight outcomes are near-binary, so gold shifts thresholds rather than improving odds smoothly | p04: 0 potions 2 % win, 1 potion 98 %. Damage variance is only ±10 % (rules.damage). | ungeprüft |  |

### Chancen

| ID | Idee | Löst | Regelaufwand | Spaßgewinn | Skalierung | Test |
|---|---|---|---|---|---|---|
| C1 | Material as key: 3 units of a body-part class pick the effect of a commissioned piece (pelt->Second Wind/Ferryman, fang/claw/tusk->First Blood/Rampart, chitin->Breakwater/Bridge Guard, essence/crystal->Deepglass/Scholar). Price is today's priceOf; the material's rank sets the piece's rank. | W2, W3: loot gets a purpose, free hunting gets a goal, and the crafting path ENT-153/497 is filled | medium | high | Automatic through the material's rank. From D on, effects need per_rank values like the ammunition effects. | p07: 1–3 kills per key, rare organs 6. Then a Fährte career run with strategy 'key hunter'. |
| C2 | Clean kill: a creature killed by an area attack leaves crude material, one killed by a single-target strike without area damage leaves fine. Material quality caps the quality of a commissioned piece. | W2, W12: loot becomes varied, and choosing area or single-target attacks gets a real cost | small | high | The rule ignores rank; value follows the material's rank | p05: area builds get 100 % crude but win vs packs; single-target builds get 100 % fine but win only 23–60 % vs 3 wolves |
| C3 | One gold measure G(R)=285×2.5^R: wages, materials, gear and potions are fixed fractions of it. Everyday prices (bed, meal, ration, standard arrow) stay fixed. | W4, W8 | small | medium | Is the scaling itself, F to S | p07: F/E gear already sits exactly on the curve (0.49G/1.68G). E wages are 0.72G and everything from D on falls off the curve. Next: career simulation L15–44 measuring gold in G units. |
| C4 | Scout information for gold: an information service at the clerk or innkeeper marks known species and level windows of an area in the atlas | U37-21 free hunting without danger info; W9 | small | medium | Price ≈0.05 G of the area's rank | Atlas probe with habitat data; count how often free hunts are chosen over contracts in a personal test |
| C5 | Well provisioned: a paid inn plus meal gives a barrier of 12 % max HP for the next fight | W9: inns gain a function; preparing before a dangerous trip becomes a choice | small | medium | Percent of max HP; the price stays an everyday price | p06: elite boar win 2 % -> 91 % with barrier, 100 % together with one potion |
| C6 | Haggle roll once per merchant, ware and day: ask -10/-20/-30 % with PER vs DS 3/6/10; on failure the ware costs +10 % today. Deterministic, uses only engine lines. | W7, U37-20 | small | medium | Percent, so it ignores rank | Expected value for the 930 G dagger: rogue PER 19 +67/+119/+151 G, warrior PER 5 +23/+33/+31 G. Replay the X8c corpus. |
| C7 | Blade oils: existing arrow effects (pierce, frost, barbed) applied to the melee weapon or focus for one fight | W10 | small | medium | Existing per_rank values of the ammunition data | p03/p04 with an oil vs elite boar and armored beast; compare gold per win-percent against potions |
| C8 | Demand notice: one buyer per day and settlement pays 150 % for one material class (deterministic) | W2: where to sell becomes a decision | tiny | low | Percent | Share of raw-material income with and without the notice (5.5 % today) |
| C9 | Endowments: permanent world investments from D on (fund a ferry route, a master's workshop, a guild outpost) | W1 late, W4 | large | high | Priced in multiples of G(R) | Coordinate with the world lens; savings target ≈3–4 G(E) against the ≈2,260 G late-E surplus |
| C10 | Give crafted gear the market profile (balance) and cap its quality by the material used | W3 trap | tiny | low | Same as the market | Rerun p08b against the corrected path |

### Kanongrenzen

- ENT-01: no carry weight, durability, hunger/thirst
- ENT-109/U1: no forced sinks or upkeep duty, no scaling by PC level or wealth, no price caps, no global market
- ENT-23: no finite stocks, bank, credit, barter, NPC exchanges
- ENT-36: no engine-shop fallback, no mandatory negotiation phase
- ENT-505: haggling does not change the engine price; a haggle roll is 'stage 4' and not built
- ENT-486: buy-back 75 % for materials, 50 % otherwise
- ENT-153/497/HANDEL-08: commissions with material are wanted; no recipe book, no grind, no repair/wear loop
- ENT-112: rank factor ≈×2.5; no retroactive value changes
- ENT-22/PROG-15: no lootbox, effects fixed at creation, no reroll
- Kanon §8: gear effects use the passive mechanics with shared caps, no parallel bonus engine
- Kanon §4/§10: automatic loot, no trophy duty as proof of a kill
- Kanon §1: player agency, no extra mandatory steps
- PROG-02/HANDEL-09: D+ deferred; an economy plan is required before D

### Durchgeführte Proben

- p01_prices.mjs: price and value table by base×quality×rank F–S. D exc. ATK 29 < E 31; D weapon 580 G < E 1,200 G; scroll has no engine price
- p02_scaling.mjs: contracts L1–104 (L14 490 -> L15 355, flat 700 from L30); loot per kill F 10 to S 6,562 G
- p03_gear_value.mjs: 120 fights per row; fine/superior weapons do not change rounds vs 3 wolves; chainmail instead of light armor cuts HP loss from 86 % to 46–63 %
- p04_potions.mjs: potion as minor action; 1 potion (24 G) turns the elite boar from 2 % to 98 % win, 3 potions turn 4 wolves from 0 % to 99 %; a 260 G superior sword does not
- p04b_mage_check.mjs: check that a mage anomaly is dice noise
- p05_clean_kill.mjs: clean-kill rule v3; area builds 100 % crude vs packs, single-target 100 % fine but 23–60 % win vs 3 wolves; rule v1 rejected
- p06_inn_barrier.mjs: 8/12/16 % barrier gives 77/91/98 % win vs elite boar (from 2 %); no effect vs 4 wolves
- p07_keys_and_curve.mjs: 1–3 kills per key part (organs 6); all rows in G(R)=285×2.5^R
- p08_playthrough.mjs: L9 pack hunt 380 G/1,553 XP, loot sale 40 G, superior bow with First Blood 300 G, superior E dagger 650/730/930 G
- p08b one-liner: story-crafted 'fine/masterwork/runed' weapons get ATK 8/10/12 against market 14/18/22
- p08c one-liner: Quick Slash raw damage L1–L29 is 24–86; share of ATK 10 falls from 41 % to 12 %

## Gilde und Aufträge (`gilde`) – UNGEPRÜFT (Verifier abgebrochen oder nicht gestartet)

Bericht: [linsen/gilde.md](linsen/gilde.md)

**Zusammenfassung.** Contract v2 is technically robust but offers almost no decisions as a game. The board is no choice: all 5 notices can be accepted at once and dropped at no cost (P8). Each family has exactly one success path. The partial tier is dead content: 0 of about 900 generated notices carried one (P1). Pay is decoupled from effort: Supply turns 12 gold into 380 gold and 1690 XP (P2); Proven work without a fight pays more than hunting (P6); live capture is a repeatable check against a fixed difficulty of 3. Quest XP has no rank gap, so farming the same recurring Dungeon job dominates (P3: 53 of 120 days were Old Crown level 2). Beyond rank E nothing exists: Veteran boards are empty, the world has no population above level 25, and pay stays at 600-800 gold from level 30 to 104 (P1, P7). Strongest levers at low rules cost: contract slots per guild rank, catch/drive difficulty by the creature's condition, exclusive opposing contract pairs (50 % coverage already today, P9), a trial contract for promotion, pay by actual effort, and quest XP using the existing rank-gap table. A follow-up family ran as a prototype through content.quest_families with no engine change (P5).

### Schmerzpunkte

| ID | Gewicht | Befund | Beleg | Urteil | Prüfnotiz |
|---|---|---|---|---|---|
| PP1 | high | Board is no choice: unlimited active contracts, abandoning costs nothing | P8: 5/5 notices accepted at once, all abandoned, gold 30->30; guild.js:142-183 has no cap | ungeprüft |  |
| PP2 | high | One path per contract; partial tier never generated | P1: 0 partial tiers in ~900 notices; recover.js:20 partial:false; composite weight 0 (rules.json:564) | ungeprüft |  |
| PP3 | high | Supply is a risk-free money/XP faucet | P2: Proven 12 rations (12 g) -> 380 g + 1690 XP, repeatable with full XP; Novice 3 g -> 45 g + 225 XP | ungeprüft |  |
| PP4 | high | Pay inverted against effort: non-combat work and capture pay more than combat | P6: Proven open/escort/rescue 400 g/2250 XP vs avg hunt 382 g/1551 XP; capture gold x1.39 of a hunt; workLevel lifted to L15 (core.js:263) | ungeprüft |  |
| PP5 | medium | Capture/drive are a repeatable check vs a fixed easy 3, independent of level/condition | field_action.js:66; AGI 10 = 76.9 %, AGI 30 = 90.9 %; U36-27: 525 g/2700 XP for a 90.91 % check | ungeprüft |  |
| PP6 | high | Quest XP has no rank gap; recurring Dungeon jobs make farming dominant | progression.js:79-82 vs 23-28; P3: 53x Clear Old Crown L2, L87 after 120 days (L56 with rank gap) | ungeprüft |  |
| PP7 | high | Nothing beyond E: empty boards, no populations >L25, flat pay from L30 | P1 Veteran 0 notices in 9 halls; habitat histogram max 25; P7 gold 600-800 from L30 to L104; families ranks ['Novice','Proven'] | ungeprüft |  |
| PP8 | medium | Promotion only copies the power rank; no trial, no privilege | guild.js:1111-1129; sim lab 07: promotion at L15-16, the 5 contracts are never binding; P3 Proven on day 8-12 | ungeprüft |  |
| PP9 | medium | High repetition and static frames; Dungeon slot always from the same ruin | P1: Alderwatch Novice 25 distinct of 46, Thornheart Proven 8/50 (41 hunts); recover.js 7 fixed items; U37-10 | ungeprüft |  |
| PP10 | medium | No stakes: failing/abandoning free, contracts without a window never expire | guild.js:179-183, 1005-1019; core.js:648 deadline null; windows only in 4 families (P1 10/46) | ungeprüft |  |
| PP11 | medium | No world consequences or follow-ups; mercy toward bounty heads is invisible | QUEST-10 decided but not implemented; blocks.js:73-78 counts surrender without effect; hunts do not change populations | ungeprüft |  |
| PP12 | medium | Dungeons are corridors of 3-5 fights without depth incentive | regional_dungeons.js, lore.json: 13 dungeons F/E, 2-3 slots per level, 1 resource node; ENT-30 linear | ungeprüft |  |

### Chancen

| ID | Idee | Löst | Regelaufwand | Spaßgewinn | Skalierung | Test |
|---|---|---|---|---|---|---|
| G1 | Contract slots per guild rank (Novice 2, Proven 3, ...); abandoning frees a slot only at the desk | PP1, PP10, PP8 (rank gets a privilege) | tiny | high | linear in rank, data only | P3 with cap: rejected top offers per day, trips to the hall; natural test counts board reads without acceptance |
| G2 | Catch/drive difficulty by creature HP: unhurt hard 10, <=50 % moderate 6, <=25 % easy 3; a failed attempt makes the creature act; death fails the catch | PP5, PP4 (capture), creates 'weaken without killing' tactics | small | high | HP fraction is rank-free; difficulty can follow rank gap from D | P4 extended with catch roll and counterattack; P4 already: mage Flame Lance 100 % overkill, basic attack 50 % window 100 % |
| G3 | Opposing contracts as an exclusive pair (hunt vs capture/drive of the same species); accepting one withdraws the other | PP2, PP11 (moral/professional choice with consequence) | small | high | any rank with hunt+capture/drive; no new content | P9 over time (today 50 % Novice, 28 % Proven); natural test: how often the player reads the reasons |
| G4 | Trial contract for promotion: one combat contract from the next rank's pool; only its full completion promotes; honest message when no trial exists | PP8, PP7 (empty Veteran becomes a clear world statement) | small | high | dynamic by definition (always the next band) | P3 with trial: day of promotion; combat sim win rate L15 vs trial target (Alderwatch: Ossuary Lord L20) |
| G5 | Quest XP x the existing rank_gap table of defeat XP (gold unchanged) | PP6 | tiny | medium | automatic | P3: L87 -> L56 in 120 days on quest XP only; needs owner decision (farm-nerf canon) |
| G6 | Pay by effort: non-combat work as minor without rank floor; Supply = goods value x1.5 without quest XP; same work at the same place pauses N days after completion | PP3, PP4, PP9 | small | medium | factors instead of amounts | P6 ratio to single hunt; P1 distinct titles target >=60 % |
| G7 | Rush bonus: some notices pay +25 % if turned in by day X (1.5x shortest round trip), checked at turn-in | PP10 (time pressure, rest-vs-push decisions) | small | medium | via rings and windows | Adventure-lab loop, strategy cautious vs hasty: bonus rate, deaths, HP on arrival |
| G8 | One follow-up per board from contracts completed in the last 7 days (stronger population, night watch at a reclaimed site) | PP11, PP9 | small | medium | rank-free | P5 prototype via content.quest_families without engine change: 8 follow-ups in 90 days |
| G9 | Bounty on one exceptional elite individual in the open (ENT-150/ENT-420), spawned at the site on arrival | named-monster fantasy outside dungeons, PP9 | medium | high | elite profile follows the population window | Combat sim elite L(window) vs PC; target 60-80 % solo wins |
| G10 | Make mercy vs trophy on bounties visible: spared = full pay, no boss trophy, enables a follow-up | PP11 (latent surrender rule) | small | medium | rank-free | Natural test: spare/kill ratio and follow-up uptake |
| G11 | Revive partial tiers: reclaim with 'site free, gear lost' partial, composite weight 1 | PP2 | tiny | low | rank-free | P1 counts partial tiers > 0 |
| G12 | Make the board rank-ready: pay formula instead of the table ending at L29, families without hard ranks, supply quantity by formula, supported_ranks up to Legend | PP7 | small | low | core purpose | P7 and P1 with a synthetic D population |
| G13 | Dungeon: visible race with rival company on bounties; depth bonus for clearing two levels in one descent | PP12 | medium | medium | rank-free | Living-dungeon simulation with company visits; canon check against 'nicht heimlich entfernen' and G4-B |

### Kanongrenzen

- Nur Gildenaufträge sind formal; keine Privatquests oder automatische XP (Kanon §6, QUEST-12)
- Feste Zielbedingungen, keine Schrittketten oder Skriptinterpreter; Ziel, Anker und Frist nach Veröffentlichung unveränderlich (QUEST-09)
- Teilstufe T1 fix 50 %, nur Wahl oder Unmöglichkeit; nur volles Ergebnis befördert; kein anteiliges Rangpunktesystem (QUEST-13, N14)
- Keine Ruf-/Haltungszahl, kein globaler Ruf (ENT-09, ENT-20)
- Dungeons linear, keine Seitenkammern/Schleifen (ENT-30, Kanon §7); neue Merkmale nur in neuen Dungeons (G4-B, ENT-151)
- Kein Farm-Nerf ohne Beschluss, keine PC-Skalierung, keine Beweistrophäen (Kanon §10)
- Keine überlappenden gezählten Jagden auf dieselbe Population, kein Kill-Verbrauch (Kanon §6, QUEST-03)
- Besondere Aufträge am bezeichneten Ziel erlaubt; seltene Individuen beschlossen (ENT-420, ENT-150)
- Folgeaufträge: max. einer je Brett, aus belegtem Gildenwissen (QUEST-10 N10-B)
- Kein automatischer Zuschlag pro Zielbaustein; Angebote nicht heimlich durch Fremde entfernen (Kanon §6)
- Nutzerpriorität U37-22: Gilde vorerst abgeschlossen, Fokus freie Welt; keine große Familienerweiterung
- Personen als Ziel nur gegen konkrete Taten (ENT-212)

### Durchgeführte Proben

- tools/quests/board.mjs --seeds 100: Novice pool 63, Proven 28, Veteran..Legend no offer in reach
- p1_boards.mjs 30 days x 9 halls x 3 ranks: 0 partial tiers; Alderwatch N 25/46 distinct titles, Thornheart P 8/50 (41 hunts); Veteran 0 notices everywhere
- p2_supply.mjs: Proven 3x (12 g -> 380 g + 1690 XP), gold 30->1134; Novice 3x (3 g -> 45 g + 225 XP)
- p3_career.mjs 120 days: L15 on day 7-11, Proven 8-12, Veteran 13-22; 53x Old Crown L2; quest XP only L87 without vs L56 with rank gap
- p4_weaken.mjs (engine combat sim, 300 seeds): mage Flame Lance vs wolf L12 100 % overkill; basic attack 50 % window 100 %, 25 % window 25 %; warrior 50 % window at 44 % own HP
- p5_followup.mjs: follow-up family via content.quest_families without engine change, 8 follow-ups in 90 days
- p6_prices.mjs: Proven open/escort/rescue 400 g/2250 XP vs avg hunt 382 g/1551 XP; Novice capture gold x1.39
- p7_scale.mjs: gold flat 600-800 L30-L104, XP 4500->15600; F->E dip 360->310
- p8_takeall.mjs: 5/5 accepted at once, abandoning without consequence
- p9_pairs.mjs: 50 % of Novice hunts (111/222), 28 % of Proven hunts have an opposite capture/drive twin
- Population histogram: 782 profiles, F 625, E 157, max level 25
- checkChance vs easy 3: AGI 5 62.5 %, AGI 10 76.9 %, AGI 30 90.9 %

## Welt, Reise und Rast (`welt`) – UNGEPRÜFT (Verifier abgebrochen oder nicht gestartet)

Bericht: [linsen/welt.md](linsen/welt.md)

**Zusammenfassung.** The world is large and well wired: the atlas graph, PULSE II, populations and 148 landmarks are all in place. But between choosing a destination and the start of a fight, the player has almost no decision that changes anything mechanically. Night is strictly worse. Route choice is only shown, never selectable. Who sees whom first is left to the narrator, even though the starting distance halves HP loss (sim: 92% vs 46%). Search and exploration give no engine reward. Rest is nearly a free full heal, and its choices (shelter, watch, duration) are mostly for show. Fixed counter-values make perception, watch and obstacle checks trivial from rank D on (94-98% success), and nothing is defined past rank E: no population at level 30 or above, and dungeons only at F/E. Recommended order: (1) a first-sight roll on engine danger halts plus perception and difficulty scaled with world rank; (2) a selectable sheltered route plus a camp choice (fire / hidden camp / watch) with night as a double-edged option; (3) a landmark find chain in which every site leads on to the next. All of these leave PULSE frequency unchanged, as canon U6-B and WELT-11 require. A pace lever (fast/cautious travel) was tested and rejected in that form.

### Schmerzpunkte

| ID | Gewicht | Befund | Beleg | Urteil | Prüfnotiz |
|---|---|---|---|---|---|
| P1 | high | Travel has one working lever (time of day), and night is strictly worse; route, mount and sneaking have no effect on the road | itinerary.js:4 shows the sheltered route read-only; routes.js:22-32 horse/coach unused; commands.js:1024 stealth only on arrival; Probe 2: night about 2x danger halts | ungeprüft |  |
| P2 | high | First contact is narrated, not rolled: the watch sets no distance and the narrator chooses the starting band | rules.json:707 'sets no distance'; combat sim: LONG start halves HP loss (92%->46%); playtest U37-25 wolves never react | ungeprüft |  |
| P3 | high | Exploration has no engine reward: 148 landmarks without content, repeat searches locked, no discovery XP | commands.js:2048 'never invent one'; features.js:234 searchedBefore; Probe 1/6 | ungeprüft |  |
| P4 | medium | Rest is a near-free full heal; risk is per turn, not per hour; shelter -1.5 pp; watch matters in about 5% of nights and costs recovery; inn has no benefit | pulse.js:237 one window per turn; Probe 3: 8h cut 13.5% vs 12% sheltered, danger 4.75%; STA 50%/h in code vs 25% in canon text | ungeprüft |  |
| P5 | medium | Passing events carry no stake and start no follow-up thread | pulse.js:896 'In passing only. No turn aside'; 15-27% of trips contain only passing events (Probe 2) | ungeprüft |  |
| P6 | medium | Time means little: no deadlines, no consumption, night only a penalty | quests/core.js:648 deadline null; rations never consumed (counter.js:25) | ungeprüft |  |
| P7 | high | Fixed counter-values become trivial at D+ | rules.json:543 creature_detection 5; watch moderate 6; feature DS 3-15, harm 4-20; Probe 7: 94-98% for focused builds from L30 | ungeprüft |  |
| P8 | high | Nothing is defined beyond E: no populations at level 30+, dungeons only F/E | habitats.js:149 spans; Probe 1: 0 profiles at 26+; regional_dungeons.js 10 F/E designs | ungeprüft |  |
| P9 | low | Travel gear for sale has no effect (rations, bedroll, waterskin, lamp oil) | prices.json, counter.js:25; only tools (tool_eases 1) and tent/tarp work | ungeprüft |  |
| P10 | medium | Field work and hunting only through contracts | field.js:92 fieldOptions, quarry.js needs a hunt contract; playtest U37-21 | ungeprüft |  |

### Chancen

| ID | Idee | Löst | Regelaufwand | Spaßgewinn | Skalierung | Test |
|---|---|---|---|---|---|---|
| O5 | First sight: on each engine danger halt (road or camp cut), one roll of best party PER vs group perception sets the start band, awareness and options (evade, ambush, hail) | P2, P1, U37-25 | small | high | Both sides scale (hero PER vs perception scaled from creature initiative); 59-78% for focused builds at every rank | probe_firstsight on 778 engine halts: 29-86% by build; next, feed the start bands into the combat sim |
| O7 | World with rank: creature perception = scaled group initiative, watch rolls against real group perception, feature DS/harm x(1+0.75*area rank) | P7, research J01 | small | medium | Its purpose: keeps specialist success at 70-81% from F to S; scales with area, never PC level | probe_scaling across all monster families; target band 65-80% focused |
| O1 | Selectable route: fast or sheltered, using the existing planner prefer:'sheltered' | P1 (route display-only) | tiny | medium | Rank-neutral; gains weight once D+ populations fill passes and forests | probe_routes: 23% of 2570 pairs differ, +25 min median, single cases 45%->26% danger |
| O3 | Camp choice outdoors: fire (recovery x1.5, always found) / hidden cold camp (danger must find you, else it passes) / watch; night gives +20% stealth, -20% first sight | P4, P1 night dominance, P9 | small | high | Recovery in %, stealth vs scaled perception | probe_camp: same window rate; fire HP 74->112%; hidden camp fights 4.3->2.7%/1.3% |
| O6 | Landmark finds: each of 148 sites holds one seeded find (cache, hidden campsite, guarded trial), and every site gives a lead to the next | P3, U37-22 free exploration | medium | high | Find value and DS follow area rank; D+ sites appear automatically with O8 | probe_discovery: 40% leads -> chain dies after 2.5 sites; leads always -> 11.2 sites in 3 days, PER sets yield (gold 54/91/112) |
| O11 | Passing traces write an atlas note pointing to a landmark find or a population lair, for a later choice | P5 | small | medium | Through O6/O8 | Count trace events per trip in probe_travel and the share leading to unvisited sites |
| O8 | Extend habitat level windows and regional dungeons into D+ bands on risk-4 areas | P8 | tiny | high | Is the scaling (content cost large) | Rerun atlas_stats window counts; travel probe with a D hero on risk-4 routes |
| O9 | Mounts, coach and ferry as mobility progression and a voluntary gold sink (travel lab) | P1, E+ gold sink | medium | medium | Passes and wilds stay slow, so D+ zones are not bypassed | probe_travel with horse speeds; windows about minutes/45 |
| O2 | Night as a double-edged choice: +20% stealth/hidden camp, -20% first sight without light | P1, P6 | tiny | medium | Percent modifiers, rank-neutral | Part of probe_firstsight/probe_camp (night factors already modelled) |
| O10 | Light deterministic weather per realm/day shifting cue weights, fire value, first sight and stealth | P6 | small | low | Rank-neutral | After O3/O5, check whether weather changes the choices players make |
| O4 | Rations as an optional sink: warm meal enables the fire-camp bonus, or a forced march | P9 | small | low | Value as % of recovery | Purchase rate and recovery gained per gold in a campaign sim |
| O12 | Free field work (forage, snares, scouting) in wild areas without a contract; once per area/day | P10, U37-21 | medium | medium | Yield follows local population | Yield per hour vs contract reward per rank |

### Kanongrenzen

- WELT-11: no lower PULSE chance, no second roll, no blanket safety, no permanent stealth, no complex camp system
- U1-B: on roads only danger or a blocking obstacle halts; everything else passes
- U6-B: watch and shelter change danger consequences, not frequency
- E2-A/E1-B: habitat changes composition, not frequency; atlas danger comes from evidence
- Mixed-rank world (.263): danger follows habitat/population, never PC level
- ENT-148: PULSE is never valuable
- ENT-16: no teleport or universal fast travel; WELT-28 route grades without km/pathfinding
- ENT-08, WELT-21/22/34: no agents, second state bank or background/politics simulation
- Canon s4/s10: no mandatory continues, no carry weight or pack management, no autonomous PC actions
- E-W1-A: voluntary sinks only, no upkeep duty; ENT-48: no farm nerf without a decision
- WELT-24 + commands.js:2048: no find without a world event; caches and traps belong to the engine alone
- Canon s1: player sovereignty, no mandatory confirmations

### Durchgeführte Proben

- atlas_stats/atlas_types: 392 wild areas, 148 landmarks, 0 population profiles >= L26
- probe_travel (200 seeds x 3 times): 3h trips 10-30% halt, night about 2x danger
- probe_rest (400 seeds): 8h cut 13.5% open vs 12% sheltered, danger 4.75%, cut after 215 min
- probe_routes (2570 pairs): sheltered differs in 23%, +25 min median, day danger halts 33->30.8%
- tools/sim/combat.mjs (200 runs each): LONG start or one foe fewer halves HP loss
- probe_landmarks: 3.9 landmarks within 3h of a town, nearest 92 min
- probe_scaling: fixed counter-values 94-98% at D+, scaled ones 59-81% stable
- probe_firstsight (778 engine halts): hero spots first 29-86% by build
- probe_pace/pace2: fast pace dominates (6.5% vs 7.8% unspotted danger) -> rejected
- probe_camp (1500 nights): fire HP 74->112%, hidden camp fights 4.3->2.7/1.3%
- probe_discovery/2: chain dies at 40% leads; always-lead gives 11.2 sites/3 days, PER sets yield

## Sozial, Gruppe und Gnade (`sozial`) – geprüft

Bericht: [linsen/sozial.md](linsen/sozial.md)

**Zusammenfassung.** Die soziale Ebene ist technisch reich (Party-Bedingungen, Regard-Facetten, Kapitulation, Rivalen-Kompanien), wirkt im Spiel aber kaum: Owner-Playtests zeigen 0 Regard-Notizen und 0 Beziehungs-Events in 668 User-Zügen. Menschliche Gegner geben auf dem Produktpfad nie auf (0 von 600 Kämpfen). Gnade wird bestraft: Kapitulation bringt 0 XP und keine Beute, die anschließende Hinrichtung dagegen volle XP. Begleiter sind unbegrenzt, und ihre Rekrutierung ist eine Blackbox. Kernempfehlung ist das Paket 'Gnade hat Gewicht': Überwinden-XP, ein Bruchpunkt mit dem Knopf 'Ergeben fordern' und eine Nachwahl (laufen lassen, entwaffnen, ausliefern). Dazu kommen eine Gruppenlizenz nach Gildenrang und eine lesbare Rekrutierung. Alles skaliert über die vorhandene Defeat-XP und contractReward.

### Schmerzpunkte

| ID | Gewicht | Befund | Beleg | Urteil | Prüfnotiz |
|---|---|---|---|---|---|
| S1 | high | Soziale Ebene im Spiel praktisch abwesend | p2/p2b: 0 Regard-Notizen, 0 relation.set/changed in 668 User-Zügen; Agenda/ownConcern ohne mechanischen Leser (knowledge.js:1007) | confirmed | I reran p2b and got the same result: 0 regard notes and 0 relation.set/changed in December owner play. Across all 248 logs there is 1 relation event (.220) and exactly one natural regard proposal (.320, shopkeeper 'warmth'), which was rejected under rule_evidence 'regard_evidence'. ownConcern is read by no rule (knowledge.js:1004-1007). Two caveats. First, part of the zero comes from the pipeline: the extractor is offered the regard form only for present people who share a memory with Alaric (v4/catalog.js:674-678), and v4/world.js:994-1005 requires the evidence to match the reply word for word. Second, the party itself is played (36 party.member events, 8 in U21 .276), so 'social layer absent' holds for relationships, not for the group. |
| S2 | high | Gnade bestraft, Hinrichtung belohnt | combat.js:576-590 gibt nach Kapitulation beim Töten volle XP; loot.js:108 schließt Ergebene von Beute aus; p7: Gnade kostet 60% eines Levels auf jedem Rang | confirmed | Code: combat.js:576-591 and 1437-1444, loot.js:108, Kanon §5 VERBINDLICH. The p7 figure holds: defeat XP is 60·L and a level needs 100·L (rules.json:43, 456-457). The cost of mercy is wider than the reader says. Sparing also loses class-growth feats (feats.js:43-64, personalDefeats skips surrendered foes) and passive insights (passive_insight.js:57, passive_growth.js:81). Killing after surrender restores XP only: no loot and no feats, because the surrendered flag stays set. In mercy's favour: surrender and flight still count for contract heads and dungeon slots (quests/blocks.js:73-77, field.js:10, living.js:316), so contract pay and quest XP are kept. |
| S3 | high | Menschliche Gegner ergeben sich oder fliehen nie | p3: 0 Kapitulationen/Fluchten in 600 Produktpfad-Kämpfen; combat.js:1242/1248 nur über erzählte Absicht; Kampfregie adaptive erzählt bei gewöhnlichen Gegnern nur Kommentar (combat_director.js:156) | confirmed | In the product path a foe flees or surrenders only on a narrated intent (combat.js:1240-1256). There is no HUD action to demand a foe's surrender; the composer only offers Alaric's own surrender (action_composer.js:470-490). My scan of all 248 logs found 0 foe surrenders. The cause is overstated, though. p3 proves nothing, because simulations without a narrator cannot produce an intent. In adaptive mode, any words the player types force a narrated round (combat_director.js:216 'own_words'), and U36 explicitly wants full narration when the player wants to talk (REVIEW .311:127). For an ordinary foe the talker beat is not even commentary in adaptive mode; it is silent (combat_director.js:234). A live test on 21.10.2026 did produce one surrender (comment at combat.js:576). |
| S4 | medium | Rekrutierung ist eine Blackbox | p4: Einladungs-Payload ohne PC-Level/Rang/Taten und ohne NPC-Level (party_actions.js:69-88); eine Absage sperrt die Situation | confirmed | The invitation payload (party_actions.js:251-252 plus invitationContext :62-90) carries no PC level, power rank or guild rank, and no NPC level. The player has more levers than gold, though. His own words (source) and the shared history with that person go into the call. The decline lock (party.js:38-42) lifts when the terms change (quest, amount, share, due, goods), when a contract becomes shared, or when the person shows a change of mind. That a level-up does not lift it was decided on purpose (GR2 S9). |
| S5 | medium | Begleiter sind XP-Senken, ihr Gold ist totes Kapital | p5: PC-XP 540/263/175/133 bei 0-3 Begleitern; p1: U22 Dole 85 Gold ungenutzt; splitPool combat.js:2160 | confirmed | Numbers reproduced: p5 gives PC XP 540/263/175/133, and p1 shows Dole with 85 gold and status 'left'. One part of the report is wrong: companions do cost loot. When a standard member is present, coin loot is split equally among qualified participants (loot.js:271-280, splitPool); only items stay with the carrier. Companion gold is spendable only as a pledge in a group surrender (surrender.js:414). The 'XP sink' framing ignores that the XP levels the companion (progression.js:68) and that companions cut the PC's HP loss from 27% to 1%. |
| S6 | medium | Keine Gruppengrenze, kein Preis für stärkere Begleiter | p6: PC L1 + Abenteurer L12 gewinnt 96% und erhält 504 XP pro Kampf (solo 0%); Review 276: Boss mit 5er-Gruppe trivial; PARTY-05 Cap offen | uncertain | I reproduced p6 (96% wins, 504 XP per fight). The same probe also shows the carry failing: against an elite ogre L6 the PC L1 + L12 pair wins 5% (PC dead 95%), against E-rank wolves 7%. Adventurers default to L3 (npc_templates.json:149). 'No group limit' is wrong as stated: dungeon gate capacity counts Alaric's party and shrinks with rank (rules.json:748: F/E 8, D/C 6, B 5, A/S 4; refusal at living.js:758). The owner's stated goal (U21 REVIEW §4) is that a suitable group of 3-4 should find it comparatively easy, with no foe scaling by party size, so the triviality is partly intended. 'No price for stronger companions' holds: the payload carries no levels. |
| S7 | low | Kampfhelfer kosten nichts | fight_help.js:68: kein Anteil, keine Beute, keine XP; keine Gegenleistung oder Schuld | confirmed | Mechanically confirmed: fight_help.js:5 and HELP_DECISION give helpers no share, loot or claim. Helpers get no participation entry (combat.js:339-343), so the PC keeps the full XP pool. Nuances: asking during a fight costs Alaric's turn (party_actions.js:122). The person may decline or set a condition such as 'pay first' and stays out until the story meets it (party_actions.js:301-310). Help can only be asked when a conflict is present (fight_help.js:26-33). |
| S8 | medium | Kein Ruf, keine Folgen von Verbrechen | Zeugen und Wachen reagieren nicht auf Tötungen; Haltung wirkt nur als ±20 Kampfhaltung (policy.js STANCE=20, delta.js:713) | uncertain | Confirmed: nothing happens automatically, and ENT-20 rules out a global reputation. STANCE ±20 is the only use of the attitude number (policy.js:17, delta.js:713). Not shown: that consequences are absent. The engine books consequences the story shows: authorities may fine or confiscate (envelope.js:83-93, booked in v4/world.js:5700-5716), a witness's hostile stance is booked and lets them open violence (policy.js opensViolence), and memories record who saw them ('seen'). No playtest data covers crimes, so 'guards and witnesses do not react' is not established by code or logs. |
| S9 | low | Viel Code für Belegauswertung ohne Spielwirkung | etwa 1.970 Zeilen Parsing in party.js/surrender.js/knowledge.js, Ergebnisse selten sichtbar | uncertain | The 1,973 lines are the sum of party.js 647, party_actions 312, party_rewards 227, surrender 434, fight_help 68, party_line 173 and ui_party 112. That total includes UI, reward splitting and tactic controls, so the share that parses free text is much smaller. knowledge.js is not part of it, contrary to the issue's evidence line. 'Rarely visible' is a judgment and conflicts with the U21 and U22 party runs. |
| S10 | low | Rivalisierende Kompanien unsichtbar | living.js:135-148 partiesFor belegt Slots mit eigenem Kredit; keine Begegnung, Ansprache oder HUD-Zeile mit Entscheidung | refuted | Rival companies are neither invisible nor without effect. The gate card shows FULL and current occupancy and refuses entry when the dungeon is full (living.js:758, 1337); the HUD row shows 'inside x/capacity' (living.js:1314). The narrator receives OTHER ADVENTURERS lines (living.js:622, 664, 1364), and company leaders are created as NPC entities (living.js:679-686). PULSE has a 'meeting' kind for companies (pulse.js:940-951); U21 opened one, and it became the way into his party. Invite and help work once a leader is present. A slot another company cleared does not cost Alaric his contract (living.js:1163-1176, ENT-344). What is true: there is no dedicated cooperate-or-compete decision. |

### Chancen

| ID | Idee | Löst | Regelaufwand | Spaßgewinn | Skalierung | Test |
|---|---|---|---|---|---|---|
| O1 | Überwinden-XP: Kapitulation, Flucht und vereinbarter Frieden geben die volle Defeat-XP; Hinrichtung danach gibt 0 | S2 | tiny | high | rangneutral über defeatXp (Level×12×Rangabstand×Typ×5) | p8: der XP-Pool bleibt bei Kapitulation unverändert statt 15-91% Verlust; Unit-Test onDefeat surrendered → Kill 0 XP |
| O2 | Bruchpunkt: Ein empfindungsfähiger Gegner wankt bei ≤25% TP, wenn seine Seite die Hälfte verloren hat oder er allein ist; Nebenaktion 'Ergeben fordern' als Knopf ohne Wurf; Elite und Boss ausgenommen | S3, Owner-Wunsch nach Knöpfen und kurzer Banditen-Regie | small | high | prozentbasiert, unabhängig von Rang und Level | p8-Prototyp: 0,47-0,91 Kapitulationen pro Menschenkampf, 0,5-1 Runden kürzer, PC-TP-Verlust gleich; Seeds 150 |
| O3 | Nachwahl nach Kapitulation: laufen lassen (Schuld-Thread, Salienz 3, kann zurückkehren), entwaffnen (Waffe und Münzen) oder ausliefern (Kopfgeld = 50% contractReward minor, scope 0) | S2, S1: Gnade erzeugt Geschichten und Beziehungen | small | high | Kopfgeld über pay_bands (L2 15 … L29+ 300 Gold); pay_bands müssen über L29 hinaus fortgeschrieben werden | p9-Werte; Szenario-Test: laufen gelassener Bandit taucht mit agreement-Salienz wieder auf (knowledge.js:1059) |
| O4 | Gruppenlizenz nach Gildenrang: Novize 2, Bewährt 3, Veteran 4, Elite und höher 5 Begleiter | S6, gibt dem Gildenrang Bedeutung | tiny | medium | wächst mit der Gildenbeförderung (guild.js:1111-1147) | p5-Matrix: Siegquote und PC-XP je Gruppengröße pro Rang prüfen; Einladung über dem Limit wird abgelehnt |
| O5 | Lesbare Rekrutierung: Level und Rang im Payload, Söldnergebühr für höherstufige NPC als eigene Bedingung, Knopf 'Gruppe suchen' am Gildenschalter | S4, S6, PARTY-02 Onboarding | small | medium | Gebühr proportional zur Levellücke | p4: Payload-Felder prüfen; Annahmequote nach Levellücke in Planner-Fixtures |
| O6 | Rivalisierende Kompanien sichtbar und ansprechbar machen (Begegnung im Dungeon, verhandeln, verbünden, verdrängen) | S10, S1 | small | medium | Kompanie-Level folgt dem Dungeonrang | living.js-Simulation: Anteil der Besuche mit Begegnung; HUD-Zeile hudRows:1305 |
| O7 | Begleiter kaufen von ihrem Anteil eigene Ausrüstung | S5 | small | medium | Händlerpreise nach Rang | p1-Fixtures: Gold vorher/nachher, Siegquote des Begleiters; zuvor ENT-108 beschließen |
| O8 | Schuld- und Versprechens-Threads in den Einladungs- und Hilfe-Kontext aufnehmen | S1, S7 | tiny | medium | rangneutral | p4: Payload enthält einen offenen agreement-Thread; Annahme-Fixture mit und ohne Schuld |
| O9 | Zeugen einer Tötung (Wachen) werden feindlich; Ruf erst später | S8 | small | medium | rangneutral | Szenario: Hinrichtung vor einer Wache führt zur Feindseligkeit; zuvor Beschluss zu Ruf und Kanon |

### Kanongrenzen

- Kanon §5: Kapitulation gibt kein Kill-/Defeat-XP; O1 braucht einen Beschluss
- §10 / ENT-22: keine unerwünschten Auswüchse oder Erzählschleifen
- ENT-09, ENT-20: deterministische Engine, das LLM erzählt nur
- KAMPF-07: gewöhnliche Banditen nur kommentiert (Owner-Review 311)
- ENT-32, ENT-77: Kampfregie und Haltung nur ±20
- ENT-78: Kopfgeld und Vertragsabschluss bei Kapitulation
- ENT-83, ENT-84: Party-Einladung als eine LLM-Entscheidung
- ENT-97/98, ENT-146/147: Party-Bedingungen und Anteile
- ENT-108: Begleiter-Ausrüstung offen
- PARTY-02: Onboarding gewünscht; PARTY-05: Gruppengrenze offen
- PROG-10: Levelkurve Level×100
- Owner bevorzugt Knöpfe im Videospielstil (Review 290)
- Keine Änderungen an Figuren-, Animations- oder Bühnendateien

### Durchgeführte Proben

- p1 U21/U22-Fixtures: Begleiter am Ende 'left', Doran mit 0 Gold, Dole mit 85 Gold ungenutzt
- p2/p2b Playtest-Korpus: 0 Regard-Notizen, 0 Beziehungs-Events, 44 Monster getötet, 0 Kapitulationen
- p3 Produktpfad, 200 Seeds je Gegner: Bandit 190 getötet/10 PC tot, Wache 197/3, Bürger 200 getötet; 0 Kapitulationen oder Fluchten
- p4 Einladungs-Payload: ohne Level, Rang oder Taten; erneute Einladung nach Absage gesperrt
- p5 Party-Matrix, 120 Seeds: PC-XP 540/263/175/133; Oger-Siegquote 0/12/43/79%; E-Wölfe 0/1/46/97%
- p6 Carry: PC L1 + L12 gegen 4 Goblins: 96% Sieg, 504 XP/Kampf (solo 0%)
- p7 Gnade: verzichtet auf 60% eines Levels auf jedem Rang (L3 180 XP … L95 5.700 XP)
- p8 Bruchpunkt-Prototyp, 150 Seeds: 0,47-0,91 Kapitulationen pro Kampf; heutige Regel -15 bis -91% XP-Pool, Überwinden-XP unverändert
- p9 Kopfgeld aus contractReward: L2 30, L4 90, L8 200, L12 350, ab L29 flach 600 Gold; Vorschlag 50%

### Vom Verifier ergänzt (übersehen)

- Coin loot is split equally with standard party members (loot.js:271-280), so sozial.md §1.4 and the Party × Wirtschaft row in §3 ('kostet ... aber keine Beute') are wrong; only items stay with the carrier.
- A group limit already exists and it shrinks as rank rises: dungeon gate capacity counts Alaric's party (rules.json:748: F/E 8, D/C 6, B 5, A/S 4; living.js:758). O4's licence, which grows with guild rank to 5, runs against this.
- Mercy costs more than XP: class-growth feats and style practice (feats.js:43-64 personalDefeats) and passive insight or trial evidence (passive_insight.js:57, passive_growth.js:81) exclude surrendered foes. O1 must change these too, or killing stays dominant.
- Flight already ends a contract head target and resolves dungeon slots, as surrender does (quests/blocks.js:73-77, field.js:10, living.js:316). Mercy keeps guild pay and quest XP and loses only defeat XP, loot and feats.
- In adaptive mode any words the player types force a narrated round (combat_director.js:216), and U36 keeps full narration when the player wants to talk. O2 therefore needs a HUD action and an engine condition, not a change to the combat narration; the 'demand surrender' button really is missing.
- Regard is tightly gated: the extractor gets the form only for present people with a shared memory (v4/catalog.js:674-678), and the evidence must match the reply. The only natural proposal (.320) failed regard_evidence, so O8 or any new reader of notes will get almost no input until this gate changes.
- The owner's stated balance goal (testrun_10b/user-20261130-143042-276/REVIEW.md §4): a strong F rank should clear a dungeon solo with rest and consumables, a suitable group of 3-4 should find it comparatively easy, and foes must not scale with group size. A Novice cap of 2 (O4) partly conflicts with this.
- Existing hooks for S7 and S8: a helper can set a condition such as 'pay first' (party_actions.js:301-310), and asking costs the turn in a fight. Authorities may fine or confiscate (envelope.js:83-93). The temperament label still reaches the invite and help calls (party_actions.js:252, 295), although it no longer decides anything in combat.

## Spielerlebnis und Sitzungsfluss (`erlebnis`) – geprüft

Bericht: [linsen/erlebnis.md](linsen/erlebnis.md)

**Zusammenfassung.** Der Besitzer spielt Avereth als HUD-Auftragsschleife. U38: 65 Eingaben, 0 getippte Prosa. Die Schleife (Brett, Reise, Kampf, Abgabe, Rast) dauert 4 bis 15 Minuten pro Auftrag. Echte Entscheidungen gibt es nur etwa 6 bis 10 pro Stunde bei 60 bis 70 Eingaben. Dem Kampf fehlt die Mitte: Routinekämpfe sind wegen schnellem Leveln, fester Welt, kostenloser Rast und konstanter PER 5 kostenlos, freiwillige Sprünge nach oben sind tödlich. Guard, Tränke und Flucht wurden nie benutzt. Die Welt erzeugt Haken (Threads), die in der Bühne nicht sichtbar und nicht anklickbar sind. U37 endete mit 10 offenen Threads, keiner verfolgt. Empfehlung mit wenig Regeln: anklickbare Fährten, Revierherren nach MON-07, Unruhe-Uhr je Dungeonebene, Kreaturwahrnehmung skaliert mit der Stufe, angekündigter Signaturzug für Elite und Boss. Alles skaliert über die Ränge und hält den Kanon ein.

### Schmerzpunkte

| ID | Gewicht | Befund | Beleg | Urteil | Prüfnotiz |
|---|---|---|---|---|---|
| ERL-01 | high | Rast kostenlos und sicher, auch im Dungeon fast folgenlos | pulse.js:56-71; U37: 65 % der Spielzeit Rast, 6x until dawn, 885 min Dungeonrast; Probe 9.3 A: 0 % Tod | confirmed | In a dungeon only 'danger' can interrupt a rest (src/v4/pulse.js:58-73). There is one draw per rest turn whatever its length (rules.pulse.base.dungeon 15 %). A danger brings only a free minion slot of the level (living.js:415-419), never an extra foe. U37c i71: pulse p=15, roll 47.21, closed, then 885 min booked. Rest was 3697 of 5710 game minutes (64.7 %). Caveat: outdoor camps are not safe; rest costs time but carries no risk in town. |
| ERL-02 | high | Kampf ohne Mitte: Routine trivial, Sprünge tödlich | U38: 51 HP in 5 Kämpfen; U35/U36 Tod; Probe 9.2: L13 gegen reale F-Gegner 0-18 % HP | uncertain | The extremes are measured correctly, but 'no middle' comes from the probe's choice of foes. With the reader's own tool against foes 2-4 levels below the PC, every fight is won at 14-77 % HP loss: Rogue L13 vs 2 goblins L9 56 %, vs L10 77 %; Warrior L13 23-42 % (verify_erlebnis/mid.json). The atlas has 60 regional populations at L4-11 and 23 at L12-14 (habitats.js:149 spans). The real problem is a narrow, steep band that the board, the Umland and the F dungeons rarely lead to. attrition.mjs also fights at L13 with the starter kit only, which overstates same-level lethality. |
| ERL-03 | high | Keine taktischen Kampfentscheidungen, nur Rotation | 1 Angriff je Anker (monsters.json); 0 Defensivaktionen oder Tränke in 45 Kampfeingaben (U37/U38) | confirmed | All 19 anchors have exactly one attack. On the planner path a creature attacks when in range, otherwise closes in (combat.js:1248-1256). The U37/U38 logs show 46 PC attack actions and no guard, potion or flight. Caveat: humanoid NPCs get up to 3 tactics per fight (guard, heal, feint; combat.js:1531, 1545-1600), so 'no patterns' holds only for creatures. |
| ERL-04 | high | Threads und Haken der Welt verfallen, Bühne zeigt sie nicht | U37: 10/12 Threads offen, 0 verfolgt; src/ui liest state.threads nicht; nur hud.js:238-245 | confirmed | src/ui has no reader of state.threads. The stage imports only characterRows and guildRankOf from hud.js, not worldRows (ui/model/panes.js:27). U37c: 12 threads, 10 open. Caveats: open threads come back into the narration as 'Anschlusshinweis' (hint_slot.js:198-215). Several of the 10 were hunt or dungeon signs the player dealt with anyway (t14, t70, t43, t117, t118), so '0 followed' overstates. |
| ERL-05 | medium | Erzählung auf Routine wird als Wartezeit erlebt | U38 8,4 min, U37 25,5 min Wartezeit; Zitate U36-22, U37-12, U35-10 | confirmed | Measured waits and user quotes exist (U35 REVIEW:69, U36 REVIEW:123, U37 REVIEW:45). Partly mitigated already: ENT-517 (.312) and U37-12 B2 (.316, CODEX_GEGENREVIEW_UND_PATCH:160). Travel to known places is still fully narrated. The U38 review (.320) has no wait complaint, so for the current build this is inferred, not reported. |
| ERL-06 | medium | Stealth sättigt, Kreaturwahrnehmung konstant PER 5 | checks.js:24-28; AGI 65 gegen E-Wache L19: 92,9 % | confirmed | checks.js:24-29 defaults creatures to creature_detection 5 (status 'proposed'). bookStealth passes no modifiers (checks.js:72-76; called from world.js:3371 and commands.js:2864). monsters.json has no 'detection' field. 65/70 = 92.86 %. This saturates only AGI builds (AGI 5 gives 50 %); humanoids with a sheet use their real PER. |
| ERL-07 | medium | Kampffreie Auftragsfamilien dominiert | U37: 0/10 recover/capture/guard/drive angenommen, hunt/head 5/5 | refuted | U38 (.320) accepted all 5 contracts, including interrupt (taken first), supply and capture; all completed (u38 events quest.status i9-i51). U37 also took reclaim and interrupt. Capture, guard, drive and reclaim are fight=true and paid at the animal's level as 'standard', capture with scope 0.7 (quests/families/field.js:77-80, 105-107), so they are not 'combat-free and cheaper'. Only recover (minor, scope 0.2-0.3, core.js:323, 332) is weakly paid, and U37 took 0 of 4. |
| ERL-08 | medium | Stufenaufstieg als Stat-Dump, Wachstum unsichtbar | U37 AGI +59; Angebote 57 Züge offen (U37-13); U38 0 Angebote | uncertain | The stat-dump part is confirmed: 5 points per level, linear, no thresholds (rules.progression); class_growth.js:44 weighs invested points at only x0.08. The 'invisible growth' evidence predates fixes: U37-13 named offers (A0 9e433fbf6, CODEX_GEGENREVIEW_UND_PATCH:97, 161) and U38-07 bow growth in .321 (CLAUDE_U38_UMSETZUNG_321:29). Not retested in a personal run since. |
| ERL-09 | medium | Gold ohne Ziel | U36: 759 g beim Tod ungenutzt; einziger Wunsch E-Dolch 930 g (U37-20) | uncertain | Wrong for early F, right for late F/E. U38 spent all 168 g on the bow (i55) and U37 spent 930 g on the E dagger, so gold drove decisions early. The economy simulation confirms a late surplus: end cash about 3400 G, 'too little to buy at the end of rank 2' (wirtschaft.md:165-166). U36's 759 g is a single case. |
| ERL-10 | medium | Sitzungen enden an Blockaden statt an Spielentscheidungen | U37-31 Boss fehlt; U39-01 Gildenschalter leer | refuted | Both cited blockers are fixed in .324. U37-31: the bounty is reachable after sneaking past (CODEX_GEGENREVIEW_UND_PATCH:131, 179). U39-01: counter person fixed (03_AKTUELLER_PROJEKTSTAND:9, commit c3c9b121). Both were technical defects, not open game-design issues. |

### Chancen

| ID | Idee | Löst | Regelaufwand | Spaßgewinn | Skalierung | Test |
|---|---|---|---|---|---|---|
| C1 | Fährten folgen: Threads als anklickbare Spuren mit deterministischer Auflösung (Individuum, Fundstätte, Person, Sackgasse) | ERL-04, freie Welt statt Gilde (U37-22) | small | high | Ergebnis folgt dem Regionsrang, keine Rang-Sonderregel | U37-Threads offline mit Tabelle auflösen; Ziel 1 Spur pro 15 min, 20-35 % Sackgassen |
| C2 | Revierherren: Elite-Individuum je Population (MON-07), Zeichen als Spuren, Trophäe | ERL-02, gezielte Jagd auf starke Einzelgegner | small | high | je Population in jedem Rang, Stufe = Fensteroberkante + 2 | Abnutzungsprobe Elite L+2 (Rogue L8: 76 % HP-Verlust); Häufigkeit je Region messen |
| C3 | Unruhe-Uhr je Dungeonebene: Rast +2, Fehl-Stealth +1, langer Kampf +1; bei 3 kein Hinterhalt, bei 4 Verstärkung beim Boss | ERL-01, Rast und Stealth werden Entscheidungen | small | high | Uhrlänge und Folgen nach Rang (F/E 4 Segmente, ab D 3) | Probe 9.3: Rogue 0 % auf 19 % Tod, Rasten selten; mit klügerer Politik auf 5-10 % kalibrieren |
| C4 | Kreaturwahrnehmung = 5 x (1 + 0,2 x (L-1)) x Temperamentfaktor | ERL-06, verdiente Hinterhalte | tiny | medium | automatisch bis S über die Stufe | Probe 9.4: U38-Proben 75-81 % auf 62-69 %; alle drei gelingen: 49 % auf 29 % |
| C5 | Angekündigter Signaturzug je Anker für Elite und Boss | ERL-03, Guard, Ausweichen und Trank bekommen Sinn | small | high | normal 0, Elite 1, Boss 2 Züge; ab C mehr | Simulation: Politik ignoriert gegen Guard bei Ansage; Ziel 15-30 % HP-Ersparnis |
| C6 | Kampffreie Aufträge zahlen zusätzlich mit einem Hinweis (Spur, Revierherr, Fundort) | ERL-07, echte Brettwahl | small | medium | Hinweiswert folgt dem Regionsrang | Annahmequote je Familie gegen U37 (0/10) |
| C7 | Attributschwellen (alle 15 Punkte ein kleines Merkmal) | ERL-08, planbare Hybridbuilds (U37-16) | small | medium | Schwellen fortlaufend bis S | Simulation Dump gegen Hybrid, Hybrid mindestens 90 % Schaden plus Zusatznutzen |
| C8 | Bekannte Routen ohne Neues nur mit Kurzkommentar, volle Erzählung bei Neuem | ERL-05 | tiny | medium | rangunabhängig | U38-Reisen nachrechnen, Wartezeit vorher und nachher |
| C9 | Wunschstück anheften und reservieren, mit Verhandeln am Tresen | ERL-09 | tiny | medium | Meister- und Exzeptionalware je Rang | Goldverwendung im nächsten persönlichen Lauf zählen |

### Kanongrenzen

- Keine PC-Levelanpassung der Gegner (02 §5/§10)
- Keine Warnung beim Dungeonabstieg (U35-02)
- Nur Gildenquests formal; freie Hilfe ohne Quest-XP (02 §6)
- Kein Ruf- oder Haltungszähler (ENT-09/20); kein Nemesis, kein Wachstum über Zeit (MON-07)
- Keine Traglast, Pflicht-Continues, Farm-Nerfs ohne Beschluss, unnötige LLM-Aufrufe (02 §10)
- Sichere Unterkunft bleibt sicher (WELT-03/11)
- Kein First Strike; Hinterhalt-Krit x1,5; Haupt- und Nebenaktion
- Dungeons dürfen tödlich sein, müssen nachvollziehbar sein (02 §7)
- Aushänge nicht heimlich entfernen (02 §6)
- Gilde vorerst abgeschlossen, Fokus freie Welt (U37-22)

### Durchgeführte Proben

- timeline.mjs: U38 65 Eingaben, 50 HUD, 0 Prosa, 63,5 min; U37 134 Eingaben, ca. 113 min aktiv
- Wartezeit: U38 25 Erzählungen, 8,4 min; U37 52, 25,5 min
- decisions.mjs: U38 R17/Ro34/S13; U37 R38/Ro66/S28; gewichtig ca. 6-10 pro Stunde
- encounters.mjs: U38 5 Kämpfe, 5 Hinterhalte, 51 HP; U37 13 Kämpfe, 323 HP, 0 Defensivaktionen
- Ereignisse U37: 65 % Rast, PULSE 7/56 geöffnet, 10/12 Threads offen
- attrition.mjs: gleichstufig 40-100 % HP pro Kampf, reale F-Gegner ab L8 0-24 %
- dungeon_clock.mjs: Rogue L6 Tod A 0 %, B 6 %, C 19 %, D 36 %; Warrior A 0 %, C 28 %; Mage ist ein Politik-Artefakt
- checkChance: Stealth heute 75-93 %, skaliert 62-77 %
- Statisch: pulse.js:56-71, checks.js:24-28, commands.js:2070, class_growth.js:25/219, keine Threads in src/ui

### Vom Verifier ergänzt (übersehen)

- The world has a level ladder, not 'wilds L1-3': regional populations number 18 at L1-3, 30 at L4-7, 30 at L8-11, 23 at L12-14 and 26 at E L15-25 (habitats.js:149 spans; monsters.json outdoor F windows up to L14). F dungeons are capped low by role_spans (boss 0.35-0.6 of the band, rules.json:745), and deeper floors carry their own rank (living.js:202-209; Mossback level 2 is E).
- A middle band exists: with the reader's own tool, foes 2-4 levels below the PC cost 14-77 % HP at 100 % wins (verify_erlebnis/mid.json). It is narrow and hard to reach, not absent.
- 'Seek stronger prey' has existed since .289: a search with 'stronger' words targets the area's strongest population (pulse.js:436-441, domain.js:871-877). The 'strong' variant (+20 % HP/ATK) appears 10 % of the time, 35 % when sought, with best-of-two level draws (quarry.js:147-155). This is the natural base for C2 and U37-21; only a HUD button is missing.
- Threads are not dead: open threads come back into the narration as 'Anschlusshinweis' (hint_slot.js:198-215), set place freshness for travel (travel_options.js:53-57), and quarry signs count as hunt progress. Only the stage display is missing.
- Humanoid NPC combatants have up to 3 tactics per fight: guard when hurt, self-heal, feint against high DEF (combat.js:1531, 1545-1600). Dungeon rosters mix ranged and rear foes (living.js:424-431). Signature moves (C5) are only needed for creatures.
- Resting outdoors is risky: PULSE chance rises to 40 %, and danger, obstacle or strange interrupt a camp with or without shelter (rules.pulse.additive; pulse.js:67-73), with a watch check (pulse.js:267-281). A full heal takes up to 10 h at 10 % HP per hour (rules.json:582). The U36 death followed a short rest at 66/180 HP, so rest costs time; what is missing is a reason to save time.
- Only field contracts with a window have deadlines: interrupt, rescue, guard, drive (field.js:93-122; guild.js:622-623). Hunt, head and clear have none, and each new day refreshes the board (guild.js:1078-1085). 'Rest until dawn' is therefore also board farming, which a dungeon or rest clock (C3) has to account for.
- Internal inconsistencies: §2.4 repetition counts (6/14 and 9/32) disagree with the tool output (sameSkillAsPrev 5 and 6). §9.2 calls L4 minions and L2 wolves 'real' foes for L13. §1.6 and §3.4 class guard, drive and capture as combat-free although field.js marks them fight=true.

## Kanon, Register und Rückstand (`kanon`) – geprüft

Bericht: [linsen/kanon.md](linsen/kanon.md)

**Zusammenfassung.** Avereth leidet an einem Stau entschiedener, aber ungebauter Spaßmechaniken, nicht an Ideenmangel. 25 Spieldesign-Einträge sind beschlossen und ungebaut (u. a. MON-07, PROG-16, QUEST-10/12, HANDEL-08, KAMPF-18/19/20), 34 nur teilweise gebaut. Das Verknüpfungsaudit .315 ist in .317 zu 32/33 behoben (MV-15/GV-11 teilweise). Offen sind keine Bedienwege mehr, sondern Konsequenzketten: Taten→Welt, Material→Handwerk, Aspekte→Kampf, Hinweis→Ertrag, Population→Ausnahmetier, Hilfe→Verbündeter. Der Kanon verbietet vor allem Bürokratie, PC-Skalierung, Punktesysteme, nicht-deterministische Zufallsschleifen und vom Narrator erfundene Mechanik, aber kaum spaßstiftende Mechaniken. Jenseits von E gibt es nur Formeln: Gold ab L30 konstant 700, Effekte und Skills nur F/E, D–S-Klassen fehlen. Proben: Elite-Einzeltiere sind HP-Schwämme (Rest-HP 82–97 %). Gewaltfreie Aufträge zahlen 25–40 % weniger Gold. Ein Level kostet auf jeder Stufe 1,67 gleichstufige Kills. Empfohlener Kreislauf C2→C1→C6→C4→C7→C5→C8 aus vorhandenen Bausteinen, ohne Kanonbruch.

### Schmerzpunkte

| ID | Gewicht | Befund | Beleg | Urteil | Prüfnotiz |
|---|---|---|---|---|---|
| S1 | high | Stau beschlossener, ungebauter Spaßmechaniken | register.json: 25 beschlossen+nicht umgesetzt, 34 teilweise (P5); Etappen .309–.324 waren Infrastruktur und Darstellung | confirmed | Recounted register.json: exactly 25 'nicht umgesetzt + beschlossen' and 34 'teilweise + beschlossen'. Two corrections. First, 9 of the 25 are explicitly D+ preparation with no F/E approval (KAMPF-18/19/20, PROG-13/14/17/18, MON-08, HANDEL-09; their 'bedingung' field says existing F/E approvals stay unchanged), and 4 are administrative (QUEST-16/17, HANDEL-13/14). That leaves roughly 11 fun mechanics buildable at F/E. Second, the claim that stages .309–.324 were only infrastructure and display is false: they shipped gear effects (.309), 51 PULSE encounter families (.314), crit, ambush and Guard (.315), arrow effects (.318) and six starter styles (.322) (03_AKTUELLER_PROJEKTSTAND.md lines 19/47/62/64/81). |
| S2 | high | Welt außerhalb der Gilde ohne mechanischen Ertrag | G01: 17 Läufe ohne Fundstätte, außerhalb Dungeons 0 Elite/0 Boss; Kanon §8 PULSE II: Gelegenheit bucht keinen Ertrag | uncertain | The core holds. There are no world-anchored find sites. No code outside dungeon slots assigns 'elite' (grep of population.js, quarry.js, pulse_encounter.js and world.js finds nothing). A PULSE opportunity books no yield (02_DESIGN_KANON.md:138). But 'no mechanical yield' is wrong. Free hunting exists, including a search for stronger prey (commands.js:1181-1189; monsters.json variation hunt_pct/sought_pct). Every kill gives loot and XP (loot.js:72). A PER search can find hidden things (commands.js:1197, ENT-446). Regional dungeons have been on the atlas since .294. The G01 census was taken on .277 (30.11.), before .289 and .294. |
| S3 | high | Einzelgegner sind HP-Schwämme ohne Signatur | P3: Wolf L4 Elite 90 % Rest-HP, Eber L7 Boss 67 %, alle 100 % Sieg; monsters.json ohne Resistenzen, KAMPF-04 nur vorgeschlagen | confirmed | Recomputed remaining PC HP from the P3 JSONL files: 97.5/90.3/61.5 (min 27)/91.2/82.0/66.7/.../23.2 (min 6.5)%. The 19 monster anchors in monsters.json have no resistance or weakness fields. Corrections: ENT-238 (a user decision) already names charge or pack tactics as the first signatures, so this is more than a proposal. monsters.json elite_boss_text allows an elite one defining trait, but the engine has no primitive for it. Some weak differentiation exists: the DEF/MDEF split (armored_beast DEF 5, spirit MDEF 5) and magical ranged foes (spirit, goblin_shaman at MEDIUM). |
| S4 | high | Keine Unterstützung von Verbündeten möglich | Kein Skill mit Verbündetenziel (combat.js/skills.js); Forschung J §0.3; KAMPF-18 ungebaut | confirmed | Every non-attack effect is marked on:'self' (src/skills.js:24-37). itemAction affects only the actor (src/combat.js:1029-1045). The only lever toward allies is the companion tactic 'protect' (party.js:520-530), and it retaliates rather than intercepts (02_DESIGN_KANON.md:219). |
| S5 | medium | Ausrüstungseffekte nur Zahlenboni | gear.json:718ff: 14 Varianten, alle stat_bonus/resist/max_bonus/cost_reduction; Elementar/Krit fehlen trotz Kanon §8 | confirmed | All 14 pool entries (gear.json:718ff) are stat_bonus, resist, max_bonus or cost_reduction, ranks F/E. Slightly overstated: 8 of the 14 are conditional (foe_engaged, hp_at_most_pct, skill_in, ambush_opening), so they are situational rather than flat numbers. Of the canon priorities (02:337), resistances, resources and skill specialisation are covered; only elemental damage and crit are missing. |
| S6 | medium | Aspekte (Fire/Ice) ohne Kampfwirkung | src/skills.js:89–93 nur Validierung; einzige Zustände Frost-/Widerhakenpfeil combat.js:486/527 | confirmed | src/skills.js:90 says 'nothing in the engine acts on them'. Aspects otherwise appear only in UI, growth matching and academy labels (fe_market.js:10-16). The only enemy conditions are Frost (target DEF -2) and Barbed (+10% incoming damage) (gear.json ammunition.effects; combat.js:486/527). |
| S7 | medium | Gewaltfreie Auftragsfamilien schlechter bezahlt | P2 L15: Jagd 345g/1800XP, Vertreiben 250g, Lebendfang 210g/1350XP (core.js:60–63) vs ENT-113 | refuted | core.js:76-95 (noticeRates) discounts only live capture (BRING with an animal) and DRIVE. Every other single obligation (rescue, escort, recovery, procurement, reach) gets [100,100] (core.js:113), which pays 400 g/2,250 XP at L15, more than a hunt at 345 g/1,800 XP (the reader's own P2 table). Only bounty (115%) and clearing (110%) carry a combat premium. The discount is a documented effort calibration (FE-econ.md:15, :34: the capture discount does not apply to a rescue with a deadline) and sits inside ENT-113's 0.5-1.4 calibration range. What remains true is narrow: E live capture at 52%/60% is the lowest rate. |
| S8 | high | Ökonomie und Inhalte enden bei E | pay_bands bis L29, core.js:103 → 700g konstant ab L30 (P2); F→E-Delle 475→345g; Skills 54×F; class_growth.js:219 | confirmed | pay_bands end at L29 (rules.json:565). core.js:103 falls back to bands.at(-1), so gold stays at 700 g, and the family rates apply only to levels 29 and below (core.js:111). The 475 to 345 g dip was recomputed. Corrections: L30+ contracts cannot be reached today, because there are no D populations, Veteran needs Power Rank D (guild.rank_power), and ENT-187 (user) locks D content. 'Skills 54×F' understates E: E skill calibration exists (rules.json skill_design.e_rank), E skills come through growth offers (.322 P6), and E gear through rank_scaling. |
| S9 | medium | Level billig und routiniert, Meisterschaft teuer | P1: 1,67 gleichstufige Kills/Level auf allen Stufen; P1→P5 11–33 Kämpfe mit PP-Schranke Level−4; ENT-105 | confirmed | The XP formula is 60·L per equal-level kill against a 100·L threshold, so about 1.67 kills per level (progression.js:23-28). PP base is 12 and f_balance is 50/75/100. Missed: off-combat practice gives 12 PP per known skill per game day after 60 minutes (rules.json:267 growth.train_pp; growth.js:526-537). Mastery is therefore gated by in-game time, not by fights: C1 P1 to P5 takes about 17 practice days, and several skills can be practised in parallel. ENT-105 (user) keeps the pace under observation on purpose. |
| S10 | medium | Taten nur Kampf, ohne Weltwirkung | feats.js:6 nur giant/odds/survival/development; ENT-104-Kandidaten (Rettung, Erkundung) fehlen | confirmed | feats.js:6 defines four kinds. They are used only by classQuality (feats.js:134-145), as evidence for class evolution (class_growth.js:119-122,151) and in the #feats panel (commands.js:567). Neither the world nor the narrator reacts to them. Minor correction: 'development' is not a combat feat. |
| S11 | medium | Positionsspiel ohne Nahkampfkonsequenz | Kein First Strike, kein Abfangen (ENT-371), Warten verfällt (ENT-521), Schutz fängt nichts ab (Kanon §5 K4) | confirmed | Confirmed in its narrow form: no First Strike (02:239); no melee binding, opportunity attacks or interception (02:215, ENT-371 'for now'); waiting forfeits the turn (02:251); 'protect' intercepts nothing (02:219). 'No consequence for melee' is overstated: Guard is a side action (02:249), aggressive foes react to an open approach (ENT-521), and foe_engaged gear/passives, caster_engaged area skills and sidestep/partial cover at range (combat.js:465) all reward or punish positioning. |
| S12 | low | Lineare Dungeons ohne Routenwahl | Kanon §7 D1a, ENT-30 (Nutzer); Hort MON-06 zurückgestellt | confirmed | ENT-30 is marked 'ausgeschlossen' by the user. regional_dungeons.js builds a fixed slot sequence per floor, and MON-06 is deferred. This is a deliberate user decision, not a gap. |
| S13 | low | Hindernisproben binär, kein Erfolg mit Preis | src/v4/features.js:206–226 FAILS → unverändert; WELT-10 nur gewünscht | confirmed | features.js:194-226: success marks the feature passed or disabled; failure leaves it unchanged and deals harm if it is a hazard. A retry with another method or a tool is allowed, and a tool makes it one step easier. There is no success at a cost. WELT-10 has status 'gewünscht'. |
| S14 | medium | Proben und Stealth jenseits E trivial | Forschung J01: very hard 84–88 % ab D, Stealth 94 %; PROG-17/MON-08 ungebaut | confirmed | checks.js:9-13 computes A/(A+O). very_hard is 15 (rules.json:540, status 'proposed') and creature detection is fixed at 5 (checks.js:28). J01 was measured on .277, but the formula is unchanged in .324. It is understated: a Rogue L5 with AGI 16 against detection 5 already succeeds 76% of the time, so stealth against animals is easy from F rank. |

### Chancen

| ID | Idee | Löst | Regelaufwand | Spaßgewinn | Skalierung | Test |
|---|---|---|---|---|---|---|
| C1 | Ausnahmetier mit Zeichen als being-Anker, Elite-Profil plus eine Signatur (MON-07, ENT-150/148) | S2, S3: Erkundungsziel, Geschichte ohne Narratormechanik | small | high | Rang aus Populationsfenster; Signaturen wachsen mit D-Familien | Seed-Verteilung über 1000 Seeds; combat.mjs Elite+Signatur; Kette Gerücht→Kampf→Tat→Fold |
| C2 | Gegnersignatur Ansturm: angekündigt, 2 Bänder, ×1,5, Ausweichen/Guard kontert (KAMPF-04, ENT-238) | S3, S11: Lesen und Reagieren im Kampf | small | high | Faktor und Bänder je Rang; D-Reaktionsfamilie kontert | Sim mit Policy ignoriert/weicht aus; Ziel ≥15 Pp Rest-HP-Differenz |
| C3 | Verbündetenziel für vorhandene Schutz-, Heil- und Buff-Effekte (KAMPF-18) | S4: Party-Unterstützung | small | high | Beschlossene erste D-Familie Schutz; F/E-Vorgriff braucht Nutzerentscheidung | Sim mit ally-Seite; Partyverluste und Kampfdauer messen |
| C4 | Fundstätten-Anker v1: 0–2 seed-feste Fundorte je Landschaft mit Katalogfund (WELT-24, ENT-148/149) | S2: freie Erkundung lohnt mechanisch | medium | high | Katalog nach Gebietsrang; Legendenanker für A/S | Platzierungsprobe über Seeds; Farmhebel wie G02 (Ziel ≈0,15) |
| C5 | Meister als Weltanker mit prüfbarer Lehrbedingung (PROG-16, ENT-154, ENT-237 T-C) | Fehlende Fernziele, Lernquellen ungenutzt | small | high | Zugangsachse ENT-228 ohne Freischaltleiter | Kette Tat→Bedingung→Lernsitzung→Skill→Fold; Ablehnungsfall |
| C6 | Tatenbuch Phase 2 (Erstentdeckung, Rettung, Schutz) plus Titel als Weltwahrnehmung (PROG-08, ENT-237 T-D) | S10: Anerkennung außerhalb Kampf | small | medium | Taten nach Lücke/Rang; Titel als Meisterbedingung | Unit je Tatart; Tokenbudget Erzählerkontext |
| C7 | #goal für Wesen, Fundstätte, Meister, P-Stufe, Gildenrang (QUEST-12, ENT-156) | Ziele nur für Reisen (intents.js) | small | medium | Ziele kommen aus Rang-Content | Revision/Fold der Intents; Kette Ziel→Erfüllung→Tat |
| C8 | Ein kausaler Folgeauftrag je Brett aus gildenbekannten Fakten (QUEST-10, ENT-65) | Unverbundene Bretter, fehlende Konsequenz | medium | high | Gleiche Regel je Rang | Brettgenerierung mit gesetzten Fakten; QUEST-03 kein Doppelcredit |
| C9 | Anfertigung beim Handwerker mit Wahl aus 2–3 Pool-Effekten (HANDEL-08, ENT-153/497) | S5: Beute endet im Verkauf, Effekte nur Zufall | medium | high | Materialrang = Stückrang; D+ erweitert Pool | Ökonomieprobe Einnahmen vs Preis; Farmhebel; Kette Jagd→Material→Abholung |
| C10 | Zustandsliste (Frost, Wunde, Taumeln, Brennen) und Aspekt→Zustand (KAMPF-20, ENT-233/249) | S6: elementare Identität | medium | medium | Wirkungsschwellen je Rang, keine Immunität | Sim Aspekt-Build vs Basis; Cap-Prüfung |
| C11 | Lauern als Hauptaktion: erster Gegner im Band wird vorab angegriffen (KAMPF-12 C) | S11: Warten und Nahkampfschutz | small | medium | Riposte/Parade als D-Reaktion | Sim Kiting vs Nahkampf; Dominanzprüfung; braucht Nutzerentscheid wegen ENT-371 |
| C12 | Siedlungskalender f(seed,Ort,Tag): Markttag, Fest, Händlerzug (WELT-21, ENT-64/155) | Statische Städte | tiny | medium | Ware nach örtlichem Rang | Häufigkeitsprobe über 30 Spieltage |
| C13 | Fail-forward: Erfolg mit Preis (Zeit, STA, Lärm, Schaden) bei Hindernissen (WELT-10) | S13: Sackgassen | small | medium | Mit Hindernisrang C14 | Ausgangsverteilung über Stat und Schwierigkeit |
| C14 | Rang an Hindernissen, Proben und Kreaturenwahrnehmung (PROG-17, MON-08, ENT-230/231) | S14: Stealth/Proben trivial ab D | small | medium | Ist die Skalierung selbst, am Objekt nie am PC | J01-Neuberechnung mit/ohne Objektrang |
| C15 | Obere F/E-Etagen mit einem artgerechten Bossgefolge (PROG-11, MON-04) | S8: leeres oberes Band (U37 nach E ein Kampf) | small | high | Rollenfenster je Rang | Sim Boss+1 Gefolge gegen E-Builds |

### Kanongrenzen

- Engine bucht alle Mechanik, Eventlog einzige Wahrheit, keine zweite Zustandsbank (Kanon §2, ENT-08, ENT-409/410)
- Narrator erfindet keine Mechanik, Effekte oder Elite; Designation Lock (§8 Ruleset 2, §4, MON-07)
- Spielerhoheit: keine autonomen PC-Handlungen, kein Autopilot, Kauf/Kampf/Abrede autorisiert (§1, §10, ENT-07)
- HUD und Freitext gleicher Handler, UI-Aktionen 100 % deterministisch (01, 17.12.)
- Stärke folgt Ort/Population/Rang, nie PC-Level (§5, ENT-05, ENT-460)
- Seed+Zug, Swipe würfelt nicht neu; max. ein PULSE-Wurf je Zug (§8, ENT-13/161)
- Gelegenheit bucht keinen Ertrag (ENT-519); Ertrag nur über einmalige Anker (ENT-148)
- Keine XP-Senkung, kein Farmnerf, kein Levelcap (ENT-48/460/187)
- Verworfen: Traglast/Hunger (ENT-01), Klassenbäume/Freischaltleiter (ENT-03/255), Beziehungspunkte (ENT-09), globaler Ruf (ENT-20), Nemesis/Moralzahl/Lootbox (ENT-22/28), Pity/Reroll/Erschwernisbonus (ENT-161)
- Nutzerentscheide: lineare Dungeons ohne Seitenkammern (ENT-30), kein Abfangen vorerst (ENT-371), kein First Strike (R2-05), keine F2–4-Entschärfung (KAMPF-21), kein Downed/Rettung (ENT-12)
- Signaturen nur mit Enginewirkung und Gegenmittel; Intent nur für starke Angriffe (KAMPF-04, ENT-19)
- Taten ohne Klassenwirkung, ohne Bonus für Erschwernis (ENT-81/104/157/251)
- Registereintrag ist keine Bauerlaubnis; Reviewer-Ablehnungen nur per Nutzer wiederbelebbar (01 §Register)
- Mechanik-Anschlusscheck mit systemübergreifender Kette und Fold/Reload Pflicht (01, seit 19.12.)
- Keine unaufgeforderte Kampf-/Ökonomie-Neubalance; keine Save-Migration pre-Beta (01)

### Durchgeführte Proben

- P1 probe_xp.mjs: 1,67 gleichstufige Kills je Level auf allen Stufen; je Rangband ≈25 Kills/10 Aufträge (F 10.500 bis S 145.500 XP); PP P1→P5 C1 16,7 / C3 33,3 Kämpfe (f_balance 50/75/100 aktiv, skills.js:296)
- P2 probe_reward.mjs (contractReward): L15 Jagd 345g/1800XP, Lebendfang 210g/1350XP, Vertreiben 250g; F→E-Delle 475→345g; ab L30 alle Familien 700g konstant
- P3 combat.mjs seed 100, 300 Läufe je Szenario: 100 % Sieg überall; Elite-Einzeltier 82–90 % Rest-HP, 3 Wölfe 61 % (min 27 %), Eber L13 Elite 23 % (min 7 %)
- P4 Code/Content: Skills 54×F, Gear 22F/1E, Effekte nur F/E und numerisch, Aspekte wirkungslos, kein Verbündetenziel, 4 Tatarten, D–S nicht implementiert (class_growth.js:219), Hindernis binär (features.js:206–226), .317-Funktionen in .324 vorhanden
- P5 register.json: 213 Einträge, 521 ENT; 153 Spieldesign, 25 beschlossen-ungebaut, 34 teilweise; Ablehnungen Reviewer 13, Kanon 12, Nutzer 9, Fachplan 7

### Vom Verifier ergänzt (übersehen)

- Off-combat practice grants 12 PP per known skill per game day after 60 minutes (rules.json:267 growth.train_pp; src/v4/growth.js:526-537), so mastery is not only fight-gated.
- Goals beyond travel already exist: learning goals with a verified teacher, study, and Ordinary Passive stat-training goals (src/v4/growth.js:1-20). C5/C7 should build on these, not on intents.js.
- Elite kills already have a special-loot hook: 25% chance (gear 50%, fine/superior); guardian and boss first kills are guaranteed (monsters.json:554 loot.special.tiers; special_rewards.js:15-18). A C1 'Alpha' gets this reward path for free.
- Named uniques exist (Floodwatch, Night's Due) and are bound to dungeon floors (gear.json:1037 equipment_effects.uniques), so the one-off world-find path for C4 is partly there.
- Rescue, escort, recovery and procurement contracts pay 100%, more than a hunt at E. Only live capture and drive are discounted; bounty (115%) and clearing (110%) carry the combat premium (core.js:61-62,76-95,113).
- The world outside the guild already yields: free hunting with a 'stronger prey' search, a PER search for hidden things, and atlas regional dungeons since .294 (commands.js:1181-1197; ENT-446/460).
- Evidence age is not stated: the register's meta.produkt is cd5a9536 (.277), and the G01 and J01 numbers were measured on .277 (Forschung J 10_PROTOTYPEN.md:7), before .289/.294/.309/.315 changed the world, gear and crit/ambush.
- 9 of the 25 'beschlossen' backlog items are D+-gated with no F/E approval. KAMPF-18 (C3) and KAMPF-20 (C10) as F/E builds need a new user decision, not just a build order (register 'bedingung' field).

## Simulation und Messbarkeit (`simulation`) – geprüft

Bericht: [linsen/simulation.md](linsen/simulation.md)

**Zusammenfassung.** Avereth has fast, deterministic simulators that call the real engine: the A0 combat harness runs about 1 ms per fight, and the adventure lab runs 336 careers from F to E in 46 s. None of them measures fun. They report survival, days, gold and inputs, but not how much a decision matters, how tense a fight is, how varied the play is, or whether risk pays off. The A0 harness has bugs. A stale action chosen before the enemy moves breaks 12.9% of baseline fights. Tactic and level are mixed together in the baseline. By default it tests the weakest build: all points in the Favored Stats, the trap build. The lab is built on .314 and refuses to start on .324 because of a hash guard. After a probe-only rehash it runs, and 55 of 69 lab tests pass. Probes on .324 show four things. Fights take about 1 to 3 own decisions, and most of them make no difference. 86% of baseline cells end almost always in a win or almost always in a loss. Risk no longer saves time: the risky player is about 0.2 days faster than the cautious one but has 108 more deaths. A hunt-only player spends 84% of world time waiting for the board. Recommendation: a three-stage fun bench (combat cell, career, session) with nine metrics computed from existing outputs, paired seeds, and results per rank band.

### Schmerzpunkte

| ID | Gewicht | Befund | Beleg | Urteil | Prüfnotiz |
|---|---|---|---|---|---|
| SIM-01 | high | A0 sim:combat picks the action before enemy turns, so the planned step becomes illegal | tools/sim/combat.mjs:59,63; src/party_line.js:109; 2,816 of 21,800 baseline fights fail; 27 of 218 scenarios fail completely | confirmed | The numbers reproduce exactly: 2,816 of 21,800 fights fail and 27 of 218 scenarios fail completely. Every failure is the 'Already ENGAGED. No step is possible.' message (party_line.js:109) and is recorded as a draw. Correction: only the opening choice in round 0 is stale; afterwards runCombat stops at the PC's own turn (combat.js ~2117-2119), so choose() works on the current state. In warrior-0-5-wolf-0-1-MEDIUM all 100 errors occur at call 1 in round 0. A single re-choice after an illegal action gives 100/100 PC wins and 0 errors (verify_simulation/s1.mjs). The list of affected scenarios is slightly off: it excludes warrior-0-10 and warrior boar at L1, and includes two rogue L1 cells. |
| SIM-02 | high | Harness default build puts all points in the Favored Stats, which is the weakest build for mage and rogue | combat.mjs:26; probe build2x2: Mage L10 vs 2 boars wins 1/30 with Favored stats and 30/30 with balanced stats | confirmed | Confirmed in combat.mjs:26 and in rules.json, where favored_growth_per_level is 0; Favored only gives +1 once at the start (state.js:178). Re-run with 20 seeds: Mage L10 against 2 boars wins 1/20 with Favored stats and 20/20 with balanced or all-INT stats. Across 7 enemy groups at L5/10/20 (builds.mjs), Favored is never the best mage or rogue build. Against single enemies every build wins 20/20, so the trap only shows in group fights. One exception: Rogue L5 against 2 spirits with the single-target kit wins 16/20 with Favored versus 9/20 with balanced. Two things soften the trap: PER adds crit chance (fe_combat.js:52-53) and #assign shows a before/after preview (commands.js:519-531). |
| SIM-03 | medium | baseline.json changes the tactic together with the level, so no level curve can be read from it | warrior-0-1 basic, -5 skill, -10 defensive, -14 resource, -15 basic | confirmed | Each PC id in baseline.json has exactly one tactic (warrior-0-15 is the only one with two) and no scenario sets stats. However, the README calls the baseline an 'editable configuration example' and states that no balance conclusions were drawn from it. This is a risk of misreading the file, not a hidden defect, so the severity is closer to low. |
| SIM-04 | high | Lab is pinned to .314 (before Frontier II); on .324 the hash guard blocks it and 14 of 69 tool tests fail | travel/atlas.mjs:13-15; probe P5: 55 of 69 pass; starting-style and side-action tests fail | confirmed | atlas.mjs:13-15 expects hash a6772efe…, while A0 routes.js hashes to a2ae265a…. Re-running the reader's port gives 55/69. The failing tests are 4, 7, 9, 14, 19, 20, 21, 22, the lab3.test file, 38, 40, 43, 53 and 56 (verify_simulation/port324/test_out.txt). The hash guard is intentional per ASL-07 ('never swapped blindly'). |
| SIM-05 | high | Only hunt and drive listings (about 25% of the board) can be simulated; the lab invents about 40% of contracts | e7_rise .324: 13,094 listings, of which 2,671 hunt and 576 drive; median 3 of 7 contracts per career come from the lab board | uncertain | Partly refuted. The listing total is 13,630, not 13,094: REACH+KEEP (536) is missing from the reader's table. Hunt is 19.6% and hunt plus DRIVE is 23.8%. The lab can also play catch, i.e. BRING an animal (guild.mjs:84-93, e8_catch/e8_mix configs). e7 used kinds=['hunt'] only, which is why lab contracts make up 43.7% (46% solo) of contracts and 48% of contract XP. My guild-only run on the .324 port: hunt only takes 21.3 days with idle 0.81; with hunt+catch+drive it takes 10.0 days with idle 0.59 (paired −11.8 days). Catch accounts for 34 of 131 guild contracts. |
| SIM-06 | high | No fun metrics: decision weight, tension, variety and risk payoff are never measured | Frontier II README says human play speed and enjoyment are still open; lab rows contain only survival, time, gold and inputs | uncertain | Partly refuted. Decision weight and closeness are indeed not standard metrics, and the Frontier II quote is correct (README.md:33). But variety was measured (BEFUNDE.md:11, GPT-FE-05 'Tatsächlich erlebte Vielfalt'). Risk series also exist: e7_risk.json with reload and permanent death, 'Risikofreudig' in F2-Vpassiv.md:11, and 'Risiko · Glassmere' in F2-brettdaten.md:14. SPIELTEST.md asks human testers about decision moments. Lab rows also contain encounters (outcome, level gap, potions), contract_log, developments and skills_end, not just survival, time, gold and inputs. |
| SIM-07 | high | Fight outcomes are nearly fixed and fights are short | 165 of 191 valid baseline cells are binary; 149 of 191 show at most 2 distinct round counts over 100 seeds; 1 to 3.3 own decisions per fight | confirmed | Reproduced: 165 of 191 cells are binary, 149 of 191 have at most 2 distinct round counts, and 58 have exactly one. The median fight has 2 PC actions (mean 2.74) and 3 rounds. The rules explain it: no to-hit roll, damage variance of only ±10%, and technique crit chances of 4–18% (fe_combat.js:3-16). Caveats: the binary rate is inflated by the Favored losses from SIM-02, and these are single fights starting at full HP. In a career, HP carries over between fights (refill_on_level_up false). In lab e7 .324, fights at a level gap of +4 to +7 are genuinely contested: at +5 there were 170 fights with 93 wins and 58 deaths. |
| SIM-08 | medium | Lab player policies ignore .315+ mechanics (side action, new techniques, starting styles) | core/character.mjs KITS aoe/single; red tests 19, 20, 38, 43 | uncertain | The side-action part is refuted; the kit part is confirmed. Lab policies already pair potion + attack, attack + guard and approach under guard (policies.mjs:214-247, 270-296), and they read the action slot from the product's combatSlot (view.mjs:8,108). Test 19 fails because it asserts that the product does NOT have this rule (balance2/rules.test.mjs:24-31), not because the policy is missing. Confirmed: the kits are hard-coded (character.mjs:23-26), the 'single' mage kit is not a legal starting style on .324 (tests 40 and 43), and none of the .321 pool techniques appear in any kit. |
| SIM-09 | medium | Taking risk no longer pays off in .324 | paired e7_rise: risky player 0.0 days faster than the reference buyer; 118 vs 42 deaths; 83% vs 50% of careers with a death | confirmed | Paired on .324: 0.0 days faster (−0.0 to 2.1), faster in only 25% of pairs, +23 inputs, and 118 vs 42 deaths. The .314 comparison is wrong, though: paired it was −0.1 days, not one day; the 5.2 vs 6.2 figure compares unpaired medians. So taking risk barely paid off on .314 either, and .324 makes it expensive. The structural cause is that kill XP scales by rank difference, not level difference (progression.js:23-27). The 'draufgaenger' strategy also changes dungeon_share (0.3), potion_stock (3) and comfort (0.3) (strategies.mjs:43-46), so it differs in more than risk. |
| SIM-10 | low | The host-path test harness slows down quadratically and needs hand-written extractor lines | tests/v4/harness.js state() folds the whole chat on every call; session probe needed scripted CREATURE lines | confirmed | Low severity. In harness.js:124-126, state() calls foldChat from index 0 (host.js:180-188) several times per turn (lines 52, 76, 117). However, the product's own authoritative turn path also folds the whole chat every turn (host.js:182-184), so the quadratic cost is not specific to the harness. No slowdown was actually measured (14 inputs ran in 0.6 s). Scripted extractor answers are deliberate, since the harness makes no model calls. |

### Chancen

| ID | Idee | Löst | Regelaufwand | Spaßgewinn | Skalierung | Test |
|---|---|---|---|---|---|---|
| C1 | Three-stage fun bench (combat cell / career / session) with 9 metrics, paired before/after | New mechanics are tested for survival only, not for fun | tiny | high | Scenarios by rank band F1/F2/E1/E2; D only flagged extrapolation | Fix S1-S3, run depth.mjs and e7_rise on a .324 port; compare against probes P2, P6 and P9 |
| C2 | Decision weight as standard output: lookahead on fresh dice, spread and gain per own turn | Fake decisions and hidden tactical depth stay invisible | small | high | Based on HP %, independent of rank | Must be about 0 vs a single wolf and high for Mage L5 vs 2 boars (15% to 93%) |
| C3 | Target tension bands per encounter type (routine / challenge / danger) as a compass | 86% of fights are binary, +5 levels is a lethal coin flip | tiny | high | Bands are rank-neutral | Map the equal-level curve P10 per rank band onto the bands |
| C4 | Risk exchange rate (days and loot gained per extra death) as a required metric | Courage is punished, not rewarded | tiny | medium | Per rank band, paired with reload and with permanent death | Paired series cautious vs risky player; .314 gave 1.8 days for 25 deaths, .324 gives 0.2 days for 108 deaths |
| C5 | Flagged narration stubs for BRING/RECOVER/CLEAR etc. built from product parts | About 75% of the board cannot be simulated; pace numbers rest on the lab board | medium | medium | Contract families are rank-neutral | e8_views guild-only: idle share 0.84 should drop, lab-board share should reach 0 |
| C6 | Repair the A0 harness: re-choose on illegal, tactic as its own axis, stats as a required build axis | 12.9% failed fights, biased baseline | tiny | low | Levels 1-29 unchanged | npm run sim:combat --runs 100 without error rows |
| C7 | Port the lab to .324: rehash after anchor review, fix 14 tests, teach policies the side action and new techniques | Lab numbers describe the outdated .314 | medium | medium | Like the lab, L1-29 | cli test 69/69, crosscheck 25/25, e7_rise compared with P6 |
| C8 | Rank-neutral scenario language: rank index, position in the band, level gap | Dynamic scaling across ranks cannot be checked | small | medium | Same config for F, E and later D | Warn when a cell's win rate jumps by more than 30 points between bands; P10 as the first curve |
| C9 | Pass design findings to other lenses: Favored trap, binary fights, unpaid risk, board waiting | The simulation exposes fun problems that nobody owns | small | high | All measurable per rank band | build2x2, depth, e7_rise, e8_views before/after |

### Kanongrenzen

- Kanon Z.85: player agency, meaningful decisions, fun and pace come before simulation bureaucracy
- Kanon Z.230: no scaling of the world to the PC; relative scenarios are measurement geometry only
- Kanon Z.232: XP factor 5 and the 100x level threshold stay; no automatic farm nerf
- Kanon Z.247: one main and one minor action per turn; policies must model this
- ENT-394 and the U37 review: small deterministic comparison careers, no new large balance campaign
- ENT-164/O-A3-C: several play styles as a comparison band; ENT-191: keep start-band assumptions separate
- ENT-470: lab reload only mimics swipe/regenerate, no product rewind system
- ENT-520: Frontier II is in only for the personal test; D/C stays open (O-V2-1-A+C)
- Lab mandate: no changes to src/, content/ or tests/, no integration

### Durchgeführte Proben

- P1 sim:combat --smoke: 4/4 PC wins, 0.27 s
- P2 baseline 218x100: 21,800 fights in 21 s; 2,816 errors; 165/191 cells binary
- P3 dbg_medium: wolf closes in first, the planned move-closer becomes illegal
- P4 lab e9_pulse on .314: 9/9 ok in 1.5 s, 25/25 PULSE fights match
- P5 lab on .324: hash guard; after a probe-only rehash e9 9/9 ok, tests 55/69
- P6 e7_rise .314 vs .324: days 6.2 to 7.1, careers with a death 19% to 50%, gear value 480 to 761
- P7 pacing: idle share 0.44 to 0.56; quest XP about 63% of the XP to rank E
- P8 host-path session: first hunt 1 turn, 0 HP lost; then 3 days with no hunt on the board
- P9 depth lookahead: 1 to 3.3 decisions per fight; Mage L5 vs 2 boars 15% to 93%
- P10 equal-level curve: Favored mage loses to 2 boars from L8, rogue from L14
- P11 gear and proficiency: Mage L29 starter P1 16/30, P5 or superior 30/30
- P12 build 2x2: Favored is the weakest mage/rogue build (L20: 0/30 vs 30/30)
- P13 e8_views .324: guild-only 23.7 days and 84% idle, mixed 6.2 days

### Vom Verifier ergänzt (übersehen)

- Starting style equals gear: on .324 the two chosen skills determine the starting style and therefore the weapon and armor (creation.js:63-68; campaign_start.json rulesets.2.starter_styles has 2 styles per class), so every 'kit' axis in the harness and lab mixes technique with equipment. The README is outdated (it still describes the '.130 AoE pool').
- Catch (live capture) is the pacing lever and the lab already plays it: guild-only with hunt+catch+drive reaches rank E in 10.0 days instead of 21.3, with idle 0.59 instead of 0.81 (verify_simulation/out_views_mix). The '84% waiting' in §3 comes from running with kinds=['hunt'] only.
- The kill-XP gap factor depends on rank, not level (progression.js:23-27, rules.json xp.rank_gap). Within a rank a foe 5 levels higher gives only (L+5)/L XP, and farming lower foes goes unpenalized until the rank border. This is the mechanical root of SIM-09.
- Current variance sources: no to-hit roll, damage ±10%, crits only from the technique/weapon table (4–18%) plus PER (up to 12 pp, cap 35%), and ×1.5 on ambush (fe_combat.js:3-60, rules.json damage/crit). This directly explains the binary fights.
- Harness errors are counted as draws: all 2,816 failed fights appear in summary.csv as draws. Anyone reading the baseline without the errors column sees stalemates instead of a defect.
- Tension comes from chains of fights: there is no in-combat regeneration and no refill on level-up. The human playtest review (Build .95, testrun_10b/archiv/20261026-063907Z-current_test/REVIEW.md:79) warns that '30/30 wins' does not mean fights are too easy (runs ended at 23 HP and 1 HP). Single-fight cells starting at full HP cannot measure this.
- The .314 risk exchange rate in §2.3/C1/C4 uses unpaired medians. Paired, risk on .314 saved only −0.1 days, so the reported shift from positive to negative between versions is largely an artifact.
- Favored is a text promise with no code behind it: rules_text.json:437 says 'Favored assignments remain defined for class mechanics', but nothing in src/ uses favored beyond the starting +1 and the display. NPC adventurers distribute their points by the template's priority list, not by Favored (npcgen.js:139-141).

