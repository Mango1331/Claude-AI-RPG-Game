# Forschung H · Detailbeleg B: Restpunkte der historischen Fachpläne

Teil des Berichts [Forschung H – Ideenregister](../AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md). Grundlage: alle Planungsdateien in [`patch_plans_10b/`](../../patch_plans_10b/README.md), nur gelesen. Status zuerst nach den Dokumenten. Wo die Dokumente keinen Status nennen, wurde am .276-Code (`d2a4ba58`) nachgeprüft; solche Zeilen tragen **[C]**. Pfade ohne Ordner beziehen sich auf `patch_plans_10b/`. **Kan.** = Registereintrag im Hauptbericht §3.

**Vorbehalt:** Fast alle Pläne beschreiben ältere Builds und tragen „keine Implementierungsfreigabe“ im Kopf. Umgesetzte Teile werden hier nur gezählt, damit Restpunkte sichtbar werden; Details zu umgesetzten Paketen stehen in den Plänen selbst.

## B.1 Umgesetzte Pakete (Kurzbeleg)

| Plan | Umgesetzt | Beleg |
|---|---|---|
| DESIGN_BATCH22 | AoE-Variante A, Gefahrenanzeige (.148), PP-Fenster/Entwicklungsbelege (.149) | Planskopf; Kanon §5 |
| PATCH_USER01_UI_QOL | U1–U3 (.157), Textvorschläge (.161) | Kanon §9 |
| PATCH_USER04_START_BOARD_STATE | Startwerte 5, Board-Prosa, Awareness, Siegel (.160) | Plan §Abschluss |
| PATCH_ARCHITEKTUR_126 | A (.127), B1 (.130/.131), C (.132), D (.133–.136) | Planskopf |
| Finanzpläne (.141–.145) | Variante C (Belegkern), S1 `#pay`, S2 Endsumme | Kanon §2 |
| PATCH_STEALTH_ACTION_MANNER | S1 (.156) | Kanon §2 |
| NPC_E2_E3_FACHPLAN | E2-A (.169–.171), E2-B (.172/.173), E3 (.174) | Kanon §3 |
| PULSE_W5_W7 | Pakete A (.162), C (.164), B (.167); §10-1/3/4/5/8 | Kanon §8 |
| FACHPLAN_MONSTER_A1_A2 | A1-α (.184), A2-B (.186) | Kanon §4 |
| FACHPLAN_BOSSLOOT + Gegenreview | Variante A mit U1–U11 (.193/.194) | Kanon §4 |
| FACHPLAN_PULSE_NPC_A (Plan A) | **[C]** A1 Rückkehrschutz bekannter NPCs (`knownAbsentAtStart`, `pulseArrivedNpcs`, `reenteredNpcs` in `src/v4/world.js:293–295`), A3 Diagnose v2 (`pulse.outcome` mit `v: 2`, `world.js:2423`); A2 laut [Roadmap 292a4372](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372/07_ROADMAP_NACH_10B_ENTWURF.md) „in .199 korrigiert“ | Code; Roadmap 22.11. |
| FACHPLAN_NPC_B1_E3_KOMPAKTKARTEN | **[C]** Kompaktkopf mit Fokusauswahl (`compactNpcHead`, Kommentar „.200 (B1)“ in `src/context.js:1149`) | Code |
| FACHPLAN_ACTION_HUD_200_V1 | Aktionsfamilien, Begleittext, Abschlussstatus (über .202–.204, später E0–E10) | Kanon §9; `src/action_status.js` |
| FACHPLAN_207_HANDELS_HUD | Stufen 1–3 | [Review 207](../../patch_plans_10b/REVIEW_207_HANDELS_HUD_GPT_2026-11-23.md) |
| FACHPLAN_208 | Tagesboard Variante C, Hindernisschaden, Main/Minor, Seitwärtsschritt, Kiten, Eröffnungsphase | [Abnahme .208](../ABNAHME_208_TAGESBOARD_UND_KAMPFAKTIONEN.md); Kanon §5 |
| FACHPLAN_PARTY_SYSTEM | Pakete 1–4, D1–D12 (.217) | Kanon |
| USER07 A/B/C | A-G1, A-G3, B-G6, B-W1, B-T1, C-L1, C-C1 (.204, Versuchsbranch; später in der Linie) | [Gesamtreview](../../patch_plans_10b/REVIEW_USER07_204_ABC_GESAMTDIFF_GPT_2026-11-21.md) |

## B.2 Offene, zurückgestellte und ungeklärte Restpunkte

| Plan | Punkt | Status | Beleg | Kan. |
|---|---|---|---|---|
| FACHPLAN_ENGINE_SHOPS | Gesamtentwurf (Katalog, Laden als Partner, Ankauf); §10-Entscheidungen alle offen | zurückgestellt, Alternativentwurf | Kanon §2; Plan §10 | HANDEL-01 |
| FACHPLAN_ENGINE_SHOPS | Endliche Händlerlager | nicht empfohlen (Autor) | Plan Z. 40 | VERW-21 |
| PATCH_ENGINE_BOARD_AND_TRADE_OFFERS | Paket A: Board als reines Engine-Panel ohne Erzählung | teilweise (Planner entfällt, Erzählung bleibt) **[C]** | `src/action_input.js:111`, `src/v4/runtime.js:592` | HANDEL-02 |
| PATCH_ENGINE_BOARD_AND_TRADE_OFFERS | Paket B: eine Quelle für Händlerangebote (`shop.read`) | zurückgestellt | Plan Z. 36–50 | HANDEL-01 |
| PATCH_FINANCE_SIMPLIFICATION | Engine-Ankauf für Standardloot; native Kaufkarte | offen („gesondert zu entscheiden“) | Plan, Abschnitt „Später“ | HANDEL-06 |
| PATCH_FINANCE_SIMPLIFICATION | Bank, Kredit, Tausch, NPC-Börsen, Marktsimulation | verworfen (Nichtziele) | Plan Z. 109–121 | VERW-21 |
| PAYMENT_SYSTEM_AUDIT | §11-2/3/5 (bedingte Angebote, „zu bestätigen“ speichern, W9) | ungeklärt; durch S1/S2 und .185 vermutlich überholt | Audit Z. 454–465 | TECH-08 |
| FACHPLAN_207 | Mengenwähler auch für Questabgabe, Rast, Bodenfund, Ausrüsten; Teilmengen verhandeln | teils ersetzt durch F2-Systemaktionen (.273), Rest offen | Plan Stufe 3; Kanon §9 | HANDEL-05 |
| FACHPLAN_208 | Faire Sturz-/Naturgefahren | offen („für später“) | Plan Z. 35 | WELT-10 |
| FACHPLAN_208 | Echte ortsgebundene Deckung als Minor | offen (Seitwärtsschritt als Ersatz) | Plan Z. 54; Abnahme .208 Z. 21 | KAMPF-14 |
| FACHPLAN_208 | §5: Schwarm-/Schadensnerf, Sturzsimulation, Loot-/Preisregeln, Geländesimulation | zurückgestellt | Plan Z. 82 | – |
| FACHPLAN_208 | Folgetag-Fünfertafel | Nutzerentscheidung; Code hat Tagesboard und Neuversuch (`retryBoard`, `runtime.js:877`) **[C]** | Plan Z. 29 | QUEST-05 |
| FACHPLAN_KAMPF_BEWEGUNG_ANGRIFF_192 | A: offene Reichweitenentscheidung statt Ablehnung | teilweise: Ablehnung mit Grund „no declared movement brings it into range“ **[C]**; durch .208 Bandschritt+Angriff im selben Zug weitgehend entschärft | `src/combat.js:563` | KAMPF-12 |
| FACHPLAN_KAMPF_BEWEGUNG_ANGRIFF_192 | B: Teilbewegung außerhalb des Kampfes | offen (Designentscheidung nötig) | Plan Z. 46–49 | KAMPF-12 |
| FACHPLAN_KAMPF_BEWEGUNG_ANGRIFF_192 | C: Konter/Lauer („readied action“) | offen **[C]** (kein Mechanismus) | Plan Z. 50–52 | KAMPF-12 |
| FACHPLAN_KAMPF_BEWEGUNG_ANGRIFF_192 | D: Teilbewegung im Kampf | ersetzt durch Main/Minor (.208) | Kanon §5 | KAMPF-01 |
| PATCH_COMBAT_MAIN_MINOR | Charge/Lunge mit Extra-Band | umgesetzt **[C]** (`extra_band` in `src/combat.js:484, :553–561`) | Code | KAMPF-01 |
| PATCH_COMBAT_MAIN_MINOR | NPC-Taktikbudget, PP-Phasengruppierung | vorhanden **[C]** (`npcTactic` `combat.js:1185`; `noteUse`) | Code | KAMPF-01 |
| PATCH_COMBAT_MAIN_MINOR | Volle Ambush-Phase mit Kombination; spätere Minor-Erwerbe | zurückgestellt / offen | Plan Z. 174, 281 | KAMPF-12 |
| PATCH_COMBAT_MAIN_MINOR | Zwei `runCombat()` verketten | verworfen | Plan Z. 154 | – |
| PATCH_KAMPFWERTE_GRUPPEN_FLUCHT | Fluchtmalus −10 → −5 je Verfolger; Gruppen-Burst kalibrieren | nicht umgesetzt **[C]** (Formel weiter `−10 × (n−1)`, `combat.js:1350`); historischer Kandidat | Plan Z. 20–21 | KAMPF-13 |
| PATCH_STEALTH_ACTION_MANNER | S2 heimliche Suche/TAKE; `attempt` mit Detection; drop/give/use/equip einzeln | offen **[C]** (Manner nur bei Bewegung, `planner.js:568`) | Plan Z. 145–154 | KAMPF-08 |
| PATCH_USER04 | Ausgleich für tödlichen 5er-Erstkampf | offen (separates Balancepaket) | Plan Z. 193 | PROG-01 |
| PATCH_ARCHITEKTUR_126 | B2 Privatquest-Restpfade; E V3/V4-A/Ruleset-1 abbauen | offen („nachrangig“) | Plan Z. 3, 143–148 | TECH-03 |
| PATCH_ARCHITEKTUR_126 | Foldcache, Save-Verschlankung, Modellwechsel, universelles Transaktionssystem, NPC-Identitätsengine | zurückgestellt | Plan Z. 171 | TECH-05 |
| NPC_E2_E3_FACHPLAN | D7 `#npc pin` (gehört zu E4); E4/E5 | offen | Plan Z. 25, 324, 345 | NPC-04, NPC-05, NPC-06 |
| NPC_E2_E3_FACHPLAN | D12 unbelegten `enter`-Pfad verschärfen | offen (nach natürlichem Test) | Plan Z. 328 | NPC-02 |
| NPC_E2_E3_FACHPLAN | Beziehungssystem, `attitude`-Kalibrierung, LLM-Prüfer | verworfen | Plan Z. 13–30 | VERW-07 |
| FACHPLAN_NPC_B1 | Fünfte Kartenzeile; Auswahl wiederkehrender NPCs; Gesprächsschutz | nicht freigegeben / offen | Plan Z. 66, 154 | NPC-04, WELT-12 |
| PULSE_W5_W7 | Paket D; §10-2 Serien-Reset nach Kampf; §10-7 Abklingzeit/Häufung | teilweise durch .269 / offen | Plan Z. 417, 493, 498 | WELT-01 |
| PULSE_W5_W7 | Wachen-/Schichtsystem, Mehrfachunterbrechung | ausgeschlossen | Plan Z. 355 | – |
| FACHPLAN_W5_W6_PULSE | B1/B3/B4 (Reisegate ausweiten, nur Erzählerhinweis, Zeitrate) | verworfen | Plan Z. 87–97 | VERW-11 |
| FACHPLAN_MONSTER_A1_A2 | A1-β Extractor liefert `features`; A2-4 Ausrüstung in DUNGEON AHEAD (D8 „zunächst nein“); D2 Fernkampfreichweite für Kreaturen | offen / zurückgestellt | Plan Z. 105, 283, 294 | MON-01 |
| FACHPLAN_MONSTER_A1_A2 | A1-γ Artkarte, A2-A/C/D | NO-GO | Plan Z. 106, 122–125 | MON-05 |
| FACHPLAN_BOSSLOOT | Variante C Schatzkammer-Abschnitt; Variante E benannte Unikate; Passive Stone ab E; Tatenbuch; Explorationsloot/Hort; Handwerk; höherrangige Funde | offen (spätere Erweiterungen) | Plan Z. 103, 105, 377–382 | MON-06, PROG-08, WELT-07 |
| GEGENREVIEW_BOSSLOOT | Rangkalibrierung F-exceptional 22 > E-exceptional 20 | ungeklärt („separater Punkt“) | Gegenreview Z. 71 | PROG-03 |
| DESIGN_BATCH22 | Lernziel-Anzeige über `goalText`/`#skills`; Anzeige mittlerer/oberer F-Jagden; LP-Raten | ungeklärt (durch .263-Anzeigen evtl. überholt) | Plan Z. 67, 113 | UI-01 |
| FACHPLAN_ACTION_HUD_200 | Vertagt: Mitgehen in Nebenräume, neue Zahlungsfreigaben, Memory-Editor, Extractor-Skip; nicht enthalten: Konter/Lauer, NPC-Editor, Sequenzeditor, Swipe-Semantik | vertagt | Plan Z. 19, 23, 294, 304 | NPC-08, HANDEL-03, TECH-06, UI-21 |
| FACHPLAN_PARTY_SYSTEM | Autonome NPC-Lernvorhaben/Angebote; Nachlassverfahren | offen | Plan Z. 138, 148, 212 | PARTY-05 |
| USER07 C | L2 Mengen-/Qualitätsvariation versteckter Funde | zurückgestellt | Gegenreview Z. 45 | WELT-07 |
| USER07 B | T5 Zielzeiten 20/30/40/60 s; T7 Prompt-/Kontextforschung | offen / zurückgestellt | Gegenreview Z. 14–15, 53–55 | TECH-09, TECH-05 |
| PATCH_PRIVATJOB_AGENCY | Arbeitsnachweis, Privatquest-Lebenszyklus | verworfen (seit .83 abgelöst) | Plan | VERW-05 |

## B.3 Befund

- Die Fachpläne sind gut gepflegt, was **umgesetzt** wurde; **Restpunkte stehen aber nur im jeweiligen Plan**. Für Plan A und B1 gab es keinen Umsetzungsvermerk – erst der Code zeigt, dass sie gebaut sind.
- Mehrere Restpunkte sind durch spätere Architektur entschärft, ohne dass der Plan das vermerkt (z. B. .192-D durch Main/Minor, Mengenwähler durch F2-Systemaktionen, Finanz-Audit §11 durch S1/S2).
- Ein Abschlussvermerk „Restpunkte → Register-ID“ beim Archivieren eines Plans würde diese Lücke schließen (Hauptbericht §6).
