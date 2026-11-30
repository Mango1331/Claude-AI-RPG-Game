# Avereth .276 – Forschung C: NPC-Tiefe, Persönlichkeit, Beziehungen und Begleiterentwicklung

**30.11.2026 · Claude (Opus 5.5) · Forschungsbericht, keine Implementierung, keine Kanon- oder Registeränderung, keine Nutzerentscheidung.** Alle Empfehlungen sind Reviewer-Empfehlungen und gehen vor jeder Entscheidung an den unabhängigen GPT-Gegenreview.

[Belegordner mit Skripten und Ausgaben](AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/README.md) · [Registerpflegevorschlag](AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/REGISTERVORSCHLAG.md) · [Externe Recherche (Langfassung)](AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/EXTERNE_RECHERCHE.md) · [Kanon](../02_DESIGN_KANON.md) · [Register](../ideenregister/REGISTER.md) · [Forschung B: Entscheidungen](AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [Forschung D: Entscheidungen](AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [User21: Patchentscheidung .277](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md)

## Arbeitsgrundlage und Remote-HEADs (vor Arbeitsbeginn, 30.11.2026 16:09 UTC)

| Referenz | Stand |
|---|---|
| Untersuchter Produktstand | Build `4.3.0-c.6.6.276`, [d2a4ba58](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443), isolierter lokaler Worktree (detached) |
| `main` bei Beginn | `ff890384` (Forschung-D-Entscheidungen) |
| `experiment/211-openrouter-helper-single-runner` bei Beginn | `cd015624` (.277 K1.3); nur gelesen, nicht verändert. Die .277-Commits K1.1–K1.3 ändern u. a. `context.js`, `knowledge.js`, `delta.js`, `deltas.json` und den Vertrag (Namenswissen R2-02, Party-Anteil R2-01, Schleichen R2-03). |
| Weitere Remote-Branches | unverändert; kein neuer Remote-Branch, kein Force-Push |
| Zwischensicherung | Belegordner als `267f911a` auf `main` |
| Parallel auf `main` während der Arbeit | `3e81de0e`, `4f27538d` (Forschung E, Zwischenstände), `c9b15e0f` (User21-Fortsetzung M49–M78, GPT-Review R2-05–R2-08); vor dem Abschluss-Push übernommen, R2-07 in §4.5 berücksichtigt |

Keine Providerrequests, keine SillyTavern-Läufe, keine Änderung des persönlichen ST-Profils, keine Produktänderung. Die Namenskorrektur R2-02 ist Teil von .277; dieser Bericht schlägt dafür keinen konkurrierenden Patch vor und behandelt Namenswissen nur als Abhängigkeit.

**Nachweisgrade:** **[C]** Code an `d2a4ba58` gelesen · **[D]** eigene lesende Auswertung archivierter Originaldaten (Events, Chats, tatsächlich gesendete Prompts im ST-Log) · **[S]** isolierter Offline-Prototyp oder Simulation auf echten Spielständen · **[P]** statische Promptbewertung ohne Modelllauf · **[B]** beobachtetes Spielgefühl laut Spielerfeedback · **[X]** externe Quelle · **[E]** eigene Ableitung/Designvorschlag.

---

## 0. Kurzfassung

1. **Avereth fehlt nicht der Speicher, sondern der Weg vom Erlebten zur Figur.** Identität, Namenswissen, Zeugenwissen, Erinnerungen, Absprachen (E2), Persönlichkeitsanker (E3), Wiederbegegnungskarten und eine freiwillige Party sind vorhanden und schützen gut gegen Wissenslecks. Was fehlt: soziale Veränderungen werden kaum erfasst, und das Gespeicherte erreicht den Narrator in einer Form, die Begleiter austauschbar macht. **[C][D]**
2. **User21 ist kein Einzelfall, sondern das typische Ergebnis.** Die Erzählung zeigte Haltung (Brenna M18: „Hope you're worth the extra share“, M48: „You kept your head down there. That's rarer than talent“; Tam: „Good fire you throw“). Der Extractor meldete kein `attitude` (eigene Begründung: „keep minimal“), nichts wurde abgelehnt. Im Korpus aller archivierten persönlichen Läufe stehen **1 Haltungsbuchung in 447 Extraktionen** (20 Kampagnen, 488 Züge); in sozial geskripteten OpenRouter-Läufen **8 eindeutige in 729** – mit demselben Modell. Die später archivierte User21-Fortsetzung bestätigt das (13 weitere Extraktionen, 0 Haltungen; GPT R2-07: der Schreiber kennt beide Abgaben, teilt mit Alaric aber nur die Erstsichtung, §4.5). **[D]**
3. **Ursachenkette statt Einzelursache:** (a) Extraktion: `attitude` ist eine Zeile unter 38 Meldungsarten in einem ~16 000-Token-Extractorprompt, ohne Hinweis analog zu E3-V-1; (b) Kriterium „a real change“ erfasst schrittweises Vertrauen aus gemeinsamer Arbeit kaum; (c) **grundsätzliche Grenze:** Haltung ist eine einzige Zahl −100…100, die Kampfmechanik steuert (ab +20 Verbündeter bei Flächenangriffen, ab −20 darf eine Person Gewalt eröffnen, World Envelope). Darum wurde sie in E2/E3 bewusst nicht kalibriert. Eine Beziehung zu buchen hat heute mechanische Nebenwirkungen. **[C][D]**
4. **Auswahl verstärkt den Mangel.** Rekonstruktion aller User21-Züge mit dem .276-Code: 0 von 52 NPC-Plätzen mit Haltung; **26 von 41 Begleiterplätzen ohne jede Karte** (nur zwei Kompaktkarten, Gleichstand alphabetisch: Sera und Tam erhielten in 17 Zügen nie eine Karte); in 12 von 20 Kompaktkarten ist „last meaningful“ der Engine-Kampfbericht (Kampferinnerungen haben immer Wichtigkeit 7) und „knows“ besteht überwiegend aus Todesstatus von Monstern mit technischen IDs. Der echte Prompt bestätigt: „no established attitude“ 20-mal, dieselbe Kampfberichtzeile 6-mal (beide Karten in drei Zügen). **[D][S]**
5. **Persönlichkeit:** Nur 3 von 15 wiederkehrenden NPCs der persönlichen Läufe haben einen Anker (alle drei Gildenschreiber); in den sozialen OpenRouter-Läufen 27 von 50. E3 funktioniert, wo es Gelegenheit und Hinweis gibt; Begleiter blieben trotz Hinweis „LATER ENCOUNTER“ ohne Anker. Die eigentliche Charakterzeichnung steht oft schon in einer Begegnungserinnerung („Brenna doubts whether the new mage is worth the extra share“) und wird von Kampfberichten verdrängt. 44 von 237 Berufswerten sind Situationsbeschreibungen, die die Rolle überschreiben (Doran: „has been caught under a mineral slime before“). **[D]**
6. **Eigeninitiative hat heute kaum Datengrundlage:** Eigene Ziele (`agenda`) wurden im gesamten Korpus 2-mal gebucht; nur 17 von 81 NPCs der persönlichen Läufe traten überhaupt mehrfach auf. Ausgesprochene Treffabsichten gehen verloren („Dann and Sera … will be at the Two Stools by evening“ wurde durch Thread-Updates überschrieben; 3 von 5 ersetzten persönlichen Thread-Texten verloren Ort/Zeit). Ein deterministischer Hinweisprototyp findet in persönlichen Läufen 0–3 Anlässe je Kampagne, in einem langen sozialen Lauf 8 in 37 Zügen. **[D][S]**
7. **Party:** Die mechanische Party ist solide. Die soziale Schicht fehlt: Die Einladungsentscheidung (eigener Modellaufruf) erhält Merkmale, Beruf, Kampftemperament und Bedingungen, aber weder gemeinsame Geschichte noch Haltung oder Anker; der Party-Abschnitt im Narratorblock fiel in jedem Dungeonzug dem Budget zum Opfer; Begleiter haben keinen Platz für eigene Anliegen oder Meinungen. **[C][D]**
8. **Extern belegt:** Tragfähige Beziehungssysteme koppeln Beziehung an konkrete, datierte, gemeinsam erlebte Ereignisse mit Ursache (RimWorld: Meinung aus befristeten Erinnerungen; Versu: Gefühl mit Ziel und auslösendem Ereignis; Wildermyth: Beziehungsart aus gemeinsamen Kämpfen und Ereignissen, nur als Symbol sichtbar, intern Punkte) und erlauben Ambivalenz. Beide Extreme scheitern: Währungen und Balken werden ausgenutzt (Dragon-Age-Geschenke, „Kindness Coins“), völlig verborgene Zustände bleiben unlesbar (Façade). Zur LLM-Seite: lange Kontexte und Zusammenfassungen verschlechtern Abruf (Lost in the Middle, LoCoMo), Personas driften und neigen zur Zustimmung, autonome Agenten sind teuer und zu kooperativ (Generative Agents). Details §5. **[X]**
9. **Empfehlung (gestaffelt, §13):** Stufe 0 „Kartenhygiene und gemeinsame Geschichte“ (deterministisch, 0 zusätzliche Aufrufe, ≈ +80–100 Narrator-Tokens bei vier Begleitern) → Stufe 1 „Haltung als belegte qualitative Sicht, entkoppelt von der Kampfzahl“ (+≈60 Extractor-Tokens) → Stufe 2 „ausgesprochene Absichten und Treffpunkte“ plus höchstens ein optionaler Initiative-Hinweis (gemeinsam mit WELT-06/WELT-12) → Stufe 3 „soziale Begleiterschicht“. Bogen-Gedächtnis mit Modellaufruf, NPC-Uhren und Agentensimulation bleiben zurückgestellt bzw. nicht empfohlen. **[E]**
10. **Zwölf offene Nutzerentscheidungen** mit echten Alternativen (§14); die wichtigsten: C2 Repräsentation von Haltung, C4 gemeinsame Geschichte, C5 ausgesprochene Absichten, C12 Beziehungskontext für Einladungen.

---

## 1. Methode und Abgrenzung

- **Gelesen:** 01, 02, 03, 07; Register (`register.json`, alle NPC-, PARTY-, PROG-10- und verbundenen WELT/ENT-Einträge); Forschung B und D samt Nutzerentscheidungen; User21 Review, Gegenreview, Patchentscheidung; NPC-Kontinuitätsanalyse 04.11., NPC-E2/E3-Fachplan, Kontinuitätsaudit 12.11., PULSE×NPC-Tiefenanalyse 15.11., Party-Fachplanung, AI-RPG-Recherche 28.10.; alle Original-Spielerfeedbacks User01–User21.
- **Code [C]:** `context.js`, `knowledge.js`, `delta.js`, `engine.js`, `state.js`, `policy.js`, `combat.js`, `party.js`, `commands.js`, `v4/scene_handles.js`, `v4/catalog.js`, `v4/party_actions.js`, `v4/envelope.js`, `content/deltas.json`, Narratorvertrag v4. Zeilen beziehen sich auf `d2a4ba58`, Pfade relativ zu `avereth-engine/`.
- **Daten [D]:** 59 archivierte Läufe mit Eventlogs nach Entdoppelung kumulativer und fortgesetzter Exporte (20 persönliche Kampagnen, 38 OpenRouter, 1 NPC-Pilot), zusammen 1 358 Züge und 1 239 Extraktionen; tatsächlich gesendete Narrator- und Extractorprompts von User21 aus dem ST-Log.
- **Prototypen [S]:** sieben reproduzierbare Experimente im [Belegordner](AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/README.md) (§11). Zwei vollständige Durchläufe ergaben byte-identische Ausgaben.
- **Nicht gemacht:** keine Modellläufe, also **keine** Messung, ob eine geänderte Karte bessere Prosa erzeugt; keine Balance von Begleiterwerten (Forschung E); kein konkurrierender Namenspatch (.277); keine Registeränderung (Vorschlag liegt bei).

---

## 2. Verifizierter Ist-Zustand und historische Entwicklung

### 2.1 Entwicklungslinie

| Etappe | Inhalt | Build | Heute wirksam? |
|---|---|---|---|
| E0/E1 | stabile Identität, `met`, Wissensgrenzen, Kompaktkarte Kopf + drei Felder | .158 | ja |
| E2-A | Wiederbegegnung nur mit Erzählbeleg, Schalterzeuge, eine Person je `person.new`, Sprecherkennzeichnung | .169–.171 | ja (`metArrivals`, `deskHandlers`) |
| E2-B | Absprachen mit Parteien (`thread.who`), „between you“, Ankunftskarten | .172/.173 | ja |
| E3 | Anker `voice/manner/interest`, nur aus späterer Begegnung (D2, D3, D13) | .174 | ja; Extraktion selten |
| E3-V-1 | Extractorhinweis „LATER ENCOUNTER“ + 80 Zeichen | .183 | ja; wirkt bei Gildenschreibern |
| K1–K8 (Pilot 01) | Schalterwissen, Duplikate, Namenslecks | .175–.179 | ja |
| PULSE A | Ankunftsschutz, `met`-Fehlfall, Diagnose | .19x | ja |
| Party | freiwilliger Beitritt, Bedingungen, XP/Anteile, Warten/Folgen/Verlassen, Mehrfacheinladung | .217–.267 | ja; Anteil R2-01 in .277 |
| Namenswissen R2-02 | Teil-/Vollname, Erwerb nur aus Quelle im Zug | .277 (läuft) | nein (.276) |
| E4 Salienz/Beziehung, E5 Initiative, Bogen-Gedächtnis, `#npc pin` | geplant | – | zurückgestellt (NPC-04/05/06/10) |

### 2.2 Was gespeichert wird [C]

| System | Speicher | Wer schreibt | Prüfung | Kartenwirkung |
|---|---|---|---|---|
| Identität, Name | `entities`, `known_name`, Wissensfakten `f.pc.name`/`f.pc.given_full_name` | Engine/Extractor | Quelle im Zug (ab .277 feiner) | „knows him by name / has seen him“ |
| Wissen, Claims | `knowledge` je Person mit Quelle (`witnessed/told/rumor/inferred`), Fakten bitemporal | Engine, Extractor `learn`/`believe` | Quelle anwesend | „knows“, „believes/suspects“ |
| Anker | funktionale Fakten `voice/manner/interest` | Extractor | `anchorRefusal`: anwesend, frühere gemeinsame Erinnerung vor `scene.since`, ≤ 80 Zeichen, keine Stimmung | Kartenkopf (170 Zeichen) |
| Rolle, Ziel | `occupation`, `agenda` (funktional, ein Wert) | Extractor | keine Plausibilitätsprüfung | Kopf, „agenda:“ |
| Erinnerungen | `memories` mit `who/witnesses/seen`, Wichtigkeit; Arten `meeting` (4), `episode` (2–3), `narrated` (6–10), `combat` (immer 7, `engine.js` L1001–1016) | Engine und Extractor | Besitz-/Todesfirewall | „last meaningful“ (≥ 6), „also remembers“ |
| Haltung | `relations["rel.<id>.attitude.pc"]`, Wert −100…100, Historie mit `why` | Extractor `attitude` (±50 je Meldung, `delta.js` L638–652) | nur Entitätsprüfung | „toward Alaric: …“ |
| Absprachen | `threads` (`promise/debt`, `who`) | Extractor | R7, Wortlautschutz | „open/settled between you“ |
| Ort, Wiederkehr | `at`, `KNOWN AT`, Ankunftskarte | Engine | NOT YET SHOWN | Ankunftskarte |
| Party | `party.members`, Abreden, Ansprüche | Engine/Einladungsaufruf | individuelle Zustimmung | Kopfzeile „Present companions“, Party-Abschnitt (Priorität 1) |
| Begleiterentwicklung | Sheet, Level, Skill-Proficiency, eigene Ausrüstung | Engine | Kampfteilnahme | Kampfblock |

### 2.3 Was den Narrator erreicht [C][D]

`buildContext` (`context.js` L767 ff.) vergibt **zwei** Kompaktkarten an die höchstbewerteten Gesprächspartner (L810). `interlocutorScores` (L1111–1124) bewertet Namensnennung (1000), Handlungsbezug (400), Nennung in der letzten Antwort (50), Wortüberschneidung (≤ 30); Gleichstand nach jüngstem gemeinsamen Moment, danach **alphabetisch nach ID**. Alle weiteren Anwesenden erhalten nur eine Rosterzeile; ihre vollen Karten stehen im Abschnitt `present` (Priorität 1), der bei Budgetüberlauf entfällt. In Gruppenkämpfen gibt es keine sozialen Karten (L822). Die Kompaktkarte zeigt Kopf, „toward Alaric“ und zwei der Felder „last meaningful“ → „knows“ → „also remembers“ (L1170–1183). „last meaningful“ ist die jüngste Erinnerung mit Wichtigkeit ≥ 6, an der Alaric beteiligt war (`sharedMoments`, L142).

**Experiment 01 (User21, alle 17 erzählten Züge, Engine-Block mit .276 rekonstruiert):**

| Messgröße | Wert |
|---|---|
| NPC-Plätze mit Haltung | 0 / 52 |
| Begleiterplätze ohne Karte (nur Roster) | 26 / 41 |
| Kompaktkarten mit Kampfbericht als „last meaningful“ | 12 / 20 |
| Kompaktkarten, deren „knows“ überwiegend Monster-Todesstatus ist | 12 / 20 |
| Züge, in denen `present` entfiel | 12 / 17 |
| „last meaningful“ nach Art über alle Plätze | Kampf 36, erzählt 8 |
| Züge mit derselben „last meaningful“-Zeile je Person (max.) | 6 |

Der tatsächlich gesendete letzte Narratorprompt (ST-Log Teil 6) zeigt genau das: Brenna und Doran mit „no established attitude; has seen him, does NOT know his name“, „last meaningful: … Fight at Glimmerdeep Grotto … the stranger with Doran (survived) …“, „knows: the glimmerdeep_grotto_c1_l1_e1 1 status dead [witnessed] …“; Sera und Tam nur in „HERE NOW“. Brennas gespeicherte Erinnerung an die Wachordnung (Wichtigkeit 6) und die Begegnungserinnerung mit ihrem Zweifel (Wichtigkeit 7) standen im Zustand, erreichten die Karte aber nicht mehr. Über den ganzen Lauf erschien „toward Alaric: no established attitude“ 20-mal im Prompt.

Vergleichsläufe (gleiche Rekonstruktion): User18/.266 (zwei Begleiter) 0/52 Plätze mit Haltung, derselbe Kampfbericht in 17 Zügen als „last meaningful“ einer Person; User12/.211 (65 Züge, keine Party) 0/49 mit Haltung, `present` in 25 Zügen entfallen; User15 0/21. Diese älteren Chats wurden mit dem .276-Code nachgebaut; das ist eine Näherung, nicht der damals gesendete Prompt.

### 2.4 Was der Extractor sieht und meldet [C][D][P]

- Die Meldungsart `attitude` (`content/deltas.json` L409) lautet vollständig: „a real change in how someone regards Alaric“ mit Feldern `who`, `delta` (−50…50), `why`. Der Narratorvertrag (L234–244) bittet, eine echte Änderung „plainly enough to be recorded“ zu zeigen. Ein Katalogvermerk wie „LATER ENCOUNTER“ für Anker (`v4/catalog.js` L427–429) fehlt für Haltungen.
- User21 letzter Zug: Extractorprompt 15 976 Tokens; Antwort: Zeit, vier `leave`, ein neuer Ort, ein Anker für den Schreiber. Begründung des Modells: „Clerk's remark is scene color … keep minimal.“ Keine Haltung für Brenna/Tam trotz ausdrücklicher Anerkennung, keine Erinnerung an den Abschied, keine Absicht („We come through Glassmere most weeks“).
- Für die vier Begleiter stand mehrere Züge lang „LATER ENCOUNTER (present now, met Alaric before this visit): npc.doran · npc.brenna · npc.sera · npc.tam“ im Katalog. Gemeldet wurde kein Anker. Der Schreiber erhielt einen.

### 2.5 Haltung ist heute ein mechanischer Hebel [C]

| Verbraucher | Wirkung |
|---|---|
| `v4/scene_handles.js` `sideOf` L193–198 | Haltung ≥ 20 → Person, die ein Flächenangriff trifft, steht auf Alarics Seite |
| `policy.js` `opensViolence` L12–19, `combat.js` L957–964, L1097–1100 | Haltung ≤ −20 erlaubt einer verständigen Person, Gewalt zu eröffnen |
| `v4/envelope.js` L45 | Haltung im World Envelope (Gewaltgrenzen der Antwort) |
| `context.js` L48–55, L225–231 | Text „hostile/wary/neutral/friendly/trusting (Zahl)“ bzw. „no established attitude“ |

Darum schloss der E2/E3-Fachplan eine „attitude-Kalibrierung (kampfwirksam über sideOf)“ ausdrücklich aus. Eine häufigere Buchung warmer Momente würde Begleiter, Wirte oder Flirtpartner schrittweise über +20 heben – eine Kampfwirkung aus Sympathie, die niemand beschlossen hat. Umgekehrt würde ein einzelner Streit (−20) Gewalt freigeben. **Die Zahl kann nicht gleichzeitig Kampfseite und Beziehungsgedächtnis sein.**

### 2.6 Was aus früheren Analysen umgesetzt, verworfen, zurückgestellt oder überholt ist

| Vorschlag (Quelle) | Stand .276 | Bewertung heute |
|---|---|---|
| Garantierter Gesprächspartner-Slot (NKA §5.1) | umgesetzt (Kompaktkarte, P0) | wirkt; Begrenzung auf zwei Personen ist neuer Engpass bei Partys |
| Budget-Hygiene statt Erhöhung (NKA §5.2) | teilweise | Party- und `present`-Abschnitt entfallen weiterhin |
| Persönlichkeitsanker (NKA §5.3, E3) | umgesetzt mit D2/D3/D13 | Extraktion selten; Kopf 170 Zeichen |
| Haltung mit Begründung (NKA §5.4) | **nicht umgesetzt**; im Fachplan bewusst ausgeschlossen | bestätigt durch Korpus; braucht neue Repräsentation (§7) |
| Absprachen als Threads (NKA §5.5, E2-B) | umgesetzt | Wortlautschutz für Absprachen ja; Treffpunkt/Zeit in `request`-Threads nicht (Exp. 06) |
| Ankunftskarten (NKA §5.6) | umgesetzt | wirkt nur bei GO |
| Gildenwissen deterministisch (NKA §5.7) | umgesetzt (K4) | – |
| Salienz, `#npc pin` (NKA §5.8/5.9, E4) | zurückgestellt | jetzt mit Daten begründbar (§7.6) |
| Situative Reaktionen ohne Simulation (NKA §5.10) | Vertrag | gilt |
| Bogen-Gedächtnis (NKA §5.11, AIR §4.4) | zurückgestellt | deterministische Variante reicht zunächst (§7.4) |
| Story Sifting nur als Hinweis (AIR §4.5) | beschlossen als WELT-06 (Forschung B, U12) | Initiative-Hinweise sollten denselben einzigen Hinweisplatz nutzen (§8) |
| NPC-/Fraktionsuhren (AIR §4.2) | zurückgestellt (U10-A, ENT-66) | bleibt |
| PULSE-Paket B „persönlicher Kontext“ (PNT §9) | als WELT-12 beschlossen (U4-B) | braucht Beziehungssignal; liefert §7.4 |
| V-2 Teillieferung `relevant` (Audit) | teilweise | `relevant` entfiel in User21 in allen Zügen ab T7 |
| Einladung mit eigenem Profil (Party-Fachplan §2) | umgesetzt | ohne Beziehungskontext (§9) |
| „Ein Haltungsgrenzwert allein erzeugt keinen Austritt“ (Party-Fachplan §2) | gilt | bleibt Leitplanke |

---

## 3. Tatsächliche Stärken und Schwächen

### 3.1 Stärken (verifiziert)

| Stärke | Beleg |
|---|---|
| **Wissensgrenzen halten.** NPCs wissen nur Bezeugtes oder Erzähltes; Personenkarten zeigen nur eigene Wissenszeilen; Geheimnisse bleiben im Narratorblock „keeps secret“, nie im HUD. | [C] `npcCard`, `commands.js` L349–376; Audit §5 |
| **Identität ist stabil.** Keine Verschmelzung ähnlicher Personen, Wiederbegegnung nur mit Erzählbeleg, Gruppen bleiben Szenenfarbe. | [C][D] Audit §5, User21: vier Begleiter durchgehend dieselben IDs |
| **Absprachen behalten Parteien und Wortlaut.** „between you“, „settled“, Wortlautschutz .177. | [C][D] User02: Tam erfüllt die Zusage korrekt |
| **E3 erzeugt brauchbare Merkmale, wenn es greift.** „dry, unhurried advice while he keeps writing“, „pragmatic, blunt warnings; lets a Novice take his own risks“, „fills travel hours with tall dungeon anecdotes, deadpan“. | [D] Exp. 07 |
| **Der Narrator schreibt individuelle Stimmen, solange der Verlauf sie trägt.** User21 M18–M48: Brenna prüfend, Sera knapp, Tam selbstironisch, Doran gelassen. | [D] Chat User21 |
| **Party respektiert Autonomie.** Individuelle Annahme, Bedingungen, Ablehnung, Warten, Verlassen, Gegenangebot. | [C] `party_actions.js` L163–187; Kanon |
| **Revisionssicherheit.** Alles Soziale sind Events; Swipe, Reload, Replay deterministisch. | [C] |

### 3.2 Schwächen (verifiziert, nach Ursache)

| # | Schwäche | Ursache | Art | Gewicht |
|---|---|---|---|---|
| S1 | Haltungen werden praktisch nie gebucht | Extraktionsdesign + Kriterium + fehlender Hinweis | Extraktion/Prompt | hoch |
| S2 | Haltung ist ein Kampfhebel | eine Zahl für Seite, Gewalt und Beziehung | Architekturgrenze | hoch |
| S3 | „no established attitude“ wird als Zustand gesendet | Kartentext | Auswahl/Darstellung | mittel |
| S4 | Nur zwei Personen mit Karte, Gleichstand alphabetisch | `focusNpcIds.slice(0,2)`, `interlocutorScores` | Auswahl | hoch bei Partys |
| S5 | Kampfberichte verdrängen persönliche Momente | `fightMemory` Wichtigkeit 7, „last meaningful“ = jüngste | Auswahl | hoch |
| S6 | „knows“ voller Monster-Todesstatus mit technischen IDs | Zeugenwissen aus Kampf ohne Filter | Auswahl | mittel |
| S7 | Rolle wird von Situationsbeschreibungen überschrieben | `occupation` funktional, kein Plausibilitätsfilter | Speicherung | mittel |
| S8 | Treffpunkt/Zeit gehen bei Thread-Updates verloren | Update ersetzt Text vollständig | Speicherung | mittel |
| S9 | Eigene Ziele/Anliegen fehlen | `agenda` kaum extrahiert; kein Anlass im Vertrag | Extraktion | mittel |
| S10 | Einladungsentscheidung ohne Beziehungsgeschichte | Promptfelder `party_actions.js` L164 | Promptgestaltung | mittel |
| S11 | Party-Abschnitt und `relevant` entfallen im Dungeon | Priorität 1/2 bei Budgetüberlauf | Auswahl | mittel |
| S12 | Namenswissen der Begleiter fehlt | R2-02 | – (in .277) | hoch, getrennt |

---

## 4. Auswertung der persönlichen Usertests

### 4.1 Alle Original-Spielerfeedbacks zu NPCs und Beziehungen [B]

| Test (Build) | Aussage im Original (gekürzt) | Einordnung | Stand heute |
|---|---|---|---|
| User01 (.15x) | Brenna fragt nach der Abgabe, die längst erfolgt ist; „innerhalb von einer Nachricht hat Brenna keinen Kontext mehr und auch deren Verhalten und Temperament und Persönlichkeit“; Vorschlag `#NPC`-Befehl zum Merken | Auslieferung (Karte entfiel), Persönlichkeit | E0–E3 umgesetzt; `#npc pin` offen (NPC-05) |
| User02 (.157) | Tam erinnert den Drink-Deal; „nicht sicher ob Temperament und Persönlichkeit so gut übergeben werden“; „Tam sollte … aus dem Gespräch vom Abend davor anbieten mich zum Broker zu bringen“; nach Klärung erfüllt Tam das Versprechen | Absprache funktioniert; Wunsch nach Initiative aus früherem Gespräch | Initiative offen (NPC-06) |
| User04 (.159) | „wenig natürliche Sachen … Welt lebendiger“ | Weltleben allgemein | Forschung B |
| User05–User11 | keine NPC-Aussagen (UI, Kampf, Leistung) | – | – |
| User12 (.211) | „Metawissen ist hin und wieder sehr grenzwertig bei NPCs“ | Wissensgrenzen | gilt als Beobachtung |
| User14 (.215) | „Sollten wir Party System planen? … Narrator hat Ossen missen lassen“ | gemeinsamer Kampf fehlte | Party .217 ff. |
| User15 (.218) | „Clerk hat meinen Nachnamen vergessen“ | Namenswissen | R2-02 (.277) |
| User16 (.220) | gespannt, „wie ohne das ich Dammar wieder selber erwähne die Threads aufgenommen werden“ | Wunsch: NPC greift Anliegen selbst auf | offen |
| User18 (.265/.266) | Party stellt sich beim Auflösen neu vor; „Dann und Sera sind nicht am Abend in der Gildenhalle wie sie gesagt hatten, aber 2 neue Adventurer haben eine Beziehung zu ihnen … funktioniert … so halb“; „Seras ‚Equal shares‘ … merkwürdig“ | Namen; Treffabsicht nicht gebucht; Thread überschrieben | Namen .277; Treffpunkt offen (Exp. 06) |
| User21 (.276) | Partyeinladung erst im zweiten Schritt erkannt; „quest ist zu Ende und nun sagen sie, sie kennen die Namen nicht“; Fortschritt der Begleiter „unwichtig zu sehen … wenn es um Schüler oder Gefährten geht“ | Namen; Begleiterdarstellung | Namen .277; Begleiterschicht §9 |

### 4.2 Wiederkehrende Muster

1. **Namen und erneute Vorstellung** (User15, User18, User21): dreimal, zuletzt als „selber Fehler“ bezeichnet. Ursache R2-02, in .277. Für Beziehungen wichtig, weil jede Erinnerung eines NPCs ohne Namenswissen Alaric als „the stranger“ führt (`memoryText`).
2. **Kontinuität über die Verlaufsgrenze hinaus** (User01, User02, User18): Was im Chatverlauf steht, spielt der Narrator gut; danach hängt alles an der Karte. Die Daten zeigen, dass gerade dann die persönlichen Inhalte fehlen (S4–S6).
3. **NPCs sollen Angelegenheiten selbst aufgreifen** (User02, User16, User18): nicht als Quest, sondern als natürliche Fortsetzung. Heute fehlt dafür meist die gebuchte Grundlage (S8, S9).
4. **Ausdrücklich „oberflächliche Gespräche“ oder „austauschbare Figuren“ meldete kein Test seit E3.** Die frühen Rückmeldungen (User01/02) betrafen Temperament und Persönlichkeit. Das ist kein Beleg, dass das Problem gelöst ist: Die späteren Tests waren mechanisch fokussiert, und Wiederbegegnungen waren selten (17 von 81 NPCs der persönlichen Läufe traten mehrfach auf). Die User21-Erzählung zeigt, dass das Modell individuelle Stimmen schreiben kann.

### 4.3 User21: Warum vier Begleiter nach einem gemeinsamen Dungeon ohne Haltung blieben

| Prüfschritt | Befund | Quelle |
|---|---|---|
| Zeigte die Erzählung eine Haltung? | ja: Brenna M18 Zweifel („Hope you're worth the extra share“), M22 Regeln für den Neuen, M48 Anerkennung („You kept your head down there. That's rarer than talent“); Tam M48 „Good fire you throw“; Sera „Don't die before then“ | [D] Chat |
| Meldete der Extractor etwas? | 0 `attitude`-Deltas in 17 Extraktionen; Brennas Zweifel landete als Text in einer Erinnerung (M18, Wichtigkeit 7) | [D] Events, ST-Log |
| Lehnte die Engine etwas ab? | nein, 0 Ablehnungen vom Typ `attitude` | [D] `delta.rejected` |
| Hätte die Engine gespeichert? | ja, `relation.set` mit `why` funktioniert (OpenRouter-Läufe: 8 eindeutige Buchungen) | [C][D] |
| Hätte es den Narrator erreicht? | nur für zwei der vier; Haltung steht in der Zeile „toward Alaric“ | [C][S] Exp. 01 |
| Ist es ein Einzelbefund? | nein: 1 Buchung in 447 persönlichen Extraktionen | [D] Exp. 02 |

**Einordnung:** Proximal ein Extraktionsbefund, der aus dem **Promptdesign** folgt (eine Zeile, kein Hinweis, Ereigniskriterium, Modell wählt „minimal“). Verstärkt durch **Auswahl** (zwei Karten, Kampfbericht, leere Haltung als Text). Dahinter liegt eine **grundsätzliche Grenze der Architektur**: Haltung ist als Kampfzahl modelliert und deshalb bewusst ungepflegt. Die Speicherung selbst ist nicht defekt. Eine reine Promptkorrektur würde die Zahl häufiger bewegen und damit Kampfseiten verschieben; sie ist daher allein nicht empfehlenswert (§7.2).

### 4.4 Fehlende Informationen am Ende von User21 (was im Zustand stand, aber nicht ankam)

| Information | im Zustand | auf einer Karte |
|---|---|---|
| Brennas anfänglicher Zweifel (Begegnungserinnerung) | ja | nein (verdrängt) |
| Brennas Wachordnung auf der Straße | ja (Wichtigkeit 6) | nein |
| Dorans Verbrennung, Tams Biss | ja (freie Fakten) | nein |
| Dorans Anteil 0 cp (R2-01) | ja (Ansprüche) | nur indirekt im Abrechnungsabschnitt |
| Gemeinsam überstandene drei Kämpfe, Boss | ja | nur als technischer Kampfbericht |
| Haltung, Anker der Begleiter | nein | – |
| Absicht „We come through Glassmere most weeks“ | nein (nicht extrahiert) | – |

### 4.5 Nachtrag: User21-Fortsetzung M49–M78 (während dieser Untersuchung archiviert)

Die Fortsetzung kam mit `c9b15e0f` auf `main` ([GPT-Review R2-05–R2-08](../testrun_10b/user-20261130-143042-276/fortsetzung_2/REVIEW_2.md), [Feedback](../testrun_10b/user-20261130-143042-276/fortsetzung_2/originals/feedback.txt)); sie ist nicht Teil des Korpus von Exp. 02, wurde aber gezielt nachgeprüft [D]:

- **Spieler:** „Beim clerk war nur Tag 1, wo er mich das erste Mal gesehen hat, gespeichert, nicht die Quest, die ich mit der Party abgegeben habe.“ (GPT R2-07)
- **Bestätigt:** Der Schreiber hat Wissen über beide Abgaben (`knowledge.gained … completed … witnessed`, M44 und M77), aber die einzige gemeinsame Erinnerung mit Alaric bleibt die Erstsichtung (Wichtigkeit 4). Die Abgabe-Episoden sind reine PC-Episoden (`who`/`witnesses` = `pc`). Panel und Karte zeigen daher keinen gemeinsamen Vorgang.
- **Weiter bestätigt:** 13 weitere Extraktionen, 0 Haltungsbuchungen; drei neue Erinnerungen außerhalb von Episoden, alle Engine-Kampfberichte. E3 wirkt beim Schreiber (zwei `manner`-Anker in späteren Spannen).
- **Einordnung:** R2-07 ist genau der Fall, den die gemeinsame Geschichte (§7.4, C4) aus gebuchten Tatsachen lösen soll – hier aus bezeugten Vertragsabschlüssen am Schalter. GPT empfiehlt einen minimalen Schalter-Eintrag im .277-Zusammenhang und verweist die größere Architektur an Forschung C. Dieser Bericht schlägt dafür **keinen konkurrierenden Patch** vor: Wird R2-07 in .277 minimal gelöst, baut Stufe 0 darauf auf; andernfalls deckt NPC-14 den Fall mit ab (Abnahmefall K-07 in §15.4).

---

## 5. Übertragbare externe Konzepte

Die [Langfassung](AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/EXTERNE_RECHERCHE.md) (≈ 11 000 Wörter, 28-Zeilen-Synthese) kennzeichnet jede Angabe als **[abgerufen]** (Quelle selbst geöffnet, ≈ 50 URLs), **[Suche]** (nur über Suchtreffer/Sekundärberichte) oder **[Gedächtnis, unverifiziert]**. Hier nur die belastbaren Kernaussagen und ihre Bewertung für Avereth. Drei Angaben wurden zusätzlich gegen die Originale geprüft (Hinweis am Ende von §5).

### 5.1 Belegte Spielmechaniken [X]

| System | Belegt (Quelle) | Übertragbares Prinzip [E] | Nicht übertragen |
|---|---|---|---|
| **Wildermyth** | drei Beziehungsarten (Freundschaft, Liebe, Rivalität) mit fünf Stufen, Punkte aus gemeinsamen Kämpfen, Jobs und Ereignissen, Anzeige nur als Symbol; elf Persönlichkeitswerte, ein Wert „ruft“ in Gruppenszenen den passenden Sprecher auf; Entwickler nennen „characters acting out of character“ als Hauptrisiko (Wiki [abgerufen], GDC-Abstract) | Art der Beziehung zeigen, nicht ihre Stärke; Rivalität ist gleichwertiger Inhalt; Persönlichkeit zeigt sich darin, *wer* reagiert | interne Punkteschwellen, zufällige Romanzen |
| **RimWorld** | Meinung −100…100 aus dauerhaften Modifikatoren und **befristeten sozialen Erinnerungen** (Beleidigung −15, Rettung +15 für 30 Tage), Stapelgrenzen mit abnehmendem Ertrag (Wiki [abgerufen]) | Haltung als abgeleitete Sicht über datierte Ereignisse mit Ursache; Wiederholung gleicher Ursache bringt nichts | sichtbare Zahlen, Dauersimulation |
| **Dwarf Fortress** | getrennte Beziehungsgrößen (Liebe/Hass, Vertrauen, Furcht, Respekt, Loyalität); 8+8 Erinnerungsplätze mit Kategorie-Entdoppelung; Groll wird nie vergessen; Persönlichkeitsänderung nur aus wenigen starken Erlebnissen, mit Ursache und Jahr angezeigt (Wiki [abgerufen]) | begrenzte Plätze je Figur; Wendepunkte statt Dauerdrift; Kernverletzungen verblassen nicht | 50 Facetten, Offscreen-Simulation |
| **Versu** (Evans/Short 2014) | Beziehungsbewertungen nach Dimensionen; Emotionen zeigen **gegen wen** und **wegen welchen Ereignisses** (Volltext [abgerufen]) | jede Haltungsnotiz trägt Ziel und Ursache; Individualität über kurze Oberflächenmerkmale | Agenten-Nutzenrechnung je Zug |
| **Comme il Faut / Prom Week** | gerichtete, asymmetrische Netzwerke; Ereignisdatenbank mit Labels; Sätze verweisen auf vergangene Taten im Zeitfenster (Volltext [abgerufen]) | Ereignisbezug in einem Satz („…after you left Tam behind“); NPC-Sicht auf Alaric modellieren, nicht umgekehrt | Tausende Regeln |
| **Nemesis** (Shadow of Mordor) | wenige „Peak Anchors“ (vom Gegner getötet werden), sichtbare Narben, Wiederkehr der Überlebenden; Fraktions-/Moralbalken wurden als Ballast gestrichen (DICE-Bericht [abgerufen]) | ein herausragender gemeinsamer Moment trägt die Wiederbegegnung; Komplexität zurückschneiden | Hierarchie-Simulation; patentierte Kombination nicht nachbauen |
| **Ruskin/Valve, Storylets** | Regeldatenbank: spezifischste passende Regel gewinnt, generische als Rückfall; Gedächtnis-Writebacks mit Ablauf gegen Wiederholung (GDC-Folien [abgerufen]); Storylets als ortsgebundene Module mit Vorbedingungen (Kreminski 2018 [abgerufen]) | höchstens ein Anlass, spezifischster gewinnt; „schon angesprochen“ mit Ablauf sperrt Wiederholung | großer Autorenkorpus |
| **BG3 Approval** | −100…100, nur anwesende Begleiter reagieren, Warnungen bei −20/−40, Austritt bei −50 mit Ausrüstung (Wiki [abgerufen]) | Zeugenschaft als Bedingung (in Avereth vorhanden); erzählte Warnstufen vor einem Bruch | Popups, Zahlen |
| **Dragon Age** | DA:O: Geschenke schwächen das System, generische Geschenke heben nur Werte (GNR-Analyse [abgerufen]); DA2: Freundschaft und Rivalität beide belohnt, trotzdem als „aufzufüllender Balken“ gelesen (Zitate [Suche]); Clough: „Kindness Coins“ machen NPCs zu Automaten (GDC-Bericht [abgerufen]) | keine Währung für Zuneigung; Respekt ≠ Zuneigung ≠ Romantik | jede sichtbare Leiste |
| **Mass Effect 2** | Bindung über persönliche Loyalitätsmission mit später Konsequenz ([Suche]) | Bindung über das eigene Anliegen der Figur | Missionsstruktur |
| **Disco Elysium** (Kim) | kein Charakterbogen; knappe, konsistente Reaktionen wirken als moralischer Anker und Feedback (Wikipedia mit Fachliteratur [abgerufen]) | wenige erkennbare Anker, kurze Einwürfe, Persönliches nur bei Anlass | handgeschriebenes Textvolumen |
| **Darkest Dungeon** | Eigenwille unter Stress mit Ankündigung; geplante Opazität wurde für sichtbare Zahlen aufgegeben (Postmortem [abgerufen]) | jede Figur bricht auf *ihre* Weise; Eigenwille wird angekündigt | Stressleiste |
| **Mount & Blade** | Beschwerden der Gefährten werden mit Wein weggekauft oder weggemoddet ([Suche], anekdotisch) | Einwände brauchen Inhalt und Handlungsausweg, keine Ressource | – |

### 5.2 Wissenschaftliche Ergebnisse [X]

| Arbeit | Ergebnis | Bedeutung für Avereth |
|---|---|---|
| Generative Agents (Park et al. 2023, Volltext) | Abruf = Aktualität (0,995/Spielstunde seit letztem Abruf) + Wichtigkeit + Relevanz; Ablation: volle Architektur > ohne Reflexion > ohne Planung; dokumentierte Fehler: unvollständiger Abruf, Ausschmückung, **zu formell und zu kooperativ**; zwei Spieltage mit 25 Agenten kosteten „thousands of dollars“ | Score-Logik ohne Embeddings übertragbar; Autonomiekosten und Gefälligkeitsdrift bestätigen ENT-08 |
| LoCoMo (Maharana et al. 2024, Volltext) | Abruf atomarer Aussagen (Top-5) besser als Sitzungszusammenfassungen; mehr Treffer verschlechtern; lange Kontexte erhöhen Halluzinationen; Sprecherzuordnung und Zeit sind Schwachstellen | gebuchte Einzelerinnerungen mit Sprecher/Zeit beibehalten; Bogen-Zusammenfassung (NPC-10) nicht vorziehen; Karte klein halten |
| Lost in the Middle (Liu et al. 2023, Volltext) | U-förmige Nutzung: Information in der Mitte schlechter als am Rand | NPC-Karten nahe der Generierungsanweisung; Begleiterzeilen kurz |
| Persona-/Instruktionsdrift (Li et al. 2024), PersonaGym, SimulateBench (Abstracts) | Drift innerhalb weniger Runden; Modellgröße allein verbessert Persona-Treue nicht verlässlich | Anker kurz und jeden Zug wiederholen statt einmalig lang |
| Sykophanz (Sharma et al. 2023, Abstract) | Präferenztraining belohnt Zustimmung | NPC-Eigeninteressen und Ablehnung strukturell stützen; Haltungsnotizen nur aus eigenem Verhalten der Figur (gegen „alle mögen Alaric“) |
| Vaudeville-Spielerfeedback (Cox/Ooi 2023, Volltext) | Kritik: erfundene Orte/Figuren, kein Gedächtnis zwischen Gesprächen, „Gaslighting“, zu viel Zustimmung, Weitschweifigkeit; Leitlinien: unveränderliche Kernfakten, frühere Gespräche anerkennen | entspricht Avereths Engine-Autorität und E2; bestätigt Wert der gemeinsamen Geschichte |
| Dejaboom (Peng et al. 2024, Volltext) | 40 % frustriert von Latenz; NPCs teils zu freigiebig | keine zusätzlichen seriellen Modellaufrufe |
| Talk of the Town (Ryan et al. 2015, Volltext), Gossamer (Kreminski 2023, Volltext) | Wissen mit Quelle, Ort, Zeit, Stärke; Lügen getrennt von Wahrheit; Verfall mit Aussortieren | in Avereths Wissensmodell bereits angelegt (knows/believes, Quelle, Wahrheit) |
| Uchino et al. 2014 (Volltext) | positive und negative Beziehungsanteile sind keine Gegenpole derselben Skala; Ambivalenz ist häufig | Facetten nebeneinander, keine Summe (H-B) |

### 5.3 Negative Erfahrungen (konsolidiert)

1. Autonome generative Simulation ist teuer, langsam und erzeugt gefällige, blasse Figuren.
2. Spieler kritisieren LLM-NPCs wiederholt für Erfindungen, Vergessen, Wiederholung, Weitschweifigkeit und zu viel Zustimmung.
3. Mehr Kontext und Zusammenfassungen verschlechtern den Abruf.
4. Sichtbare oder kaufbare Beziehungswerte werden ausgenutzt; völlig verborgene Zustände sind unlesbar. Lesbar wird Verborgenes nur durch knappe, begründete Reaktionen.
5. Soziale Systeme leiden unter Feature-Creep (Nemesis-Balken, CK3-Modifikatoren, Façade: 27 Beats in drei Jahren).

### 5.4 Abgleich mit Avereth [E]

| Prinzip | In Avereth | Folge für diesen Bericht |
|---|---|---|
| Haltung aus datierten Ereignissen mit Ursache | Zahl mit `why`, aber Kampfhebel | H-B (§7.2) |
| Mehrere kategoriale Dimensionen, Ambivalenz | fehlt | Facettenliste (§7.2, §7.8) |
| Wenige herausragende Momente tragen die Wiederbegegnung | „last meaningful“, aber von Kampfberichten verdrängt | P-B, Wendepunkte (§6.2) |
| Spezifischster Anlass gewinnt, einmal je Spanne | WELT-06 beschlossen | gemeinsamer Hinweisplatz (§8) |
| Bindung über persönliches Anliegen | `agenda` kaum genutzt | C11 (§9) |
| Zeugenschaft als Bedingung | vorhanden (`witnessEvents`, Erinnerungszeugen) | beibehalten |
| Unveränderliche Kernfakten, Wahrheit getrennt vom Glauben | vorhanden (Engine-Autorität, Wissensebene) | beibehalten |
| Ablehnung strukturell stützen | verbindliche Entscheidungen bereits in eigenen Aufrufen (Einladung, Taktik) | C12 gibt diesen Aufrufen Beziehungskontext; keine weitere Engine-Steuerung der Prosa |
| Sprecherwahl („Casting“) in Gruppen | fehlt | optional später; nicht Stufe 0, weil es Narratorfreiheit einschränkt |
| Verdichtung nur an Rast-/Kapitelgrenzen | NPC-10 zurückgestellt | bleibt zurückgestellt |

**Nicht übernommen** (trotz Bekanntheit): Approval-/Opinion-Zahlen, Stressleisten, Geschenkwährungen, Kompatibilitätswerte, Tagespläne und Dauersimulation, selbstverwaltetes LLM-Gedächtnis (MemGPT), Reflexionsschleifen je NPC.

**Stichprobe gegen Originale (30.11.2026, getrennter Abruf):** Lost in the Middle: 75,8 % (Position 0) und 53,8 % (Position 10 von 20) gegenüber 56,1 % ohne Dokumente bestätigt; „Mitte“ meint eine Position, nicht die ganze Mitte. LoCoMo: adversariales F1 2,1 bei GPT-3.5-turbo-16K wörtlich bestätigt; die RAG-Werte 41,4/38,8/32,5 nur über eine maschinelle Tabellenextraktion bestätigt, nicht wörtlich. Wildermyth: Schwellen 20/60/120/200/300, Punkte aus gemeinsamen Kämpfen, Jobs und Ereignissen sowie Symbolanzeige wörtlich bestätigt (Wiki-Revision März 2025).

---

## 6. Persönlichkeit und individuelle Figuren

### 6.1 Ausgangslage

Persönlichkeit entsteht heute an drei Stellen: (1) im Chatverlauf, solange er sichtbar ist; (2) als E3-Anker; (3) unbeabsichtigt als Text in Begegnungserinnerungen und freien Fakten („Brenna doubts whether the new mage is worth the extra share“, „fee_stance: no silver up front demanded“). Nur (2) ist für die Karte vorgesehen und selten belegt; (3) ist reichhaltiger, aber nicht als Persönlichkeit ausgewiesen und wird von Kampfberichten verdrängt. Berufsidentität ist instabil, weil `occupation` einen einzigen Wert hält und auch Erfahrungen aufnimmt (S7).

### 6.2 Alternativen

| | Ansatz | Was sich ändert | Nutzen | Risiko | Kosten | Bewertung |
|---|---|---|---|---|---|---|
| P-A | E3 unverändert, Hinweis analog V-1 auch auf Begleiter/Party betonen | Extractorhinweis | mehr Anker bei Wiederkehr | Stimmungen als Anker (Guard fängt ab) | +≈20 Extractor-Tokens | sinnvoll, klein |
| P-B | **Kartenauswahl statt neuer Daten:** persönlicher Moment (erzählte Erinnerung, z. B. die Begegnung) vor Kampfbericht; Kampfberichte in die gemeinsame Geschichte (§7.4) | Auswahl in `npcCard` | vorhandene Charakterzeichnung kommt an; D2/D3 bleiben unberührt | gering | ±0 Tokens | **empfohlen (Stufe 0)** |
| P-C | vorläufiger „erster Eindruck“ aus den eigenen Worten der Begegnung, ausdrücklich vorläufig, durch späteren Anker ersetzt | neue Kartenzeile, Regelausnahme zu D3 | sofortige Unterscheidbarkeit | Festschreiben einer Einzelreaktion – genau das, was D3 verhindern sollte | +≈15 Tokens je Karte | nur als Nutzeralternative; P-B erreicht viel davon ohne D3-Änderung |
| P-D | Engine würfelt beim ersten Auftritt ein Persönlichkeitssaatgut (Temperament, Werte, Interessen) | neue erzeugte Daten | jede Figur sofort verschieden | widerspricht „Blank space stays blank“ und D2; Widerspruch zu gezeigtem Verhalten; Zufallsfiguren | +Tokens, Datenpflege | **nicht empfohlen** |
| P-E | ereignisbasierte Entwicklung: Wendepunkte (Wichtigkeit ≥ 8) mit kurzer Folge („since the Queen fight, Tam flinches at clicking sounds“) als Erinnerung; Anker ändern nur mit D13 | Extractor + Kartenregel | glaubwürdige Veränderung ohne Persönlichkeitswechsel | zu viele „Wendepunkte“ | gering | **empfohlen mit Stufe 1** |
| P-F | situative Auswahl: Anker nur für sprechende/handelnde Personen voll, für übrige Begleiter in Kurzzeile | Auswahl | Budget | – | – | Teil von Stufe 0 |
| P-G | Interessen automatisch aus wiederholten Gesprächsthemen ableiten | Heuristik | – | Wortlisten, Fehlschlüsse | – | **nicht empfohlen** |

**Berufsidentität [E]:** `occupation` nimmt nur eine Rollenbezeichnung auf (kurz, Nomen-Phrase); längere oder situative Texte („caught under a mineral slime before“, „reads a temple warden's ledger and weighs …“) werden als gewöhnlicher Fakt mit eigenem Prädikat (z. B. `experience`, `doing`) gespeichert. Die Erstrolle bleibt erhalten, bis die Erzählung einen echten Berufswechsel zeigt. Das ist eine Speicherregel ohne Modellaufruf (Stufe 0, NPC-11-Rest).

### 6.3 Gegen zu starke Festschreibung

1. **Gewohnheit, nicht Moment:** Anker nur mit Gewohnheitsbeleg (besteht: `anchor_mood`, D2).
2. **Spätere Begegnung:** besteht (D3); P-B macht die erste Begegnung trotzdem sichtbar – als Erinnerung, nicht als Eigenschaft.
3. **Höchstens eine Änderung je Merkmal und Spanne:** besteht (D13).
4. **Wendepunkte statt Überschreiben:** Eine einschneidende Erfahrung wird als Erinnerung mit Folge geführt; die alte Eigenschaft bleibt Historie (`setFactEvents`).
5. **Verblassen:** Kleine Reaktionen werden nie Eigenschaft; sie bleiben Episode (Wichtigkeit 2–3) und erreichen den Narrator nur über den Verlauf.

### 6.4 Unterschiedliche Tiefe nach Figurentyp [E]

| Stufe | Typische Figuren | Gespeichert | Auf der Karte | Kosten |
|---|---|---|---|---|
| Hintergrund | Passanten, Gruppen | nichts Dauerhaftes (R3) | – | 0 |
| Kontakt | einmaliger Händler, Wache | Identität, Rolle, Wissen | Rosterzeile / Karte nur im Gespräch | wie heute |
| Bekannte | Schreiber, Wirt, Lehrer, wiederkehrender Händler | + Anker, Absprachen, persönliche Momente | Kompaktkarte bei Gespräch; Ankunftskarte | wie heute |
| Wichtige | Personen mit Partygeschichte, Rettung, offener Absprache, Haltungsnotiz, Pin | + gemeinsame Geschichte, Haltungsnotizen, Absichten | Kompaktkarte + Geschichte; KNOWN PEOPLE | +30–60 Tokens je Karte |
| Begleiter | aktuelle Partymitglieder | + Anliegen, Meinung zur Gruppe | Begleiterzeile für jeden (≈25–35 Tokens) | +≈80–100 bei vier |
| Gegner | Banditen, Rivalen | Identität, Wissen, ggf. Groll | Kampfkarte; außerhalb wie Bekannte | wie heute |

Die Stufe wird **abgeleitet** (Salienz, §7.6), nie vom Narrator gesetzt. Berufsbezogene Anlässe (Lehrer bietet Lernen an, Händler erwähnt Ware) bleiben Narratorfreiheit innerhalb vorhandener Mechanik; sie erfinden keine Waren, Preise oder Lehrangebote (Forschung D N11, Handelskanon).

---

## 7. Beziehungen und langfristige Kontinuität

### 7.1 Anforderungen

Keine Punkteskala, kein Loyalitätsbalken, kein Pflichtminispiel (ENT-09); NPC-Autonomie; Wissen nur aus Wahrnehmung; Geheimnisse nie im Spieler-HUD; Spielerhoheit über Alarics Gefühle; Revisionssicherheit; keine zweite Zustandsbank (ENT-08); keine zusätzlichen Modellaufrufe ohne belegten Nutzen.

### 7.2 Repräsentation von Haltung – Alternativen

| | Ansatz | Beschreibung | Vorteile | Nachteile | Bewertung |
|---|---|---|---|---|---|
| H-A | Zahl häufiger buchen | nur Extractorhinweis für `attitude` | kleinste Änderung | verschiebt Kampfseiten (+20 Verbündeter, −20 Gewalt); keine Ambivalenz; Zahl suggeriert Präzision | **nicht empfohlen allein** |
| H-B | **Belegte qualitative Haltungsnotizen, entkoppelt** | Extractor meldet bei gezeigter Veränderung eine kurze Notiz mit Facette aus geschlossener Liste und Ursache in Worten oder Verhalten der Figur; gespeichert als Erinnerung der Figur mit Haltungskennzeichen (vorhandener Erinnerungsspeicher); Karte zeigt die jüngsten ein bis zwei; Kampfzahl bleibt unberührt | keine Zahl, Ambivalenz möglich, verblasst mit Aktualität, revisionssicher, keine neue Bank | neues optionales Feld; Extractordisziplin; Facettenliste pflegen | **empfohlen (Stufe 1)** |
| H-C | mehrdimensionale Zahlen (Vertrauen, Respekt, Zuneigung) | Pillars-/CK3-artige Werte | feine Steuerung | Punktesystem durch die Hintertür (ENT-09), Kalibrierung, Zahlen im Prompt verleiten zu mechanischem Spiel | **nicht empfohlen** |
| H-D | verdichteter Beziehungsbogen per Modellaufruf (NPC-10) | Zusammenfassung an Szenenbrüchen | reiche Sprache | +1 Aufruf, Drift, Halluzination, Revision nötig | zurückgestellt; H-B + §7.4 zuerst messen |

**Vorgeschlagene Facetten für H-B (geschlossene Liste) [E]:** `trust`/`distrust`, `respect`/`contempt`, `gratitude`/`resentment`, `warmth`/`coolness`, `attraction`, `rivalry`, `fear`, `obligation`. Mehrere Facetten dürfen gleichzeitig bestehen. Die Karte formuliert sie als Satz der Figur („respects his nerve since Glimmerdeep; still thinks he talks too little“), nie als Zahl.

**Kampfzahl:** Die bestehende Haltungszahl bleibt die mechanische Feindseligkeits-/Verbündetengröße und wird weiter nur durch gewaltrelevante Vorgänge (Angriff, Drohung, Verrat, Bündnis) bewegt. Eine Haltungsnotiz verändert sie nie. Damit bleibt `sideOf`/`opensViolence` unverändert und die Abnahme einfach (H-02 in §15).

### 7.3 Welche Ereignisse sind beziehungsrelevant?

| Ereignis | Heute belegt durch | Vorschlag |
|---|---|---|
| Absprache gehalten/gebrochen | Thread `resolved`/Erzählung | Haltungsnotiz bei gezeigter Reaktion; Geschichte „kept his word on …“ |
| Faire/unfaire Teilung | `party.claim`, Abrechnung | Geschichte nennt Anteil und Zahlung; Reaktion bleibt Figur (Doran 0 cp wäre ein echter Anlass) |
| Rettung, Schutz, Im-Stich-Lassen | Kampf-Log, Erzählung | Wendepunkt-Erinnerung (≥ 8) + ggf. Notiz `gratitude`/`resentment` |
| Gemeinsamer Sieg, Niederlage, Verletzung | `fightMemory`, Fakten | **Aggregat** in der Geschichte („3 fights, boss down, all lived; Tam bitten“) statt Einzelbericht |
| Lob, Kränkung, Spott mit Gewicht | Erzählung | Notiz nur bei dauerhafter Wirkung |
| Hilfe bei eigenem Anliegen | `agenda` + Erzählung | Notiz `gratitude`; Anliegen endet (`agenda none`) |
| Täuschung entdeckt | `believe` → Wissen falsch | Notiz `distrust`; Wissensebene zeigt Irrtum |
| Meinungsverschiedenheit, wer recht hatte | Erzählung | Notiz `respect`/`resentment` nur bei gezeigter Folge |
| Geschenk, Gastfreundschaft | `coin.gift`, Erzählung | Erinnerung; Notiz nur bei gezeigter Bindung |
| Zuneigung, Anziehung | Erzählung (Verhalten der Figur) | Notiz `attraction`/`warmth` nur aus eigenem Verhalten der Figur (§7.11) |
| Schaden an Angehörigen/Fraktion | Fakten `relationship`, Tod | Notiz `resentment`/`fear`; ggf. Kampfzahl bei Feindseligkeit |
| Gemeinsame Zeit, Reise | Party, Reiseereignisse | nur Geschichte („travelled together 2 days“), keine Notiz |

### 7.4 Gemeinsame Geschichte als deterministische Kartenzeile (Prototyp, Exp. 03)

Aus gebuchten Tatsachen, ohne Modellaufruf und ohne Gefühlsbehauptung, für Personen mit gemeinsamer Partyzeit, Kampf, Auftrag oder bedeutsamer Erinnerung:

```
• Brenna [npc.brenna] — person, adventurer; woman with a whetstone and a hand-axe, looks people over without hurry; SHORT
  toward Alaric: has seen him, does NOT know his name
  shared with Alaric: met D1, 09:18 at Adventurers' Guild hall; former party member; 3 fights side by side (Glimmerdeep Grotto, boss down, all lived); contract turned in together, share paid: 13 cp
  last personal: [Day 1, 10:48] Brenna set the watch order on the road: anything the stranger hears before she calls it, he calls out; she took point.
• Sera [npc.sera] — rogue; met D1, 09:18 at Adventurers' Guild hall; former party member; 3 fights side by side (…); last personal: …
```

Doran erhielte „share paid: 0 cp (others were paid)“ – auf .276 eine Folge von R2-01, nach .277 „10 cp“. Gerade solche Tatsachen erlauben dem Narrator eine glaubwürdige, individuelle Reaktion, ohne dass die Engine ein Gefühl festlegt. **Kosten (User21, gemessen mit `estimateTokens`):** Kompaktkarten etwa gleich groß wie heute (Wegfall „no established attitude“ und Monster-Todeszeilen gleicht die Geschichtszeile aus); zusätzliche Begleiterzeilen für Sera und Tam +79 (Zug 17) bzw. +94 Tokens (Zug 19). **Grenze:** Der Prototyp kann nur zeigen, was gespeichert ist; für Sera und Tam gibt es keinen individuellen Moment außer der Gruppenvorstellung.

### 7.5 Was bleibt, was verblasst (NPC-12, zweiter Teil)

| Dauerhaft | Verblasst |
|---|---|
| Identität, Name, Rolle, Anker | Episoden, Routinegespräche (bleiben im Log, nicht auf der Karte) |
| Wendepunkte (≥ 8), offene und jüngst erledigte Absprachen | einzelne Kampfberichte (nur noch als Aggregat in der Geschichte) |
| jüngste ein bis zwei Haltungsnotizen je Facette | ältere Notizen derselben Facette (Historie, Abruf über `relevant`) |
| ausgesprochene Absichten bis Ablauf | abgelaufene Absichten (Historie) |

Verblassen heißt **Auswahl**, nie Löschung: Alles bleibt im Event-Log, Revision und Abruf bleiben möglich.

### 7.6 Salienz und Markierung (E4, NPC-04/05)

Abgeleitete Wichtigkeit aus vorhandenen Daten [E]: Partygeschichte (stark), Wendepunkt oder Haltungsnotiz, offene Absprache, Name bekannt, ≥ 2 Begegnungsspannen, bedeutsame gemeinsame Erinnerung, häufig besuchter Arbeitsort. Wirkung nur auf Kartenpriorität, Geschichte, KNOWN PEOPLE und Ankunftskarten – **nie** auf Zuneigung, Anwesenheit oder Wiederkehrhäufigkeit. Gleichstand nicht mehr alphabetisch, sondern nach Salienz, dann jüngster eigener (nicht Kampf-)Moment.

`#npc pin <Name>` (NPC-05) wäre ein deterministischer Zusatz: hebt nur die Kontextpriorität (wie eine hohe Salienz), ändert nichts an der Figur, ist für den Spieler sichtbar und aufhebbar. Die Daten zeigen, dass automatische Salienz die meisten Fälle abdeckt; der Pin bleibt eine kleine optionale Bequemlichkeit (C7).

### 7.7 Wann eine veränderte Haltung gebucht wird [E]

Eine Haltungsnotiz entsteht nur, wenn **(a)** die Antwort die Veränderung an Worten oder Verhalten der Figur zeigt, **(b)** eine Ursache aus der Szene benannt ist, **(c)** sie über den Moment hinaus erwartbar ist (dieselbe Gewohnheitslogik wie D2), **(d)** die Figur die Ursache wahrgenommen hat. Ausgeschlossen: Höflichkeit, situative Stimmung, Behauptungen des Spielers über die Figur, Alarics eigene Gefühle, reine Anwesenheit. Höchstens eine Notiz je Figur und Antwort. Revision entfernt sie mit ihrer Quelle.

### 7.8 Widersprüchliche Gefühle, Missverständnisse, Konflikte, Versöhnung

- **Ambivalenz:** Facetten bestehen nebeneinander („respects his fire; resents being outranked by a newcomer“). Die Karte zeigt die jüngsten unterschiedlichen Facetten, keine Summe.
- **Missverständnisse:** vorhandene Wissensebene (`believes … actually FALSE`) trägt den Irrtum; eine Notiz kann auf einem falschen Glauben beruhen und bleibt bestehen, bis die Erzählung die Aufklärung zeigt.
- **Konflikt und Enttäuschung:** Notiz mit Ursache; keine automatische Abkühlung über Zeit. Zeit wirkt nur über die Formulierung („three weeks ago“), nicht als Zerfall eines Werts.
- **Versöhnung:** eine neue Notiz, die die alte Ursache nennt; die alte bleibt Historie.

### 7.9 Spieler markiert oder korrigiert (NPC-05, NPC-08)

| | Möglichkeit | Bewertung |
|---|---|---|
| K-A | nur Swipe/Edit der Antwort (heute) | korrekt für frische Fehler; spät entdeckte Fehlbuchungen bleiben |
| K-B | protokollierter Einspruch: eine im `#npc`-Panel sichtbare gemeinsame Erinnerung oder offene Absprache als „bestritten“ markieren; der Narrator erhält sie nicht mehr; Historie bleibt; nur Spielerwissen, nie Geheimnisse oder Haltungsnotizen | **empfohlen für später** |
| K-C | freies Bearbeiten von NPC-Wissen/Haltung | widerspricht Autonomie und Wissensgrenzen; **nicht empfohlen** |

### 7.10 Geheime Informationen

Haltungsnotizen, Anker, Agenda und Geheimnisse bleiben Narratorwissen. Der Spieler sieht im `#npc`-Panel weiterhin nur, was Alaric weiß, gemeinsame Momente und offene Absprachen (UI-I3/F9). Die gemeinsame Geschichte besteht aus Tatsachen, die Alaric miterlebt hat; sie dürfte daher im Panel erscheinen (Entscheidung C4).

### 7.11 Zuneigung und Romantik (NPC-12, erster Teil)

Flirt erzeugt weiterhin keine automatische Zuneigung (ENT-09, Kanon §3). Unter H-B wäre `attraction`/`warmth` eine gewöhnliche Facette, nur aus dem eigenen Verhalten der Figur, mit voller Freiheit zu Ablehnung und Abkühlung. Keine Romanzenpfade, Stufen oder Pflichtszenen. Die Reichweite expliziter Inhalte ist keine Engine-Frage und bleibt bei Host/Preset.

---

## 8. Eigeninitiative und lebendige NPCs

### 8.1 Vergleich der Ansätze

| | Ansatz | Kosten | Plausibilität | Persistenz | Wiederholungsrisiko | Risiken | Bewertung |
|---|---|---|---|---|---|---|---|
| I-1 | rein situativ (heute) | 0 | gut im Moment | keine | gering | Vertrag bremst bewusst („Do not bring them back merely because they are on record“) | bleibt Grundlage |
| I-2 | optionaler Hinweis aus vorhandenen Erinnerungen/Threads (höchstens einer je Zug, einmal je Spanne und Person) | +20–40 Tokens nur wenn vorhanden; 0 Aufrufe | gut, wenn Anlass belegt | über Events | gering mit Sperre | erzwungene Wiederkehr, wenn als Pflicht gelesen | **empfohlen (Stufe 2)**, gemeinsamer Platz mit WELT-06 |
| I-3 | abgeleitete Entwicklung bei Wiederbegegnung (verstrichene Zeit + offene Sache → „may have news“) | +≈20 Tokens | gut | über Events | gering | Erfindung neuer Tatsachen; Alter beweist nichts (U9) | **empfohlen nach WELT-22** |
| I-4 | kleine gebuchte Absicht (ausgesprochener Aufenthalt/Plan mit Ort und Zeitfenster) | +≈60 Extractor-Tokens; 0 Aufrufe | sehr gut (eigene Worte der Figur) | Event mit Ablauf | gering | Absicht als Anwesenheitsautomatik missverstehen | **empfohlen (Stufe 2)** |
| I-5 | autonome Simulation (Agenten, Uhren, Tagespläne) | +N Aufrufe oder Tick-Logik | potenziell hoch | hoch | hoch | Kosten, Drift, zweite Bank, Integrität (ENT-08, ENT-56, U10) | **nicht empfohlen** |

### 8.2 Befunde aus Exp. 05 [S]

Deterministische Muster: P1 offene Absprache anwesend, P2 Wiedersehen nach gemeinsamer Unternehmung (≥ 6 h), P3 eingetretene Warnung, P4 frühere Dankbarkeit, P5 eigenes Anliegen. Höchstens ein Hinweis je Zug, Sperre je Person, Muster und Anwesenheitsspanne.

| Lauf | Züge | Züge mit Hinweis | Kandidaten ohne Sperre | Beispiele |
|---|---:|---:|---:|---|
| User21 | 17 | 1 | 1 | Schreiber hatte vor Glimmerdeep gewarnt; Alaric kehrt erfolgreich zurück |
| User18/.266 | 34 | 0 | 0 | Treffabsicht „Two Stools by evening“ war nicht gebucht |
| User15 | 45 | 2 | 4 | Schreiber nach 13 h und 19 h |
| User12/.211 | 65 | 3 | 8 | Schreiber nach 28–48 h |
| NPC-Pilot 01 | 65 | 5 | 10 | Wat Dodds offene Mitfahrt; Rat zu Harl |
| OpenRouter Halloran | 37 | 8 | 19 | Brigids Schuld bei Wren; Tomens Absprache; Wiedersehen Dann |
| OpenRouter Alderwatch | 34 | 0 | 0 | – |

**Ergebnis:** Ein Hinweisgenerator wäre billig und selten, die Sperre verhindert Wiederholung. Der Engpass ist die Datengrundlage: wenige Wiederbegegnungen, kaum `agenda`, verlorene Treffabsichten. Deshalb zuerst I-4 und die Wiederkehrpräferenz aus Forschung B (U4), dann I-2. Mustergüte: P1 und P2 plausibel; P3 erfasste auch bloße Ratschläge (Wortliste zu grob) – in einem Fachplan nur mit gebuchtem Bezug (Ort der Warnung tatsächlich besucht).

### 8.3 Die Beispiele des Auftrags

| Beispiel | Weg ohne Agenten |
|---|---|
| Bekannter Abenteurer schlägt später gemeinsame Unternehmung vor | I-4 („we come through Glassmere most weeks“) + U4-Wiederkehr am passenden Ort + I-2-Hinweis „former companion, 3 fights together“; der Vorschlag selbst ist Erzählung, die Annahme Spielerentscheidung |
| Lehrer erinnert Interesse und bietet Lernen an | Interesse Alarics nur, wenn Alaric es gesagt hat (Wissensgrenze); Lehrer-`agenda`/Anker; Angebot nur innerhalb vorhandener Lernmechanik (Forschung E/D N11) |
| Händler weist auf Lieferung hin | U8-Kalender (später) oder gebuchtes Ereignis; keine erfundenen Waren/Preise |
| Gerettete Person bietet Hilfe an | Wendepunkt-Erinnerung + Notiz `gratitude` → I-2; Hilfe freiwillig, ohne Belohnungssystem (D N11) |
| Begleiter äußert eigene Bedürfnisse oder widerspricht | Begleiteranliegen (`agenda`), Notizen; Widerspruch ist Erzählung, Kampfabsprachen bleiben individuell (§9) |
| Früherer Rivale hat sich weiterentwickelt | I-3 nach WELT-22: plausibler Entwicklungsanlass aus Thread + Zeit, neue Tatsachen erst durch erzählten Vorgang; Rang/Stärke nur mit Engine (Forschung E) |

---

## 9. Begleiter und Party als langfristige soziale Struktur

### 9.1 Mechanische Funktion (vorhanden) und soziale Tiefe (fehlt)

| Bereich | Vorhanden | Fehlt |
|---|---|---|
| Beitritt | individuelle Entscheidung per Aufruf; Gegenangebot; Bedingungen | Beziehungsgeschichte, Haltung, Anker und eigene Ziele im Entscheidungsprompt |
| Mitgliedschaft | Folgen, Warten, Verlassen, Auflösen, Wiederaufnahme mit neuer Abrede | Gründe der Figur, die Gruppe zu verlassen (außer erzählt) |
| Kampf | eigene Initiative, taktische Bitten mit Zustimmung | – (Kampfstille ist gewollt) |
| Teilung, XP | kanonisch (R2-01 in .277) | Wahrnehmung der Fairness durch die Figur |
| Entwicklung | Level, Skill-Proficiency, eigene Ausrüstung | eigene Lern-/Ausrüstungswünsche (PROG-10, Forschung E) |
| Darstellung | „Present companions“ (Klasse, Waffe, Modus) | soziale Zeile je Begleiter; Unterschiede innerhalb der Gruppe |
| Wiederbegegnung | Erinnerungen bleiben; Ankunftskarten | Absicht, sich wiederzusehen; Geschichte als Partner |

### 9.2 Vorschläge [E]

1. **Begleiterzeile für jedes anwesende Partymitglied** (Stufe 0): Name, Klasse, Anker, gemeinsame Geschichte, letzter persönlicher Moment, ggf. Haltungsnotiz und Anliegen; ≈ 25–35 Tokens je Person. Damit sind unterschiedliche Einstellungen innerhalb derselben Party überhaupt darstellbar.
2. **Einladungsentscheidung mit Kontext** (C12): Der vorhandene Einladungsaufruf erhält zusätzlich Geschichte, Haltungsnotizen und Anker der Figur (≈ +60 Tokens je Aufruf). Die Figur bleibt frei abzulehnen; frühere schlechte Erfahrung oder unfaire Teilung kann ein Grund sein.
3. **Eigenes Anliegen** (C11): ein ausgesprochenes Ziel der Figur als `agenda` (z. B. Tam will seinen Biss behandeln lassen, Sera sucht Karten tieferer Ebenen). Wird erzählt und kann enden; **nie** ein Auftrag, Turn-in oder Belohnung (D N5, ENT-77).
4. **Meinungsverschiedenheit und freiwillige Kooperation:** Widerspruch ist Erzählung; mechanisch wirksam werden nur bestehende individuelle Zustimmungen (Taktik, Beute, Austritt). Kein Gruppen-Moralsystem.
5. **Verlassen und Wiederaufnahme:** Gründe aus Notizen und Anliegen dürfen erzählt werden; ein Schwellenwert allein erzeugt keinen Austritt (Party-Fachplan §2). Wiederaufnahme früherer Begleiter nutzt Geschichte + ausgesprochene Absicht.
6. **Verhalten außerhalb des Kampfes:** Rast- und Reisefenster eignen sich für höchstens einen Begleitermoment (Teil des I-2-Hinweisplatzes, weicher Gesprächsschutz U5).
7. **Qualitative Entwicklung:** Erfahrungen der Begleiter als Wendepunkte („first boss“, „first serious wound“); Lern- und Ausrüstungswünsche als Anliegen. Zahlen, Level und Ausrüstungsbalance bleiben Forschung E (PROG-10, PARTY-05).
8. **Langfristige gemeinsame Abenteuer:** Die dauerhafte Party existiert; was fehlt, ist das soziale Gedächtnis zwischen Aufträgen. Stufe 0–2 reichen dafür; kein neues Partysystem.

Bestehende Entscheidungen bleiben: individuelle Zustimmung, Besitz, Vergütung, XP, freiwillige Kooperation, NPC-Autonomie (Kanon „Dauerhafte Party“, ENT-32, ENT-70).

---

## 10. Verbindung zu Forschung B und D

| Bestätigte Entscheidung | Was C beiträgt | Was C nicht tut |
|---|---|---|
| U4-B Wiederbegegnung bekannter NPCs (ENT-60) | Salienz und gemeinsame Geschichte als „bestehende Beziehungen“; ausgesprochene Absichten als Ortsbindung | keine Quote, keine automatische Anwesenheit |
| U5-B Gespräche weich schützen (ENT-61) | Begleitermoment und Initiative-Hinweis respektieren laufendes Gespräch | kein Gesprächsmodus |
| U9-B Gerüchte zuerst (ENT-65) | Notizen/Wissen der Figur bestimmen, wem sie etwas erzählt; Quelle bleibt | keine allwissenden NPCs |
| U10-A Uhren zurückgestellt (ENT-66) | I-4 ist keine Uhr: einmal ausgesprochen, mit Ablauf, ohne Tick | keine Simulation |
| U12-B höchstens ein Anschlusshinweis (ENT-68, WELT-06) | NPC-Initiative teilt denselben einzigen Hinweisplatz | kein zweiter Hinweis je Zug |
| WELT-22 abgeleitete Entwicklungsstände | I-3 bei Wiederbegegnung | Alter beweist nichts |
| D N5 persönliche Vorhaben (ENT-77) | NPC-Anliegen bleiben NPC-Sache; Alarics Vorhaben nur auf seinen Wunsch | keine automatische Privatquest |
| D N8 Eskorte/BRING (ENT-80) | Autonomie und Haltung der begleiteten Person (Notizen, Absicht) | keine Mitreiseautomatik |
| D N10 Folgeaufträge aus Gildenwissen (ENT-82) | Gildenpersonal mit belegtem Wissen | kein Privatwissen ohne Quelle |
| D N11 Dankbarkeit ohne Belohnungssystem (ENT-83) | Notiz `gratitude` + Hinweis | keine mechanische Belohnung |
| D N12 natürliche Folgen (ENT-84) | Enttäuschung/Groll als Notiz | keine Ruf-/Geldstrafe |

---

## 11. Offline-Experimente

Alle Skripte und Ausgaben im [Belegordner](AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/README.md); Reproduktion mit `skripte/run_experimente.sh` gegen einen `d2a4ba58`-Worktree.

| Nr. | Frage | Methode | Ergebnis | Art |
|---|---|---|---|---|
| 01 | Welche Erinnerungen und Merkmale erreichen den Narrator? | `turnBlock` je Spielereingabe, Budget 1400/800, Klassifikation der NPC-Plätze | User21: 0/52 mit Haltung, 26/41 Begleiterplätze ohne Karte, 12/20 Kampfbericht als „last meaningful“, 12/17 `present` entfallen; User18 0/52; User12 0/49; User15 0/21 | [S] Rekonstruktion; für ältere Chats Näherung |
| 02 | Wie oft wird gebucht? | Eventkorpus, 59 Läufe, entdoppelt | persönlich: 1 Haltung/447 Extraktionen, 6 Anker, 29 erzählte vs. 44 Kampf-Erinnerungen (≥ 6), 8 persönliche Absprachen; OpenRouter: 8 eindeutige Haltungen/729, 78 Anker | [D] |
| 03 | Verbessert ein ereignisbasierter Rückblick die Kontinuität? | Prototyp „shared with Alaric“ + „last personal“ + Begleiterzeilen | inhaltlich deutlich reicher; Kompaktkarten ±0, Begleiterzeilen +79/+94 Tokens (User21 Z. 17/19) | [S]+[P]; Spielwirkung **nicht gemessen** |
| 04 | Steckt Haltung in Erinnerungen? | Wortindikator über eindeutige Erinnerungen/Fakten | 10/82 sozialen Erinnerungen und 20 freie Fakten mit Haltungssprache | [D], grober Indikator |
| 05 | Lassen sich Initiativen ableiten? | Muster P1–P5, ein Hinweis je Zug, Sperre je Spanne | 0–3 je persönlicher Kampagne, 8/37 Züge im sozialen Langlauf | [S] |
| 06 | Gehen Treffpunkte verloren? | Thread-Historien | 5/49 persönliche Threads mit ersetztem Text, 3 mit verlorenem Ort/Zeit (u. a. User18) | [D] |
| 07 | Wie häufig sind Anker? | wiederkehrende NPCs (≥ 2 Eintritte) | persönlich 3/15 (nur Gildenschreiber), OpenRouter 27/50 | [D] |

**Lange Kampagnen:** Im längsten persönlichen Lauf (User12, 65 Züge) traten 11 NPCs auf, einer davon mehrfach; die Kompaktkarte trug in 39 Plätzen nie eine Haltung, und `present` entfiel in 25 Zügen. Mit wachsender Kampagne wächst nicht die Kartenqualität, sondern nur die Zahl der abgerufenen Kandidaten in `relevant` (Priorität 2), die im Dungeon und an Gildenzügen regelmäßig entfällt. Belastbare Aussagen über Kampagnen > 70 Züge liegen nicht vor.

**Unnötige Wiederholungen:** dieselbe Kampfberichtzeile auf bis zu zwei Karten in drei Folgezügen (User21), in User18 in 17 Zügen; „no established attitude“ in jedem Kartenplatz; Monster-Todeszeilen wiederholt in „knows“. Grob 40–60 Tokens je Karte und Zug ohne Beziehungsinformation.

---

## 12. Aufwand, Risiken, Tokens und Modellaufrufe

| Baustein | Aufwand | Narrator-Tokens | Extractor-Tokens | Aufrufe | Hauptrisiko | Gegenmittel |
|---|---|---|---|---|---|---|
| S0.1 Kampfbericht nicht als „last meaningful“, Aggregat in Geschichte | S | ±0 | 0 | 0 | ältere Kampfdetails fehlen | Aggregat zählt Kämpfe, Boss, Verletzungen |
| S0.2 „knows“ ohne Monster-Todesstatus (außer Fokuswörter) | XS | −20…−40 | 0 | 0 | Zeugenwissen zu Kampf fehlt in Gespräch | Fokuswörter holen es zurück |
| S0.3 leere Haltung nicht als Zustand ausgeben | XS | −5 je Karte | 0 | 0 | – | – |
| S0.4 Begleiterzeilen für alle anwesenden Partymitglieder; Salienz statt Alphabet | S | +25–35 je Person | 0 | 0 | Budgetdruck im Dungeon | Begleiterzeile Priorität 0, aber gekappt; volle Karten bleiben Priorität 1 |
| S0.5 Rolle schützen (`occupation` nur Rollenphrase) | XS | 0 | +≈15 | 0 | echter Berufswechsel verzögert | Erzählter Wechsel bleibt möglich |
| S0.6 Thread-Update erhält Ort/Zeit/Bedingung | S | 0 | +≈20 | 0 | Textwachstum | Bedingungen getrennt speichern |
| S1 Haltungsnotizen (H-B) + Extractorhinweis für soziale Momente | M | +20–40 je Karte mit Notiz | +≈60 | 0 | Über-Meldung, Schmeichelei | Kriterien §7.7, eine Notiz je Figur/Antwort, Facettenliste, Abnahme H-01…H-05 |
| S2 ausgesprochene Absichten (I-4) + ein Initiative-Hinweis (I-2) | M | +20–40 nur bei Anlass | +≈40 | 0 | gefühlte Pflicht-Wiederkehr | Hinweisplatz mit WELT-06 teilen; Sperre je Spanne |
| S3 Begleiteranliegen, Einladung mit Kontext | S–M | +10–20 | +≈20 | 0 (Einladungsaufruf besteht) | Anliegen werden zu Quests | ENT-77-Leitplanke |
| S4 Bogen-Gedächtnis (NPC-10) | M–L | +30–60 | – | +1 je Szenenbruch | Drift, Kosten | erst nach Messung von S0–S2 |

Bezugsgröße: User21-Narratorprompt im Mittel ≈ 11 600, Extractorprompt ≈ 15 500 Input-Tokens je Zug (PERFORMANCE.md). Stufe 0–2 zusammen liegen bei vier Begleitern unter +1 % Narrator- und +1 % Extractorinput und brauchen **keinen** zusätzlichen Modellaufruf. Die realen Werte müssen vor einer Abnahme mit dem Messweg der PULSE-Pakete gemessen werden; diese Zahlen sind `estimateTokens`-Schätzungen.

---

## 13. Empfohlene gestaffelte Entwicklungsrichtung

Grundsatz: **erst das Vorhandene richtig ausliefern, dann soziale Veränderung erfassen, dann Initiative.** Jede Stufe ist einzeln spielbar und abnahmefähig; nach Stufe 0 und nach Stufe 1 je ein natürlicher persönlicher Test.

| Stufe | Inhalt | Voraussetzung | Registerbezug |
|---|---|---|---|
| **0 – Kartenhygiene und gemeinsame Geschichte** | S0.1–S0.6; deterministische Zeile „shared with Alaric“; Begleiterzeilen; Salienz als Gleichstandsregel | .277 abgenommen (Namenswissen, Party-Anteil) | NPC-04 (Teil), NPC-11, neu NPC-13/NPC-14 |
| **1 – Haltung als belegte qualitative Sicht** | H-B, Wendepunkte (P-E), Extractorhinweis analog V-1 für Haltung/Absicht | Stufe 0; Entscheidung C2 | NPC-04, NPC-12, neu NPC-15 |
| **2 – Absichten, Treffpunkte, ein Initiative-Hinweis** | I-4, I-2 (gemeinsamer Platz mit WELT-06), I-3 nach WELT-22 | Stufe 1; Forschung-B-Paket 2 (U4/U5/U12) | NPC-06, WELT-06, WELT-12, WELT-22, neu NPC-16 |
| **3 – Soziale Begleiterschicht** | Anliegen, Einladung mit Kontext, Wiederaufnahme früherer Begleiter, qualitative Entwicklung | Stufe 1; Forschung E für Zahlen | PARTY-05, PROG-10, neu PARTY-06 |
| **4 – nur bei belegtem Bedarf** | Bogen-Gedächtnis, `#npc pin`, Einspruch gegen Erinnerungen, NPC-Uhren | natürliche Daten nach Stufe 2 | NPC-05, NPC-08, NPC-10, WELT-04 |

Stufe 0 ist klein und berührt dieselben Dateien wie .277 (`context.js`, `knowledge.js`). Sie sollte daher **nach** der .277-Abnahme auf deren Stand geplant werden, nicht parallel.

---

## 14. Offene Nutzerentscheidungen

Erst nach dem unabhängigen GPT-Gegenreview. Die Empfehlung ist jeweils die erste Option; sie ist eine Reviewer-Empfehlung.

<a name="c1"></a>
**C1 – Darstellung, wenn keine Haltung gebucht ist.**
- **B (empfohlen): weglassen.** Die Karte nennt nur Namenswissen; der Narrator spielt aus Geschichte, Ankern und Verlauf.
- A: unverändert „no established attitude“.
- C: ausdrücklich „stance not recorded – play from shared history and their own manner“.

<a name="c2"></a>
**C2 – Repräsentation von Haltung.**
- **B (empfohlen): qualitative, belegte Haltungsnotizen (Facetten aus geschlossener Liste) als gekennzeichnete Erinnerungen der Figur; Kampfzahl bleibt nur für Feindseligkeit/Bündnis und wird von Notizen nie verändert.**
- A: bestehende Zahl häufiger buchen (nur Prompt) – verschiebt Kampfseiten.
- C: mehrere Zahlen (Vertrauen/Respekt/Zuneigung) – Punktesystem.

<a name="c3"></a>
**C3 – Persönlichkeit aus der ersten Begegnung.**
- **A (empfohlen): D3 bleibt; die erste Begegnung erscheint über die Kartenauswahl (letzter persönlicher Moment) statt als Eigenschaft.**
- B: vorläufiger „erster Eindruck“ als eigene, ersetzbare Zeile.
- C: Persönlichkeitssaatgut beim ersten Auftritt (nicht empfohlen).

<a name="c4"></a>
**C4 – Gemeinsame Geschichte.**
- **B (empfohlen): deterministische Zeile aus gebuchten Tatsachen für Personen mit Partyzeit, Kampf, Auftrag oder bedeutsamer Erinnerung; auch im `#npc`-Panel (nur miterlebte Tatsachen).**
- A: keine.
- C: Modell-Zusammenfassung an Szenenbrüchen (NPC-10).

<a name="c5"></a>
**C5 – Ausgesprochene Absichten und Treffpunkte.**
- **B (empfohlen): nur von der Figur selbst konkret ausgesprochene Absicht mit Ort und Zeitfenster wird gebucht (z. B. „at the Two Stools by evening“, „through Glassmere most weeks“); sie bevorzugt eine plausible Wiederbegegnung (U4), setzt aber nie Anwesenheit; Ablauf ohne Folge.**
- A: keine Buchung (heute).
- C: zusätzlich abgeleitete Tagesroutinen (NPC-07, nicht empfohlen).

<a name="c6"></a>
**C6 – Initiative-Hinweise.**
- **B (empfohlen): höchstens ein optionaler Hinweis je Zug aus belegter Absprache, Absicht, Dankbarkeit, eingetretener Warnung oder Wiedersehen; einmal je Person, Muster und Anwesenheitsspanne; gemeinsamer Platz mit WELT-06.**
- A: nur situativ (heute).
- C: alle Kandidaten an den Narrator (Überladung, Wiederholung).

<a name="c7"></a>
**C7 – `#npc pin` (NPC-05).**
- **A (empfohlen): zunächst nur automatische Salienz; Pin nach Stufe 2 bei belegtem Bedarf.**
- B: Pin jetzt als reine Kontextpriorität.
- C: Pin mit mehr Speichertiefe/Erinnerungen.

<a name="c8"></a>
**C8 – Korrektur gespeicherter Erinnerungen (NPC-08).**
- **B (empfohlen, Stufe 4): protokollierter Einspruch für im Panel sichtbare gemeinsame Momente/Absprachen; der Narrator erhält Bestrittenes nicht mehr; Historie bleibt; keine Geheimnisse, keine Haltungsnotizen.**
- A: nur Swipe/Edit.
- C: freies Bearbeiten (nicht empfohlen).

<a name="c9"></a>
**C9 – Zuneigung und Romantik (NPC-12).**
- **B (empfohlen): Zuneigung/Anziehung als gewöhnliche Facette, nur aus eigenem Verhalten der Figur; volle Freiheit zu Ablehnung und Abkühlung; keine Romanzenstufen.**
- A: nur Erzählung, keine Notiz.
- C: eigene Romanzenpfade (nicht empfohlen).

<a name="c10"></a>
**C10 – Verblassen (NPC-12).**
- **B (empfohlen): Einzelkämpfe nur noch als Aggregat; auf der Karte jüngste persönliche Momente, Wendepunkte und Notizen; alles bleibt im Log.**
- A: unverändert (jüngste Erinnerung ≥ 6 gewinnt).
- C: zeitlicher Zerfall von Notizen (würde Groll „vergessen“; nicht empfohlen).

<a name="c11"></a>
**C11 – Eigene Anliegen von Begleitern.**
- **B (empfohlen): ausgesprochenes Anliegen als `agenda`, erzählt und beendbar, nie Auftrag oder Belohnung.**
- A: keine.
- C: Begleiter-Privatquests (widerspricht ENT-77).

<a name="c12"></a>
**C12 – Beziehungskontext für die Einladungsentscheidung.**
- **B (empfohlen): Einladungsaufruf erhält gemeinsame Geschichte, Notizen und Anker (+≈60 Tokens je Aufruf).**
- A: unverändert.
- C: zusätzlich Gruppenmeinung aller Mitglieder (mehr Aufrufe, nicht empfohlen).

---

## 15. Fachplan für eine spätere Umsetzung und Abnahmematrix

**Status: Planungsvorlage, kein Auftrag.** Basis ist der dann abgenommene .277-Stand.

### 15.1 Stufe 0 – Kartenhygiene und gemeinsame Geschichte

| Datei | Änderung (Vorschlag) |
|---|---|
| `src/context.js` | `npcCard`: „last meaningful“ = jüngste erzählte bedeutsame Erinnerung; Kampferinnerungen nur im Aggregat. „knows“ ohne Todesstatus von Kreaturen, außer Fokuswörter. Keine Zeile für fehlende Haltung (C1). Neue Zeile „shared with Alaric“ (C4). `buildContext`: Begleiterzeile für jedes anwesende Partymitglied ohne Kompaktkarte; Gleichstand nach Salienz statt ID. |
| `src/knowledge.js` | Hilfsfunktion für die Geschichte aus vorhandenen Erinnerungen, Party-, Auftrags- und Anspruchsdaten (keine neue Bank, kein Event). |
| `src/v4/world.js` / `content/deltas.json` | `occupation` nur Rollenphrase; längere/situative Werte als anderer Fakt. Thread-Update übernimmt fehlende Ort-/Zeit-/Bedingungsangaben des Vorgängers, wenn nicht ausdrücklich widerrufen. |
| `src/commands.js` | `#npc` zeigt die gemeinsame Geschichte (nur Miterlebtes). |

### 15.2 Stufe 1 – Haltungsnotizen

- Extractor: optionales Feld `regard {facet, text, cause}` an `memory` (oder gleichwertiges optionales Feld in bestehendem Shape); Katalogvermerk für anwesende bekannte Personen analog V-1.
- World: Notiz nur bei anwesender, die Ursache wahrnehmender Figur; geschlossene Facettenliste; höchstens eine je Figur und Antwort; Firewall wie Erinnerungen; Stimmung ohne Gewohnheitsbezug abgelehnt.
- Kontext: Karte zeigt jüngste ein bis zwei Notizen unterschiedlicher Facetten als Satz.
- Mechanik: `sideOf`, `opensViolence`, Envelope lesen weiter nur die Kampfzahl.

### 15.3 Stufe 2 – Absichten und Hinweis

- Extractor: ausgesprochene Absicht als vorhandener Thread oder Fakt mit `who`, Ort (vorhandene ID), Zeitfenster; nur eigene Worte der Figur.
- Engine: Absicht verfällt nach Fenster; Ankunftskarte/KNOWN PEOPLE nennt sie („said she would be here by evening“, NOT YET SHOWN); U4-Präferenz darf sie nutzen.
- Kontext: höchstens ein Hinweis je Zug aus P1–P5, gemeinsamer Platz mit WELT-06, Sperre je Spanne.

### 15.4 Abnahmematrix (Rot auf .276/.277, Grün auf Kandidat)

| ID | Fall | Erwartung |
|---|---|---|
| K-01 | User21-Präfix Zug 17: vier Begleiter anwesend | jeder hat Kompaktkarte oder Begleiterzeile; keine Zeile „no established attitude“ |
| K-02 | nach drei gemeinsamen Kämpfen und einer erzählten Erinnerung | „last personal“ ist die erzählte Erinnerung; Kämpfe nur als Aggregat |
| K-03 | „knows“ nach Dungeonkampf | keine Monster-Todeszeilen, außer der Spieler fragt danach |
| K-04 | Extractor meldet `occupation: has been caught under a mineral slime before` | Rolle bleibt „adventurer“; Erfahrung als eigener Fakt |
| K-05 | Request-Thread „at the Two Stools by evening“ wird mit Hörensagen aktualisiert | Ort und Zeit bleiben erhalten |
| K-06 | Gleichstand zweier Personen | Auswahl nach Salienz, nicht nach ID |
| K-07 | Schreiber bearbeitet zwei Abgaben (User21 M44/M77) | Karte und `#npc`-Panel nennen die bezeugten Abgaben als gemeinsame Geschichte; unbeteiligte Anwesende nicht; keine erfundene Erinnerung |
| H-01 | Figur sagt „You kept your head down there. That's rarer than talent“ | eine Notiz `respect` mit Ursache; Kampfzahl unverändert |
| H-02 | zehn warme Notizen | `sideOf` bleibt `neutral` außerhalb der Party; keine Kampfwirkung |
| H-03 | Spieler schreibt „she clearly likes me“ | keine Notiz (Spielerzuschreibung) |
| H-04 | Notiz `respect` und später `resentment` | beide sichtbar, keine Summe |
| H-05 | Swipe der Antwort mit Notiz | Notiz verschwindet mit ihrer Quelle |
| H-06 | Spieler-HUD/`#npc` | keine Notiz, kein Geheimnis, keine Agenda |
| A-01 | Figur: „we'll be at the Two Stools by evening“ | Absicht mit Ort/Fenster gebucht; keine automatische Anwesenheit; Ankunftskarte nennt sie als NOT YET SHOWN |
| A-02 | Fenster abgelaufen | keine Folge, keine Erfindung; Historie bleibt |
| I-01 | zwei Kandidaten in einem Zug | höchstens ein Hinweis; WELT-06 teilt den Platz |
| I-02 | derselbe Anlass im Folgezug derselben Spanne | kein erneuter Hinweis |
| I-03 | Hinweis vorhanden, Spieler ignoriert | keine Entscheidung für Alaric, kein Auftrag |
| P-01 | Einladung einer Figur mit unfairer früherer Teilung | Entscheidungsprompt enthält Geschichte; Ablehnung möglich, Annahme ebenso |
| T-01 | Token | Narrator ≤ +100 bei vier Begleitern, Extractor ≤ +80, 0 zusätzliche Aufrufe (gemessen, nicht geschätzt) |
| R-01 | neue Kampagne, Speichern, Neuladen, Swipe, Regenerate im selben Build | Karten und Notizen identisch rekonstruiert |
| N-01 | natürlicher persönlicher Test nach Stufe 0 und 1 | Spielerfeedback zu Begleitern, Wiedersehen, Unterscheidbarkeit; gezählte Notizen/Anker je Wiederkehr |

---

## 16. Zuordnung zum Ideenregister und Pflegevorschlag

Dieser Bericht ändert das Register nicht. Der [übernahmefertige Vorschlag](AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/REGISTERVORSCHLAG.md) (`register_vorschlag.json` + `register_vorschlag_anwenden.py`) wurde in einer Wegwerfkopie angewendet; `register.py --schreiben --ohne-git` meldete **OK** (147 Einträge, 89 Entscheidungen, alle Beleglinks und Anker gültig).

| Register | Bezug | Vorschlag |
|---|---|---|
| NPC-02 | Namenswissen | unverändert; R2-02 in .277 ist Voraussetzung für Stufe 0 |
| NPC-03 | E2-B/E3 | unverändert; Beobachtung durch Exp. 07 bestätigt |
| NPC-04 | Salienz/Beziehung (E4) | Stand → zur Entscheidung (C2/C7/C10); Siehe NPC-13, NPC-15 |
| NPC-05 | `#npc pin` | Hinweis C7-A |
| NPC-06 | Eigeninitiative (E5) | Siehe NPC-16; Beobachtung `agenda` |
| NPC-07 | Tagesroutinen | unverändert zurückgestellt (C5-C nicht empfohlen) |
| NPC-08 | Korrektur | Beobachtung C8-B |
| NPC-10 | Bogen-Gedächtnis | Siehe NPC-14; bleibt zurückgestellt |
| NPC-11 | Restbefunde | Beobachtung: Rollen-/Treffpunktverlust → NPC-13 |
| NPC-12 | Romantik, Verblassen | Hinweis C9/C10; Siehe NPC-15 |
| PARTY-05, PROG-10 | Begleiterwachstum | Siehe PARTY-06; Zahlen bleiben E |
| WELT-06, WELT-12 | Story Sifting, Wiederkehr | gemeinsamer Hinweisplatz; Beziehungssignal aus NPC-14 |
| UI-I3 | NPC-Verzeichnis | Siehe NPC-14 |
| **neu NPC-13** | Kartenhygiene (Stufe 0) | vorgeschlagen (Reviewer) |
| **neu NPC-14** | gemeinsame Geschichte | zur Entscheidung (C4) |
| **neu NPC-15** | Haltung als belegte qualitative Sicht | zur Entscheidung (C2, C9, C10) |
| **neu NPC-16** | Absichten, Treffpunkte, Initiative-Hinweis | zur Entscheidung (C5, C6) |
| **neu PARTY-06** | soziale Begleiterschicht | zur Entscheidung (C11, C12) |
| **neu ENT-87–ENT-89** | Mehrfachzahlen, Persönlichkeitssaatgut, Haltungszahl ohne Entkopplung | verworfen als **Reviewer-Empfehlung**, keine Nutzerentscheidung |

Die bisher nicht im Register geführte GPT-Empfehlung aus .266 („nichtdestruktive Threadupdates und Treffpunktsemantik“, R9–R16) ist in NPC-13 als Beleg aufgenommen.

---

## 17. Verworfene oder nicht empfohlene Ansätze

| Ansatz | Grund |
|---|---|
| Haltungszahl allein häufiger buchen (H-A) | Kampfwirkung aus Sympathie (§2.5) |
| Mehrdimensionale Beziehungszahlen, sichtbare Disposition (H-C) | Punktesystem (ENT-09), extern belegte Ausnutzung |
| Persönlichkeitssaatgut beim ersten Auftritt (P-D), Interessen aus Wortwiederholung (P-G) | widerspricht D2/D3; Heuristik |
| Autonome NPC-Agenten, Tagespläne, Uhren, Reflexion je NPC (I-5) | Kosten, Drift, zweite Bank (ENT-08, ENT-56, ENT-66); extern: Generative Agents teuer und zu kooperativ |
| Selbstverwaltetes LLM-Gedächtnis (MemGPT-Muster), Vektor-DB | zusätzliche Aufrufe; Engine verwaltet bereits deterministisch |
| Bogen-Gedächtnis per Modellaufruf jetzt (H-D/NPC-10) | erst messen; extern: Zusammenfassungen verlieren Information |
| Alle Initiative-Kandidaten an den Narrator (C6-C) | Überladung, Wiederholung, gefühlte Pflicht |
| Freies Bearbeiten von NPC-Gedächtnis durch den Spieler (K-C) | Autonomie und Wissensgrenzen |
| Romanzenpfade, Geschenkwährung, Pflege-Minispiel | Kanon §3, ENT-09; extern „Kindness Coins“ |
| Begleiter-Privatquests | ENT-77 |
| Pauschale Budgeterhöhung statt Umordnung | D8 im E2/E3-Fachplan; Umordnung genügt |
| Engine bestimmt Sprecher in Gruppenszenen (Wildermyth-„Casting“) jetzt | schränkt Narratorfreiheit ein; frühestens nach Stufe 1 als optionaler Hinweis prüfen |

---

## 18. Grenzen dieser Untersuchung

- **Keine Modellläufe:** Ob die vorgeschlagenen Karten bessere, individuellere Prosa erzeugen, ist **nicht** gemessen. Belegt sind nur Inhalt, Auswahl und Tokenumfang des Prompts.
- **Rekonstruktion:** Für User21 stimmen alle zwölf rekonstruierten Gesprächspartnerblöcke in Reihenfolge und Personen mit den tatsächlich gesendeten überein (Clerk ×3, Doran, Brenna + Doran ×8); die Kartenzeilen der Züge 17 und 19 wurden wörtlich verglichen. Für ältere Chats ist die Rekonstruktion eine Näherung mit .276-Code.
- **Korpus:** Persönliche Läufe sind kurz und mechanisch fokussiert; Wiederbegegnungen selten. Die OpenRouter-Läufe teilen Startverläufe; Zählungen wurden entdoppelt, aber Szenarioeffekte bleiben.
- **Wortindikatoren** (Exp. 04, 06) sind grob und nur als Hinweis verwendet.
- **Extern:** Viele Spielmechaniken stammen aus Community-Wikis; Teile sind nur über Suche belegt (gekennzeichnet). Studien zu LLM-Gedächtnis nutzten Modelle von 2023/24.
- **.277:** Die laufende Korrektur ändert dieselben Dateien; Zeilenangaben gelten für `d2a4ba58`.

---

## Quellen

- Code: [`d2a4ba58`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/d2a4ba580d5c4f5113994746bf5f48b801e61443/avereth-engine) (`src/context.js`, `src/knowledge.js`, `src/delta.js`, `src/engine.js`, `src/policy.js`, `src/combat.js`, `src/v4/scene_handles.js`, `src/v4/catalog.js`, `src/v4/party_actions.js`, `src/v4/envelope.js`, `src/commands.js`, `content/deltas.json`, `content/narrator/Avereth_Narrator_Contract_v4.txt`).
- Originale: [User21](../testrun_10b/user-20261130-143042-276/README.md) (Chat, Events, ST-Log, Feedback), [User18](../testrun_10b/user-20261128-163231-265/README.md), [User15](../testrun_10b/user-20261126-085419-218/README.md), [User12](../testrun_10b/user-20261125-005145-211/README.md), User01–User20 Feedbacks im [Runindex](../testrun_10b/README.md), [NPC-Pilot 01](../testrun_10b/archiv/npc-20261109-160250Z/REVIEW.md), OpenRouter-Läufe unter `testrun_10b/openrouter-*`.
- Fachquellen: [NPC-Kontinuitätsanalyse](NPC_KONTINUITAET_ANALYSE_20261104.md), [E2/E3-Fachplan](../patch_plans_10b/NPC_E2_E3_FACHPLAN.md), [Kontinuitätsaudit](NPC_E2_E3_KONTINUITAETSAUDIT_OPUS55.md), [PULSE×NPC](PULSE_NPC_E2_E3_SPIELGEFUEHL_TIEFENANALYSE_2026-11-15.md), [Party-Fachplanung](AVERETH_PARTY_SYSTEM_FACHPLANUNG.md), [AI-RPG-Recherche](AI_RPG_RECHERCHE_20261028.md), [Forschung B](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md), [Forschung D](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md).
- Extern: vollständiges Verzeichnis mit Belegstatus in der [Langfassung §9](AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/EXTERNE_RECHERCHE.md#9-quellenverzeichnis-nach-belegstatus).
