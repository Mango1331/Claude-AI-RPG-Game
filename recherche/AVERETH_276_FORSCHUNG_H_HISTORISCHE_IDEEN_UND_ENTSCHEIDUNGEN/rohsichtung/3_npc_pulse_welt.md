# Forschungsauftrag H – Themenblock 3: NPC-Gedächtnis/Kontinuität, PULSE/Weltereignisse, Gerüchte, Uhren, Story Sifting

Inventur historischer Ideen, Varianten und Entscheidungen. Reine Lesearbeit auf `main` `f8a2047` (30.11.2026). Code-Stichproben nur per grep im read-only Checkout `.276` (`scratchpad/prod276/avereth-engine`); keine Tests, kein Netzwerk.

**Lesehinweise**
- Spalte „Status laut Quelle“ gibt wieder, was die Quelle sagt. Eigene Einschätzungen stehen ausdrücklich als „Einschätzung:“ in der Ablösungs- oder Code-Spalte.
- Beleg-Zitate sind wörtlich. Nur Markdown-Hervorhebungen (`**`, `*`) wurden entfernt. „…“ markiert Auslassungen.
- Der erste fett gesetzte Statusbegriff je Zeile ist der Hauptstatus. Danach richtet sich die Zählung am Ende.
- Datum/Build: Inhaltsdatum laut Kopf der Quelle, dazu der Build, auf dem die Quelle steht. Das letzte Git-Commitdatum steht in der Quellenliste.

## Quellen (Kürzel)

| Kürzel | Datei | Inhaltsstand / Build | letzter Commit |
|---|---|---|---|
| REC | recherche/AI_RPG_RECHERCHE_20261028.md | 28.10.2026, Code .108 | 2026-11-22 |
| NKA | recherche/NPC_KONTINUITAET_ANALYSE_20261104.md | 04.11.2026 (.155); §9 GPT und §10 Sol am 05.11. (.157) | 2026-11-22 |
| W56 | patch_plans_10b/FACHPLAN_W5_W6_PULSE.md | 07.11.2026, .159; §12 Nutzerentscheidungen auf .160; ab 07.11. abends „kein gültiger Umsetzungsplan mehr“ | 2026-11-22 |
| PTU | patch_plans_10b/PULSE_W5_W7_TECHNISCHER_UMSETZUNGSPLAN.md | 07.11.2026, .160 (§§12–16 Reviews vom selben Tag) | 2026-11-22 |
| RP162…RP168 | patch_plans_10b/REVIEW_PULSE162_PRODUKTDIFF_SOL.md … REVIEW_PULSE168_PRODUKTDIFF_GPT.md | 07./08.11.2026, Builds .162–.168 | 2026-11-07/08 |
| IST | recherche/NPC_E2_E3_ISTANALYSE_20261108.md | 08.11.2026, .168 | 2026-11-22 |
| NPCFP | patch_plans_10b/NPC_E2_E3_FACHPLAN.md | Plan 08.11.2026 auf .168; §13/§14 Stand 09.11. | 2026-11-09 |
| RFP / RNC | REVIEW_NPC_E2_E3_FACHPLAN_GPT_20261108.md / …_NACHCHECK_GPT_20261108.md | 08.11.2026 | 2026-11-08 / 2026-11-22 |
| RE2A169–171, RE2B172/173, RE3174 | REVIEW_NPC_E2A169…, …E2B173…, …E3_174_PRODUKTDIFF_GPT.md | 09.11.2026, .169–.174 | 2026-11-09 |
| RRUN | REVIEW_NPC_PULSE_RUNNER_2449990_GPT.md | 09.11.2026, Engine .174, Runner `2449990` → `2a8b54e` | 2026-11-09 |
| AUD | recherche/NPC_E2_E3_KONTINUITAETSAUDIT_OPUS55.md | 12.11.2026, .179 (Pilot 01 auf .174) | 2026-11-22 |
| TIEF | recherche/PULSE_NPC_E2_E3_SPIELGEFUEHL_TIEFENANALYSE_2026-11-15.md | 15.11.2026, .198 | 2026-11-22 |
| AP | patch_plans_10b/FACHPLAN_PULSE_NPC_A_BEGEGNUNGSBUCHUNG_2026-11-15.md | 15.11.2026, .198 | 2026-11-15 |
| B1P | patch_plans_10b/FACHPLAN_NPC_B1_E3_KOMPAKTKARTEN_2026-11-15.md | 15.11.2026, .198 | 2026-11-15 |
| A221 | recherche/AVERETH_221_SZENE_WAHRNEHMUNG_ERINNERUNG_UND_RAST.md | .221 | 2026-11-27 |
| A269 | recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md | 29.11.2026, .269 | 2026-11-29 |

Zusätzlich für den Kontext gelesen, gehört nicht zum Themenblock: `testrun_10b/user-20261129-004725-268/PULSE_DESIGN_IDEE.md` (Grundlage von A269 AP1). Produkt-Patchnotes in `.276/docs` (`ENCOUNTER199.md`, `NPC200.md`, `NPC_E3_V1_183.md`, `PILOT01_176_CONTEXT_EVIDENCE.md`) dienten nur zur Statusprüfung.

---

## 1. Tabelle

### 1a. PULSE – Grundmodell, Gefahr bei Rast/Reise, Fehlwurfserie

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle (Datei §/Zeile) | Datum/Build | Status laut Quelle | Beleg-Zitat (wörtlich) | Spätere Ablösung, falls erkennbar | Code-Stichprobe (optional) |
|---|---|---|---|---|---|---|---|
| 1 | Gefahrenrate λ je Minute Spielzeit, p = 1 − e^(−λ·t), gegen Rast-Häppchen | REC §4.1 L59; W56 §1 L23, §3 B4 L95; W56 §12.2 | 28.10. (.108) → 07.11. | **verworfen** (W56) | „Das widerspricht dem später beschlossenen nachrichtenbasierten Prinzip und wird hier nur als verworfene Option geführt“ | Ein Wurf pro Erzählzug plus Pausenblock gegen Farming (PTU §2 D), umgesetzt ab .162/.164 | – |
| 2 | Steigende, gedeckelte Chance bei langer Ruhe (PRD-Idee) → Fehlwurfserie | REC §4.1 L60; W56 §12.1 Nr. 4 L404; PTU §2 D L56–63 | 28.10. → 07.11. | **ersetzt**: zuerst umgesetzt in .162 als relative Serie V3 (`min(60, 1,75·p, p·(1+0,15·misses))`), ab .269 außerhalb des Dungeons ersetzt | „λ wächst mit ereignisloser Zeit in gefährlicher Umgebung (Idee der PRD), bleibt aber unter 100 %.“ | A269 AP1: additive Zählung (+1 je Fehlwurf, max. +10, Kappe 40 %), drei Zählbereiche; der Dungeon behält V3 | `pulse.js:32` „2 (.269): additive chance with region counts“; `pulse.js:329–344` |
| 3 | Feste Begegnungsgarantie nach X Fehlversuchen (klassische PRD bis 100 %) | REC §4.1 L61; W56 §12.1 Nr. 5 L405 | 28.10.; 07.11. | **verworfen** (nicht beauftragt) | „eine harte 100-%-Begegnung nach X Misserfolgen ist nicht beauftragt“ | Deckel in V3 60 %, in .269 40 % | `rules.json` `additive.cap` (laut A269 40 %) |
| 4 | „Kein Mitleidszähler“: Chance unabhängig von der Ruhedauer | W56 §4.6 L179, §7.7, §11.8 Nr. 7 | 07.11. (.159) | **ersetzt** durch die Nutzerentscheidung §12.1 Nr. 4 | „Kein Mitleidszähler. Die Wahrscheinlichkeit hängt nie davon ab, wie lange nichts passiert ist.“ | PTU §4 L92: „kein Mitleidszähler \| gedeckelte relative Fehlwurfserie“ | – |
| 5 | Reset nach bedeutendem Ereignis; Ruhefenster bzw. Reset nach schwerem oder selbst begonnenem Kampf | REC §4.1 L62; PTU §2 B L47, §10 Nr. 2 L493, Paket D | 28.10.; 07.11. | **offen**. Der Reset bei geöffnetem Fenster ist umgesetzt (.162); der Reset nach einem Kampf ist auf Paket D vertagt | „Empfehlung: Nutzerregel beibehalten, als offene Option in §10 führen.“ | – | nicht geprüft |
| 6 | Sichere Orte ohne Gefahr (gebuchtes Zimmer, Gilde, befriedete Siedlung) | REC §4.1 L63; PTU §2 C (Rast) | 28.10.; 07.11. | **teilweise**: sichere Unterkünfte nie mit `danger` (.164). Innenräume behalten eine kleine Chance für friedliche Ereignisse | „Sichere Orte haben λ = 0: gebuchtes Zimmer, Gilde, befriedete Siedlung.“ | PTU: „Sichere Unterkünfte … werden nie durch Gefahr unterbrochen“ | `pulse.js:93` `pauseSafety` |
| 7 | Vorsicht senkt das Risiko: Wache halten, verstecktes Lager, Feuer aus, Fallen | REC §4.1 L64; PTU Paket C Nr. 1 L355 | 28.10.; 07.11. | **zurückgestellt**: in Paket C ausdrücklich ausgegrenzt, nie verworfen | „Vorsichtsmaßnahmen senken λ (neu, Prüfidee): Wache halten, versteckter Lagerplatz, Feuer aus oder Fallen.“ / PTU: „kein Wachen- oder Schichtsystem“ | – | grep `keep watch\|night watch` in `pulse.js`/`commands.js`: kein Treffer |
| 8 | Unterbrechungsminute: Zeit und Erholung nur bis zur Unterbrechung buchen | REC §4.1 L65; PTU Paket C | 28.10.; 07.11. | **umgesetzt** .164, Nachfixes .165/.166 (RP164–166) | „Zeit und Regeneration werden nur bis dahin gebucht, statt volle Erholung und danach ein Überfall.“ | – | – |
| 9 | Die Engine bestimmt das Auftretende aus echter Belegung (Dungeon-Slots, wandernde Gruppen, Regionstabelle) | REC §4.1 L66; PTU Paket B | 28.10.; 07.11. | **teilweise**: im Dungeon über den Minion-Slot (`wanderSlot`, .167); sonst nur grobe Ereignisarten, keine Regionstabelle | „Was auftritt, entscheidet die Engine aus der echten Belegung: Living-Dungeon-Slots, wandernde Gruppen oder eine Regionstabelle.“ | – | RP167: `living.js::wanderSlot` |
| 10 | ROAD AHEAD würfelt mit eigener Rate je Etappe | REC §4.1 L67; W56 §2.6 | 28.10.; 07.11. | **ersetzt** durch den einen PULSE-Wurf (.162) | „ROAD AHEAD nutzt dieselbe Rate je Etappe.“ | PTU §3: „`roadLine` würfelt nicht mehr; der Reiseabschnitt ist eine Exposition des einen Wurfs“ | – |
| 11 | Ansatz B1: das Reisegate in weitere Handler kopieren | W56 §3 L87–95 | 07.11. (.159) | **verworfen** | „B1 vervielfacht genau den Defekt aus §2.6.“ | B2 | – |
| 12 | Ansatz B3: nur ein Erzählerhinweis „die Welt lebt“, ohne Engine-Chance | W56 §3 L95 | 07.11. | **verworfen** | „B3 ist praktisch der heutige Stand“ | B2 | – |
| 13 | Ansatz B4: Extraktorbudget im Nachhinein bzw. Zeitrate | W56 §3 L95 | 07.11. | **verworfen** | „B4 widerspricht `02` §8 (Minuten) oder liefert nur Verbote.“ | B2 | – |
| 14 | Sammelzeile PULSE-Kern: B2 (eine Zugentscheidung), Rahmen Stadt/Wildnis/Reise, grobe Arten, `held` ohne Wurf, Kampfpause, Pausenblock, Firewall in Paket A, Diagnose `open`/`narrated`/`persisted`, Rast (C), Dungeon (B) | W56 §3, §7 Nr. 1/2, §11; PTU §§2–6; RP162–168 | 07.11. → .162–.168 | **umgesetzt** A .162/.163, C .164–.166, B .167/.168 | „Entscheidung: B2.“ / RP168: „Damit sind PULSE A + C + B technisch implementiert“ | Diagnose v2 in .199 (AP A3) | `pulse.js` vorhanden; `pulse.js:6` Ausschlüsse |
| 15 | `danger` in der Stadt nachts (0 oder kleiner Wert für Straßenräuber) | W56 §7 Nr. 3 L275; §11.8; PTU §10 Nr. 3 L494; Paket D | 07.11. | **offen**: bis Paket D 0 | „`danger` in der Stadt nachts: 0 empfohlen bis D. Auch dann wäre nur eine Forderung möglich, keine Wegnahme.“ | TIEF §6 C (.198): „Im städtischen PULSE gibt es kein `danger`.“ | nicht geprüft |
| 16 | Selbst gesuchter Kontakt: pauschale Ausnahme am Ort bzw. Jagdziel, oder ein eigenes Fenster mit Jagdart | W56 §4.4, §7 Nr. 4; §11.4/§11.8 Nr. 4; PTU §5.8 | 07.11. | **ersetzt** durch eine handlungs- und zielgebundene Ausnahme (.162; R1/R2-Fix .163) | „kein Fenster und keine Grenze (empfohlen), oder eigenes Fenster mit Jagdart“ | PTU §4: „nur der Suchzug selbst, gebunden an Handlung und Ziel“ | `envelope.js:157` `soughtException` |
| 17 | Weg zum Dungeon von PULSE ausnehmen | W56 §7 Nr. 5 L277; §11.8 Nr. 5 (GPT: ausnehmen) | 07.11. | **ersetzt**: als Reiseabschnitt einbezogen, abweichend von GPT | „ausschließen (empfohlen, einfacher) oder als Reiseabschnitt bis zum Tor behandeln“ | PTU §3 L74: „Abweichend von GPTs Präferenz einbezogen“; PTU §4 L96 | – |
| 18 | Rast/Warten (W7) und Dungeon aus PULSE ausschließen | W56 §4.4, §7 Nr. 6 | 07.11. (.159) | **ersetzt** durch Nutzerentscheidung W56 §12.1 Nr. 3 (Pausen und Dungeon geeignet) | „Kein genereller Quest- oder pauschaler Dungeon-Ausschluss.“ (W56 §12.1) | PTU §4 L89: „Pausen geeignet (Pausenblock)“; C .164, B .167 | – |
| 19 | Abklingzeit/Cooldown nach offenem Fenster (W56); Cooldown von 1–5 Nachrichten (Obsidian-Vorlage, TIEF) | W56 §7 Nr. 7 L279; PTU §10 Nr. 7 L498; TIEF §2 L47, §8 | 07.11.; 15.11. (.198) | **zurückgestellt** bis Paket D bzw. natürlichem Test; TIEF: „vorerst nicht übernehmen“ | „Vorerst nicht übernehmen. Ein Cooldown könnte auch gute soziale Folgeereignisse verhindern.“ | – | grep `cooldown` in `src`: kein Treffer |
| 20 | Startwerte Reise/Wildnis/Stadt 35/20/10 und Artgewichte | W56 §5, §7 Nr. 8; PTU §5.2, §10 Nr. 1 L492 | 07.11. | **ersetzt**: umgesetzt .162 (mit Tageszeit und +6 innen, 15 Dungeon), außerhalb des Dungeons in .269 ersetzt | „Empfohlen als erste Hypothese.“ | A269 L25: „Grundwert 3; Innenraum +0, Straße +2, Reise +7, Wildnis +12.“ | `rules.json:595` „since .269 only base.dungeon … use this table“ |
| 21 | Tageszeit nur für Art und Plausibilität | W56 §4.5 | 07.11. (.159) | **ersetzt** durch Nutzerentscheidung §12.1 Nr. 1 | PTU §4: „Tageszeit nur für Art und Plausibilität \| Tageszeitfaktor auf die Chance und Artverschiebung“ | umgesetzt .162 | – |
| 22 | Tageszeit als Summand (Nutzerformel `p_base + m_Tageszeit + n·Δ`) statt als Faktor | W56 §12.2; PTU §0 Nr. 2, §2 A | 07.11. | **ersetzt** (PTU: Faktor); .269 kehrt für Reise und Wildnis zum Summanden zurück | „Tageszeit wirkt als Faktor, nicht als Summand.“ | A269 AP1: „Abend +2 und Nacht +5 nur bei Reise und Wildnis.“ | `pulse.js:336–344` |
| 23 | Absoluter Fehlwurfbonus (+Δ Prozentpunkte) | W56 §12.2 (Vorschlag); PTU §6 A Alternativen L285, §7 | 07.11. | **verworfen** (PTU). Einschätzung: in .269 faktisch doch eingeführt | „Absoluter Bonus: verworfen (§7).“ | A269: „+1 je Fehlwurf, höchstens +10, Kappe 40 %“ | `pulse.js:344` `step * count` |
| 24 | Getrennte Fehlwurfzähler je Umgebung | W56 §12.2; PTU §2 D, §6 A L284 | 07.11. | **verworfen** (PTU). Einschätzung: in .269 als drei Zählbereiche faktisch wieder eingeführt | „Getrennte Zähler: verworfen (§2 D).“ | A269: „Ein geschlossener Wurf erhöht nur den Zähler seines Bereichs.“ | `rules.json:608` (Regionen outdoor/settlement/dungeon) |
| 25 | Wurf in `playerTurnV4` statt in `resolveCommands` | PTU §6 A L283 | 07.11. | **verworfen** | „Wurf in `playerTurnV4` statt in `resolveCommands`: verworfen, weil Tests und Pause-Claim den `ctx` brauchen.“ | – | – |
| 26 | Eigene „ruhige Zeile“ pro Zug in Stadt und Wildnis | W56 §4.5; PTU §6 A L286, §4 L98 | 07.11. | **verworfen** (Budget) | „Ruhige Zeile pro Zug: verworfen (Budget §8).“ | Ersetzt durch eine statische Regel im Envelope | – |
| 27 | Firewall nur auf geeigneten Zügen | PTU §6 A L287 | 07.11. | **verworfen** | „Firewall nur auf geeigneten Zügen: verworfen; ausgeschlossene Züge wären sonst die Lücke.“ | – | – |
| 28 | Stufen P1/P2/P3, Firewall erst in P2 | W56 §4.12; GPT W56 §11.3 | 07.11. | **ersetzt** durch die Pakete A/B/C/D, Firewall in A | PTU §4: „P2 trennt die Firewall vom Kern \| Firewall Teil von Paket A“ | – | – |
| 29 | Serie erst bei *erzähltem* statt bei geöffnetem Fenster zurücksetzen | W56 §12.2 (Prüfauftrag); PTU §2 D L63 | 07.11. | **verworfen** (sinngemäß, mit Begründung; das Wort „verworfen“ fällt nicht) | „Ein Reset erst bei erzählt hinge an der Heuristik des Extraktors und würde nach ignorierten Fenstern Ereignisstürme erzeugen“ | Stattdessen Diagnose der Umsetzungsquote (A5) | – |
| 30 | Eigener Wandergegner bzw. paralleler Spawner im Dungeon | W56 §12.1 Nr. 3; PTU Paket B Nr. 6 L338 | 07.11. | **verworfen** | „eigener Wandergegner (verworfen: zweiter Spawner)“ / W56: „zweites Encountergate ist ausdrücklich nicht Ziel“ | Minion-Slot über `dungeon.ahead` (.167) | – |
| 31 | Guard/Boss wandern lassen | PTU Paket B Nr. 6 L338 | 07.11. | **verworfen** | „Guard wandern lassen (verworfen: Siegel- und Ebenenlogik)“ | – | – |
| 32 | Im Dungeon nur Atmosphäre, kein `danger` | PTU Paket B Nr. 6 L338 | 07.11. | **verworfen** | „nur Atmosphäre ohne `danger` (verworfen: Nutzerwunsch nach Folgen)“ | – | – |
| 33 | Rast voll buchen, danach zurücknehmen | PTU Paket C Nr. 6 L395 | 07.11. | **verworfen** | „Volle Buchung, dann Rücknahme: verworfen (widerspricht §12, erfordert Rollback).“ | – | – |
| 34 | Rast reservieren, Commit erst nach der Extraktion | PTU Paket C L396 | 07.11. | **verworfen** | „Reservierung mit Commit nach Extraktion: verworfen.“ | – | – |
| 35 | Rast nur als letzten Schritt unterbrechen, sonst voll buchen | PTU Paket C L397; GPT §12.4 a | 07.11. | **verworfen**, ersetzt durch den Abbruchgrund `rest interrupted` | „Rast nur als letzter Schritt unterbrechen und sonst voll buchen (frühere Fassung): verworfen nach §12.4 a“ | umgesetzt .164 | – |
| 36 | Lernen (`train`/`study`) PULSE-geeignet machen? | PTU §4 L89, §10 Nr. 4 L495 | 07.11. | **offen** | „Lernen (`train`/`study`) bleibt ausgeschlossen (nicht in §12 verlangt). Soll es geeignet werden?“ | RP167/168: Ausschluss in .168 bestätigt | `pulse.js:35/128`: `LEARNING` weiterhin ausgeschlossen (.276) |
| 37 | Bußgeld oder Beschlagnahme durch Neuankömmlinge nur als Forderung, nicht als Buchung | PTU §10 Nr. 5 L496 | 07.11. | **ungeklärt**: als Empfehlung markiert, eine formale Entscheidung ist nicht belegt (laut Plan Teil von A3) | „Das verzögert legitime Konsequenzen um einen Zug. Empfohlen; die Alternative wäre eine engere Autoritätsausnahme“ | – | nicht geprüft |
| 38 | „Rast, dann Reise“: später eine zweite Exposition zulassen | PTU §5.3 L143, §10 Nr. 8 L499, Paket C L414 | 07.11. | **zurückgestellt**: hinnehmen empfohlen, Beobachtung in D | „hinnehmen (ein Fenster je Nachricht) oder später eine zweite Exposition zulassen. Empfehlung: hinnehmen.“ | – | – |
| 39 | Paket D: Auswertung und Parameter (Umsetzungsquote, Häufigkeit, Cluster, `danger`-Anteil, Abklingzeit, Stadt-`danger`, Reset nach Kampf) | PTU §6 Paket D L417–423 | 07.11. | **offen** (spätere Optimierung; Kanon: GEPLANT) | „Paket D – Auswertung und Parameter (spätere Optimierung)“ / RP168: „nicht PULSE D vorziehen“ | Einschätzung: .269 hat Parameter außerhalb von Paket D geändert (auf Nutzerauftrag, nicht als D-Auswertung) | – |
| 40 | Häufung: 3 offene Fenster in 5 Zügen (≈ 70 % der synthetischen Sitzungen) | PTU §7 L448, §12.6, §10 Nr. 7 | 07.11. | **offen** (Entscheidung nach natürlichem Test, D) | „erst nach dem natürlichen Test entscheiden (D)“ | A269: Fenster je 10 Würfe 1,93 → 0,96 (Simulation, kein Naturbeleg) | – |
| 41 | Additive Chance mit Kappe und drei Zählbereichen; der Dungeon behält V3 | A269 §2 AP1 | 29.11. (.269) | **umgesetzt** .269 | „`rules.pulse.additive` mit Grundwert 3; Innenraum +0, Straße +2, Reise +7, Wildnis +12.“ | – | `rules.json:599–608`; `pulse.js:32` |
| 42 | Routenbewertung bzw. Gefahrenkarte (sicherer Weg, normaler Weg, gefährliche Gegend) | A269 §2 L48; Kontext `PULSE_DESIGN_IDEE.md` | 29.11. (.269) | **offen**: nicht umgesetzt. Die Idee verlangt kanonische Geografie, Verkehr und Wachen | „Es gibt keine Routenbewertung und keine Gefahrenkarte.“ | – | `rules.json:608` „No route rating.“ |

### 1b. PULSE – offene Restpunkte aus den Produktdiff-Reviews .162–.168

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle (Datei §/Zeile) | Datum/Build | Status laut Quelle | Beleg-Zitat (wörtlich) | Spätere Ablösung, falls erkennbar | Code-Stichprobe (optional) |
|---|---|---|---|---|---|---|---|
| 43 | Gemischte Mehrzielverträge: die Erzählerausnahme nennt das erste Objective statt des Kampfziels | RP162 §6.3; RP163 §4; RP167/168 §3 | 07.11. (.163) | **offen** (P3: „bei nächstem passenden kleinem Patch“) | „P3, kein zusätzlicher Pflicht-Hotfix vor dem natürlichen Test“ | – | `envelope.js:173`: weiterhin `objectives.find((o) => o.what)`. Einschätzung: auf .276 unverändert |
| 44 | `pauseSafety`-Gebäudewortheuristik (barn/stable/tower …) und Siedlungs-`site` als sicher | RP164 §4; RP165; RP166 §4 | 08.11. (.164) | **offen** (P3-Beobachtung) | „Später mit echten Spielszenen beurteilen, kein eigenständiger Umbau vor B.“ | – | `pulse.js:93` vorhanden, Details nicht geprüft |
| 45 | Fehlende Rastursache: heuristische Korrektur ohne semantische Prosaprüfung | RP164 §4 | 08.11. | **offen** (P3-Beobachtung) | „erst natürliche Spieltests zeigen Häufigkeit und Wirkung.“ | AP A18: Diagnose v2 darf die Rastkorrektur nicht unterdrücken | – |
| 46 | Kreuzfeld-Validierung `expected[seq].minutes` bei widersprüchlicher Extractorantwort | RP166 §4; RP168 §3 | 08.11. (.166) | **zurückgestellt**: ausdrücklich keine weitere Patchschleife ohne Fehlerfall | „nicht als weitere sofortige Patchschleife ohne natürlichen/konkreten Fehlerfall begonnen werden“ | – | – |
| 47 | Sammel-Beobachtungspunkte: Umsetzung offener Fenster durch freie Modelle, Budget, Häufung | RP168 §3 | 08.11. (.168) | **offen** | „Diese Punkte sind kein Auftrag für spontane weitere Implementierungs-/Planungsrunden.“ | TIEF (.198) und A269 nehmen sie teilweise auf | – |

### 1c. PULSE × NPC und die Obsidian-Vorlage (TIEF, AP, B1P)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle (Datei §/Zeile) | Datum/Build | Status laut Quelle | Beleg-Zitat (wörtlich) | Spätere Ablösung, falls erkennbar | Code-Stichprobe (optional) |
|---|---|---|---|---|---|---|---|
| 48 | Stiller d100 nach zufällig 5–8 Nutzertexten (Nachrichtentakt) | TIEF §2 L45, L70; §10 | 15.11. (.198) | **verworfen** (nicht übernommen) | „Kein Anlass, das durch einen 5–8-Nachrichten-Takt zu ersetzen.“ | – | – |
| 49 | Fünf Begegnungsstufen bis „Legendary Attention“ | TIEF §2 L49 | 15.11. | **verworfen** | „Nicht als neue mechanische Leiter übernehmen.“ | – | – |
| 50 | Wetter und Ressourcen als PULSE-Modifikatoren | TIEF §2 L52 | 15.11. | **zurückgestellt** („jetzt nicht begründet“) | „Zusätzliche Modifikatoren jetzt nicht begründet; sie würden neue Balance und zusätzliche Zustandsabhängigkeiten schaffen.“ | – | – |
| 51 | Höhere Chancen, zusätzlicher Cooldown, Würfelhistorie nach Modellurteil zurücksetzen | TIEF §8 „Szenenschutz und Häufigkeit“ | 15.11. | **verworfen** | „Keine höheren Chancen, kein zusätzlicher Cooldown, kein Zurücksetzen der Würfelhistorie nach Modellurteil.“ | .269 senkt die Chancen (anderer Anlass: User19) | – |
| 52 | Bekannte NPCs in passenden PULSE-Fenstern bevorzugen (Kandidatenauswahl mit Orts- und Erinnerungsbezug) | TIEF §7 L319, §8, §9 Paket B L375, §10 Nr. 1 L384; B1P L154; AP L18 | 15.11. | **offen** (Nutzerentscheidung 1; in A und B1 ausdrücklich ausgeklammert) | „Bekannte Personen bei gleichem örtlichem/sachlichem Fit bevorzugen? Empfehlung: ja, als sparsame Kontextpräferenz“ | – | `pulse.js`: keine NPC-Kandidatenauswahl gefunden (grep `known\|candidate\|agreement`) |
| 53 | Schutz persönlicher Gespräche: weich oder harter Ausschluss neuer Anlässe; Obsidian-„Zähler pausiert bei Dialog“ | TIEF §2 L48, §7 L322, §9 C L376, §10 Nr. 2 L385; B1P L154 | 15.11. | **offen** (Nutzerentscheidung 2; Empfehlung: weicher Vorrang) | „Persönliche Gespräche weich schützen oder ausdrücklich ganz von neuen Anlässen freihalten?“ | – | nicht geprüft |
| 54 | Motivvielfalt und semantische Prüfung auf Motivwiederholung | TIEF §7 L321, §7 „Funktionsstand“, §8 | 15.11. | **offen** („fehlend bedeutet nicht sofort bauen“) | „semantische Motivwiederholungsprüfung. Diese Funktionen sind unterschiedlich wünschenswert“ | Bezug zum 5-Gramm-Maß (Nr. 120) | – |
| 55 | Paket C: Ereignisse passend zur laufenden Szene | TIEF §9 L376 | 15.11. | **offen** (erst nach natürlichen Beobachtungen) | „Nach neuen natürlichen Beobachtungen vertiefen. Keine Frequenz-, Cooldown-, Gegner- oder E5-Erweiterung.“ | – | – |
| 56 | Mehrörtige Ereignisse verlieren die lokale Fortsetzung | TIEF §7 L320 | 15.11. | **offen** (nur belegte Restfälle) | „nur neue, genau belegte Restfälle korrigieren. Kein allgemeines Bewegungsprojekt.“ | .221/.269 korrigieren einzelne Orts- und Standpunktfälle | – |
| 57 | Automatische Beziehungs- und Agendaentwicklung | TIEF §7 L323, §8 „Grenze zu E5“ | 15.11. | **zurückgestellt** (E4/E5) | „Nicht Teil der nächsten Pakete. E4/E5 separat lassen.“ | – | – |
| 58 | Paket A: PULSE-Schutz für zurückkehrende bekannte NPCs, Türstufen-Präsenzbeleg (Witwe Hesse), Diagnose v2 | AP §1–§4; TIEF §9 A | 15.11. (.198) | **umgesetzt** .199 | „Eine bekannte, zuvor abwesende Person erhält beim tatsächlichen Eintritt denselben PULSE-Schutz“ | – | `.276/docs/ENCOUNTER199.md` („.199 – PULSE × NPC, Begegnungsbuchung A“) |
| 59 | `bornHere` pauschal auf zurückkehrende NPCs ausweiten | AP §2.1 L26 | 15.11. | **verworfen** | „Deshalb `bornHere` nicht pauschal erweitern“ | antwortlokale Ankunftsmenge nur für die PULSE-Gates (.199) | – |
| 60 | Allgemeines „came“-Präsenzverb bzw. weitere Verbfamilien im `met`-Beleg | AP §3.2 L100 | 15.11. | **verworfen** (außerhalb A) | „Eine bloße Reiseankündigung oder ein unspezifisches „came from …“ ist keine neue Präsenzregel. Weitere Verbfamilien gehören nicht zu A.“ | ENCOUNTER199: „Kein allgemeines `came`-Präsenzverb.“ | – |
| 61 | B1: im 170-Zeichen-Kopf vollständige, kontextpassende E3-Felder statt abgeschnittener Reste (löst RE3174 P3-B) | B1P §1, §3.2; RE3174 P3-B; AUD §3.5; TIEF P2 | 15.11. (.198) | **umgesetzt** .200 | „vollständige, zum aktuellen Kontext passende Merkmale Vorrang vor abgeschnittenen Resten haben“ | – | `.276/docs/NPC200.md`; `context.js` `compactNpcHead` |
| 62 | Drei lange Merkmale garantiert ausliefern bzw. E3 in eine fünfte Kartenzeile verlagern | B1P §1 L11, §3.3 L66 | 15.11. | **verworfen** (nicht freigegeben, im Format „nicht haltbar“) | „Eine Verlagerung von E3 in eine neue fünfte Zeile wäre ein anderes Budgetprojekt und ist nicht freigegeben.“ | – | – |

### 1d. NPC E2/E3 – Fachplan, Entscheidungen D1–D13, Reviews

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle (Datei §/Zeile) | Datum/Build | Status laut Quelle | Beleg-Zitat (wörtlich) | Spätere Ablösung, falls erkennbar | Code-Stichprobe (optional) |
|---|---|---|---|---|---|---|---|
| 63 | Variante B: eigener NPC-Beziehungs- und Gedächtnisspeicher (`npc.bond`, Profil je NPC) | NPCFP §3 L57; IST §8 L205–214 | 08.11. (.168) | **verworfen** | „Variante B (eigener Beziehungs-/Gedächtnisspeicher) verletzt die Vorgabe gegen eine zweite autoritative Datenbank.“ | Variante A | – |
| 64 | Sammelzeile E2-A: R1 `met` mit Beleg, R2 `handled_by`, R3 Sammelpersonen, R4 `keptHere`, R5 Sprecherlabel | NPCFP §2, §10, §14 | 08./09.11. | **umgesetzt** .169–.171 | „E2-A (.169–.171), E2-B (.172–.173) und E3 (.174) sind umgesetzt und technisch gegengeprüft.“ | Präsenzbeleg erweitert .176 (K4), .199 (Witwe) | – |
| 65 | Sammelzeile E2-B: R6 Ankunftskarten, R7 Absprachen mit Parteien, R8 Karte und `#npc`, R9 Erinnerungsrest; D1/D4/D6 entschieden | NPCFP §2, §13, §14 | 09.11. | **umgesetzt** .172/.173 | (wie Nr. 64) | – | `context.js` `arrivalPeople` |
| 66 | Sammelzeile E3: R10 Anker `voice`/`manner`/`interest` erst aus späterer Begegnung; D2/D3/D13 entschieden | NPCFP §2, §13, §14 | 09.11. | **umgesetzt** .174 | (wie Nr. 64) | Vertragshinweis V-1 .183; Kopfauswahl B1 .200 | `catalog.js:429` `LATER ENCOUNTER` |
| 67 | `#npc pin/unpin` (Spielermarkierung „wichtig halten“) | NKA §5.9 L296, §7 Nr. 1; NPCFP §1 L25, §13 D7 L325 | 04.11.; 09.11. | **zurückgestellt** (E4, keine Freigabe) | „D7 \| `#npc pin` \| außerhalb E2/E3 (E4)“ | – | `commands.js:38`: nur `#npc <name>`; grep `pin` ohne Treffer |
| 68 | Automatische Salienzskala bzw. Wichtigkeitswert über E3 hinaus | NKA §4 L241, §5.8 L286, §6 E4; NPCFP §1 L25 | 04.11.; 08.11. | **zurückgestellt** (E4). Eine minimale Gesprächspartnerauswahl ist umgesetzt | „Kein `#npc pin`, keine Salienzskala über E3 hinaus (E4).“ | NKA §10.3 L444: „Eine minimale Relevanzauswahl wird schon in E1/E2 gebraucht.“ | `context.js:1110` `interlocutorScores` (nur Gesprächspartner-Rang) |
| 69 | Beziehungs- und Sympathiesystem, `attitude`-Kalibrierung, Flirtpunkte | NKA §5.4 L271, §10.2 B; NPCFP §1 L23 | 04./05.11.; 08.11. | **zurückgestellt** (aus E2/E3 ausgeschlossen; E4) | „Kein Beziehungs- oder Sympathiesystem, keine `attitude`-Kalibrierung (kampfwirksam über `sideOf`), keine Flirtpunkte.“ | – | nicht geprüft |
| 70 | Formale Privatquests aus Absprachen, Engine-Buchung von Versprechen | NKA §9.2; NPCFP §1 L24; A221 Paket C | 05.11.; 08.11.; .221 | **verworfen** (verbindlicher Ausschluss) | „Keine formalen Privatquests aus Absprachen; keine Engine-Buchung von Versprechen.“ | A221: „Die Erinnerung bucht weder Erfüllung noch Wissen Dritter, Bezahlung oder eine Privatquest.“ | – |
| 71 | Pauschale Budgeterhöhung (NKA: moderat, z. B. auf 1800 nach Hygiene) | NKA §5.2 L260–263, §7 Nr. 6; NPCFP §1 L26, §13 D8 | 04.11.; 08.11. | **verworfen** | „D8 \| Budgeterhöhung \| nein“ | .176 (D3 des Implementierungsauftrags): keine Reserve und keine Erhöhung | – |
| 72 | Migration historischer Daten (Sammelpersonen, alte Faktobjekte, Threads ohne Parteien) | NPCFP §1 L27, D5 L323 | 08.11. | **verworfen** | „keine Migration; nutzbar, nie Ziel von `keptHere`“ | – | – |
| 73 | D9: Ein anwesender Bystander behält das Annahmewissen (wiry woman I73) | NPCFP §13 D9 (S) L327; §14 L337; RNC §4 | 08./09.11. | **ungeklärt**: mit (S) markiert, aber in §14 nicht als entschieden geführt (dort nur D1, D2, D3, D4, D6, D13). Faktisch gilt die Empfehlung (`witnessEvents` unverändert, .169) | „ja, sie war anwesend und aufmerksam; nur der Bearbeiter kommt hinzu“ | AUD §5: „Bystander ohne Wissen (R2/D9)“ als geschützt geführt | – |
| 74 | D10: soziale Erinnerung bei abgelehnter, nicht angeforderter Szenenverlagerung (Tam I56) wiederherstellen | NPCFP §13 D10 L328; IST §4.2 | 08.11. | **verworfen** als E2-Punkt | „beibehalten wie .158; kein E2-Punkt“ | – | – |
| 75 | D11: Überreichen der Gildenplakette als Engine-Besitz? | NPCFP §13 D11 L329 | 08.11. | **ungeklärt**: keine spätere Entscheidung gefunden | „am bestehenden Besitzmuster entscheiden; keine neue Besitzkategorie“ | – | nicht geprüft |
| 76 | D12: belegfreien `enter`-Pfad für am Ort gelassene NPCs verschärfen | NPCFP §1 L28, §11, §13 D12 L330; RNC §3; RE2A169 §5; RE2A171 §3 | 08.11.–09.11. | **offen** (nach natürlichem Test entscheiden) | „in E2-A nein; nach natürlichem Test anhand gezählter Fehleintritte entscheiden“ | AUD §7 F1 fragt die Quote im Lauf ab | nicht geprüft |
| 77 | Anker-Bedingung „benannt ODER bedeutsame Erinnerung ODER offene Absprache“ bzw. „Salienzschwelle“ | IST §7 L194; RFP P2-E L66–68 | 08.11. | **ersetzt** durch R10 (frühere gemeinsame Erinnerung vor `scene.since`) | „Eine reine Named-/Importance-/Promise-Salienz kann zusätzlich für Priorisierung dienen, nicht als Ersatz für nachgewiesene Kontinuität.“ | NPCFP §15 P2-E | – |
| 78 | Kontextverdichtung im Tam-Fall (+47 Tokens, 84 Tokens Pflichtüberlauf) | NPCFP §14 L341; RE2B173 §4 L57; RE3174 P3-C | 09.11. (.173/.174) | **offen** („später separat zu entscheiden“) | „ein P3-Messpunkt für eine später separat zu entscheidende Kontextverdichtung“ | – | – |
| 79 | E4 (Salienz/Beziehung) und E5 (Eigeninitiative) als eigene Pakete | NPCFP §14 L343; RE3174 §5; RRUN §7.5 | 09.11. | **offen** (ohne Freigabe) | „E4/E5, PULSE D, Stealth S2, Kampf und Wirtschaft bleiben eigene Pakete und Entscheidungen.“ | – | – |
| 80 | D2-Beleg: Engine prüft kein Evidenzzitat für Anker (modellabhängig) | RE3174 §3 P3-A | 09.11. (.174) | **offen** (P3); bewusst kein Beweissystem | „Keine zusätzlichen Modelle oder ein nachträglich unfreigegebenes Beweissystem erzwingen“ | V-1 (.183) verbessert nur den Vertrag, nicht die Belegprüfung | – |
| 81 | `handled_by`: „he“ als PC-Pronomen schließt männliche Clerks aus (False Negative) | RE2A169 §5; RNC §3 L39 | 08./09.11. | **offen** (P3-Beobachtung) | „`deskHandlingEvidence` schließt derzeit `he` als möglichen männlichen NPC-Bearbeiter aus“ | – | nicht geprüft |
| 82 | `AWAY`-Heuristik („put the ledger away“) als falsche Abwesenheit | RE2A169 §5 | 09.11. | **offen** (P3-Beobachtung) | „`AWAY` kann die zulässige Verwendung „put the ledger away“ fälschlich als Abwesenheit einstufen“ | – | – |
| 83 | Mehrere Scheine im selben Antworttext: mehrdeutige `desk`-Zuordnung; kein Zusatzvalidator | RE2A169 §5 | 09.11. | **offen** (erst bei realem Fall) | „nicht ohne weiteren Befund einen zusätzlichen Beziehungs- oder Questvalidator planen“ | – | – |
| 84 | Rückkehr nach erzählter Abreise wird nicht erkannt (Pronomen „she“) | RE2A171 §3 | 09.11. (.171) | **offen** (bewusstes P3-Risiko) | „keine neue positive Falschanwesenheit“ | – | – |
| 85 | Thread-Grenzen: `[Tam]` und `[pc,Tam]` als getrennte Threads; umformulierter `resolved`-Report ohne ID bleibt offen | RE2B173 §4 L59 | 09.11. (.173) | **offen** (konservative P3-Grenze) | „ein ohne ID/Parteien umformulierter `resolved`-Report zu gebundenem Thread kann nicht zugeordnet werden und bleibt offen“ | AUD K5 (parteilose Absprachen) | – |
| 86 | Runner-Batch: `no_result`-Läufe als „completed“ gewertet | RRUN §7.3 | 09.11. (`2a8b54e`) | **offen** (P3-Restfix „bei nächster Runnerpflege“) | „Enger Restfix bei nächster Runnerpflege“ | – | `tools/st_live/live/batch.mjs:91`: `withoutAnalysis` verlangt weiter `r.runDir`. Einschätzung: scheinbar unverändert, nicht abschließend geprüft |

### 1e. NPC-Kontinuität – frühe Analyse (04./05.11.) und Audit (12.11.)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle (Datei §/Zeile) | Datum/Build | Status laut Quelle | Beleg-Zitat (wörtlich) | Spätere Ablösung, falls erkennbar | Code-Stichprobe (optional) |
|---|---|---|---|---|---|---|---|
| 87 | Sammelzeile E0 Diagnose und E1 Sofortkontinuität (Gesprächspartner-Kompaktkarte, Faktresolver, Abschlussnachtrag) | NKA §5 Nr. 1, §6; IST §2/§7 | 04.11. → .158 | **umgesetzt** .158 | IST: „E1 (.158, abgenommen): Kompaktkarte · exakter Resolver · Abschlussnachtrag · E0“ | – | – |
| 88 | Haltung mit Begründung (kleines `attitude`-Delta mit `why`, Karte zeigt die letzten Gründe) | NKA §5 Nr. 4 L271; §10.2 B L433 | 04./05.11. | **zurückgestellt** (Sol: nicht in E0/E1; NPCFP: aus E2/E3 ausgeschlossen) | „E0/E1 sollte keine automatische Flirt-/Sympathiepunktevergabe aktivieren.“ | E4 (Beziehung) | nicht geprüft |
| 89 | Deterministisches Gildenwissen: Gildenkarte bzw. -zeile „Guild record for Alaric“ | NKA §4 L244, §5 Nr. 7 L284; §10.3 | 04./05.11. | **ungeklärt**: Teile über Abschlussnachtrag (.158) und K4 (.176); die Gildenzeile selbst ist nicht belegt | „Eine Gildenkarte oder -zeile „Guild record for Alaric: active … · completed …“, abgeleitet aus dem Questzustand.“ | – | grep `Guild record` in `context.js`: kein Treffer; nur `guild_authority` (L858) |
| 90 | `#npc`-Panel um „so sieht der Erzähler sie gerade“ erweitern | NKA §5 Nr. 9 L298; §10.2 C L439 | 04./05.11. | **ersetzt**: nur in einer ausdrücklich gewählten Diagnoseansicht, nicht ungefiltert für Spieler | „„So sieht der Erzähler die Person“ darf deshalb nicht ungefiltert Teil der normalen Spieleransicht werden.“ | D1 (.172): `#npc` zeigt nur offene persönliche Absprachen | – |
| 91 | Tagespläne, Bedürfnisse, Stimmung als Engine-Zustand | NKA §5 Nr. 10 L299 | 04.11. | **verworfen** | „Keine Tagespläne oder Bedürfnisse als Engine-Zustand.“ | – | – |
| 92 | Bogen-Gedächtnis bzw. verdichtete Beziehungsgeschichte (Ebene 4, ein Aufruf an Szenenbrüchen, eventgebunden) | REC §4.4 L102–109, §5 Nr. 3; NKA §5 Nr. 11 L301, §6 E5 | 28.10.; 04.11. | **zurückgestellt** („bei nachgewiesenem Bedarf“ bzw. „erst später“) | „Bei nachgewiesenem Bedarf: Bogen-Gedächtnis (§4.4), Story-Sifting-Hinweise (§4.5), Wissensverbreitung (§4.3).“ | – | grep `arc memory\|recap` in `src`: kein Treffer |
| 93 | Nicht empfohlen: zweite Dossier- oder Vektordatenbank, NPC-Agent je Figur, Prüfer-LLM für jeden Zug, Romanzen- oder Beliebtheitsmechanik, erfundene Biografien beim ersten Auftritt | NKA §6 L332ff; §10.1; NPCFP §1 L22 | 04./05.11.; 08.11. | **verworfen** | „eine Romanzen- oder Beliebtheitsmechanik; erfundene Biografien beim ersten Auftritt.“ | – | – |
| 94 | Sichtbarkeit von Haltung und Absprachen im HUD bzw. `#npc` | NKA §7 Nr. 2 L343; §9.4 | 04./05.11. | **teilweise**: offene persönliche Absprachen in `#npc` (D1, .172). Haltung und HUD sind offen | „Sichtbarkeit von Beziehungen: Soll der Spieler Haltung und offene Absprachen eines NPCs im HUD bzw. im `#npc`-Panel sehen“ | NPCFP D1 | – |
| 95 | Knapper Startanker der Persönlichkeit beim ersten Auftritt wichtiger NPCs | NKA §7 Nr. 3 L345 | 04.11. | **verworfen** durch D2/D3 (nur gezeigtes Verhalten, erst spätere Begegnung) | „oder bei wichtigen NPCs zusätzlich ein knapper Startanker beim ersten Auftritt?“ | NPCFP D2/D3 (09.11.), umgesetzt .174 | – |
| 96 | Flirt und Romantik: wie weit eine Beziehung gehen darf | NKA §7 Nr. 4 L347; §9.4 | 04./05.11. | **offen** (Grundsatz „keine automatische Zuneigung“ steht; die Reichweite ist nicht entschieden) | „Flirt und Romantik: Wie weit darf eine Beziehung gehen“ | – | – |
| 97 | Vergessen: unwichtige Momente verblassen (Recency), Absprachen bleiben bis zur Erledigung | NKA §7 Nr. 5 L349; §9.4 | 04./05.11. | **offen** (keine Entscheidung gefunden) | „Vergessen: Sollen unwichtige Momente bewusst verblassen (Recency), während Absprachen bis zur Erledigung bleiben?“ | – | `retrieval.js:65` generische Recency `0.99^age`; keine eigene Vergessensregel gesehen |
| 98 | V-1: E3-Hinweis im Extractor-Vertrag (80-Zeichen-Grenze, Katalogzeile für spätere Begegnung) | AUD §6 L239, §8; GPT §9.2 | 12.11. (.179) | **umgesetzt** .183 | „eingeschränktes GO. Entscheidung vor oder nach dem Lauf (§8)“ | – | `deltas.json:379` „at most 80 cha…“; `catalog.js:429` `LATER ENCOUNTER`; `.276/docs/NPC_E3_V1_183.md` |
| 99 | V-2: Teillieferung von `relevant`, damit NPC-Aussagen bei Wiederbegegnung ankommen (Pilot-01-Option D3) | AUD §4 K2, §6 L240, §9.3 | 12.11. | **ungeklärt**: in der Quelle als geplante Option geführt; eine Umsetzung ist nicht belegt | „GO als bereits geplante, getrennte Option, kein neuer Mechanismus“ | Einschätzung: A221 löst den Fall teilweise mit einem privaten Erinnerungsabschnitt (≤ 3 Zeilen, 16 % Budget) | `context.js:991–993`: `relevant` weiter als ein Abschnitt mit Prio 2; keinen Teillieferungsmechanismus gesehen (nicht abschließend) |
| 100 | V-3: Schalterbearbeiter ohne Verbbeleg buchen (genau eine Gildenperson anwesend) | AUD §6 L241; GPT §9.3 | 12.11. | **offen** (weitere Daten nötig; GPT skeptisch) | „Aus bloßer Anwesenheit sollte kein automatisches `handled_by` werden“ | – | – |
| 101 | Nicht empfohlen (AUD): neue Gedächtnisschicht; automatische „bedeutsame“ Schaltererinnerungen; freie Prädikate (`mood`, `knows_alaric`) zu Ankern umdeuten (U3); freie NPC-Fakten zusätzlich auf die Karte | AUD §6 L243–247; GPT §9.1 | 12.11. | **verworfen** | „Freie Prädikate (`mood`, `knows_alaric`) heuristisch zu Ankern umdeuten (U3).“ | – | – |
| 102 | Nicht empfohlen (AUD): Präsenzprüfung lockern (Müller-Fall); doppelte Personen automatisch zusammenführen | AUD §6 L248–249; GPT §9.4 | 12.11. | **verworfen** | „Lockerung der Präsenzprüfung (Müller-Fall).“ / „Automatisches Zusammenführen doppelter Personen (D4).“ | Namensverlust über O1-B1 (Fachplan O1/O2, außerhalb dieses Blocks) | – |
| 103 | Zu lange Anker automatisch abschneiden | AUD GPT §9.2 Nr. 3 | 12.11. | **verworfen** | „Den Wert einfach automatisch abzuschneiden wäre keine gute Lösung“ | Ersetzt durch die Längenangabe im Vertrag (.183) | – |
| 104 | K3: „last meaningful“ veraltet, weil Schalteralltag und Episoden keine bedeutsame Erinnerung erzeugen | AUD §4 K3 L200 | 12.11. | **offen** (Design, unverändert) | „Bedeutsame Erinnerungen entstehen nur aus `memory` (≥ 6). Schalteralltag und Episoden (2–3) zählen nicht“ | – | – |
| 105 | K5: parteilose Absprachen werden nachträglich gebunden; bezahlte Zusagen bleiben offen | AUD §4 K5 L202, §9.4 | 12.11. | **offen** | „dokumentierte Grenze `.177`; K5a natürlich offen“ | – | – |
| 106 | K6: unbenannte bekannte NPCs ohne GO bekommen keine Karte | AUD §4 K6 L203 | 12.11. | **offen** (gering) | „`npcContinuity` nur für benannte NPCs (`knowledge.js:248`); `ARRIVING AT` nur bei GO“ | – | – |

### 1f. Weltdynamik: Uhren (W8), Gerüchte/Wissensverbreitung (W9), Story Sifting (W10), weitere Richtungen aus REC

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle (Datei §/Zeile) | Datum/Build | Status laut Quelle | Beleg-Zitat (wörtlich) | Spätere Ablösung, falls erkennbar | Code-Stichprobe (optional) |
|---|---|---|---|---|---|---|---|
| 107 | NPC- und Fraktionsuhren (W8): nur Bedeutsames, ca. 3 je Region, Ticks bei `time.advanced`, kleine engine-eigene Folgen | REC §4.2 L73–84, §5 Nr. 2 L175 | 28.10. (.108) | **offen** (eigene spätere Designentscheidung; „kleiner Prototyp“ nach Rast-Gefahr) | „Startwert für einen Prototyp sind etwa 3 aktive Uhren je Region.“ | NKA E6 bzw. Roadmap E5 (Eigenleben) berührt dasselbe Feld | grep `clock` in `src`: nur Spieluhr (`util.js:91 formatClock`), kein Uhrenmechanismus |
| 108 | Uhr als Drehbuch statt als Fortschritt einer Absicht | REC §4.2 L76 | 28.10. | **verworfen** (GPT-Korrektur angenommen) | „Eine Uhr bildet den Fortschritt einer Absicht ab, sie ist kein Drehbuch (GPT-Korrektur angenommen).“ | – | – |
| 109 | Offene Uhrenfragen: wer eine Uhr anlegt, was `#journal` zeigt, Geheimnisgrenzen | REC §4.2 L85–88 | 28.10. | **offen** | „Wer legt eine Uhr an? (Engine beim Hervorheben eines NPC; der Extractor höchstens als Vorschlag.)“ | – | – |
| 110 | Wissensverbreitung außerhalb der Szene (W9): Siedlung, kontaktreiche Berufsrollen, Verzögerung, Wichtigkeitsschwelle, `told:<id>`-Kette, `secret` nie | REC §4.3 L90–101, §5 Nr. 3 | 28.10. | **offen** („bei nachgewiesenem Bedarf“) | „Verbreitung bei vergehender Zeit über dieselbe Siedlung, Berufsrollen mit vielen Kontakten (Wirte, Händler, Gildenpersonal) und Beziehungen.“ | – | `rumor` nur als Thread-Art und `learn.how` (`known.js:79`, `world.js:1795`); grep `spread\|gossip\|propagat`: keine Verbreitungslogik |
| 111 | Bei jeder Weitergabe eine Wissensstufe absteigen | REC §4.3 L93 | 28.10. | **verworfen** (GPT-Korrektur angenommen) | „Mein Vorschlag, bei jedem Schritt eine Stufe abzusteigen, hätte der vorhandenen Semantik in `delta.js` widersprochen.“ | – | – |
| 112 | Die Engine erzeugt verfälschte Gerüchte selbst | REC §4.3 L94 | 28.10. | **verworfen** | „Die Engine erfindet keine Verfälschungen.“ | – | – |
| 113 | Globaler Ruf (Wanderfolk-Muster) | REC §4.3 L99 | 28.10. | **verworfen** | „Kein globaler Ruf, wie Wanderfolk ihn verwendet.“ | – | – |
| 114 | Story Sifting (W10) als deterministischer Erzählhinweis in RELEVANT (Muster wie Rettung → Wiedersehen, Frist fällig), höchstens ein Hinweis je Zug, mit Wiederholungsschutz | REC §4.5 L110–116, §5 Nr. 3 | 28.10. | **offen** („bei nachgewiesenem Bedarf“) | „Feste Muster über dem Event-Log, z. B. Rettung → Wiedersehen, Versprechen → Frist fällig“ | Einschätzung: verwandt mit TIEF Paket B (Anlass aus vorhandener Geschichte) | grep `sift` in `src`: kein Treffer |
| 115 | Sifting-Treffer als Thread-Kandidaten buchen | REC §4.5 L113 | 28.10. | **verworfen** | „meine erste Fassung „als Thread-Kandidaten buchen“ ist verworfen“ | – | – |
| 116 | Skills als Weltoperationen (Effekt-Tags auf vorhandene Deltas) | REC §4.6, §5 Nr. 4 L177 | 28.10. | **zurückgestellt** („später, eigenständig designen“) | „Später, eigenständig designen: Skill-Weltoperationen (§4.6), Summons und Begleiter (§4.7)“ | – | nicht geprüft (außerhalb des Kernthemas) |
| 117 | Summons/Begleiter: keine kostenlosen Zusatzaktionen, Prototyp mit 1 Wesen und Befehl als Minor-Aktion | REC §4.7 L122–127 | 28.10. | **zurückgestellt** (Prototyp-Hypothese, keine Balance) | „Prototyp-Hypothese, keine Balance (GPT-Einwand angenommen): 1 aktives Wesen, Befehl kostet die Minor-Aktion.“ | – | nicht geprüft |
| 118 | Laufzeithebel: Erzählerlänge, kompaktere Extraktor-Ausgabe, Reparaturquote, Engine-only-Befehle, Erzählermodell im A/B-Vergleich | REC §4.8 L143–148 | 28.10. (Messung .98) | **ungeklärt** („zu prüfen, nicht freigegeben“; spätere Entscheidung nicht im Themenblock) | „Mögliche Hebel, zu prüfen, nicht freigegeben“ | – | nicht geprüft |
| 119 | Kennzahl „Zeit je tatsächlich ausgeführter Spielerhandlung“ | REC §4.8 L149 | 28.10. | **ungeklärt** (angenommen, Umsetzung nicht belegt) | „Fehlende Kennzahl (GPT-Vorschlag, angenommen): Zeit je tatsächlich ausgeführter Spielerhandlung.“ | – | nicht geprüft |
| 120 | Spielgefühl messen: „unsichtbare Wände“ je 100 Eingaben, Wort-5-Gramm-Wiederholungsmaß, festes Stichprobenprotokoll | REC §4.9 L152–167 | 28.10. | **ungeklärt** (als „Jetzt, ohne Produktänderung“ vorgeschlagen; Umsetzung nicht belegt) | „„Unsichtbare Wände“ je 100 Eingaben (neu, Craft)“ | TIEF P3 nennt eine fehlende semantische Motivwiederholungsprüfung (Nr. 54) | grep `n-?gram\|invisible wall` in `tools`/`src`: kein Treffer |
| 121 | LLM-Bewerter als Abnahmekriterium | REC §4.9 L166 | 28.10. | **verworfen** (nur Hilfsmittel) | „Ein LLM-Bewerter ist höchstens Hilfsmittel, kein Abnahmekriterium.“ | – | – |
| 122 | Vektordatenbank als Pflicht, ST-Memory-Erweiterungen parallel, dauerlaufende Multi-Agent-LLMs | REC §5 Nr. 5 L178 | 28.10. | **verworfen** („Nicht verfolgen“) | „Nicht verfolgen: Vektordatenbank als Pflicht, ST-Memory-Erweiterungen parallel zur Avereth-Persistenz, dauerlaufende Multi-Agent-LLMs.“ | – | – |
| 123 | Reihenfolge: Rast- und Reisegefahr erst nach F→E-Scaling und Combat Main/Minor, danach Uhren | REC §5 Nr. 2 L175 | 28.10. | **ersetzt**: PULSE A/C/B kam früher (.162–.168, Priorität laut W56 §1). Uhren sind weiterhin nicht begonnen | „Nach F→E-Scaling und Combat Main/Minor: Gefahr bei Rast und Reise (§4.1)“ | W56 §1: „PULSE als Priorität vor E2/E3“ | – |

### 1g. Spätere Umsetzungen mit Kontinuitätsbezug (.221, .269)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle (Datei §/Zeile) | Datum/Build | Status laut Quelle | Beleg-Zitat (wörtlich) | Spätere Ablösung, falls erkennbar | Code-Stichprobe (optional) |
|---|---|---|---|---|---|---|---|
| 124 | Sammelzeile .221: Standpunkt in `scene.focus`, Search-Abgrenzung, Thread mit `request`/`recall_at`/`player_words`, kontextbezogene private Erinnerung (≤ 3 Zeilen, 16 % Budget), Rast-Button. Offen: Usertest 17, Providerlatenz, natürliche Antwortqualität | A221 L5–L16, L91–93 | .221 (27.11.) | **umgesetzt** .221 | „Die Auswahl passt höchstens drei vollständige Zeilen in den nach den Pflichtabschnitten verfügbaren Raum“ | Standpunkt-Zitatregel in .269 präzisiert (Nr. 126) | – |
| 125 | Freie Fakten über Aufträge pauschal ablehnen (Randthema Quest) | A269 §3 L111 | 29.11. (.269) | **verworfen** | „Freie Fakten über Aufträge ablehnen \| verworfen. Das historische Replay zeigte Verlust legitimer Angaben“ | Umwandlung in eine Questnotiz unter dem Enginestatus (AP6) | – |
| 126 | Standpunkt: Rückgriff auf das letzte Teilzitat (Randthema Szene) | A269 §3 L108 | 29.11. | **ersetzt** durch „alle Teile belegt, in Ordnung und benachbart“ | „Teilzitat allein könnte einen weiter entfernten Teil bestätigen.“ | – | – |

---

## 2. Ausdrücklich verworfene Ansätze (mit wörtlichem Beleg)

**PULSE**
- λ je Minute Spielzeit (zeitabhängige Raten): W56 §1 L23 „… wird hier nur als verworfene Option geführt“. Dazu W56 §12.2 „ohne wieder das verworfene Minuten-λ-System einzuführen“.
- Ansätze B1, B3, B4 (W56 §3 L95): „B1 vervielfacht genau den Defekt aus §2.6. B3 ist praktisch der heutige Stand … B4 widerspricht `02` §8 (Minuten) oder liefert nur Verbote.“
- Harte Begegnungsgarantie nach X Fehlwürfen: W56 §12.1 Nr. 5 „ist nicht beauftragt“; REC §4.1 „Gewollt ist keine Begegnung nach exakt X Rasten.“
- PTU §6 A Alternativen: Wurf in `playerTurnV4`, getrennte Zähler, absoluter Bonus, ruhige Zeile pro Zug, Firewall nur auf geeigneten Zügen, jeweils „verworfen“. **Hinweis:** Getrennte Zähler und absoluter Bonus führt .269 faktisch doch ein (drei Zählbereiche, +1 je Fehlwurf). A269 benennt das nicht ausdrücklich als Rücknahme der PTU-Entscheidung (Einschätzung).
- PTU Paket B Alternativen: eigener Wandergegner („zweiter Spawner“), wandernder Guard, Dungeon nur mit Atmosphäre. Dazu W56 §12.1 Nr. 3: paralleler Monster-/Boss-Spawner bzw. zweites Encountergate „ausdrücklich nicht Ziel“.
- PTU Paket C Alternativen: volle Buchung mit Rücknahme, Reservierung mit Commit nach Extraktion, Unterbrechung nur als letzter Schritt („verworfen nach §12.4 a“).
- TIEF: 5–8-Nachrichten-Takt („Kein Anlass, das … zu ersetzen“), fünf Begegnungsstufen („Nicht als neue mechanische Leiter übernehmen“), „Keine höheren Chancen, kein zusätzlicher Cooldown, kein Zurücksetzen der Würfelhistorie nach Modellurteil.“
- AP: `bornHere` pauschal erweitern („nicht pauschal erweitern“); allgemeine `came`-Verbfamilie („keine neue Präsenzregel“).
- B1P: E3 in eine fünfte Kartenzeile („nicht freigegeben“).
- *Sinngemäß abgelehnt, ohne das Wort „verworfen“:* Reset der Fehlwurfserie erst bei erzähltem Ereignis (PTU §2 D: „hinge an der Heuristik des Extraktors und würde … Ereignisstürme erzeugen“).

**NPC-Gedächtnis/Kontinuität**
- Variante B, eigener Beziehungs- und Gedächtnisspeicher (NPCFP §3: „verletzt die Vorgabe gegen eine zweite autoritative Datenbank“).
- Verbindliche Ausschlüsse NPCFP §1: zweite NPC-Datenbank, Agenten pro NPC, permanenter LLM-Prüfer, formale Privatquests, Engine-Buchung von Versprechen, pauschale Budgeterhöhung, Datenmigration.
- NKA §6 „Nicht empfohlen“: Dossier- oder Vektordatenbank, NPC-Agent je Figur, Prüfer-LLM je Zug, pauschale Budgetverdopplung, Romanzen- oder Beliebtheitsmechanik, erfundene Biografien beim ersten Auftritt. NKA §5 Nr. 10: „Keine Tagespläne oder Bedürfnisse als Engine-Zustand.“
- AUD §6 „Nicht empfohlen“: neue Gedächtnisschicht, automatische „bedeutsame“ Schaltererinnerungen, freie Prädikate zu Ankern umdeuten (U3), freie NPC-Fakten zusätzlich auf die Karte, Lockerung der Präsenzprüfung, automatisches Zusammenführen doppelter Personen. Dazu GPT §9.2: „Den Wert einfach automatisch abzuschneiden wäre keine gute Lösung“.
- RFP P2-E: Name, Wichtigkeit oder Absprache „nicht als Ersatz für nachgewiesene Kontinuität“ bei Ankern.
- D10: Tam-I56-Erinnerung „beibehalten wie .158; kein E2-Punkt“.

**Welt: Gerüchte, Uhren, Sifting, Messung**
- Stufenabstieg je Weitergabe (REC §4.3), selbst erfundene Verfälschungen („Die Engine erfindet keine Verfälschungen.“), globaler Ruf („Kein globaler Ruf“).
- Uhr als Drehbuch (REC §4.2, GPT-Korrektur).
- Sifting-Treffer als Thread-Kandidaten buchen (REC §4.5: „ist verworfen“).
- LLM-Bewerter als Abnahmekriterium; „Nicht verfolgen: Vektordatenbank als Pflicht, ST-Memory-Erweiterungen parallel …, dauerlaufende Multi-Agent-LLMs“ (REC §4.9, §5).
- Randthema .269: freie Fakten über Aufträge pauschal ablehnen („verworfen“).

---

## 3. In der Quelle als offene Nutzer- oder Designentscheidung markiert

| Quelle | Punkt | Markierung in der Quelle | Heutiger Stand laut späteren Quellen |
|---|---|---|---|
| NKA §7 Nr. 1–6, §9.4 | `#npc pin`; Sichtbarkeit von Beziehungen; Startanker; Flirt/Romantik; Vergessen/Recency; Budget | „[E]“; §9.4: „Die sechs … Fragen sind nicht beantwortet“, „Das sind Empfehlungen, keine beschlossenen Designregeln.“ | Nr. 1 → D7/E4 offen; Nr. 2 teilweise (D1); Nr. 3 entschieden (D2/D3, nein); **Nr. 4 offen; Nr. 5 offen**; Nr. 6 entschieden (D8, nein) |
| NPCFP §13 | D9 (S) Bystander-Wissen | (S) „benötigen … ausdrückliche Nutzerentscheidung“; in §14 nicht als entschieden geführt | **formal offen**, praktisch nach Empfehlung umgesetzt (.169) |
| NPCFP §13 | D11 Gildenplakette als Engine-Besitz | vorläufige Empfehlung | **ungeklärt** |
| NPCFP §13 | D12 Verschärfung des belegfreien `enter`-Pfads | „nach natürlichem Test … entscheiden“ | **offen** |
| NPCFP §13 | D7 `#npc pin` | „außerhalb E2/E3 (E4)“ | **offen** (E4) |
| NPCFP §13 | D1, D2, D3, D4, D6, D13 | (S) | entschieden am 09.11., umgesetzt .172/.174 |
| RNC §4 | alle §13-Optionen | „bleiben unverändert vorläufig und sind nicht durch das Review autorisiert“ | siehe oben |
| W56 §7 Nr. 1–8 („für GPT und den Nutzer“) | soll/darf; Art vorgeben; Stadt-`danger` nachts; gesuchter Kontakt; Weg zum Dungeon; Warten; Abklingzeit; Startwerte | offen | Nr. 1, 2, 4, 5, 6 durch PTU bzw. Nutzer-§12 entschieden; **Nr. 3 und Nr. 7 weiter offen** (PTU §10); Nr. 8 in .269 ersetzt |
| W56 §12.2 | Farming durch geteiltes Warten | „realer Designkonflikt“ | gelöst durch Pausenblock (PTU §2 D, .162/.164) |
| PTU §10 Nr. 1–8 | Startwerte; Reset nach Kampf; Stadt-`danger` nachts; Lernen; Bußgeld als Forderung; Paketreihenfolge; Abklingzeit/Häufung; „Rast, dann Reise“ | „Offene Entscheidungen“; §13: „Offen bleiben nur die Parameter- und Beobachtungsfragen in §10“ | Nr. 1 ersetzt (.269); **Nr. 2, 3, 4, 7 offen**; Nr. 5 Empfehlung (formal ungeklärt); Nr. 6 erledigt (A → C → B); Nr. 8 „hinnehmen“ (zweite Exposition zurückgestellt) |
| PTU §6 Paket D | Abklingzeit ja/nein, Stadt-`danger` nachts, Reset nach Kampf | „Entscheidungen danach“ | **offen** (D nicht begonnen) |
| TIEF §10 | (1) bekannte Personen bei Fit bevorzugen; (2) weicher oder harter Gesprächsschutz | „Nur zwei echte Präferenzen müssen … entschieden werden“ | **beide offen**; B1P und AP klammern sie ausdrücklich aus |
| AUD §8 / GPT §9.5 | V-1 vor oder nach dem Lauf | „Das ist eine Nutzerentscheidung, kein technischer Zwang.“ | erledigt: V-1 umgesetzt .183 |
| REC §4.2 „Offen“ | wer eine Uhr anlegt, `#journal`, Geheimnisgrenzen | „Offen:“ | **offen** (Uhren nicht begonnen) |
| REC §4 Vorspann | jede Designrichtung (Rastgefahr, Uhren, Wissensverbreitung, Bogen-Gedächtnis, Sifting, Skills, Summons) | „Jede Richtung ist eine eigene spätere Designentscheidung mit eigener Abnahme.“ | Rastgefahr umgesetzt (PULSE C); **die übrigen offen** |
| PULSE_DESIGN_IDEE (Kontext A269) | Zählweise, Risiko, getrennte Reise- und Szenenserien; Ereignisfrequenz | „sind offene Designparameter“; „Nutzer entscheidet über gewünschte Ereignisfrequenz und Patch.“ | Zählweise in .269 entschieden („design decision of 29.11.2026“, `rules.json:600`); **Routenrisiko offen** |

---

## 4. Dubletten und Überschneidungen

| Thema | Vorkommen (Dateien) | Bemerkung |
|---|---|---|
| Steigende Chance / Fehlwurfserie / Mitleidszähler | REC §4.1 → W56 §4.6 (abgelehnt) → W56 §12.1 Nr. 4 (Nutzerwunsch) → PTU §2 D (V3, relativ, global) → A269 AP1 / PULSE_DESIGN_IDEE (additiv, drei Bereiche) | Viermal neu entschieden. Die Rationale von PTU (absolut und getrennt verworfen) und die Lösung von .269 widersprechen sich. Wer archiviert, sollte beide Begründungen erhalten. |
| Tageszeit | W56 §4.5 (Plausibilität) → §12.1 Nr. 1 → PTU §2 A (Faktor) → A269 (Summand nur Reise/Wildnis) → TIEF §2 | wie oben |
| Abklingzeit / Cooldown / Häufung | W56 §4.6, §7 Nr. 7, §11.8; PTU §10 Nr. 7, §12.6, Paket D; TIEF §2, §8, §9 C; AP §1 (Abgrenzung) | durchgehend vertagt; nie umgesetzt |
| Gefahr bei Rast | REC §4.1 → W56 §4.4 (Ausschluss W7) → W56 §12.2 → PTU Paket C → RP164–166 | umgesetzt; Wache/Vorsicht (REC) ist der einzige Rest |
| Stadt-`danger` nachts | W56 §7 Nr. 3, §11.8; PTU §10 Nr. 3, Paket D; TIEF §6 C | weiter 0 bzw. offen |
| Selbst gesuchter Kontakt | W56 §4.4/§7 Nr. 4/§11.4; PTU §5.8/§12.3; RP162/163 (R1/R2 und P3-Mehrziel) | Rest: Mehrziel-P3 (Nr. 43) |
| `#npc pin` / Salienz | NKA §4, §5 Nr. 8/9, §6 E4, §7 Nr. 1, §9.3; NPCFP §1, D7; IST §7 („Salienzschwelle“ in E3); RFP P2-E; Code `interlocutorScores` | Salienz zerfällt in die minimale Gesprächspartnerauswahl (umgesetzt) und die E4-Skala (offen) |
| Beziehung / `attitude` / Flirt | NKA §5 Nr. 4, §7 Nr. 4, §9.2, §10.2 B; NPCFP §1; IST §7 („keine `attitude`-Änderung“); TIEF §7 P3, §8 | alles nach E4 vertagt |
| Eigenleben / Agenda / Uhren | REC §4.2 (Uhren); NKA E6; Roadmap E5; TIEF §8 „Grenze zu E5“; AP §1 und B1P §1 (keine Agenda) | Uhren (W8) und E5 sind faktisch dasselbe offene Feld |
| Bogen-Gedächtnis | REC §4.4, §5 Nr. 3; NKA §5 Nr. 11, §6 E5 (alte Zählung) | offen |
| NPC-Aussagen erreichen Wiederbegegnungen nicht | NPCFP R5; AUD K2, V-2 (Pilot-01-D3); A221 (private Erinnerung) | teilweise über A221 |
| Anker-Kürzung im 170-Zeichen-Kopf | IST F7; RE3174 P3-B; AUD §3.5; TIEF §7 P2; B1P | gelöst in .200 |
| Kontextbudget / Verdichtung | NKA §5 Nr. 2, §7 Nr. 6, §10.1; IST §8; NPCFP §1, §9, D8, §14; RE2B173; RE3174 P3-C; `.176` | keine Erhöhung beschlossen; Tam-Verdichtung offen |
| Zweite Datenbank, Agenten, Prüfer-LLM | REC §1, §5 Nr. 5; NKA §6, §10.1; IST §8 (Variante B); NPCFP §1, §3; AUD §6, §9.1 | fünffach bestätigt abgelehnt |
| Privatquest aus Absprachen | NKA §9.2; NPCFP §1; A221 Paket C | abgelehnt, bestätigt .221 |
| Bekannte NPCs in PULSE / Gesprächsschutz | TIEF §7–§10 (Pakete B/C); B1P §6 L154; AP §1 L18 | in A und B1 ausdrücklich ausgeklammert, also offen |
| Wiederholung messen | REC §4.9 (5-Gramm); TIEF §7 (Motivwiederholung) | beides offen |

**Namenskollisionen.** Nicht dieselbe Idee, aber Verwechslungsgefahr beim Archivieren:
- **E-Nummern:** In NKA §6 steht E4 = Salienz + `#npc pin`, E5 = Beziehungsverlauf, E6 = Eigenleben/PULSE. Die Roadmap und der Kanon führen E4 = Salienz/Beziehung und E5 = Eigeninitiative (NKA §10.3, IST §3: „übernimmt keine alte E4–E6-Nummerierung“).
- **D3:** NPCFP D3 (Anker erst aus späterer Begegnung) ≠ „D3-Teillieferung von `relevant`“ (Pilot 01, AUD V-2) ≠ „D3“ des Implementierungsauftrags .176 (keine Reserve, keine Budgeterhöhung).
- **D4:** NPCFP D4 (erledigte Absprache auf der Karte) ≠ AUD „Automatisches Zusammenführen doppelter Personen (D4)“.
- **D9:** NPCFP D9 (Bystander) ≠ „D9“ im Design-Kanon bzw. in `03` (Reisen; „D9 und F2 einschließlich .276“).
- **B1:** W56 Ansatz B1 (Reisegate) ≠ Fachplan B1 (Kompaktkarten, .200) ≠ NPCFP-Regression B1 (Ankunftskarte) ≠ TIEF-Paket B.
- **A/B/C/D:** PULSE-Pakete A–D (PTU) ≠ TIEF-Pakete A–C ≠ .221-Pakete A–D.
- **R1/R2:** NPCFP-Regeln R1/R2 ≠ RP162-Befunde R1/R2.
- **P1/P2/P3:** W56-Stufen ≠ Prioritätsklassen der Reviews.

---

## Zählung nach Hauptstatus (126 Einträge)

Gezählt per Skript über den ersten fett gesetzten Statusbegriff der Spalte „Status laut Quelle“:

| Status | Anzahl |
|---|---:|
| verworfen (davon 1 nur sinngemäß: Nr. 29) | 42 |
| offen | 35 |
| ersetzt | 14 |
| zurückgestellt | 13 |
| umgesetzt (davon 6 Sammelzeilen: Nr. 14, 64–66, 87, 124) | 11 |
| ungeklärt | 8 |
| teilweise | 3 |
| **Summe** | **126** |

**Hinweis:** Zwei als „verworfen“ gezählte PTU-Alternativen (Nr. 23 absoluter Bonus, Nr. 24 getrennte Zähler) sind nach meiner Einschätzung in .269 faktisch wieder eingeführt worden.
