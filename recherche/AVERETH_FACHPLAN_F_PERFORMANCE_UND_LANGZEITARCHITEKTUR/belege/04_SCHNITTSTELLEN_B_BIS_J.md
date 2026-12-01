# Fachplan F – Schnittstellenextrakt aus Kanon, Arbeitsweise und Fachplänen B–J

**Herkunft:** Arbeitsanlage zu [Fachplan F](../../AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md), erstellt als lesende Codekarte; die tragenden Aussagen wurden für den Plan im Code gegengelesen. Worktrees: `git worktree add --detach <p279> 8ccd337b` bzw. `<p277> cd5a9536`; Langlauf-Momentaufnahmen mit `kampagnen_regie.mjs` aus [Forschung F](../../AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/README.md) neu erzeugen (`<runs>`).

**Basis:** `main` 3b1d7f12 im lokalen Klon (flach), nur gelesen; keine Repository-Datei geändert, kein Netzwerk. Zeilenangaben „Z.“ gelten für diesen Stand. Angaben zu .279 stammen aus dem lokal vorhandenen Remote-Ref `origin/experiment/211-openrouter-helper-single-runner` @ `8ccd337b` (ohne Fetch; kann veraltet sein).

**Quellenkürzel**

| Kürzel | Datei |
|---|---|
| 01 / 02 / 03 / 07 | `01_ARBEITSWEISE_GPT_CODEX.md` / `02_DESIGN_KANON.md` / `03_AKTUELLER_PROJEKTSTAND.md` / `07_ROADMAP_NACH_10B_ENTWURF.md` |
| FB / FC / FD / FE / FG | `recherche/AVERETH_FACHPLAN_{B_WELT_UND_PULSE, C_NPC_UND_BEZIEHUNGEN, D_ABENTEUER_UND_QUESTARCHITEKTUR, E_PROGRESSION_UND_WIRTSCHAFT, G_SPIELVIELFALT_UND_WELTANKER}.md` |
| EV2 | `recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md` |
| FI / FI-B01 / FI-B08 | `recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md` / Belegordner `…/01_GEOGRAFIE_UND_REISE.md` / `…/08_CONTENTBAUKASTEN_UND_SCHEMATA.md` |
| FJ | `recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md` |
| FF / FF-B02 | `recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md` / `…/belege/02_FACHPLAENE_ZUSTANDSLAST.md` (nur Querverweis) |
| A278 | `recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md` |
| U22-GR | `testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md` |
| REG | `ideenregister/register.json` (Ansicht `REGISTER.md`) |

**Markierungen dieses Extrakts** (geschweifte Klammern, um nicht mit den Planmarken [C]/[P]/[E]/[K]/[Z]/[X]/[N]/[V]/[T] zu kollidieren):
{NE} bestätigte Nutzerentscheidung mit ENT – Richtung verbindlich, keine Implementierungsfreigabe · {KAN} geltender Kanon · {UMG} umgesetzt (Build) · {VOR} technischer Entwurf/Vorschlag eines Plans, Detail nicht beschlossen · {SCH} Schätzwert des Plans (meist Zeichen/4) · {MESS} gemessen · {ABL} Ableitung dieses Extrakts, so nicht in der Quelle.

Kurzschreibweise von FF: „G 887, C 80, B 167“ = Zeilen der Pläne mit Deckelung von Anlasszeilen (FF §2.3 Z.262); „B 130 / C 362“ = offene Form der Hinweisversion je Identität (FF §2.3 Z.265, §9.5 Z.841).

---

## (a) Schnittstellen je Plan

### a.1 Fachplan B – Welt und PULSE

| Aspekt | Inhalt | Beleg |
|---|---|---|
| Zustand / Datensätze | Keine neue Bank (ENT-08); nur optionale Felder in vorhandenen Events + reproduzierbare Projektionen {VOR}: `s.pulse.recent[]` + `halt`, + `motif`; neu `s.hint_recent` = letzte **8** Schlüssel mit Zug/Minute; zusätzlich eine „abgeleitete Projektion der letzten angebotenen Belegversion je relevanter Identität“, **Form offen**, mit C abzustimmen. Gerüchte (`publicMatters`), Entwicklungsstände, Kalender (`settlementCalendar`, reine Funktion) nur abgeleitet, nie fortgeschrieben. | FB §1.1 Z.50, §2.2 Z.84–92, §2.4 Z.130, §5.1, §5.3 Z.454–466 |
| Events / Owner | `pulse.rolled` + `halt`, `passing`, `anchor{type,ref}`, `cue`, `hint` (`pulse.js settle/lineFor`); `pulse.outcome` + `motif` (≤ 80 Zeichen), `hint_used` (`world.js`); `outcome.recorded` + `auth.hint{src:'B'\|'C',type,key,id}` (`turn.js serializableAuth`, Fold `state.js`). Neu: `pulseClaimLeg` (pulse.js), `ctx.pulse.haltedAt` → `refused`/„road halted“ (`commands.js resolveCommands`), `bookPassingPoint` (world.js), `hintSlot` (context.js), Lesemodul `src/v4/hints.js` (`bHints`). Gerüchtebuchung nur `learn how: rumor` → `suspects` (`delta.js`), Weltort über `reportPlace`. **Umgesetzt .278:** `pulse.rolled`/`auth.pulse`: `halt`, `passing`, `cue`, `sheltered`, `watch`; `pulse.outcome`: `halt`, `stop`, `passing_point`, `arrived_after_passing`, `watch` (+`unseen`, `ambush`); `check.recorded` mit `watch: true`. | FB §2.2, §3.1 Z.186–198, §4.6 Z.397–402, §5.1 Z.408–443; A278 §2.1 |
| Prompt-/Kontextzeilen | Alle **N** (Engineblock): Unterwegs-Zeile „THE ROAD — PULSE … ONE thing in passing …“ ≈ ±0 ggü. Haltezeile {UMG .278}; Weltbeleg im Arttext +5–15; Spielart + Haltung ersetzt heutigen Hinweis (47); Motivzeile „Recent incidents (do not repeat …)“ +25–35, nur bei unabhängigem Motiv; Gesprächsschutz-Zusatz „Keep the conversation first …“ (keine Tokenangabe); Personenkandidat „NOT YET SHOWN — …“; **Hinweisplatz ≈ 35–50, höchstens eine Zeile je Zug, steht „im vorhandenen P0-Block `resolved` hinter der PULSE-Zeile“**; Gerüchtezeile „LOCAL TALK (hearsay, not engine truth …)“ ≈ 30–45, nur im Gespräch mit kontaktreicher Person, 1 je Gespräch und Siedlung; 3B nur innerhalb Gerüchte-/Hinweiszeile, „nie als eigener P0-Abschnitt“; 3C eine Zeile in `SETTLEMENT LIFE`. **Cap (B 167):** „Obergrenze je offenem Fenster: PULSE-Zeile plus höchstens zwei kurze Zusatzzeilen.“ {VOR/SCH} | FB §2.6 Z.148–167, §2.4 Z.113, Z.140, §3.1 Z.202, §4.3 Z.350, §4.4 Z.376, §4.5 Z.392, §5.1 Z.432/436, §5.2 Z.451 |
| Kataloge P/X | Paket 2: keine („Paket 2 ändert nur Narratorprompts“). Paket 1 {UMG .278}: Delta-Merkmale `arrive.open`, `unseen` (delta-1.17) → X-Systemprompt **+133 Tokens** {MESS}. Paket 3: keine neuen Kataloge; `publicMatters` speist Ds `localMatters` (Board-Aufruf). | FB §10 Z.568, §6 Z.478; A278 §4.4 T-02 |
| Schlüssel / Wissen | Anlassidentität: `thread:<id>@<updated.turn>`, `person:<id>@<Zug der letzten gemeinsamen Erinnerung>`, `agreement:<id>@<status>`, `intent:<id>@<turn>`, `anchor:<slot\|population\|place>:<id>`, `rumor:<quelle>@<turn>`. Sperre: unveränderter Anlass auch nach Herausfallen aus den 8 Schlüsseln nicht erneut (GPT-B-04 = ENT-142 {NE}); Raumwechsel/`scene.since` erzeugt keinen neuen Schlüssel. Wissen: Hinweis ≠ Anwesenheit; nur Alaric bekanntes Wissen; NPC braucht Erwerbsweg; Gerücht nur aus öffentlich wahrnehmbarem Teil (GPT-B-05); Alarics Name nur, wenn die Quelle ihn kannte (.277 K1.2); Kandidatenorte nur bekannte (K3). | FB §2.4 Z.120–130, §2.5 Z.142–146, §1.2 Z.61–63, §5.1, §12 |
| Pakete / Reihenfolge | Paket 1 (1A–1E) → Paket 2 (2A–2F, „nach K-3 und C Stufe 0“, zusammen mit C-2) → Paket 3 (3A nach Paket 2 und natürlichen Läufen, mit D Phase 2; 3B nur nach Bedarfsbeleg; 3C mit G). Build B1: K-3 → G-1+K-4 → G-2 → K-1 → K-2 → G-3. Paket 1 und 2 getrennt implementieren und abnehmen (D6-A = ENT-134 {NE}). Jeder Build: GPT-Diffreview + Nutzerfreigabe; keine festen Buildnummern. | FB §0 Z.26–30, §8 Z.505–517, §11 Z.572–581 |
| Abnahme (Kontext/F) | „Kosten: echte Host-Requests: Promptgröße und weggefallene Abschnitte vorher/nachher; keine zusätzlichen Modellaufrufe“ (H/N); „Die Abnahme misst echte Host-Requests und weggefallene Abschnitte, nicht nur die Summe der Zusatzzeilen“; genau ein `pulse.rolled` je Zug, gleicher Wurf bei Swipe/Regenerate/Edit/Reload; Felder optional, Save/Reload/Revision identisch, keine historische Kompatibilitätspflicht. **Keine Langlaufanforderung.** | FB §10 Z.544–545, Z.566; §2.6 Z.167 |
| Status | Paket 1 {UMG .278}, technisch abgenommen; offene Nutzerpunkte .278 §2.4 (Wachprüfung vor der Geschichte, Delta-Merkmal `unseen`); .279 K6 setzt GPT-278-01/02 um (Halt gehört zum unterbrochenen Schritt; Neuankömmling ohne Ort nur nach Reihenfolge der Antwort) und behebt die Testschwäche GPT-278-04; K7 lässt Wache/`unseen` unverändert (in Arbeit). Paket 2/3 nicht beauftragt. U1–U12 (ENT-57–68), D1–D7 (ENT-129–135), GPT-B-01–05 {NE}. REG: WELT-02/03/11 umgesetzt; WELT-05 teilweise; WELT-06/12/19/20/21/22 nicht umgesetzt. | 03 Z.3–5, Z.27, Z.44; A278 §2.1, §2.4; FB §12; REG |

### a.2 Fachplan C – NPC und Beziehungen

| Aspekt | Inhalt | Beleg |
|---|---|---|
| Zustand / Datensätze | „Keine neue Gedächtnisdatenbank“: Projektionen `sharedHistory(state,id,{viewer})`, `salience` (4/3/2/1/0, nur Auswahl), `regardOf`, `plansAt`; Feldanreicherungen: Kampferinnerung `fight{allies,foes,bosses,fates,pc_dead}` ({UMG .278} als `fightRecord` + `near_death`; .279 K6: `fate_at`, `when`, `current.joined_log`); Fold-Index `party.members[].spans` {UMG .278}; `social.since[id]` (C-1); `memory.regard{holder,toward,facet,note,evidence}` an der Erinnerung (C-1, Variante R1; R2 nicht empfohlen); Thread-Art `plan` mit `window`, `mode`, `quote` (C-2); später `memory.disputed/undisputed` (C-4). | FC §0 Z.22–30, §3 Z.92–109, §4.2 Z.149–177, §4.3, §4.6, §4.10, §12 Z.760 |
| Events / Owner | `memory.recorded` (+`fight`, +`regard`), `thread.set` (+`plan`), `attitude`-Delta mit Pflicht `kind`/`evidence` (C-1, Ablehnung `attitude_social`), `auth.hint` aus B. Module: `engine.js fightMemory`, `party.js reduceParty`, `knowledge.js` (sharedHistory, salience, regardOf, plansAt), `context.js` (npcCard, compactNpcCard, buildContext, interlocutorScores, arrivalPeople, npcContinuity, `diagnostics`), `threads.js threadEvents`, `v4/world.js` (fact/memory/thread/attitude), `delta.js`, `v4/catalog.js`, `v4/hints.js cHints`, `party_actions.js partyControl`, `commands.js npc`, `ui/model/people.js`. | FC §8.1–8.2 Z.533–560, §9.1–9.4 Z.583–636 |
| Prompt-/Kontextzeilen | **N:** Kompaktkarte ≤ 5 Zeilen à ≤ 210 Zeichen, feste Feldreihenfolge (Kopf, toward Alaric, `regard` ≤ 2, `shared with Alaric` ≤ 200 Zeichen, `last personal`, `knows`, `also remembers`/`agenda` nur bei Platz); Begleiterblock „COMPANIONS HERE“ ersetzt Kopf + Roster (+23 Tokens; laut Plan „Pflichtteil“), Sozialanteil je Begleiterzeile ≤ 80 Zeichen; Abwesende kompakt „AWAY … NOT PRESENT“ nur bei Relevanz (ENT-140); KNOWN PEOPLE mit eigenem Sozialanteil: Orientierung **180 Tokens / 13 %**, persönliches Gespräch ×1,5, Kampf 0, nie über den Platz nach Pflichtangaben, eigener Erinnerung und Szenenabschnitten (C-F2-B = ENT-137 {NE}, 02 §3 Z.131); Hinweis „If it fits (optional; ignoring it is fine) …“ ≈ 30–45 (≤ 45) **im P0-Block `resolved`**; C-1 +20–40 je Karte mit Notiz; C-2 Ankunftskarte „plan: … (NOT YET SHOWN)“ +≈ 25 je Absicht; Vertragssatz C-1 „regard lines are that person's own view, not a score …“. Regeln §5.1: Ersetzen vor Hinzufügen · Zielgerichtet · Gedeckelte Längen · Eigener Sozialanteil statt neuer Pflichtabschnitt · Messen statt schätzen. **Harte Planregel (C 80):** „Soziale Inhalte … kommen nie als weiterer ungedeckelter Pflichtabschnitt hinzu. Die Verdichtung von `dungeon`/`quests` ist Sache von Forschung F.“ | FC §2 Z.80, §4.2 Z.183–191, §4.5 Z.297–305, §4.7 Z.364–369, §4.9 Z.379–390, §5.1 Z.424–428, §5.3 Z.439–448, §9.2 Schritt 1.6, §12 Z.752 |
| Kataloge P/X | **X:** „PEOPLE WITH HISTORY (present) …“ ≈ 60 Tokens nur mit anwesenden Personen mit Geschichte (C-1); `plan`-Felder +≈ 40 (C-2); Rollen-/Thread-Erhalt +≈ 20 (C-0; **gemessen +40** {MESS .278}); Anliegen +≈ 10 (C-3). Absichten im vorhandenen **THREADS-Katalog** (C-F4-A = ENT-139 {NE}), eigene Kurzliste erst bei belegtem Bedarf. **Einladungsaufruf** (`partyControl`, eigener Modellaufruf; User22: 248 Input-Tokens): +≈ 60 je Einladung (`history`, `regard`, `anchors`, `concern`, `last_invitation`). **Caps:** Extractorhinweis ≤ 60 Tokens; T-02 X-Prompt ≤ +80. P: keine. | FC §4.3 Z.255–264, §4.9 Z.394–404, §5.1 Z.426, §5.3, §11 Z.735; A278 §4.4; U22-GR §9 |
| Schlüssel / Wissen | Anlassschlüssel `agreement:<id>@<status>`, `intent:<id>@<turn>`, `person:<id>@<Zug>`, `regard:<holder>@<Zug>`, `warned:<fact>@<Zug des Bezugs>`, `agenda:<id>@<Zug des Fakts>`; Rangfolge ohne Fenster agreement → intent → person → regard → warned → agenda; Sperre = gemeinsame B/C-Belegversion je Anlassidentität (C-F7-B = ENT-142 {NE}; Form offen, „C 362“). Perspektive: Narratorkarte = Sicht der Person, `#npc`/Personenkarte = Alarics Sicht; `memoryText(state,m,viewer)` mit bekanntem Namensetikett; Namen nur soweit erworben (02 §2 Z.79); Tabelle „Wer sieht was“ (Spieler/Narrator/Person/andere NPC/X/Einladung); Salienz nie Anzeige oder Anlass. | FC §4.2 Z.179, §4.7 Z.351–362, §6 Z.452–468; 02 §3 Z.125–128 |
| Pakete / Reihenfolge | C-0 → C-1 → C-2 (mit B2) → C-3 → C-4 (bei Bedarf). Jede Stufe eigener Build: Rot/Grün, volle Suite, Host-Smokes, neue Mock-Kampagne mit Speichern/Neuladen/Fortsetzung/Revision, Diffreview; Replay-Fingerprints ändern sich in N/X-Prompts, jede Änderung einzeln begründen. | FC §9 Z.581, §9.6 Z.642–649, §12 Z.757 |
| Abnahme (Kontext/F) | T-01 vollständiger Narratorprompt in Kampf und Gespräch gemessen („C-0 +40 als Orientierung“, keine Verdrängung mechanischer Pflichtangaben); T-02 X ≤ +80; T-03 0 zusätzliche Modellaufrufe; T-04 entfallene Abschnitte und gelieferte NPC-Felder je Zug gespeichert; R-01 identische Projektionen nach Speichern/Neuladen/Swipe/Regenerate; Schutzfall 15 „im Dungeon entfällt der Sozialanteil zuerst“. **Keine Langlaufanforderung im Plan**; FF §9.5 empfiehlt für C-1 ff. Langläufe mit `kontext_verdraengung.mjs`. | FC §10 Z.667, §11 Z.733–737; FF §9.5 |
| Status | C-0 {UMG .278} (C0.1–C0.5 + `diagnostics.social`; Messung über 1.070 Züge: Δ Mittel +1,5, Begleiterszene +17,2, keine Pflichtangabe verdrängt, Sozialkontingent im Produktbudget meist 0, max. 179) {MESS}. .279 (in Arbeit): K1 Begleiterblock „knows him as …“/„does NOT know his name“, K5.3 AWAY/NOT PRESENT in der Partyzusammenfassung, K6 Kampfrecord mit Zeitpunkten. C-1–C-4 nicht beauftragt. C1–C12 (ENT-87–98), C-F1–F7 (ENT-136–142), GPT-C-01–06 (ENT-143–147) {NE}. REG: NPC-13/14 umgesetzt, NPC-04 teilweise, NPC-15/16, PARTY-06 nicht umgesetzt. | A278 §2.2, §4.4; .279-Commits; FC §13; REG |

### a.3 Fachplan D – Abenteuer und Questarchitektur

| Aspekt | Inhalt | Beleg |
|---|---|---|
| Zustand / Datensätze | Vertrag v2 am Questobjekt: `terms_v: 2`, `family`, `anchors{a1: <globale Anker-ID>}`, `anchor_terms{disclose, scope}`, `objectives[]`, `tiers{full, partial}`, `settle` (bei Veröffentlichung fix), `source`, `history`; gemeinsamer Ankerbestand `s.anchors` (O-G1-A = ENT-174 {NE}); `career.deeds[key]` getrennt von `career.feats`. Alte Verträge werden nicht bereinigt (FF-B02: „Quests werden nie gelöscht“). | FD §3.1 Z.162–197, §3.2 Z.199–222, §12.1 Z.621–623; FF-B02 |
| Events / Owner | `quest.created` (erw., guild.board); `anchor.established`, `anchor.bound` (neu, gemeinsam D/G, Owner `world.anchor`); `quest.objective` (neu, guild; Einrasten in Eventreihenfolge über `latchObjectives(s,content,turnEvents)`); `quest.impossible` (neu, guild); `quest.status` (+`result`, `tier`, `perf`); `career.recorded` (+`deeds`, progression); `place.updated` (vorh.); `knowledge.gained` `source:'told:pc'` (Bericht). Ownership: `anchor.*`/`s.anchors` = `world.anchor`, `quest.objective/impossible` = guild (`engine: true`); kein Extractor-Delta schreibt sie; neues `validateState`. Module: `src/v4/objectives.js`, `src/v4/anchors.js`, `src/v4/contract_terms.js`; `localMatters(s,branch)`. | FD §2.1 Z.135, §3.5 Z.256–269, §3.6 Z.271–284, §8.1 Z.459–465, §8.5, §11.2 Z.604–617 |
| Prompt-/Kontextzeilen | **N:** Vertragsgedächtnis je aktivem v2-Vertrag („CONTRACT … (ACTIVE): RECOVER … — partial tier …“) **+30–80 Tokens je aktivem Vertrag**; „SEARCH AREA here …“/„may be met here …“ nur im Suchbereich; HIDDEN-Ankerorte nur, wenn Alaric im Elterngebiet ist; Fortschrittszeile nach Einrasten. **Board** (eigener Aufruf; User22: 2.568 Input/1.162 Output): Systemprompt **+500–800** (heute ≈ 2.400–2.550), D2/D3 +100–300 (örtliche Anliegen); Ausgabe + variables Angebot + Ersatzjagd („Antwortlänge muss in D1a gemessen werden“; Notbremse: Ersatzjagd-Feld streichen). **Kein Cap für die Zahl aktiver v2-Verträge im Erzählerblock.** {SCH} | FD §5.5 Z.355–359, §6.4 Z.405–412, §7.2 Z.423–440, §18 Z.884, §19 Z.888–898; U22-GR §9 |
| Kataloge P/X | **P:** sieht „Vertrag und Ziele“ (QUESTS je aktivem Vertrag); optional `quest.turn_in.partial`; D3 `goal.set`; Ankerorte nach Lesen `reported` → PLACES. **X:** Deltas `person.new`/`enter`/`person.named` + `anchor`, `evidence` (Pflicht bei `anchor`); `object.new` + `anchor` (ersetzt `for_quest`); `creature.new` + `anchor`; Katalog „ANCHORS HERE: a2 = … (contract …)“ **nur im Suchbereich +20–60**; HIDDEN-Zeilen mit ID; `quest.ready` bei `terms_v: 2` nur Erinnerung. Cap nur situativ. | FD §6.2 Z.371–378, §6.4, §7.1 Z.416–421, §7.3 Z.442–455, §3.6 |
| Schlüssel / Wissen | IDs `anchor.q.<quest>.<key>`, reserviert `npc.q.`/`obj.q.`/`mon.q.<quest>.<key>`; exklusive Schlüssel `population:<id>`, `slot:`, `clear:<dungeon>:<floor>`, `object:<anchor>`, `person:<anchor>`, `entity:<anchor>`, `guard:<…>`; **Leistungsschlüssel** `kill:<entity>`, `clear:<d>:<f>:<cycle>`, `reach:<place>:<turn>.<seq>`, `recover:<object>`, `find:<person>:<turn>.<seq>`, `locate:<place>`, `bring:<person>:<dest>:<turn>.<seq>`, `handover:<cargo>`, `guard:<place>:<until>`, `learn:<fact>` (O7-A = ENT-123 {NE}); Taten-Quelle `quest:<id>:<tier>`; Idempotenz `anchor.bound` je (Anker-ID, key/self), `quest.objective`/`impossible` je (Vertrag, Ziel). Wissen: drei Schichten Weltbestand/Spielerwissen/Begegnung; Offenlegung `name`/`area`/`spec`; Identifikation nur mit Beleg (O6-B = ENT-122); Abgabe = Bericht an anwesende Thekenpersonen. | FD §3.2–3.3 Z.199–254, §6.1–6.3, §8.5 Z.511–519, §9.3–9.4 Z.552–566, §12.4 Z.640–643 |
| Pakete / Reihenfolge | D1a (Vertrag v2, REACH/RECOVER, Ankerkern = G-M0, T1, Bericht, Validierung, UI-Zielzeilen) → D1b (Personenanker, FIND, HIDDEN) → D2a (BRING/HANDOVER) → D2b (DEFEAT_ONE, `localMatters`, Taten, Gegenstandsbelohnung) → D3 (GUARD/LEARN, gewaltfreie Ziele, `goal.set`). D1a nach .277-GPT-Diffreview (K3, K1.1); B Paket 1 vor D2a; C Stufe 0/2 für Wiederbegegnung. | FD §14 Z.735–764, §16 Z.803–812 |
| Abnahme (Kontext/F) | T17 (D1a) „Kosten“: zusätzlicher Modellaufruf = rot; „Promptzuwachs gemessen und im Budget (§5.5)“; §16 Zeile F: „Messung echter Promptgrößen und Antwortlängen des Boards“ → Messpunkte T17; „Gemessen wird am Kandidaten (T17, Forschung F)“; T15 Revision verwirft Einrastung/Bindung/Offenlegung, Neufalten identisch; T16 neue Kampagne mit Speichern/Laden/Fortsetzen/Revision. **Keine Langlaufanforderung.** | FD §15 Z.787–789, §16 Z.811, §19 Z.898 |
| Status | nicht umgesetzt; N1–N14 (ENT-73–86), O1–O12 (ENT-117–128), GPT-D-01–04, O-G1-A (ENT-174) {NE}. FF: Obergrenze/Relevanzauswahl für Anker in P/X-Katalogen „in der Planung von D1a/G-M0“ ergänzen. | FD Kopf Z.12, §17; FF §3.3 Z.426, §9.5 |

### a.4 Fachplan E (inkl. Simulator V2)

| Aspekt | Inhalt | Beleg |
|---|---|---|
| Zustand / Datensätze | Etagenstruktur im Content: `living.floors[n]` + `spans{minion,guard,boss}`, `with[]`, `retinue[]` (≤ 1 Gefolgsmann je Etage), `band`, `reference{qtype}`, `title`; Spannen werden in `dungeon.established` gebucht (bestehende Dungeons laufender Kampagnen ändern sich nicht); „development“-Index „neutraler, rein lesender Index über bereits gebuchte Ereignisse, keine neue Zustandsbank“ [N]; Tatablage aus D mit `context{group,solo,foe_level_gap,…}`, `facts{damage_share,hits_drawn_share,kills,lowest_hp_pct}`; `content/economy.json rank_table` [N]; `assortment` je Anbieter/Ortsgröße als Plausibilitätsgrenze; `object.created` mit `provenance`, `unique`; `reward.access` [N]. | FE §A2 Z.97–130, §B2 Z.353–362, §B3 Z.383–389, §C1 Z.446, §C2 Z.450–466, §C3, §D4 |
| Events / Owner | `living.js`: `establishEvents` (eigene `spans`), `floorRun` (Ziehschlüssel `…\|slot\|with<k>\|<j>`, `…\|ret<k>\|<j>`), `slotEntityEvents`, `slotSay`/`encounterRoster` (gemischte Begegnung nennen, ohne verborgene Mitglieder), `resolved`/`clearEvents`, `wanderSlot` (nie Gefolge), `dungeonText`; `career.recorded` (E4); E-NPC-Ausrüstung in `engine.js rulesetTwoPerson` (`hash32(key\|gear\|slot)`); W3 in `guild.js bookBoard`. EV2: gemischte Gruppen über den echten Slotpfad (`aheadEvents`, `slotForNew`, `slotEntityEvents`) binden, unabhängig von der Wortwahl des Erzählers. | FE §A2 Z.128, §B4 Z.410–426, §D1 Z.515–533; EV2 §19 Z.452–464 |
| Prompt-/Kontextzeilen | **Keine Token- oder Kontextangabe im ganzen Plan** {ABL aus Volltextsuche}. Implizite Last: Narratorzeilen für gemischte Begegnungen (`slotSay`/`encounterRoster`) und größere Kampfaufstellungen (überwiegend 1–2, gelegentlich Gefolge); Rangangebot „höchstens drei belegte Richtungen“, Erzähler stellt Lernmoment dar. Kein Cap; der Dungeonblock ist laut FC Z.80 schon Überlaufursache. | FE §A2 Z.128, §B2 Z.366; FC Z.80 |
| Kataloge P/X | keine explizit; implizit X: `creature.new` mit `bands` je Individuum (R2-06) für gemischte Gruppen {ABL}. | EV2 §2 Z.68, §19 |
| Schlüssel / Wissen | Tatschlüssel `dungeon:<id>:<ebene>:<art>`, `foe:<entität>:<art>` (Einmaligkeit nach FD §9/§12; ohne Wirkung bis O-B1); W3 `clearSpan` aus gebuchten Spannen, Revision/Reload stabil; nie PC-Skalierung; Board ohne Slot-/Gegnerinformation. | FE §D3 Z.564–566, §D1, §4 |
| Pakete / Reihenfolge | E0 laufend; E1 (W3, E-NPC-Ausrüstung; klein, unabhängig); E2 (nach .277-Diffreview + Simulator-Erweiterung §A6; obere F zuerst, obere E zurückgestellt, ENT-187); E3 mit D Phase 1; E4 nach D Phase 2; E5 nach natürlicher E-Wirtschaft; E6–E8 später. | FE §2 Z.51–61, §3 Z.600–620; EV2 §16 |
| Abnahme (Kontext/F) | **Keine** Kontext-, Langlauf- oder F-Kriterien; nur „neue Kampagne, reguläre Suite, gezielte Hosttests, unabhängiger Diffreview“, bestehende Etagen bit-identisch, Revision/Reload gleich. | FE §4 Z.624–636 |
| Status | nicht umgesetzt; O-A1…O-D2 (ENT-162–170), O-B1 offen (ENT-171), O-W1 (ENT-172), GPT-E-07 (ENT-173), V2 O-V2-1–4 + GPT-EV2-01–04 (ENT-187–194) {NE}; keine D+-Freigabe. | FE §5; EV2 §16 |

### a.5 Fachplan G – Spielvielfalt und Weltanker

| Aspekt | Inhalt | Beleg |
|---|---|---|
| Zustand / Datensätze | `s.anchors` (W5a, gemeinsam mit D): `{id, owner, kind, origin, place, near, rank, levels, lore{secrecy, public}, discover, access, features[], contents[]{key, reserved, spec}, guardian, links, established}`; gefaltet: `found` (getrennte Belegarten), `bound`, `assigned`, materialisierte Inhaltsschlüssel, `spent` (Projektion). Weltankerplan als reine Funktion („ein nie berührter Anker kostet weder Events noch Kontext“). Reichsvorrat ≤ 3 Populationsbesonderheiten je Reich. Weiter: `s.commissions` (G-M4), `lore.json locations[].character` (G-K2), `profile.trait`, `trait_budget`, `unique` (G-K1). | FG §2.2 Z.96–140, §2.4 Z.156–176, §2.6 Z.239, §5.1, §7.1 Z.545–556, §12 |
| Events / Owner | Neu `anchor.established`, `anchor.found`, `anchor.bound` (ersetzt `quest.anchor_bound`), `anchor.assigned` – Owner `world.anchor`, Engine; Extractor schreibt keines. Mitbenutzt: `place.created/updated`, `feature.set`, `object.created` (`source.how:'anchor'`, `provenance`), `entity.created`, `scene.entered`, `career.recorded`, `offer.created`, `transaction.completed`, `object.consumed`, `knowledge.gained`; `commission.ordered/delivered`; `route.*` nur bei nachgewiesenem Bedarf (O-G10-A). Modul `src/v4/anchors.js`: `worldAnchorPlan`, `anchorPlaces`, `establishAnchorEvents`, `anchorScope`, `anchorsHere(s,at,{audience})`, `bindAnchor`, `materializeEvents`, `assignPoolEvents`, `anchorLines(s,at,audience)`, `localLore`, `anchorValidate`; Fold `v4/domain.js`; `v4/ownership.js`; `validate.js`. | FG §2.5 Z.178–227, §7.3, §16 |
| Prompt-/Kontextzeilen | **N** (nur bei Anlass): „ANCHOR HERE — …“ 45–55; „EXCEPTIONAL HERE …“ 35–45; „TEACHER OF NOTE …“ ≈ 30; Siedlungseigenart eine Zeile in `SETTLEMENT LIFE` bei Ankunft/erstem Besuch 25–35; Händler ≈ 35–40; Hinweisplatz und Gerüchtezeile unverändert aus B (Anker nur Kandidat); Board +0–30. **Cap (G 887):** „G-Zeilen sind deshalb **Anlasszeilen, keine Pflichtabschnitte** und fallen bei Budgetdruck nach den Regeln von C/B weg, bevor mechanischer Kontext weicht.“ Kein Zeilenzahl-Cap je Zug. {SCH} | FG §9.2 Z.637–656, §7.1 Z.555, §15 Z.871–888 |
| Kataloge P/X | **X:** `anchor` an `person.new`/`enter`/`person.named`/`object.new`/`creature.new` (`evidence` Pflicht bei Personen/Kreaturen); Katalog nur im Umfang: „ANCHORS HERE: … c1 … (open) · c2 HIDDEN · guardian …“, „MERCHANT ROUTE: … here today“, „EXCEPTIONAL: …“ 20–40; Ablehnungen `anchor_duplicate`, `anchor_scope`. **P:** keine neuen Pflichtbefehle; optional `commission.collect`, `goal.set`; unbekannte Anker nie in Planner/`#go`/Modellkatalog (TG04); Startbaum +10–30 Ankerorte je Startreich (`unknown`, einmalig) – nach Bekanntwerden PLACES-Einträge {ABL}. | FG §9.1 Z.631–635, §9.3 Z.658–665, §14 Z.842, §15 Z.883–885 |
| Schlüssel / Wissen | IDs `anchor.w.<reich>.<slug>` / `anchor.q.<quest>.<key>`; reserviert `obj.w.`/`npc.w.`/`mon.w.`; Hinweisschlüssel `anchor:<slot\|population\|place>:<id>`; Leistungsschlüssel `anchor:<id>:<art>`; Taten `anchor:<id>:locate`, `foe:<entity>:exceptional`, `legend:<id>:truth`, `dungeon:<id>:<ebene>:unrested`; `anchor.found` einmal je Anker + Belegart/Inhaltsschlüssel, `anchor.bound` je (id, key), `anchor.assigned` je Vorratseintrag. Wissen: sieben Schichten (Existenz → Identität → Wissen einzelner Personen über `lore.secrecy` local/guild/secret → Spielerwissen → Begegnung → Materialisierung → Einmaligkeit); Publikumsfilter player/planner/narrator/extractor; Tabelle Informationsgrenzen. | FG §2.2 Z.124–138, §2.3 Z.142–154, §2.5 Z.214–219, §8.3 Z.612–628, §9.4 Z.667–675 |
| Pakete / Reihenfolge | Klein: G-K1 Unikatmerkmal, G-K2 Siedlungseigenart (Voraussetzung „.278 abgenommen (C-0 im Kontext)“), G-K3 zurückgestellt, G-K4 Hash-Lesart (TECH-18). Mittel: G-M0 Ankerkern = Teil D1a → G-M1 Fundstätten → G-M2 (mit D1b/D2), G-M3 (D1b), G-M4 (G-K1 + E5), G-M5 (G-M0, D1b, C-2, G-K2), G-M6 (E2 + G-M1). Später G-L1–L7. | FG §11 Z.723–756, §12 Z.759–793 |
| Abnahme (Kontext/F) | TG28 „Tokens: reale Host-Requests messen (Forschung F); keine zusätzlichen Modellaufrufe“; TG29 neue Kampagne mit Speichern/Neuladen/Fortsetzen/Revision; TG04 keine Ankerorte in Spieler-UI, `#go`, Modellkatalog; „Gemessen wird am Kandidaten (Forschung F, TG28)“. **Keine Langlaufanforderung.** | FG §14 Z.842, Z.866–867, §15 Z.888 |
| Status | nicht umgesetzt; G1–G13 (ENT-148–160), O-G1–13 + GPT-FG-01–07 (ENT-174–186) {NE}. | FG §16; REG |

### a.6 Forschung I – Weltgestaltung (Forschung, Entscheidungen bestätigt)

| Aspekt | Inhalt | Beleg |
|---|---|---|
| Zustand / Datensätze | Regionen als Orte `kind: region` (`region.<reich>.<slug>`, Startbaum `known: 'unknown'`); Wegkanten `route.<reich>.<von>-<nach>` mit `stage` W0–W5, `origin` content/journey (organische Kanten aus der ersten Reise; „Revision entfernt sie“; „Keine Kante verrät einen unbekannten Ort“); Siedlungskarte = G-K2 `character` + [V] `purpose`, `pressure`, `authority`, `texture`, `on_adventurers` (nur Lore); M-S1 `sapience` an Population/Slot, M-S2 `negotiators` für sapiente Kreaturen [EN]; Inhaltspaket-Manifest. | FI §4.4, §7.5 Z.409–421; FI-B08 §4.1–4.8 |
| Events / Owner | Keine eigenen Events spezifiziert; organische Kanten müssen eventgebunden sein, weil Revision sie entfernt {ABL}; I-P4 auf G-M0/D1a, I-P6/I-P10 auf G-M1/G-L2 + D3. | FI-B08 §4.2; FI §13 |
| Prompt-/Kontextzeilen | **N:** „KNOWN WAY — east gate → … half a day on foot“ ≈ 20–25, nur bei Reise auf bekannter Kante; G-K2-Zeile 25–35, Zusatzfelder „nur, wenn Budget vorhanden ist (sonst fallen sie zuerst weg)“; neue Engine-Anlasszeilen < 60 Tokens, fallen vor mechanischem Kontext weg; Narratorleitlinien I-P2 = Vertragsrevision („mit B Paket 2 bündeln“, Fixkosten je Zug). **Lorebook (ST-World-Info, außerhalb des Engine-Budgets):** Teilkultur 300–600 Zeichen, Landschaft 300–500, Art 300–500, Legende 400–700; „+40–120 Tokens bei Treffer“; „zählen nur bei Schlüsselworttreffer; die festen Pflichtteile … werden nicht vergrößert“; Landschafts-/Legendeneinträge erst nach im Spiel gefallenem Namen triggern. **Kein Gesamtcap je Zug für Lorebook-Treffer.** | FI-B01 Z.253; FI-B08 §2 Z.24–52, §4.3, §5 Z.158–173; FI §13 Z.594–610 |
| Kataloge P/X | I-P0 Prompt-Hygiene: Beispielsätze in Generator-/Planner-Prompts neutralisieren (eigener Auftrag; ohne Vertrags-/Schutzfallverlust, ENT-227 {NE}); Landschaften/Wegkanten vergrößern den Ortskatalog „nur um wenige Einträge je Reich“; eine `region`-Ebene verlängert jede PLACE-ANCESTRY-Kette (X) um ein Glied {ABL; FF §3.3: ANCESTRY wiederholt je Zug die ganze Elternkette}. | FI §10.4 Z.520–522, §16 Z.733 |
| Schlüssel / Wissen | GPT-I-01 = ENT-219 {NE}: Weltgerüst, Spielerwissen, Narratorwissen und Erreichbarkeit getrennt; geografische Daten dürfen keine unbekannten Ziele offenbaren; Startlandschaft unbekannt bis zum ersten Anlass (ENT-196); Lorebook = Narratorwissen, kein NPC-Wissen; Namenskonventionen je Reich als Lore. | FI §15 Z.703; FI-B08 §5 |
| Pakete / Reihenfolge | I-P0 → I-P2 → I-P1 → I-P3 → I-P4 → I-P6 → I-P7 → I-P5 → I-P9 → I-P8/I-P10 [V]; I-P1 erst nach Tokenmessung (I-K2 = ENT-204 {NE}); I-P3 nach .278 (erfüllt); I-P4 nach G-M0/D1a; I-P7 nach Slotbindung gemischter Begegnungen + E-Kalibrierung. | FI §13 Z.594–610, §15 Z.688 |
| Abnahme (Kontext/F) | GPT-I-08 = ENT-226 (bekannt); „Vor einer Umsetzung sind sie mit dem Messwerkzeug der .278-Abnahme gegen das Budget zu prüfen“; Grenze: keine Hostmessung, nur Richtwerte. | FI §15 Z.710, §16 Z.732, §17 |
| Status | Forschung; 24 Entscheidungen + GPT-I-01–09 (ENT-195–227) {NE}; neue Einträge WELT-28/29/30, MON-09 (nicht umgesetzt); keine Produktimplementierung. | FI §15–16 |
| Bestätigte Entscheidungen mit F-Bezug | I-G2 (ENT-196) Startlandschaft unbekannt bis Anlass · I-G5 (ENT-199) Wegstufen, W0 ohne Zusatzzeit · I-S2 (ENT-201) Katalog O-G12-A · **I-K2 (ENT-204) Kulturkarten nach Tokenmessung** · I-M1 (ENT-209) Narrator + Artkarten zuerst, M-S1/M-S2 bei Bedarf · I-R1 (ENT-218) Registerübernahme. Alle GPT-I: **01 (ENT-219) Wissensgrenzen der Geografie**, 02 (ENT-220) keine Pflichtzüge/keine zusätzliche PULSE-Lotterie, **03 (ENT-221) keine zweite Siedlungsdatenbank**, 04 (ENT-222) Sapienz/Art/Rang getrennt, 05 (ENT-223) Drei-Zugänge nur Heuristik, 06 (ENT-224) einzigartige Belohnungen/Wahrheiten nur über D/G-Anker, 07 (ENT-225) Dungeons über E-Kalibrierung/Slotarchitektur, **08 (ENT-226) Kontext gegen F**, **09 (ENT-227) Promptbeispiele neutralisieren ohne Vertrags-/Schutzfallverlust, I-P0 eigener Auftrag**. Fett = direkte F-Schnittstelle {ABL}. | FI §15 Z.673–711 |

### a.7 Forschung J – Langzeitprogression D–S (Forschung, Entscheidungen bestätigt)

| Aspekt | Inhalt | Beleg |
|---|---|---|
| Zustand / Datensätze | Bausteine B-01–B-22 [T] über die vorhandene Ereignis- und Faltungsarchitektur; Zustandsliste B-02 (Quelle, Dauer, Entfernen; „stapeln nicht“); Domain-Encounterevents `domain.prepared/raised/upkept/dropped/contested` (gefaltet, keine zweite Bank); Hindernis-/Probenrang am Weltgegenstand (ENT-230); Wahrnehmungsprofil der Kreaturen (ENT-231); Affordanzen/Welteffektarten (ENT-232). | FJ §10 Z.394, §16 #8/#28, §19 Z.615–644 |
| Prompt-/Kontextzeilen | **N:** „Zustände und Felder erweitern den Engineblock um kompakte Zeilen“; Engineblock nennt nur gebuchte Signaturen, Zustände, Felder (Schutzfall 29); Ankündigungen im Engineblock; Domain: Engineblock und HUD nennen Feld, Gesetz, Unterhalt; Risiko „Komplexität/Kontext … mehr Tokens“ → „kompakte Engineblockzeilen“. **Keine Tokenwerte, kein Cap.** | FJ §6 Z.210, §16 Z.575, §17 Z.594, §19 Z.644; FJ-Beleg 06 Z.82 |
| Kataloge P/X | **P:** `ability_world` + höchstens eine Welteffektart aus geschlossener Liste; Planner-Feld `effect` (J3) [T]. Regelabruf (BM25 `ruleParagraphs`) enthält historischen core.19 → kennzeichnen/ausblenden (J-O14 = ENT-241, TECH-19). X: nichts genannt. | FJ §9 Z.351, §21 Z.668; REG TECH-19 |
| Schlüssel | Taten als Zugangsbeleg/Lehrbedingung nur langfristig (J-O10 = ENT-237; O-B1 offen); Revision entfernt Zustände mit dem Zug. | FJ §16 #8, §22 |
| Pakete | J0 (jetzt keine Produktarbeit) → J1 D-Vorbereitung → J2 D-Kampf → J3 D-Welt → J4 C → J5 B → J6 A/S; Tore: natürliche E-Erfahrung und D-Freigabe. | FJ §21 Z.661–673 |
| Abnahme (Kontext/F) | GPT-J-09 = ENT-252 (bekannt): „Forschungsbefunde F sind verbindliche Abnahmegrundlage“; §20: „F Performance – Engineblock- und Tokenkosten neuer Zeilen – bei Umsetzung messen“; Schutzfall 28: Reload/Replay/Swipe/Revision gleich. | FJ §20 Z.657, §22 Z.737, §16 Z.574–575 |
| Status | Forschung; J-O1–16 + GPT-J-01–11 (ENT-228–254) {NE}; ENT-255 Reviewerempfehlung; neue Einträge PROG-17/18, MON-08, KAMPF-18–20, TECH-19 (nicht umgesetzt); keine D+-Freigabe. | FJ §22, §24 |
| Bestätigte Entscheidungen mit F-Bezug | J-O3 (ENT-230) Rang am Weltgegenstand · J-O4 (ENT-231) Wahrnehmungsprofil · **J-O5 (ENT-232) Affordanzmatrix über `ability_world` (Planner-Vokabular wächst)** · J-O7 (ENT-234) Domain als Gesetzesfeld (eigene Encounterevents) · **J-O14 (ENT-241) core.19 im Regelabruf kennzeichnen/ausblenden**. Alle GPT-J: 01 (ENT-244) Leitbilder statt Freischaltlisten, 02 (ENT-245) Proben nach Objekt/Art/Individuum/Rang, 03 (ENT-246) niederrangige Anwendungen separat, 04 (ENT-247) J02/J04 nur vereinfachte Rechnungen, 05 (ENT-248) gemeinsame Caps/geschlossene Aktionsökonomie, 06 (ENT-249) wirkungsspezifische Schwellen, 07 (ENT-250) Domains: Regelstellen/Unterhalt/Gegenmittel prüfen, 08 (ENT-251) O-B1 offen, **09 (ENT-252) Kontext nicht überfrachten, F verbindliche Abnahmegrundlage**, 10 (ENT-253) Sapienz/Feindschaft getrennt, 11 (ENT-254) S nicht mechanisch ausarbeiten. Fett = direkte F-Schnittstelle {ABL}. | FJ §22 Z.707–741 |

### a.8 Weitere Registereinträge mit Kontext-/Performancebezug (außer den bekannten)

| Kennung | Inhalt / Stand (REG) |
|---|---|
| TECH-01 | Modellaufrufe, Latenz, Kosten je Handlung · teilweise · beschlossen (Nutzer); Rest: Zeit je Handlung gegen unverbindliche Ziele 20/30/40/< 60 s (TECH-09), X-Länge/Reasoning, kleines P/X-Modell |
| TECH-02 | Gegner-Lebenszyklus/kompakte Zählung · zurückgestellt (Roadmap), nur bei gemessenem Wachstum; Leitplanke: Slot-/Bossnachweise nie vor dauerhaftem Ergebnis löschen |
| TECH-03 | Altpfad-Rückbau · zurückgestellt; seit 30.11. (Save-Entscheidung) neu abwägbar; gemeinsam genutzte Pfade nicht als Legacy entfernen |
| TECH-05 | Kontext- und Tokenökonomie · teilweise; Besitzstand `buildContext`-Budget; **Leitplanke „keine Kürzung als Selbstzweck“**; Beobachtung „.278/.279 nachmessen“ |
| TECH-06 / TECH-11 | X-Skip/kompakter X-Output bzw. Modell-/Schema-Experimente · vorgeschlagen (Reviewer); nur kontrollierter Versuch; „keine Heuristik aus Narratortext“; Ein-Aufruf-Variante nicht empfohlen |
| TECH-07 | Provider-Caching · Präfixstabilität 81–84 %, keine Cache-Treffer User21/22; Route/Tarif gesondert |
| TECH-14 | Architekturgrundsätze (bindender Zustand, Fakten vs. Behauptungen, Spielerwissen) · umgesetzt · Kanon |
| TECH-16 | Chatspeicher-Diät, Langzeitlauf, Katalog-Skalierungstest, Invariantenprüfer · zurückgestellt; durch F1/F2/F4/F6 konkretisiert |
| TECH-18 | Hash-Lesart seltener Ziehungen · vorgeschlagen; „keine Änderung bestehender Ziehungen (Replay-/Fingerprintstabilität)“ |
| TECH-19 | core.19 im BM25-Regelabruf (`context.js ruleParagraphs`) kennzeichnen · beschlossen (J-O14), kein Patch jetzt |
| PLAN-05 | Agency-Guard/Validierungsreste · vorgeschlagen; Bedingung T2-Messung je Route (Forschung F) |
| WELT-15 | PULSE Paket D · zurückgestellt; keine weitere Chancenänderung ohne Entscheidung |
| NPC-10 | modellgestütztes Bogen-Gedächtnis · zurückgestellt (Nutzer); erst bei belegter Lücke der deterministischen Auswahl |
| UI-I2 / UI-I4 | Journal/Bestiarium als Projektion · vorgeschlagen; Leitplanke „keine zweite Zustandsquelle“ |
| ENT-08 / ENT-44 / ENT-54 / ENT-59 / ENT-66 | verworfen: zweite Zustands-/Memorybank, Vektor-DB als Pflicht · verworfen: „Rast voll buchen und zurücknehmen“, „Commit nach Extraktion“ u. a. PULSE-Varianten · festgelegt: Spielstände nur innerhalb eines Builds bis zur Beta · festgelegt: Dungeon-PULSE-Chance unverändert · festgelegt: keine Fraktions-/NPC-Uhren |
| ENT-69 / ENT-137 / ENT-139 / ENT-140 / ENT-142 | organische Ortskenntnis (Kataloge zeigen nur Bekanntes) · Sozialanteil 180/13 % (in .278 umgesetzt) · Absichten im THREADS-Katalog · AWAY/NOT PRESENT (in .278 umgesetzt) · gemeinsame B/C-Hinweissperre nach Belegversion |
| ENT-161 / ENT-173 / ENT-174 | kein Pity/Neuwürfeln/Echtzeit · E-Rahmen + G-Inhalte, keine konkurrierenden Systeme · ein Ankerbestand D/G |
| ENT-204 / ENT-219 / ENT-227 | Kulturkarten nach Tokenmessung · Wissensgrenzen der Geografie · Prompt-Hygiene ohne Vertragsverlust |

---

## (b) Neue Kontextlast je Rolle (planübergreifend)

Referenz Ist: Erzähler-Engineblock mit Produktbudget 1400 (800); Priorität 0 = Kopf, WHERE, PC, RESOLVED, REPORT (nie verdrängt); KNOWN PEOPLE Priorität 1 hinter den Szenenabschnitten (A278 §2.3, §4.4); Pflichtteil im Dungeon schon heute 2059–2174 Tokens (FC §2 Z.71–80). P/X-Kataloge PLACES/ANCESTRY/OBJECTS/QUESTS ungedeckelt (FF §2.4, §3.3).

| Rolle · Abschnitt | Quelle | Zusatz laut Plan | Cap im Plan | Cap fehlt / Konflikt |
|---|---|---|---|---|
| N · PULSE-Zeile (P0 `resolved`) | B1 {UMG .278} | Unterwegs- statt Haltezeile ≈ ±0 | – | – |
| N · Arttext Weltbeleg | B 2A | +5–15 | B 167: PULSE + ≤ 2 Zusatzzeilen je offenem Fenster | – |
| N · Motivzeile | B 2C | +25–35 | B 167 | – |
| N · Gesprächsschutz-Zusatz | B 2E | ohne Zahl | B 167 (Zusatzzeile) | Tokenwert fehlt |
| N · Hinweisplatz | B 2F / C-2 / G (Weltbeleg-Kandidat) | 35–50; C ≤ 45 | ≤ 1 je Zug; Sperre 8 Schlüssel + Belegversion | **Konflikt:** liegt im **P0-Block `resolved`** (FB Z.140, FC Z.364), also nicht verdrängbar, während G Z.887/ENT-266 Anlasszeilen bei Budgetdruck weichen lassen → Rang in F5 festlegen {ABL} |
| N · LOCAL TALK / Entwicklungsstand | B 3A / 3B | 30–45 / in derselben Zeile | 1 je Gespräch + Siedlung; „nie eigener P0-Abschnitt“ | – |
| N · Kalenderzeile in `SETTLEMENT LIFE` | B 3C / G-L7 | „eine Zeile“ | eine Zeile | Tokenwert fehlt |
| N · Kompaktkarte, Begleiterblock, KNOWN PEOPLE | C-0 {UMG .278}, .279 K1/K5.3 | gemessen Δ +1,5 Mittel, Begleiter +17,2 | Karte ≤ 5 × 210 Zeichen; Sozialanteil 180/13 %, ×1,5, Kampf 0 | Begleiterblock laut FC Z.390 „Pflichtteil“, im Produkt aber `party` Priorität 1 und verdrängbar (FF §2.4: 67–80 % verworfen ab ≈ 1.000 Nachrichten) → F5/ENT-261 |
| N · `regard` auf Karte | C-1 | +20–40 je Karte | ≤ 2 Notizen, Karte ≤ 5 Zeilen | – |
| N · Absicht auf Ankunftskarte | C-2 | +≈ 25 je Absicht | im Sozialanteil | Zahl der Absichten je Karte offen {ABL} |
| N · Anliegen | C-3 | +10–20 | Begleiterzeile ≤ 80 Zeichen Sozialanteil | – |
| N · Vertragsgedächtnis (`quests`) | D1a ff. | **+30–80 je aktivem v2-Vertrag** | keiner | **fehlt**; `quests` ist bereits Überlaufursache (FC Z.80; FF §2.4: 215–467 Tokens, ≈ 250 davon feste Anweisungstexte) |
| N · SEARCH AREA / MAY BE MET / HIDDEN | D1a/D1b | nicht beziffert | nur im Suchbereich | Zeilenzahl je Zug nicht gedeckelt |
| N · ANCHOR / EXCEPTIONAL / TEACHER / Händler / Eigenart | G | 45–55 / 35–45 / ≈ 30 / 35–40 / 25–35 | G 887: Anlasszeilen fallen vor mechanischem Kontext | **kein Zeilenzahl-Cap je Zug**; mehrere Anlässe am selben Ort möglich {ABL} |
| N · KNOWN WAY | I-P5 | 20–25 | nur auf bekannter Kante | Rang im Budget nicht festgelegt |
| N · Siedlungskarte-Zusatzfelder | I-P3 | – | „fallen zuerst weg“ | – |
| N · gemischte Begegnungen / Kampfblock | E2 | nicht beziffert | keiner | **fehlt**; mechanisch, nicht verdrängbar → Dungeondruck {ABL} |
| N · Rangangebot | E (B2) | nicht beziffert | ≤ 3 Richtungen | Tokenwert fehlt |
| N · Zustände, Felder, Signaturen, Domain | J1–J5 | nicht beziffert | „kompakt“ | **fehlt** (ENT-252 verlangt F-Abnahme) |
| N · Narratorvertrag v4 (statisch, Präfix) | C-1 (1 Satz), I-P2 (Leitlinien, mit B2), .279 K2.3 (+1 Zeile PARTY TALK) | – | – | kein Cap; jede Revision ändert das cachefähige Präfix (FF §3.3) {ABL} |
| N · Lorebook/World Info | I-P1 (ENT-204) | +40–120 je Treffer; 300–700 Zeichen je Eintrag | „nach Tokenmessung“ | **Gesamtcap je Zug fehlt**; liegt außerhalb des Engine-Budgets {ABL} |
| P · QUESTS/KNOWN CONTRACTS | D1a ff. | „Vertrag und Ziele“ je aktivem Vertrag; `quest.turn_in.partial`; `goal.set` | keiner | **fehlt** (FF §2.4: wächst mit aktiven Verträgen) |
| P/X · PLACES (+ ANCESTRY für X) | D (Ankerorte nach Lesen), G (Ankerorte nach Bericht), I-P4/P5 (Regionen, Kanten) | „wenige Einträge je Reich“ (I) | keiner | **fehlt**; FF §3.3 Z.426/§9.5: Obergrenze in D1a/G-M0 festlegen; `region`-Ebene verlängert ANCESTRY {ABL} |
| P · Vokabular/Schema | J3 (`effect`, Welteffektart), I-P0, .279 K2.2 (commands.json) | statisch | – | Tokenwert fehlt |
| X · Systemprompt/Deltas | B1 delta-1.17 (+133 {MESS}), C-0 Rollenregel (+40 {MESS}), .279 extract-5.29/delta-1.18, D/G `anchor`/`evidence` an 5 Deltas, C-1 `regard`/`attitude` | – | C: T-02 ≤ +80 je Stufe | kein Gesamtcap über Pläne hinweg {ABL} |
| X · PEOPLE WITH HISTORY / `plan` / Anliegen | C-1/C-2/C-3 | ≈ 60 / +≈ 40 / +≈ 10 | Hinweiszeile ≤ 60; T-02 ≤ +80 | – |
| X · THREADS-Katalog | C-2 (ENT-139) | wächst mit `plan`-Threads | keiner | **fehlt** (eigene Kurzliste nur bei Bedarf) |
| X · ANCHORS HERE / HIDDEN | D (+20–60), G (20–40), MERCHANT ROUTE, EXCEPTIONAL | – | nur im Suchbereich/Umfang | Zahl je Zug nicht gedeckelt |
| X · QUEST OUTCOME CHECK | Ist, wächst mit D-Verträgen | – | – | FF §3.3: in 100 % der Aufrufe; F3 betroffen |
| X · `creature.new` mit Bändern je Individuum | E2 | nicht beziffert | – | – |
| Board-Aufruf | D1a (+500–800 System, Ausgabe + Angebot + Ersatzjagd), D2/D3 (+100–300), G (+0–30) | – | `localMatters` ≤ 5 Einträge, ≤ 1 Folgeauftrag | System-/Ausgabecap fehlt; nur „messen“ (T17) und Notbremse „Ersatzjagd streichen“ |
| Einladungsaufruf | C-3 | +≈ 60 je Einladung | `history` ≤ 200 Zeichen | – |
| Zustand/Fold (keine Promptlast) | B/C Belegversion je Identität; D v2-Verträge (nie gelöscht), Questanker; G Weltanker bei Kontakt; Taten; Kampferinnerungen (.279: mehr Felder je Record); `plan`-Threads | FF-B02: +8–12 % Zustand, +2–4 % Eventlog (hypothetisch) | `pulse.recent` 4, `hint_recent` 8, G-Vorrat ≤ 3/Reich | **Belegversion je Identität ohne Grenze** (B 130 / C 362) |

**Fehlende Caps in Kürze:** (1) Zahl aktiver v2-Verträge im Erzählerblock und in P-QUESTS/X-OUTCOME-CHECK (D); (2) Anker-/Ortszuwachs in PLACES/ANCESTRY für P/X (D, G, I); (3) THREADS-Katalog mit `plan` (C-2); (4) Zahl gleichzeitiger G-Anlasszeilen je Zug; (5) Kampf-/Dungeonblock mit E2-Gemischtgruppen und J-Zuständen (nicht beziffert, mechanisch); (6) Lorebook-Gesamtlast je Zug (I-P1); (7) Board-Systemprompt/Ausgabe (D); (8) Hinweisversion je Identität (B/C, Zustand). Dazu der Prioritätskonflikt Hinweiszeile in P0 vs. „Anlasszeilen weichen zuerst“.

---

## (c) Regeln, die ein Fachplan F einhalten muss

### c.1 Kanon (02)

| Regel | Fundstelle |
|---|---|
| Kennzeichnung im Kanon: „**[VERBINDLICH]** … **[GEPLANT]** … **[OFFEN]**“; historische Fachpläne sind Belege, keine Aufträge | 02 Kopf Z.3 |
| Engine: „deterministisch prüfen, berechnen und als Events buchen. Zustand aus dem Eventlog falten, keine zweite frei veränderbare Zustandsbank.“ | 02 §2 Z.75 |
| Integrität: „kein autoritativer Spielzug auf defektem Fold, kein stiller Doppelstart oder Doppelbuchung“ | 02 §2 Z.81 |
| Wissensperspektiven: NPC-Wissen nur Wahrgenommenes/legitime Quelle; Namenswissen R2-02 (Rufname/Nachname/voller Name getrennt, nur aus einer Quelle im Zug); gemeinsam Erlebtes R2-07 | 02 §2 Z.78–80 |
| Organische Ortskenntnis E1-B: „Weltbestand, Spielerwissen, Narratorwissen und Erreichbarkeit bleiben getrennt. … die Ortskataloge der Modelle zeigen nur Bekanntes“; „eine Revision nimmt das Wissen mit, wenn sie seine Quelle entfernt“ | 02 Z.25 |
| C-0: gemeinsame Geschichte als Projektion, „Kein zweiter Speicher: Fällt der Record (Swipe, Revision), fällt die Geschichte mit“; Karte ≤ 5 Zeilen; Salienz nur Auswahl | 02 §3 Z.125–128 |
| Kontextregel C-F2-B: Sozialanteil „keiner im Kampf; Orientierung 180 Tokens oder 13 % des Budgets, im persönlichen Gespräch das Anderthalbfache; nie über den Platz hinaus, den Pflichtangaben, eigene Erinnerung und die Szenenabschnitte lassen. Die Diagnose je Zug nennt Anteil, Belegung, Entfallenes und die gelieferten Felder je Person. Keine zusätzlichen Modellaufrufe.“ | 02 §3 Z.131 |
| Prompthistorie: abgelehnte Ankunft trägt „im Modellverlauf, nur in der Promptkopie“ eine Engine-Zeile | 02 §2 Z.100 |
| Saves: „Eventlog, Save/Reload, Edit, Swipe und Regenerate der aktuellen Konfiguration schützen“; seit 30.11.: innerhalb desselben Builds Pflicht, ältere/neuere Builds nicht, keine Migrationspflicht, Architektur nicht allein für historische Spielstände anpassen, sinnvolle Mechaniktests bleiben | 02 §0 Z.56, Z.60 |
| Vorrang Spielerhoheit/Tempo vor Simulationsbürokratie; keine Mechaniken „allein zur technischen Vollständigkeit“ | 02 §1 Z.64 |
| PULSE: ein deterministischer Wurf je Zug, Schlüssel Seed + Zugnummer; Diagnose in `pulse.rolled`/`auth.pulse` | 02 §8 Z.202, Z.209 |
| Systemaktionen ohne Narration, Planner, Extraktion (vermiedene Modellaufrufe); Karten aus bestehenden Engine-Fakten projizieren, keine neue Buchung | 02 §9 Z.233, Z.235 |
| „Keine … zweite Zustandsbank, …, unnötige LLM-Aufrufe oder Architektur-/Balanceumbauten als Nebenfolge kleiner Bugs“ (= kein Umbau als Nebenwirkung) | 02 §10 Z.247 |
| SillyTavern ist Host, kein Teil der Welt; Modelle bleiben austauschbar | 02 Z.110 |
| „Neue Designentscheidungen nur ausdrücklich übernehmen“ | 02 §11 Z.251 |

### c.2 Arbeitsweise (01), ergänzt um README/07/Register

| Regel | Fundstelle |
|---|---|
| Keine eigenmächtige Produktimplementierung, kein Produktmerge, keine unbeschlossene Kanonänderung; Claude/Codex dürfen beauftragte Forschungsberichte und Dokumentation auf `main` veröffentlichen; historische Berichte sind Quellen, keine Aufträge | 01 Z.12 |
| Doku-Commit/Test/Review ≠ Produktmerge; keine unaufgeforderte Neubalance, keine Sondervalidatoren ohne belegte allgemeine Ursache | 01 Z.14 |
| `main` nur Dokumentation und Mess-/Testindizes; Entwicklung nur auf `experiment/211-openrouter-helper-single-runner`; vor Änderung/Push Remote-HEAD prüfen, keine Force-Pushes, keine Providerrequests ohne Auftrag | 01 Z.24–26, Z.33 |
| Abschluss als „vollständig umgesetzt/geprüft, teilweise geprüft, bewusst zurückgestellt oder offen“ kennzeichnen; „Denktiefe-/Token-/Zeitvergleiche nur mit tatsächlichen Messdaten“; keine wiederholten Volläufe ohne Erkenntnisgewinn | 01 Z.49–51 |
| Testfolge: Spielertext, tatsächlich gesendete P/N/X-Requests, Antworten, HUD, Events und gefalteten Save nach Reload trennen; Rot/Grün; Fingerprints nur mit exakter Begründung ändern; fehlender Browser/Provider = „nicht ausgeführt“, nicht PASS; natürliche Läufe sind andere Evidenz als Mock/Replay; echte Anfragen, Reasoning, Kosten, Revisionsfälle getrennt dokumentieren | 01 Z.55–58 |
| Spielstände vor der Beta (Nutzerentscheidung): Abnahme mit neuer Kampagne inkl. Speichern, Neuladen, Fortsetzung, Revision; keine historischen Kampagnenvergleiche als Regelabnahme | 01 Z.61–72 |
| Dokumentation nur beim Etappenabschluss; `recherche/` für Berichte, im Forschungsindex eine Sammelzeile je Etappe; 03 einziger kurzer Snapshot; 07 keine zweite Ist-Datei | 01 Z.74–89 |
| Register: einzige gepflegte Quelle `register.json`; Änderungen nur dort + `--schreiben`; vor Kürzung/Archivierung Registerabgleich, `python3 -I ideenregister/register.py` muss fehlerfrei laufen; Kennungen `DOMÄNE-NN`/`ENT-NN` nie wiederverwenden; Nutzer und Kanon verbindlich, Empfehlungen als solche kennzeichnen; Registereintrag ≠ Implementierungsfreigabe | 01 Z.93–103; `ideenregister/README.md` Z.29–30, Z.45 |
| Erwartete Ergebnisse eines Auftrags: Code-/Originaldatenanalyse, Alternativen, Offline-Prototypen/Messungen bei Nutzen, offene Entscheidungen, „später nutzbarer Fach-/Implementierungsplan mit Abnahmematrix“; Status als Forschung, nicht Kanon; keine kostenpflichtigen Providerrequests ohne Auftrag | 07 Z.33–35, Z.48 |
| Statusleiter bei Übergaben: „nur vorgeschlagen, von mir beauftragt, in Bearbeitung, implementiert/gepusht, technisch abgenommen, unabhängig geprüft, für Spieltests freigegeben“; eigene statische Prüfung, selbst ausgeführte Tests und berichtete Ergebnisse trennen | `README.md` Z.40, Z.50 |

### c.3 Kennzeichnungsklassen

- **01 schreibt für Fachpläne kein festes Markenset vor.** Vorgeschrieben sind: GPT-Befunde „selbst geprüft“ / „aus Implementiererbericht“ (01 Z.9); Abschlussklassen (Z.51); Trennung natürlich vs. Mock/Replay und „nicht ausgeführt“ (Z.57–58); Registervokabular `status` = umgesetzt / teilweise / nicht umgesetzt / ungeklärt und `entscheidung.stand` = beschlossen / gewünscht / vorgeschlagen / zur Entscheidung / zurückgestellt / abgelehnt, `durch` = Nutzer/Kanon (verbindlich) vs. Reviewer/Fachplan/Katalog/Roadmap (Empfehlung); ENT-`art` = verworfen / ersetzt / festgelegt / ausgeschlossen / archiviert (REG `entscheidungsarten`).
- **Praxis der Pläne** (jeweils im Kopf definiert): FB [C] Code gelesen · [P] Offline-Probe · [E] Entwurf (FB Z.13–16); FE/EV2 [K] Kanon/Ist · [Z] bestätigte Richtung mit ENT · [X] experimentelle Zahl · [N] nicht freigegeben, plus SIM/NAT/IST/RECH (FE Z.9–16); FG [K]/[Z]/[P] Prototyp/[X]/[N] (FG Z.7–12); FI [K]/[P]/[N]/[H]/[B]/[Z]/[V]/[E]/[O] + Umsetzungsarten L/N/C/E0/EP/EN (FI Z.24); FJ [K]/[Z]/[V]/[T]/[X] + IST/NAT/PROTO/RECH/EXT/HIST (FJ Z.13–25); FF Evidenzklassen A Originaldaten „gemessen (Original)“ · B „gemessen (offline)“ · C „Code“ · D „extern“ · E „theoretisch“ (FF §1.3 Z.61–74).
- Veröffentlichungspraxis der jüngsten Pläne: Plan ändert weder Kanon noch Register; Registervorschläge als eigene Datei, in Wegwerfkopie mit `register.py` geprüft; nach Nutzerbestätigung „update central register only“ (Commit 3b1d7f12).

---

## (d) Zentraler Registerprüfer

| Punkt | Inhalt |
|---|---|
| Werkzeug | `ideenregister/register.py` („Prüfer und Generator“, aus dem Prüfer der H-Inventur weiterentwickelt; `recherche/AVERETH_276_FORSCHUNG_H_KONSOLIDIERUNG.md` Z.7). Dokumentiert in `ideenregister/README.md` Z.13–23, 01 Z.98/Z.100, Docstring `register.py` Z.9–13. |
| Prüfbefehl (nur lesend) | `python3 -I ideenregister/register.py` – aus dem Repository-Wurzelverzeichnis; prüft und meldet veraltete erzeugte Dateien als Fehler („… ist nicht aktuell – mit --schreiben neu erzeugen“, Exitcode 1). |
| Schreibbefehl | `python3 -I ideenregister/register.py --schreiben` – prüft und erzeugt `04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md`, `ideenregister/REGISTER.md`, `ideenregister/ZUORDNUNG.md` neu (Ausgabe „geschrieben: <pfad>“ je geänderter Datei); danach `register.json` und die drei Dateien gemeinsam committen. **Schreibt Repository-Dateien.** |
| Option | `--ohne-git`: überspringt die Commitprüfung der historischen Quellen (flache Klone); in Vorschlagsprüfungen nur in Wegwerfkopien benutzt (z. B. FI-Skript `i03_registervorschlag_pruefen.py` → `register.py --ohne-git --schreiben` in einer Kopie). |
| Voraussetzungen | Python 3 (nur Standardbibliothek), git optional; für die vollständige Commitprüfung die volle `main`-Historie (`git fetch --unshallow origin main`). Im flachen Klon werden fehlende Quellcommits **WARNUNG**, in einem vollständigen Klon **FEHLER**. Beleg-Dateien und Überschriftsanker müssen existieren (Ankerbildung über `slug()`), erzeugte Dateien müssen aktuell sein. |
| Erfolgsausgabe (heute, flacher Klon, selbst ausgeführt, nur Prüfbefehl) | `Register: 181 Einträge, 272 Entscheidungen, 409 historische Kennungen, 362 Aliase` · `Umsetzung: umgesetzt 33, nicht umgesetzt 103, teilweise 44, ungeklärt 1` · `Entscheidung: beschlossen 97, zurückgestellt 34, vorgeschlagen 35, gewünscht 11, zur Entscheidung 4` · 11 Zeilen `WARNUNG: Quelle S141/S1021/S1022/S3010/S33/S0511I/S0511R/SZ08/S1911/S2111/S2811: Commit … lokal nicht vorhanden (git fetch --unshallow origin main)` · letzte Zeile **`OK`**, Exitcode **0**. Bei Fehlern: Zeilen `FEHLER: …`, letzte Zeile `<n> Fehler`, Exitcode 1. `git status` danach unverändert. |

---

## (e) Stand .278/.279 und F-Bezug in 03 und 07

**03 (Snapshot 30.11.2026):** Build `4.3.0-c.6.6.278`, B1 und C-0 „umgesetzt und technisch abgenommen“; GPT-Diffreviews .277 und .278 ausstehend; .276 letzter freigegebener Teststand; User22 läuft auf .277; keine Beta, kein Merge (03 Z.3–7). Nächste Schritte: User22, GPT-Diffreviews, Nutzerentscheidungen zu .278 §2.4 (Wachprüfung, `unseen`), danach nach Freigabe neue Kampagne auf .278; „Weitere Etappen (B Paket 2/3, C-1 bis C-3, D, E, G) nur auf gesonderten Auftrag“ (Z.40–46). Save-Regel: „keine versionsübergreifende Save-Pflicht vor ausdrücklicher Beta, neue Kampagne je Build und gültige Mechaniktests“ (Z.37). Performance: nur die .278-„Prompt-/Kontextmessung über 1070 Züge“ (Z.26). **03 erwähnt weder .279 noch K1–K6 noch Forschung F** (Snapshot vor diesen Arbeiten).

**.279 (nur aus lokalen Git-Refs, nicht aus 03):** auf dem Entwicklungsbranch nach Branch-Kopf .278 `d3887115`; `package.json` am Kopf `8ccd337b` noch `4.3.0-c.6.6.278`, kein Build-/Versionscommit, kein Abnahmebericht auf `main` → **in Arbeit, nicht abgenommen**.

| Commit | Paket | Inhalt (laut Commitnachricht) | Kontextrelevanz |
|---|---|---|---|
| `df290e23` | K1 | ein Namensquellenmodell (`knowledge.js pcNameSourceCheck`), enge Lesarten von Berichten, Namenswissen der Begleiter (User22 R1/R2, GPT-277-01); `world.js learn`; `extract.js` (zwei harmlose Ausrutscher vor Schemaprüfung); `deltas.json` Regel 11; extract-5.29, delta-1.18; Suite 3931/3931; Replay `accepted_r279.json` | `context.js` Begleiterblock: „knows him as …“/„does NOT know his name“; X-Regeltext geändert |
| `a03a2765` | P2: K2 + K5 | K2 Partyverhandlung: nicht buchbare Anteile (60:40, Prozent, Drittel) nie gebucht, Gespräch bleibt offen; Gegenvorschlag „fifty-fifty“ = gewöhnliche Einladung; Sprechervertrag PARTY TALK; K5 Kontinuität: `combat_truth` Reflexivpronomen, chronologische Sprecherprüfung, Begleiter geht weg = Mitglied, NOT PRESENT/AWAY; Suite 3941/3941 | Narratorvertrag v4 +1 Zeile; `commands.json`/`deltas.json` (P/X-Zusammenfassungen); `context.js` Partyzusammenfassung |
| `5fbb0e0c` | P3: K3 | Gegnerzielwahl nach tatsächlicher Reichweite (User22 R5), Prüfung als Trockenlauf auf Kopie; Suite 3949/3949 | keine Promptänderung genannt |
| `2418e6aa` | P4: K4 | Kampflinie im HUD (Varianten B/D/C), „Taktik anfragen“ im Aktionsentwurf; Host-Smoke `line279_smoke` 44/44; Suite 3953/3953 | nur UI/HUD |
| `8ccd337b` | P5: K6 | GPT-Diffreview .278 (GPT-278-01–04): Halt gehört zum unterbrochenen Schritt; Neuankömmling ohne Ort nur nach Reihenfolge der Antwort; Kampfrecord mit `fate_at`, `when`, `joined_log`, `sharedHistory` nur eigener Teil; Testschwäche b278_travel behoben. **K7:** Wachprüfung und `unseen` unverändert. Replay 112 Kampfrecords mit neuen Feldern (accepted_r279: 120); Suite 3963/3963 | Kampfrecord wächst je Kampf; `sharedHistory`-Filter |

Ein GPT-Diffreview-Dokument zu .278 liegt auf `main` nicht vor (Volltextsuche „GPT-278-0“ in `*.md` ohne Treffer). REG TECH-24 (Bedingung) und FF Z.883/885 verlangen bzw. erwähnen: „Aktuelle C-0/.279-Basis messen“, „Langlaufkontext auf C-0/.279 gesondert messen“, „laufende .279-Arbeit … bleiben unabhängig“.

**07 zu F:** F ist Forschungsgebiet „Performance nach UI-Ausbau: neue Messbasis, Systemaktionen und vermiedene Modellaufrufe, Prompt-/Kontextgröße, Rollenverteilung, Modellkombinationen, lokale Kontextverdichtungsversuche, lange Kampagnen“ (07 Z.27); Start parallel zu User21 mit H und B, „zunächst Offline-Basis“ (Z.31); Startpaket: .276-Modellpfade, vermiedene Aufrufe, Promptgrößen, UI-/Hostkosten, Kosten/Token je brauchbarer Handlung, Messplan, keine natürliche .276-Messung behaupten, Claude-Entwicklungszeit und Spielkosten getrennt (Z.45); „Kontext-/Speicherumbau erst bei belegtem Nutzen“ (Z.12). 07 legt **keine** Reihenfolge der F-Pakete fest und kennt I/J noch nicht; die einzige Reihenfolge steht in FF Z.885 („F5 und geeignete Teile von F4 zuerst nach aktueller Basismessung; F1/F2 gemeinsam planen; F3 und F6 nach Nutzen und gesonderter Freigabe. Ein ausführlicher Fachplan F bleibt zu erstellen.“).

---

## Folgerungen für die Reihenfolge der F-Pakete {ABL, jeweils mit Quelle}

1. **Basismessung nach .279:** .279 ändert Begleiterblock, Partyzusammenfassung, Narratorvertrag, P/X-Regeltexte und Kampfrecords; F5-Basis erst auf dem abgenommenen .279-Stand messen (TECH-24-Bedingung; FF Z.883).
2. **F5 vor B2/C-2/G-Anlasszeilen:** Hinweiszeile sitzt laut B/C im P0-Block `resolved` (FB Z.140, FC Z.364); F5 muss die Rangposition von Anlasszeilen festlegen, bevor B2/C-2/G sie einführen (G Z.887, ENT-266/261). Ebenso die Form der Belegversion je Identität (FF §9.5).
3. **F5-Katalogbudget vor oder in D1a/G-M0:** Anker/Verträge erweitern PLACES, QUESTS, ANCHORS HERE und den `quests`-Abschnitt ohne Cap (FD §6.4/§7.2/§7.3; FF §3.3 Z.426, §9.5); `quests` (≈ 250 Tokens feste Anweisungen) ist bereits Überlaufursache und laut FC Z.80/Z.752 ausdrücklich Aufgabe von F.
4. **F4 früh, D/G-Invarianten später ergänzen:** „ein Anker je Schlüssel“, „Tat einmal je Schlüssel“ bei D1a/G-M0 nachtragen (FF §9.5); C-1 ff. sollen Langläufe mit `kontext_verdraengung.mjs` enthalten – die Werkzeuge müssen dann regulär verfügbar sein.
5. **F3 mit D1a abstimmen:** D macht `quest.ready` für `terms_v: 2` zur Erinnerung und ändert fünf Deltas (`anchor`/`evidence`); F3 (Räumungs-`quest.ready`, Nullfelder) berührt dieselben X-Verträge – Fingerprints/Promptänderungen nur einmal begründet ändern (FC §12 Z.757; 01 Z.56; ENT-260/268: A/B auf aktuellem Stand).
6. **F1/F2/F6 unabhängig von Inhaltsplänen, aber Revisionsschutz aller Pläne erhalten:** jede Planabnahme verlangt identische Projektionen nach Swipe/Regenerate/Edit/Reload (FB Z.544–545, FC R-01, FD T15, FG TG08/TG29, FJ #28); keine Migrationspflicht (ENT-54), aber innerhalb eines Builds volle Revisionsfähigkeit (02 §0 Z.60).
7. **I-P1, I-P2 und J-Zeilen sind an F-Messung gebunden** (ENT-204, ENT-226, ENT-252); E2 hat keine Kontextkriterien und erzeugt mechanischen, nicht verdrängbaren Kampfkontext → in F5 als Pflichtlast einplanen.

---

## (f) Nachtrag 01.12.2026: parallel entstandene Dokumente

Diese Dokumente kamen nach der Analyse auf `main` hinzu (`9d273f10` bis `3724ab2c`). Erfasst sind nur ihre Schnittstellen zu F. Eingeordnet sind sie im [Plan §1.4](../../AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md).

### f.1 Technische Abnahme .279 (Produkt `fd1772a7`)

- Der Laufzeitcode gleicht `8ccd337b`. Geändert sind nur Versionsstempel und Vertragsrevision (4 Dateien, 5 Zeilen).
- Kontextmessung der Abnahme (`tools/context_measure.mjs`, `abnahme_279/kontextmessung_278_279.json`) über 1.070 Züge aus Replaykorpus und User21:
  - Engineblock im Mittel 1.566 → 1.567 Tokens bei Budget 1.400; Begleiterszenen +13,7; keine Pflichtangabe verdrängt.
  - Statische Prompts: Vertrag +110, Planner +81, Extractor +71 Tokens.
  - KNOWN PEOPLE hat in 100 von 1.070 Zügen Einträge.
- Damit stützt die Abnahme die F5-Befunde K1 und K3 unabhängig, auch auf kurzen Chats.

### f.2 Fable-Code-Review .276–.279 und ENT-305–318

| Befund oder Entscheidung | Inhalt | F-Bezug |
|---|---|---|
| V6 [Fachplan] | `npcContinuity` baut Verlauf, `sharedHistory` und `salience` für jede benannte abwesende Person und behält drei; ≈ 370 ms je Aufruf bei 300 Personen (synthetisch) | F5a, Plan §3.3.4. Nachgemessen: 0,5–0,6 s je Aufruf bei 5.000 Nachrichten (Beleg 05, G18) |
| W14 | ungenutzte Felder von `sharedHistory` (`knowledge.js:471–476`) | F5a |
| U1 | verborgenes altes Charakterpanel in `record.hud`, ≈ 3,2 kB je Antwort | Restpaket R4; F12-1 baut darauf auf (Plan §5.4) |
| U2 | Zugkarten werden gegen zurückgelesenes `innerHTML` verglichen und deshalb bei jedem Durchlauf neu geschrieben | UI-Wartung; Hostkosten in F-M0 mit beobachten |
| R5 | Promptwachstum je Build | Plan §3.7 |
| ENT-309, ENT-314 | typisierte Evidenz; gemeinsames Namens- und Sprecherevidenzmodell | Personenauflösung (Plan §3.4), F-P5 |
| ENT-316 | gute Produktpfade erhalten (Event- und Fold-Wahrheit, gemeinsame Geschichte als Projektion) | deckt sich mit den Leitplanken von F |
| ENT-318 | strukturelle Fehler vor Content-Ausbau, Wartung gebündelt | Plan §10.1 |

### f.3 Fachplan I und ENT-273–304

| Inhalt | F-Bezug |
|---|---|
| Regionen als Elternorte (ENT-280, ENT-296) | +1 Glied in PLACE ANCESTRY (X); nur bekannte Regionen; Wirkung auf das Ortswachstum messen |
| Anlasszeilen SETTLEMENT und LANDSCAPE (Priorität ≥ 1), KNOWN WAY im Reisezug | im Kontextquellen-Register Klasse K bzw. P (Plan §3.7) |
| World Info (nur Erzähler):<br>• 2 konstante Einträge ≈ 390 Tokens, 48 über Schlüsselwörter<br>• Last 363–1.712 Tokens je Generierung (Mittel 839)<br>• Gildeneintrag #26 ≈ 544 Tokens in jeder Hallenszene<br>• Reichszusatz +90–110 Tokens je Zug | M-WI (Plan §3.6), Kontingent (Plan §3.7), ENT-302 |
| Präfix: World Info steht vor dem Vertrag; Variante „Card before Lore“ | Cache-Messung nach ENT-257 (F3, A/B-Plan) |
| ENT-304: risikoangemessene Contentabnahme | Plan §3.6 |
| `branch_register` wird nie ausgegeben | F0 (Befund K5) |

### f.4 Abschließendes Korrekturpaket .279 (GPT-279-01–06, Produkt `eddeb001`, `main` `3724ab2c`)

- Geändert sind `src/knowledge.js` (Namens- und Dokumentevidenz, Zitatzuordnung, Aussage vor dem Abschied), `src/v4/world.js`, `src/party.js`, `src/v4/party_actions.js`, `src/v4/runtime.js` (3 Zeilen), dazu `src/hud.js`, `src/action_composer.js` und `style.css` für die passive Kampflinie.
- Unverändert sind die Dateien der Kontext-, Katalog-, Persistenz- und Revisionspfade (`context.js`, `v4/catalog.js`, `host.js`, `action_input.js`, `v4/action_persistence.js`, `ui/projection.js`, `v4/extract.js`, `index.js`).
- `npcContinuity`, `sharedHistory` und `salience` sind inhaltlich gleich und nur verschoben.
- Gegengeprüft: 43 Chats falten fehlerfrei; G18 bei 5.000 Nachrichten 554–591 ms (Beleg 05).
- F-Bezug: Die Personenauflösung (Plan §3.4, F-P5) nutzt das geschärfte Evidenzmodell (ENT-314).
