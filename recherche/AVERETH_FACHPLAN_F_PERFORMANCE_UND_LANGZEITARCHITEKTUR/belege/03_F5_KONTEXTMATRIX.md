# F5 – Kontext- und Katalogmatrix (Fachplan F, Arbeitsgrundlage)

**Herkunft:** Arbeitsanlage zu [Fachplan F](../../AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md), erstellt als lesende Codekarte; die tragenden Aussagen wurden für den Plan im Code gegengelesen. Worktrees: `git worktree add --detach <p279> 8ccd337b` bzw. `<p277> cd5a9536`; Langlauf-Momentaufnahmen mit `kampagnen_regie.mjs` aus [Forschung F](../../AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/README.md) neu erzeugen (`<runs>`).

**Produktbasis:** `.279` bei Arbeitsbeginn in Arbeit (inzwischen als `fd1772a7` technisch abgenommen, Laufzeitcode gleich), eingefroren auf `8ccd337b` (`<p279>/avereth-engine`); Vergleich `.277` = `cd5a9536` (`<p277>/avereth-engine`). Alle Pfade relativ zu `avereth-engine/`. Nur gelesen; keine Produktänderung, keine Modellaufrufe.
**Erweitert:** Forschung F §2.4/§3 und Beleg 03 (101 Abschnitte, .277). Wiederholt diese nicht, sondern ordnet sie dem Code von .279 zu und misst die Verdrängung auf .279 neu (§4.2).

**Konventionen**
- **Code** = im Quelltext belegt (Datei:Zeile). **Schluss** = Folgerung. **Messung** = offline auf .279 (Skripte §7).
- Tokens: Das Produkt schätzt `ceil(Zeichen/4,3)` (`src/util.js:87-89`). Messwerte unten sind Produktwerte (/4,3). Eigene Schätzungen fester Texte: Zeichen/4 (≈ Tok).
- Rollen: **P** Planner, **N** Narrator, **X** Extractor.
- Spalte **Art**: **A** autoritativ (mechanische Pflichtangabe, bindend), **E** erzählerisch (Kontinuität), **R** Regel-/Anweisungstext, Kombinationen möglich.
- Spalte **Dyn.**: **S** statisch je Build, **D** je Zug aus dem Zustand, **Sit** nur in bestimmten Situationen.
- Spalte **Perspektive**: **SW** Spielerwissen (Alaric weiß es), **EW** Erzählerwissen (Engine-Wahrheit inkl. Verborgenem), **WB** Weltbestand (ungefilterter Zustand), **NW** NPC-eigenes Wissen.
- Spalte **Rang** (nur N): **P0** Priorität 0, im Budget gezählt, immer geliefert · **P0e** Priorität 0 mit eigenem Kontingent (`own`, nicht gezählt) · **P0.5** · **P1** · **P1s** Priorität 1 mit Sozialanteil · **P2** · **P3**.
- **Lz** = Langlauf-Messung .279 (letzte 30 Spielerzüge, Budget 1400; Profile erinnerung/party/quest/npc bei 1.000, mixed bei 2.500 Nachrichten): Mittel Tokens je Zug.
- Die Spalte **Risiko bei Wegfall** ist durchgehend **Schluss**.

---

## 0. Kernaussagen

1. **Der Pflichtsockel des Erzählerblocks übersteigt in langen Kampagnen das Budget (Messung).** Die gezählten P0-Abschnitte liegen in vier von fünf Langläufen im Mittel bei 1.466–1.675 Tokens (Budget 1.400). Überlauf tritt in 10–29 von 30 Zügen auf; in diesen Zügen passt kein P1-Abschnitt mehr. Größte Posten: `quests` 215–467, `npc_compact` 213–306, `resolved` 154–241, `guild_authority` 45–239, `pc` 77–166, `world_populations` 58–129, `companions` 56–120, `help` 92–106 (§4.2).
2. **C-0 hat die Begleiter-Mechanik gerettet, die Personenkontinuität aber verschlechtert.** `companions` (neu, P0) wird in 30/30 Zügen geliefert. `party` (PARTY AGREEMENTS, P1) fällt weiter in 70–100 % der Züge weg, außer im Profil npc (19 → 6). KNOWN PEOPLE (`npc_continuity`) erscheint nur noch in 0–16 % der Züge, in denen es Kandidaten gibt (npc: 21 → 3, quest: 6 → 4 geliefert). Die Verwerfung ist in `diagnostics.dropped` unsichtbar, weil der Abschnitt dann gar nicht angelegt wird (§4.2, §6 B2).
3. **Feste Anweisungstexte und Inhaltstexte stecken im gezählten P0-Budget (Code).** QUEST PLAY und der Kopf von ACTIVE QUEST MEMORY (≈ 265 Tok bei Regelwerk 2), OFFICIAL GUILD OFFERS (≈ 169), FREE HELP (≈ 117), die Populationshinweise je Population und der Ausrüstungsmarkt. Der Markt hat allein ≈ 786 Produkt-Tokens (P0, in Handelszügen) (§5).
4. **Die P/X-Kataloge sind in .279 unverändert unbudgetiert (Code und Messung).** `catalog.js`, `planner.js`, `interpret.js` und `place_book.js` sind seit .277 gleich. Der P-Nutzerteil ist auf vier Langläufen bytegleich. Bei X ändert sich nur KNOWN PERSON CONTINUITY (−112 bis +7 Zeichen, C-0). Statisch wuchsen der P-Systemteil um +348 und der X-Systemteil um +1.048 Zeichen (§4.1).
5. **Referenzauflösung reicht für Orte weit über den Katalog hinaus, für Personen und Gegenstände nicht (Code).**
   - Orte: Jeder bekannte Ort ist eine gültige ID (`valid_places`), und Namen löst das Ortsbuch auf.
   - Personen: P darf nur Anwesende per ID nennen. X löst exakte Namen global auf, verkürzte Namen aber nur für Anwesende. Eine Personendublette entsteht so bei einer Rückkehr unter Kurz- oder Rufnamen, wenn die Person in keiner Kontinuitätsliste steht.
   - Gegenstände: Nur Katalog-IDs und gleichnamige lokale Dinge sind referenzierbar (§3).
6. **Es gibt einen Geisterabschnitt (Code):** `branch_register` ist P0 und wird gezählt, steht aber nicht in der Ausgabereihenfolge. Er wird nie geliefert und nie als verworfen gemeldet (`src/context.js:946`, `:1166`).

---

## 1. Packalgorithmus des Erzähler-Engineblocks (Code)

`buildContext` (`src/context.js:848-1179`) sammelt Abschnitte über `add(name, text, priority, own)` (`:860`). Ein leerer Text wird nicht angelegt. Die Tokens schätzt `estimateTokens`.

1. **Budgets:** `DEFAULT_BUDGET = 1400`, `DEFAULT_RULES_BUDGET = 800` (`:40-41`). Der Host übergibt `budget`, `rulesBudget`, `recentTurns` und `lore` (`src/host.js:265-269`; Voreinstellungen `index.js:41`).
2. **Eigene Kontingente (`own = true`)** zählen nicht ins Budget: `price_contract` (`:958`), `paid_here` (`:969`), `rules` (`:1109`; innen gegen `rulesBudget` gepackt, `:1094-1108`), `envelope` (`:1112`), `chronicle` (`:1113`), `where` (`:1117`), `corrections` (`:1120`; höchstens 4 × 400 Zeichen) und `report` (`:1127`). Alle `own`-Abschnitte haben Priorität 0.
3. **Gezählter Sockel:** `used` = Summe aller P0-Abschnitte ohne `own` (`:1134`). P0 wird immer geliefert (`:1162`). Übersteigt `used` das Budget, entsteht `overflow = max(0, used − budget)` (`:1173`).
4. **Eigene Erinnerung:** `private_recall` (P0.5) bekommt `min(215, ⌊16 % Budget⌋, budget − used)` (`:1135-1138`). Ist der Rest ≤ 0, liefert `privateRecall` einen leeren Text (`:676-677`), und der Abschnitt wird nicht angelegt.
5. **Sozialanteil KNOWN PEOPLE** (seit .278, `:1139-1161`):
   - Basis `min(180, ⌊13 % Budget⌋)`, im Gespräch (ein Interlokutor-Score ≥ 400) das 1,5-Fache (`:1147-1151`).
   - Gekappt auf `budget − used − recall − scene`. Dabei ist `scene` die Summe **aller** P1-Abschnitte, auch derer, die danach nicht passen (`:1150`).
   - Im Kampf und bei `#system` ist der Anteil 0 (`:1151`).
   - Gefüllt wird mit bis zu 3 Kandidaten. Der Kopf (≈ 56 Tok) zählt mit (`:1153-1158`).
   - Passt kein Eintrag, wird `npc_continuity` **nicht angelegt** und erscheint nur in `diagnostics.social.dropped` (`:1157`, `:1177`). Sonst wird er als P1 *nach* den übrigen P1-Abschnitten angelegt (`:1160`).
6. **Gieriges Packen:** Alle Abschnitte mit Priorität > 0 werden aufsteigend nach Priorität sortiert. Bei gleicher Priorität gilt die Einfügereihenfolge (stabile Sortierung). Jeder wird genommen, wenn `used + tokens ≤ budget`. Ein zu großer wird übersprungen, kleinere danach können noch passen (`:1163-1165`). Reihenfolge der P1-Abschnitte: `present` → `party` → `settlement` → `learning_sources` → (`quests` im NPC-Kampf) → `goals` → `features` → `npc_continuity`.
7. **Ausgabe:** Der Text folgt der festen Liste `order` (`:1166`), nicht der Priorität. `RESOLVED` und `report` stehen zuletzt (Lost-in-the-Middle, Kommentar `:9-10`). Ein Name, der nicht in `order` steht, wird gezählt, aber nie ausgegeben (`branch_register`).
8. **Diagnose** (`:1169-1178`): `delivered`, `dropped` (angelegt, aber nicht behalten), `overflow`, `separateTokens` (`own`), `social` (`allowance`, `used`, `entries`, `dropped`, `cards`, `companions`).
9. **Innere Kappen:**

   | Abschnitt | Kappung | Code |
   |---|---|---|
   | `relevant` | `max(120, ⌊25 % Budget⌋)` = 350 Tok, Score > 1,2, höchstens 3 Episoden | `:774-776`; Rangformel `src/retrieval.js:47-80`. Kosten nach `item.text`, gedruckt wird `item.label` (`src/retrieval.js:85`, `:1085`) |
   | `lore` | `max(100, ⌊20 % Budget⌋)` = 280 Tok | `:1088`, `:784-801` |
   | `facts` | höchstens 6 | `:1014` |
   | `world_populations` | höchstens 6 | `:981` |
   | `named` | höchstens 3 | `:352` |
   | KNOWN PEOPLE | höchstens 3 | `src/knowledge.js:676` |
   | Kompaktkarten | höchstens 2 Karten, je 5 Zeilen à 170 Zeichen | `:894`, `:1305-1308` |
   | `goals` | höchstens 3 | `src/v4/intents.js:104` |
   | Begleiter-Kurzgeschichte | ≤ 80 Zeichen | `:327` |

**Schluss:** Rang heißt hier Liefergarantie, nicht Wichtigkeit im Erzählen. P0 vermischt mechanische Pflichtangaben mit festen Regeltexten und ungedeckelten Listen (`roster`, `quests`, `pc` „Carried“). Wächst P0, verdrängt es alles Übrige. Die Rangfolge innerhalb P1 kennt keine Situation (keine Relevanzbewertung zwischen `present`, `party` und KNOWN PEOPLE).

---

## 2. Informationsversorgungsmatrix (a)

### 2.1 Narrator – Engineblock (Reihenfolge wie `order`, `src/context.js:1166`) und statische Teile

| Abschnitt | Rolle | Baustein (Datei:Zeile) | Quelle im Zustand | Art | Dyn. | Situativer Bedarf | Rang/Budget | Obergrenze | Wachstumstreiber (Lz) | Perspektive | Risiko bei Wegfall |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `header` | N | context.js:876 (V3-Begleiterzeile 872-875) | `turn`, `clock.minute`, `scene.at`/`location` (Ort, Realm), `mode`, Ortsstatus | A | D | immer | P0 | 3 Zeilen fest | keiner (Lz 80–88; .277 126–139, Begleiter seit C-0 ausgelagert) | SW | Zeit, Ort und Modus driften |
| `where` | N | :1116-1117, `whereLines` :1329-1358, `journeyLine` :1320-1327, `travelTargetLines` v4/movement.js:60-84 | `scene.at/location/focus/approaching(_at)`, `outcome.actions` (GOES…), `auth.continuation/approach`, nicht erreichte Ankünfte (host.js:262), Eingabewörter → NOT HERE | A | D | V4, außer bei der Erschaffung | P0e | NOT HERE ≤ 3 (:1339) | Torvorschau situativ (Lz 45–59) | SW (Schwellenbeobachtung EW) | Reise ohne Buchung erzählt, falscher Ort |
| `pc` | N | :880-884, `pcLine` :113-146 | `entities.pc.sheet` (Stufe, Klasse, HP/MP/STA, Werte, Ausrüstung), Passives, Angebote; Inventar/Münzen nur bei Handel/Loot/ITEM_RE (:882); Skills nur im Kampf oder wenn genannt (:883) | A | D | immer | P0 | keine („Carried“ listet das ganze Inventar, :126, :144) | Inventar, Skills, Passives (Lz 77–166) | SW | falsche Ressourcen oder Ausrüstung erzählt |
| `creation` | N | :885-887 | `mode`, `creation` | A | S | V4: **jeder** Zug nach der Erschaffung (:887) | P0 | 1 Zeile | Lz 20 Tok dauerhaft | SW | Erschaffung wird neu eröffnet (gering) |
| `npc_compact` (CURRENT INTERLOCUTORS) | N | :893-909; Karte :1293-1309, Kopf :1273-1291, `npcCard` :214-300; Rang `interlocutorScores` :1229-1245 | `scene.present`, Entität (Handle, `known_name`), Fakten occupation/voice/manner/interest/agenda, `relations` (ENGINE STANCE ab ±20, :65-73), PC-Namenswissen (`pcIdentityFor` knowledge.js:376-385), `sharedHistory` (knowledge.js:434-477), Absprachen (:172-180) | A+E | D | Top-2 Gesprächspartner (Name 1000, Handlung 400, letzte Antwort 50, Worttreffer ≤ 30; Gleichstand nach `salience`); keine im Gruppenkampf (:906) | P0 | 2 Karten × ≤ 5 Zeilen à 170 Zeichen (`shared` 214) | begrenzt (Lz 213–306; .277 190–245) | NW (Karteninhalt nur eigenes Wissen), SW (Kopf „names Alaric knows“), EW (ID) | Wiedererkennung falsch, Namenswissen geleakt, Neuvorstellung |
| `companions` (COMPANIONS HERE, neu .278) | N | :911-917, `companionLines` :304-342 | `party.members` (mode, combat, `lastSeen`/at), Klasse, Waffe, `known_name`, `scene.positions/awareness`, Namenswissen (K1, :313-320), Anker und Kurzgeschichte (:322-328) | A+E | D | Mitglied anwesend; AWAY nur bei Partywort oder Name (:331-334) | P0 | 1 Zeile je Mitglied, Kurzgeschichte ≤ 80 | Mitgliederzahl (Lz 56–120) | SW (Name, AWAY), NW (kennt seinen Namen), EW (Klasse, Aufmerksamkeit) | Begleiter vergessen, falsch bewaffnet oder benannt |
| `roster` (HERE NOW) | N | :918-925 | anwesende Nicht-Mitglieder: Handle, ID, bekannter Name, Band, Aufmerksamkeit | A | D | Anwesende außerhalb eines Kampfes (V4) | P0 | keine (Szenengröße) | Szenengröße (Lz 10–58; .277 31–99) | SW („not introduced“), EW | Handles und Ziele verwechselt |
| `npc_arrival` | N | :898-904, :910, `arrivalPeople` :1251-1271 | `outcome.known_at[seq]` (v4/commands.js:950-952 → `knownAt` v4/catalog.js:52-64), Erinnerungen, Absprachen, `salience` | A+E | Sit | autorisierte GO ohne Halt (:1256) | P0 | ≤ 2 Karten (teilt die 2 Plätze mit `npc_compact`, :901-903) | begrenzt | SW/NW | Personendublette bei Rückkehr |
| `present` (ACTIVE SCENE) | N | :892, :926-934 | **alle** Anwesenden inkl. Begleiter: volle Karte; Fokuspersonen nur agenda, Geheimnis, Glauben, Bindungen, offene Absprache (:929-930) | E+NW | D | Szene mit Personen | P1 (erster P1-Abschnitt) | keine (je Person ≤ 5 knows, ≤ 3 believes, ≤ 2 also, Geheimnisse) | Szenengröße (gemessen bis 1.027 Tok; Lz verworfen 8–30/30) | NW (+ EW „keeps secret“) | NPCs ohne Agenda und Hintergrund, Geheimnisse vergessen |
| `settlement` | N | :972, v4/settlement.js:183-210 | Siedlungsgröße, Tageszeit, `townExposure`/`crowdCount`, Gewerbe (Content) | E (+R) | D | c-Zug in einer Siedlung, kein Kampf | P1 | 2–3 Zeilen | – (Lz verworfen 3–24/30) | WB | erfundene Menschenmengen und Läden |
| `world_area` | N | :974-978 | `encounter_levels` der Ortsabstammung; sonst Gefahrentexte `content.monsters.outdoor` (315 Zeichen) | A | D/S | außerhalb eines Kampfes, in einem Gebiet mit Stufen oder Region/Wildnis | P0 | 1 Zeile | – | WB | Gegner an Alaric skaliert |
| `world_populations` | N | :979-982 | `places[].population` für Abstammung ∪ GO-Ziele ∪ aktive Jagden | A+R | D | relevante Population | P0 | 6 | Zahl der Populationen (Lz 58–129) | WB | Vertragsziel umbenannt oder umskaliert |
| `gear_market` | N | :985-1005, `gearMarketText` v4/items.js:167 | Content (3.376 Zeichen ≈ 786 Produkt-Tok) + offene Ausrüstungsangebote anwesender Verkäufer (≤ 8, :1002-1003) | A+R | S+Sit | Ausrüstungshandel in diesem Zug (Regelwerk 2; :991-1001) | **P0, gezählt** | Text fest, ≤ 8 Angebote | Lz selten (party 26 Tok im Mittel) | WB | falsche Ausrüstungswerte |
| `price_contract` | N | :953-958 | Situation trade, offene Angebote hier, Kauf-/Verkaufsentscheidungen | R/A | S+Sit | Handel im Spiel, kein NPC-Kampf | P0e | ≈ 525 Zeichen fest | – | – | Stückpreis ohne bindende Buchung |
| `learning_sources` | N | :1007-1009 | Wortmuster im Input | R | S+Sit | „skill stone/primer“ im Input | P1 | ≈ 350 Zeichen | – | WB | Steine im Laden erfunden |
| `paid_here` | N | :962, :969 | `paidLodging` (v4/trade.js) | A | Sit | c-Zug mit bezahlter Leistung hier | P0e | Zahl der Leistungen | gering | SW | Doppelzahlung verlangt |
| `settled_reward` | N | :963-968 | `credits` (Vertrag, hier, ≤ 3 Züge), `party.claims` | A | Sit | kurz nach einer Auszahlung | P0 | 1 Zeile + Ansprüche | – | SW | Auszahlung doppelt erzählt |
| `npc_continuity` (KNOWN PEOPLE) | N | :936, :1139-1161; `npcContinuity` knowledge.js:634-677 | bekannte NPCs mit `known_name ≠ ''`, nicht anwesend; Erinnerungen mit Alaric als Zeugen; Fakten status/bindings/plans/residence (≤ 4); `sharedHistory` kurz | E | D | voller Name im Input/letzter Antwort, eindeutiger Rufname oder lokale Historie | P1s (§1 Punkt 5) | 3 Personen + Kontingent 180/270 | Zahl genannter Bekannter (Lz: Einträge in 0–16 % der Kandidatenzüge) | SW (Name, „last witnessed“), WB (Fakten ungefiltert), NW („remembers“) | Personendublette, alte Rettung wiederholt |
| `named` (NAMED, NOT PRESENT) | N | :938-939, `namedAbsent` :349-353 | NPC mit Namen im Input/letzter Antwort, abwesend, kein wartendes Mitglied | E+NW | Sit | Name fällt | P2 | 3 Karten | – | NW | Abwesender wird anwesend erzählt |
| `combat` | N | :940, `combatBlock` :355-393 | `encounter` (Reihenfolge, HP, Band, Deckung, Effekte, Seite, Linie, pending XP, Verhandlung), Anwesende außerhalb des Kampfes | A+R | D | Kampf | P0 | Zahl der Kämpfer | Kampfgröße | EW | Kampf falsch erzählt |
| `party` (PARTY AGREEMENTS) | N | :941, `partySummary` party.js:471-485 | `party.members` (mode, **NOT PRESENT** seit .279 :474-477, combat, agreement, request), offene Vereinbarungen, offene Ansprüche | A | D | sobald `state.party` existiert | P1 | keine | Mitglieder, Vereinbarungen, Ansprüche (geliefert 22–126 Tok; Lz verworfen 6–30/30) | EW (wahre Namen `e?.name`, :477) | ungebuchte Anteile erzählt, Abwesenheit falsch |
| `guild_authority` (OFFICIAL GUILD OFFERS) | N | :942-951 | Gildenverträge (aktiv, heute hier gelistet, ≤ 3 erledigt/abgelaufen), `guild.membership` | A+R | Sit | c-Zug ohne NPC-Kampf, in der Halle, Questwort, Titel oder Questauflösung (:949-950) | P0 | aktive + heutige + 3 | Vertragszahl (Lz 45–239) | SW | erfundene Aushänge oder Status |
| `branch_register` | N | :946 | `guild.membership.registered_name` | A | Sit | Halle der Registrierfiliale, c-Zug | P0 gezählt, **nie geliefert** (fehlt in `order` :1166) | 1 Zeile | – | SW | Registername am Schalter fehlt (Schluss) |
| `help` (FREE HELP) | N | :865 | `privateQuestsOf`; `credits` (Geschenke dieses Zuges oder Anwesender, ≤ 4) | R+A | S+D | immer außer im NPC-Kampf (neue Kampagnen) | P0 | ≈ 466 Zeichen + ≤ 4 Übergaben | Lz 92–106 | SW | Privatquest oder Lohn erfunden, Geschenk doppelt |
| `facts` (ESTABLISHED FACTS) | N | :1011-1015 | harte, nicht geheime Fakten zu Ort, Anwesenden und Genanntem | A | D | wenn vorhanden | P0 | 6 | – | WB/EW | Tote leben, Zerstörtes ist heil |
| `features` | N | :1040-1050, `featuresAt` v4/features.js | Hindernisse/Gefahren des Ortes inkl. verborgener | A | D | Ort mit Merkmalen | P1 | keine (je Ort) | Erkundung | EW (HIDDEN HERE) | Entschärftes ist wieder da, Verborgenes verraten |
| `dungeon` (im Dungeon) | N | :1051-1070, `contextLines` v4/living.js:991-1028 | Raum, Wege inkl. verborgener, Abschnittsausgänge, WAY OUT, Stufe/Tor/Gruppen | A+R | D | im Dungeon | P0 | Ausgänge je Raum | – | EW | Bewegung oder Gegner außerhalb der Engine |
| `dungeon` (KNOWN DUNGEONS NEAR) | N | :1074-1078, `nearDungeons` v4/dungeon.js:85-88 | Dungeons der Siedlung laut Gildenakte | E/A | Sit | in der Halle, Wort „dungeon“ oder Name genannt | P2 | alle nahen | Dungeonzahl | SW + WB („not heard of it yet“) | Weltgeografie falsch |
| `quests_aside` | N | :1021-1025 | `scene.approaching` (Abstecher), aktive Verträge dieses Dungeons | A+R | Sit | Abstecher von einer Dungeonreise | P0 | 1 Teil je Vertrag | – | SW | Abstecher wird zum Vertragsgeschehen |
| `quests` (ACTIVE QUEST MEMORY) | N | :1017-1035 (im NPC-Kampf nur Titel, :1026) | aktive Quests (Regelwerk 2 + private erledigt/unbezahlt), Fortschritt (≤ 4), `defeatTally`, `readyText`/`proofMemory` (v4/guild.js:358-365, :476-484), Ziel-`where` | A+E+R | D | aktive Verträge (QUEST PLAY gilt nur bei verfolgtem Vertrag, steht aber immer da) | P0 (NPC-Kampf: P1) | keine | aktive Verträge × ≈ 40–70 Tok + ≈ 265 Tok Kopf (Lz 215–467) | SW/EW | Status, Zahlung oder Ziel erfunden, Fortschritt vergessen |
| `goals` | N | :1037-1039, `goalLines` v4/intents.js:104-113 | eigene Ziele (aktiv/pausiert) | E | D | Ziele vorhanden | P1 | 3 | – | SW | Erzähler handelt für ihn |
| `private_recall` | N | :1135-1138, `privateRecall` :674-726 | aktive Verträge mit Ziel am Ort/GO; Threads mit `recall_at`/`player_words` | E | D | Anlass am Ort | P0.5 mit Kontingent | 3 Zeilen | – (in Überlaufzügen Kontingent ≤ 0) | SW (eigene Erinnerung) | Zusagen und Bitten vergessen |
| `relevant` | N | :1083-1085, `retrieveRelevant` :756-777, Items :619-655 | Erinnerungen außerhalb des 4-Zug-Fensters (ohne meeting), Fakten (nicht geheim, nicht kartengebunden), aktive/angebotene Quests, Threads | E (HARD FACT: A) | D | Score > 1,2 | P2 | 350 Tok, ≤ 3 Episoden | Kampagnenlänge erhöht die Konkurrenz, nicht die Größe (Lz verworfen 30/30) | EW (`memoryText` objektiv, :624) | Langzeitgedächtnis fehlt |
| `lore` | N | :1086-1089, `pickLore` :784-801 | Content-Lore (17 Einträge, Ø 904 Zeichen): Realm + Schlüsselwörter; aus bei Lorebook (host.js:269) | E | S+Sit | Realm/Schlüssel | P3 | 280 Tok | – (Lz verworfen 29–30/30) | WB (öffentlich) | Weltdetails |
| `rules` | N | :1090-1109 | `content.narrator.situational_rules` (stealth 216, loot 268, trade 259 Zeichen) bzw. `#system`-Absätze per BM25 (:811-825) | R | S+Sit | Situation | P0e, 800 Tok | 800 Tok | – | WB | Situationsregel gebrochen |
| `envelope` (WORLD ENVELOPE) | N | :1110-1112, v4/envelope.js:127-185 | `reactionEnvelope` (fight/fine/rob je Akteur), `pulse.governs/sought` | A+R | D | V4 ohne `#system` | P0e | Zeilen je Regelgruppe | Anwesende | EW | unerlaubte Gewalt oder Raub |
| `corrections` | N | :1118-1120; Quellen host.js:259 | Korrekturen der vorigen Extraktion, INPUT MODE, PREVIOUS INPUT NOT EXECUTED, Zahlkarten, Rastabbruch | A | Sit | Widerspruch vorher | P0e | 4 × 400 Zeichen | – | EW | Widerspruch setzt sich fort |
| `chronicle` | N | :1113, v4/combat_truth.js:204-210 | `combatChronicle` | A+R | Sit | Kampf | P0e | 1 Zeile | Zahl der Skills | EW | Mehrfachzauber erzählt |
| `resolved` (PLAYER ACTIONS / RESOLVED THIS TURN) | N | :1121-1131; `outcomeBlock` :483-508, `playerActionsBlock` :441-456, `outcomeLines` :522-593, `stateNow` :463-478, Zugang :1079-1082 | `outcome` (Aktionen, `extra` inkl. KNOWN AT, PULSE-Zeilen v4/pulse.js:554-583 und `eventCue` :516-527, Auflösungen, Suche, `plan_notes`, Wachstum), Kampfdatensätze | A+R | D | immer | P0 | Zahl der Aktionen/Schritte | Aktionen (Lz 154–241) | EW | Kernmechanik falsch erzählt |
| `report` (OUTPUT) | N | :1127 (`V4_OUTPUT_LINE` :438), V3 :1130 | – | R | S | immer, außer bei der Erschaffung | P0e | 317 Zeichen | – | – | Trackerblöcke in der Prosa |
| Erzählervertrag v4 | N | `content/narrator/Avereth_Narrator_Contract_v4.txt` (38.549 Zeichen .279) | Content | R | S | immer (Kartenbeschreibung) | außerhalb des Budgets | – | Vertragspflege | – | Regelbruch |
| Chatverlauf | N | host.js:597 `projectPromptHistory`, `historyTurns` 4 (index.js:41, :523) | ST-Chat | E | D | immer | außerhalb des Budgets | 4 Spielerzüge | – | SW/EW | Gesprächskontinuität |
| Lorebook (ST World Info) | N | `loreKeys` :1185-1195 | Realm- und Ortsname als Schlüssel | E | S | Schlüssel aktiv | ST-eigenes Budget | – | – | WB | Weltdetails |

### 2.2 Planner (P) – Aufruf `plan` (`src/v4/runtime.js:386-391`; Katalog `buildCatalog(before, {known:true, c:true})`)

**Code:** Es gibt kein Budget und keine Priorität. Die Reihenfolge ist fest: `catalogText` (`src/v4/interpret.js:112-152`), dann die Zusätze aus `plannerUser` (`src/v4/planner.js:357-378`). Das Schema lässt nur Katalog-IDs oder `{new: …}` zu (`interpret.js:159-174`, `src/v4/schema.js:31-34`). Größen (Zeichen) aus den Langläufen .279 (`f5_mess/katalog_279.json`).

| Abschnitt | Rolle | Baustein (Datei:Zeile) | Quelle im Zustand | Art | Dyn. | Situativer Bedarf | Rang/Budget | Obergrenze | Wachstumstreiber (Zeichen) | Perspektive | Risiko bei Wegfall |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Systemteil | P | planner.js:270-280 (+ interpret.js:82-95, `content/commands.json`) | Content | R | S | immer (Kampfvariante :275-278) | – | 48.065 Zeichen (.277: 47.717) | Vokabularpflege | – | Regelwerk fehlt |
| CATALOG / FREE HELP | P+X | interpret.js:113-114 | `privateQuestsOf` | R | S | neue Kampagnen | – | 124 | – | – | Privatquests werden angelegt |
| GEAR MARKET | P+X | interpret.js:115; catalog.js:373; items.js:167 | Content | A+R | S | jeder c-Aufruf mit Regelwerk 2, auch im Kampf | – | 1.817 | – | WB | Ausrüstung falsch zugeordnet |
| HERE | P+X | interpret.js:117; catalog.js:357 | `placePath`, `focus`, `approaching` | A | D | immer | – | 1 Zeile | – (78–120) | SW | Bezugsort falsch |
| PRESENT | P+X | interpret.js:118; catalog.js:305-306, `personLabel` :36-45 | lebende Anwesende: `id [Handle] (Name, Rolle, Aussehen)` | A | D | immer | – | keine | Szenengröße (149–981) | EW/WB (wahrer Name), SW (Handle) | Personenbefehle ohne Ziel (Schema nur PRESENT-IDs, interpret.js:163) |
| ALARIC | P+X | interpret.js:119; `alaricLine` catalog.js:188-194 | Gilde/Rang, Münzen, HP | A | D | immer | – | fest | – | SW | Zahlungsfähigkeit falsch |
| PLACES | P+X | interpret.js:120-121; `catalogPlaces` catalog.js:108-156 | bekannte Orte (:117-121): Ausgänge, Route-Dungeons, aktive Jagdorte, Eltern, Kinder, Geschwister, Siedlung/Halle, ≤ 6 neue Orte der Siedlung, ≤ 4 Realmstädte, ≤ 4 Wildnisorte/Hallen, ≤ 2 nahe Dungeons, ≤ 4 berichtete Orte | A | D | immer | – | **ungedeckelt:** Ausgänge, Kinder, Geschwister, Jagdorte | Erkundungsdichte eines Knotenorts (1.208–8.713) | SW (E1-B) | Ort nur noch über `{new}`-Namen erreichbar (§3.1) |
| QUESTS | P+X | interpret.js:122; catalog.js:307-309, `questInfo` :167-185 | aktive/angebotene Quests | A+R | D | Verträge vorhanden | – | keine | Vertragszahl (865–1.749) | SW/EW | Vertragsbefehle ohne ID |
| GOALS | P+X | interpret.js:123; catalog.js:317 | intents | E | D | Ziele | – | 3 | – | SW | „continue“ mehrdeutig |
| JOURNEY READY | P+X | interpret.js:124; catalog.js:311-316, intents.js:84-102 | Reise-Optionen | A | Sit | Reise unterwegs | – | wenige | – | SW | Reisefortsetzung falsch |
| COMPLETED TODAY | P+X | interpret.js:125; catalog.js:319-320 | heute erledigte Verträge | A | Sit | Tag | – | Tageswerk | – | SW | Doppelabgabe |
| BOARD | P+X | interpret.js:126; catalog.js:321-325 | heutiges Brett der Halle | A | Sit | in der Halle | – | Brettgröße 5 je Rang | lange Vertragsinfos (bis 3.558) | SW | Annahme ohne ID |
| KNOWN CONTRACTS | P+X | interpret.js:127; catalog.js:330-336 | heute auf anderen Brettern gelistet, gestern abgelaufen | A | Sit | `known` | – | Filialen × 5 | besuchte Filialen (709–929) | SW | Vertrag aus der Ferne nicht nennbar |
| OFFERS / BIDS | P+X | interpret.js:128-132; catalog.js:337-343; `offerAvailability` trade.js:282-298 | offene Angebote hier, Verkäufer anwesend | A | Sit | Handel | – | Angebote hier | – | SW | Kauf ohne Angebots-ID |
| OBJECTS | P+X | interpret.js:133; catalog.js:344-349 | Gehaltenes, Bogen-Items, hier Liegendes, Besitz Anwesender | A | D | immer | – | keine | Inventar + lokale Dinge (1.161–2.446) | SW (+ EW: Besitz Anwesender) | Gegenstand nicht referenzierbar |
| FEATURES / EXITS / DUNGEON | P (X mit Verborgenem) | interpret.js:135-139; catalog.js:375-380; living.js:1030-1050 | Merkmale, Wege, Dungeonstufe | A | Sit | Ort/Dungeon | – | je Ort | – | P: SW, X: EW | Bewegung durch Blockiertes |
| OPEN DECISIONS | P+X | interpret.js:140; catalog.js:219-231 | `decisions` hier | A | Sit | offene Entscheidung | – | wenige | – | SW | Zahlkarte als bezahlt behandelt |
| DUNGEON DESTINATION / LOCAL STANDPOINT | P+X | interpret.js:141-142 | `approaching`, `focus` | A | Sit | am Zugang | – | 1 Zeile | – | SW | falscher Eintritt |
| PAID HERE | P+X | interpret.js:143; catalog.js:234-236 | bezahlte Leistungen | A | Sit | bezahlt | – | wenige | – | SW | Doppelkauf |
| PASSIVES / POSSIBLE PASSIVE / POSSIBLE SKILL / CLASS CHOICE | P | interpret.js:145-149; catalog.js:386, :391-410 | Wachstum | A | Sit | Angebote (Regelwerk 2) | – | wenige | – | SW | Annahme ohne ID |
| PARTY | P+X | interpret.js:150; catalog.js:350-355; party.js:471-485 | Mitglieder (NOT PRESENT seit .279), Vereinbarungen, Ansprüche; je offenem Anspruch ein Anweisungssatz | A+R | D | Party existiert | – | keine | Mitglieder, Ansprüche (444–690) | EW (wahre Namen) | Party-Befehle ohne ID |
| Reise-, Zugangs-, Verhandlungszeile | P | planner.js:359-361 | `approaching`, Dungeontor, Verhandlung | R | Sit | jeweilige Lage | – | je 1 | – | SW | falsche GO-Wahl |
| CURRENT HABITAT | P | planner.js:362, :350 | Population der Ortsabstammung | R | Sit | in einer Population | – | 1 Zeile (≈ 337) | – | WB | `within` falsch |
| PRIVATE JOBS | P | planner.js:363 | private Quests (Altkampagnen) | A | Sit | Altkampagne | – | keine | – | SW | – |
| KNOWN SKILLS / LEARNING | P | planner.js:364-367; `planContext` :309-312, :347 | Aktionen, Lernziele | A | D | immer | – | gelernte Skills | Skillzahl (≈ 501) | SW | Skill ohne ID |
| OPPONENTS / ENGINE FACTS | P | planner.js:368-372; :325-339 | Gegner; Kampflog (≤ 6) bzw. Angebots-/Führungsfakten Anwesender (≤ 4) | A | Sit | Kampf / Szene | – | 6 bzw. 4 | – | EW | falsches Ziel |
| RECENT ROUTE | P | planner.js:373; `routePlaces` catalog.js:90-100; gefiltert :344-345 | `scene.history` | A | D | immer | – | 12 | – (565–923) | SW | „zurück“ nicht auflösbar |
| RECENT | P | planner.js:374, `recentText` :381-386; runtime.js:389 | Ende der letzten Erzählung | E | D | immer | – | 600 Zeichen | – (≈ 707) | SW | Bezüge auf eben Erzähltes fehlen |
| PREVIOUS ARRIVAL / PLAYER MESSAGE / HUD | P | planner.js:375-376, :393-403 | nicht gebuchte Ankunft, Spielertext, HUD-Auswahl | A | D/Sit | immer / HUD | – | – | – | SW | – |

### 2.3 Extractor (X) – Aufruf `extract` (`src/v4/runtime.js:1123-1165`)

**Code:** Der Katalog ist `extractorCatalog` (`src/v4/catalog.js:413-447`) mit `hiddenFeatures:true`. Dazu kommen die GO-Ziele (`extraPlaces`) sowie `known` und `c` aus dem Zug (`runtime.js:1137-1140`). Darauf folgen die Blöcke aus `extractorUser` (`src/v4/extract.js:217-231`). Kein Budget. Alle unter P mit „P+X“ markierten Köpfe gelten auch hier. Abweichungen:
- PLACES zusätzlich mit dem Realm (`catalog.js:418-421`), den verborgenen Räumen (`:112`) und den GO-Zielen.
- FEATURES und EXITS mit Verborgenem.
- Keine Passives.

| Abschnitt | Rolle | Baustein (Datei:Zeile) | Quelle im Zustand | Art | Dyn. | Situativer Bedarf | Rang/Budget | Obergrenze | Wachstumstreiber (Zeichen) | Perspektive | Risiko bei Wegfall |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Systemteil | X | extract.js:198-213 (Regeln `content/deltas.json`, FORMAT_RULES :154-177, Deltavokabular) | Content | R | S | immer | – | 55.110 Zeichen (.277: 54.062) | Vokabularpflege | – | Schema- oder Autoritätsfehler |
| LATER ENCOUNTER | X | catalog.js:434-436 | Anwesende mit früherer Begegnung (`sharedBefore` knowledge.js:34-38) | A+R | Sit | Regelwerk 2, c | – | Anwesende | – (328–360) | EW | Ankerfakten bei Erstbegegnung |
| PLACE ANCESTRY | X | catalog.js:439 | Elternkette, Stufen und Population je gelistetem Ort | A | D | immer | – | wie PLACES | wie PLACES (1.112–7.410) | WB | Populationsbindung der Jagd falsch |
| RECENT DEAD | X | catalog.js:429-430, :437 | Tote hier aus den letzten 3 Zügen | A | Sit | nach Kampf | – | 3 Züge | – (≈ 195) | EW | Tote als neue/lebende Kreatur |
| THREADS | X | catalog.js:424-426 | `currentThreads` | E | D | offene Threads | – | 6 × 80 Zeichen | – (322–659) | EW | Thread-Dubletten |
| KNOWN PERSON CONTINUITY | X | catalog.js:439; knowledge.js:634-677 | wie KNOWN PEOPLE, Abfrage = Spielertext + Antwort | E | D | Name fällt | – (immer, ohne Budget) | 3 | – (117–713) | SW/WB/NW | Personendublette statt `enter` |
| FREE HELP + RECENT COIN HANDOVERS | X | catalog.js:439; `credits` ≤ 6 (domain.js:341-346) | Gutschriften | A+R | D | neue Kampagnen | – | 6 | – (96–561) | SW | Münzen doppelt gebucht |
| PLAYER MESSAGE | X | extract.js:222 | Spielertext | A | D | immer | – | 1.500 Zeichen | – | SW | Überreichweite falsch gelesen |
| PLAYER ACTIONS | X | extract.js:223; runtime.js:1141-1160 | `outcome.actions` + `extra` (KNOWN AT commands.js:950-952), Fortsetzung, Mithilfe, `travelTargetLines`, Abschnitts-GO, Standpunkt, Registrierung, Suche, Chronik | A+R | D | immer | – | je Aktion | Aktionen (Messzug 120; User22 Ø 344, Beleg 03) | EW | Ankunft und Buchung falsch |
| expected | X | extract.js:225, `expectedText` :183-191 | `expected_keys` | A | D | GO, desk, buy … | – | je Schritt | – | – | Schritt unbeantwortet |
| REPLY | X | extract.js:227 | Erzähltext | – | D | immer | – | voll | Antwortlänge | – | – |
| QUEST OUTCOME CHECK | X | extract.js:229 | – | R | S | **jeder** Aufruf | – | 319 Zeichen | – | – | `quest.ready` fehlt |
| Repair-Nachricht | X | extract.js:280-293, `repairForm` :240-275, `fieldRepairHint` :458-484 | Fehlerliste, ≤ 12 Objekt-ID-Kandidaten | R | Sit | ungültige Antwort | – | 8 Fehler | – | EW | – |

### 2.4 Nebenaufrufe

| Aufruf | Baustein | Was er liest | Katalog? | Perspektive |
|---|---|---|---|---|
| Board-Generator `board` | runtime.js:762 `boardFor`, :787-812 `generateBoard`; guild.js:782-875 `boardRequest` (Nutzerteil :863-873) | BRANCH; ACTIVE HUNTS (alle aktiven Jagden, :865); ESTABLISHED HUNTING SITES (alle Populationen des Realms, ≤ 20 neueste, :866); KNOWN DUNGEONS NEAR THIS BRANCH (Gildenakte, :867); Rang/Tag; Brett | eigener Kurzkatalog, nicht der von P/X | WB (Populationen ungefiltert), Gildenakte |
| `party_decision` (Einladung) | party_actions.js:180-181; runtime.js:461-464 | JSON: Person (Name, Merkmale, Beruf, Klasse, Temperament), Ort, Bedingungen, Spielertext, Verträge mit Auszahlung | nein | NW/EW |
| `party_decision` (Taktik) | party_actions.js:110-112 | JSON: Person, Bitte, Rolle, Ort, Priorität, Formation | nein | NW |
| Verhandlungs-Extraktion | v4/surrender.js:173-179 | Angebot, Verhandlungsberechtigte, Habe, Antworttext | nein | EW |
| `forge` | v4/forge.js:11-21 | Skill-Entwürfe | nein | – |
| `interpret` (V4-A, Altpfad) | runtime.js:970 `buildCatalog(before, content)` | Katalog ohne `c` | ja | wie P |

---

## 3. Auflösung bekannter, nicht gelisteter Entitäten (b)

### 3.1 Orte

**Code:**
1. **Wissen vor Werbung.** `place_book.js` trennt „existiert“, „bekannt“ (`knownPlace` :21-33), „beworben“ (`catalogPlaces`) und „erreichbar“ (Kopfkommentar :1-12).
   - `knownPlaceIds` (:36-42) liefert alle bekannten Orte (Räume nur des aktuellen Dungeons).
   - Im c-Pfad kommen sie als `valid_places` in den Katalog (catalog.js:363) und erweitern die Schemas von P (`catalogIds` interpret.js:162) und X (catalog.js:442).
   - **Folge:** Eine bekannte, nicht gelistete Orts-**ID** ist schemagültig. Gedruckt wird `valid_places` aber nicht (`catalogText` interpret.js:112-152). Die Modelle kennen die ID also nur, wenn sie anderswo steht (RECENT ROUTE, QUESTS, Ziele).
2. **P: GO mit `{new: name}`** (v4/commands.js:711-745), in dieser Reihenfolge:
   - Gildenziel (`guildDestination`, :718-731);
   - `knownByName` mit exaktem Namen im Realm, auch für noch unbekannte Weltorte (known.js:15-22; commands.js:732-735);
   - `resolvePlaceRef` mit vier Ausgängen `existing | ambiguous | new | invalid` (place_book.js:95-129): exakter Name im Scope (:105-108); noch unbekannter Weltort mit exaktem Namen (`unknown:true`, :111-112); Dungeon nach Kopfwort (:113-115, :69-84); „näherer Name“ als Präfix mit Lokativrest (:118-127);
   - Mehrdeutigkeit wird zur Rückfrage `CLARIFY` (commands.js:743), sonst ein neues Ziel mit `newName`.
   - Eine unbekannte ID scheitert schon am Schema. Danach weist der Handler sie ab: `CANNOT GO — no such place is known` (:794). Ein als falsch erwiesener Bericht wird ebenfalls abgewiesen (:796).
3. **X: `{new:{name, kind, parent}}`.** Zuerst gleicht `reportPlaceIdentity` gleichnamige Neuorte innerhalb einer Antwort an (movement.js:126-184), `newPlaceScope` projiziert den GO-Scope (:217-252). Dann `placeIdentity` (place_refs.js:18-51):
   - Parent `null` heißt `scene.at` (:24); Gildenhalle, Dungeontor;
   - `placeParent` klettert zum zulässigen Elternknoten (:9-16); Raum nach Namen im Dungeon;
   - gleicher Name unter gleichem Elternknoten (:36-38);
   - `knownByName`, ohne `reported` nur berichtete Orte und echte Dungeons (:40-41);
   - für `site/settlement/wilderness` das Ortsbuch `resolvePlaceRef` (:44-47);
   - Alias berichteter Orte und Dungeons (:48-50).
   Ohne Treffer legt `resolvePlace` einen neuen Ort an (world.js:194-243). Bei Mehrdeutigkeit im Ortsbuch gibt es einen Fehler statt einer Anlage (:206-209).
4. **X: unbekannte ID.** Eine Schemaverletzung nur dieses Deltas. Es wird verworfen (`rejected`), der Rest bleibt (extract.js:675-690). Der Repair-Hinweis für Ortsreferenzen steht in extract.js:290.

### 3.2 Personen

**Code:**
1. **P:** Personenreferenzen sind nur die IDs aus PRESENT (`catalogIds.person` interpret.js:163) oder `{new: …}`.
   - `{new}` erzeugt keine Entität. Bei `give/pay/buy/sell` bleibt es als Name (`toName`) eine Bedingung (commands.js:1266-1267).
   - Party-Steuerung nimmt nur Anwesende/Aktive, per ID oder exaktem Namen (party_actions.js:122-124).
   - Der Agency-Guard sieht die Anwesenden mit Handle, Label und Namen (catalog.js:459).
2. **X:** `person-ref` ist ein freier String (extract.js:120; Regel :167). Die Auflösung macht `idOf` (world.js:621-648):
   - Referenzen dieser Antwort; exakte Entitäts-ID;
   - `makeResolver` (delta.js:92-157): Namen **global** nach exaktem Namen (Anwesende vor Abwesenden); Deskriptoren nur lokal; Einzelwort-Teilnamen nur unter Anwesenden und in dieser Antwort Neuen (:139-150); archivierte `npc.`-Refs über `source_ref` (:101-104);
   - Präfix `person./npc.` abgestreift; Rollenkopf („the clerk“) nur lokal; `ownNamed` (Einzelname eines Anwesenden, :649-656).
3. **Unaufgelöste Referenz:**

   | Delta | Ergebnis | Code |
   |---|---|---|
   | `enter` | `enter: unknown`, verworfen | delta.js:466-471 |
   | `fact`/`learn` mit konkretem Handle (`npc./mon./loc.`) | `entity_fact` | world.js:660-661, :1843-1850 |
   | `fact` mit Freitext-Subjekt | bleibt Freitext-Subjekt, keine Entität | world.js:1837 |
4. **`person.new` im c-Pfad, Regelwerk 2** (world.js:1597-1694):
   - Exakter voller Name einer bekannten Person: anwesend → Abbildung; abwesend mit `at === scene.at` → `enter`; sonst Ablehnung `npc_continuity` mit Korrektur (:1625-1634).
   - Längerer Name (bekannter Name + Wort): Ablehnung `npc_identity`, außer mit `distinct_from` (:1609-1622).
   - Namenlose Dienstrolle: dieselbe Person des Ortes (`keptHere`, :1643-1655).
   - Name auf dem Handle eines namenlos Anwesenden: wird benannt (:1656-1665).
   - `present:false`: bekannte Person per `idOf`, dann `usualPersonNamed` (Namens-Suffix am Ort, place_book.js:136-145), sonst eine neue abwesende Entität (:1666-1690); alle übrigen: `newEntity` (:1692).
   - Sonst `newEntity` → `reportToEvents` (delta.js:360-383) mit Abgleich über `resolve(ref) || resolve(name)`.
5. **Wiedererkennungshilfen** (nicht Auflösung):
   - KNOWN PERSON CONTINUITY (X, ≤ 3) und KNOWN PEOPLE (N, mit Kontingent);
   - KNOWN AT der GO-Ziele (commands.js:950-952; ≤ 4 eigene + 3 Personen aus Teilorten, catalog.js:52-64) für N und X;
   - Ankunftskarten (N, ≤ 2).
6. **Namensquellenmodell .279 K1** (Wer lernt Alaric's Namen?):
   - `pcNameSourceCheck` (knowledge.js:325-352) erkennt als Quelle:
     - `known` (schon bekannt, wird still angenommen);
     - `told:pc` (sein Spielertext enthält den Namen);
     - `told:<id>` (ein anwesender Kenner sagt ihn in eigener direkter Rede, Zuordnung `speakerOf` :243-260, `speaksName` :262-272);
     - `read:<doc>` (ein Dokument, das er hält, wird in dieser Antwort gelesen oder gezeigt; `heldDocument` :201-208, `readsDocument` :274-295).
   - Sonst `{why}` mit Begründung. Keine Quellen sind: stille Anwesenheit, ein nur getragenes oder erwähntes Dokument, der Lernende selbst.
   - Verwendet in delta.js:584-592 und world.js:1882-1920 (der Lernende als Subjekt wird nur bei Eindeutigkeit umgedeutet, :1895-1898; ein schon bekannter Name braucht keine Quelle, :1903-1905; Dokument als Quelle :1906-1911).
   - X-Vorverarbeitung `readAsMeant` (extract.js:599-608) repariert zwei Ausrutscher vor dem Schema: eine Selbstreferenz in `who` und ein Namensprädikat in `s`.
   - Gegenrichtung, also Namen, die Alaric kennt: `known_name` ('' = noch keiner) steuert `sceneHandle` (scene_handles.js:21-23), `playerLabel` (knowledge.js:598-604), den Filter von KNOWN PEOPLE (:654) und die Köpfe von `npc_compact` und `companions`. P/X-Kataloge zeigen dagegen den wahren Namen (`personLabel` catalog.js:36-45).

### 3.3 Gegenstände und Verträge

**Code:**
1. **Gegenstände:**
   - In P und X sind nur Katalog-IDs zulässig: Gehaltenes, Bogen-Items, hier Liegendes, Besitz Anwesender (catalog.js:344-349). Dazu `{new}` (extract.js:119).
   - X, `{new: name}` → `objectRef`: ein in dieser Antwort angelegtes Objekt dieses Namens, sonst **genau ein** gleichnamiges Objekt hier oder bei Anwesenden (world.js:3599-3608, :4306-4311), sonst unbekannt (z. B. `object.mark`: `unknown object`, :2124-2126).
   - P: `take {new}` wird bedingt gebucht („if it is there“, commands.js:1186-1193); `use {new}` nur nach einem `take` im selben Zug (:1290-1292).
2. **Verträge:** Schema-IDs sind QUESTS + BOARD + COMPLETED + KNOWN (interpret.js:165; catalog.js:443). `{new: title}` löst `pickQuest` über den exakten Titel unter allen sichtbaren Verträgen des Status auf (commands.js:269-278), sonst `CANNOT ACCEPT — no such contract` (:1676).

### 3.4 Was heute passiert und wo Dubletten entstehen

| Fall | Heute | Code | Dublette möglich? |
|---|---|---|---|
| X: bekannter Ort per ID, nicht gelistet | schemagültig | catalog.js:442 | nein (aber X sieht die ID nicht) |
| X: bekannter Ort als `{new}`, Art site/settlement/wilderness, gleiche Siedlung bzw. gleicher Realm | bestehender Ort (exakter oder näherer Name); Mehrdeutigkeit → Fehler | place_refs.js:44-47; world.js:206-209 | nein |
| X: bekannter Ort einer **anderen** Siedlung als `{new}` mit `parent:null` | Scope = aktueller Ort; `knownByName` nur für berichtete Orte (place_refs.js:40) → kein Treffer → Neuanlage am aktuellen Ort. Bei `arrive` zu einem GO-Ziel fängt die Endpunktprüfung das meist ab (extract.js:735-766); nicht bei `person.new.at`, `scene`, `place.reported` | place_refs.js:24; place_book.js:51-61 | **ja** (Schluss) |
| X/P: Namensvariante ohne exakten Namen oder Präfix+Lokativ („the Gull“ ↔ „The Drowned Gull“) | `new` | place_book.js:128 | **ja** |
| X: interior/district/region unter anderem Elternknoten | nur gleicher Elternknoten bzw. berichteter Alias | place_refs.js:36-50 | ja (bei interior gewollt: zwei Keller) |
| P: GO `{new}` auf bekannten Ort | Gildenziel → `knownByName` (Realm, exakt) → Ortsbuch → CLARIFY | commands.js:718-744 | nur bei Variante außerhalb des Scope; der Ort entsteht erst beim X-`arrive` |
| X: Person per exaktem Namen oder ID, nicht gelistet | aufgelöst (global) | delta.js:118-126 | nein |
| X: `person.new` mit exaktem Namen eines Abwesenden | `enter` oder Ablehnung `npc_continuity` | world.js:1625-1634 | nein |
| X: `person.new` mit **verkürztem** Namen eines Abwesenden („Dole“ für Dole Merrow) | kein Treffer: Einzelwort nur für Anwesende; die Erweiterungsregel greift nur bei längeren Namen → neue Entität | world.js:1609-1622, :649-656; delta.js:139-150 | **ja** (Schluss; verhindert nur, wenn die Person in KNOWN PERSON CONTINUITY oder KNOWN AT steht) |
| X: `enter` mit unbekanntem Namen | verworfen | delta.js:469 | nein (die Wiederkehr geht verloren) |
| P: Person nicht anwesend | Schemafehler → Repair; `{new}` bleibt Name | interpret.js:163; commands.js:1266-1267 | nein (X entscheidet) |
| X: `object.new` für ein Ding, das andernorts schon existiert | wird angelegt (Halter muss auflösbar sein) | world.js:3610-3619 (`holderOf`), :3633 (`objectNew`) | **ja** (Schluss) |
| X: Objekt-ID nicht im Katalog | Delta verworfen, Kandidatenhinweis | extract.js:458-475 | nein |
| P/X: Vertrag über den Titel | exakter Titel | commands.js:269-278 | nein |

**Schluss:** Eine Katalogauswahl (F5) kann Orte aus den Listen nehmen, ohne sie unerreichbar zu machen. Voraussetzung: Die Namensauflösung bleibt, und der Scope fehlender Orte wird abgedeckt (§6 B8). Personen dagegen hängen an der Sichtbarkeit in KNOWN PERSON CONTINUITY, KNOWN AT oder PRESENT. Eine Budgetierung, die diese Listen kürzt, erhöht das Dublettenrisiko. Die Firewall (`src/v4/firewall.js:1-20`, `firewall` :178) prüft **Autorität** (wem der Zustand gehört), nicht Identität. Identität liegt allein im World-Applier und in den Schemas.

---

## 4. Änderungen .278 C-0 und .279 K1/K2/K5 (c)

### 4.1 Änderungen nach Abschnitt (Code; Größen gemessen oder geschätzt)

| Paket | Commit | Code | Änderung | Wirkung auf Abschnitt/Rang/Budget/Katalog | Größe |
|---|---|---|---|---|---|
| C-0 Karte | 49fb38a6 | context.js:65-73, :252-254 | „toward Alaric“ ohne Haltungswort (V4); ENGINE STANCE nur ab ±20, **nach** dem Namenswissen (keine Kappung schneidet es) | `npc_compact`, `present`, `named` | ± |
| C-0 Geschichte | 49fb38a6 | context.js:263-270, :277-291; knowledge.js:417-515 | „shared with Alaric“ (≤ 200 Zeichen, Sicht der Person) und „last personal“ statt letztem Kampfbericht; Kreaturentod und Kampferinnerung nur bei Fokuswort | Karten (P0/P1/P2) | +0…+200 Zeichen je Karte |
| C-0 Kompaktkarte | 49fb38a6 | context.js:1305-1308 | 5 statt 4 Zeilen; `shared` bis 214 Zeichen | `npc_compact` P0 | Messung Lz: +12…+61 Tok/Zug (z. B. quest 245 → 306); .278-Abnahme: +7…+11 je Karte |
| C-0 Begleiterblock | 49fb38a6 | context.js:304-342, :911-917, :872-875, :919 | neuer Abschnitt `companions` **P0**; V4-Kopf ohne Begleiterzeile; `roster` ohne Mitglieder; AWAY bei Partywort/Name | Begleiter-Mechanik immer geliefert | Messung Lz: `companions` +56…+120, `header` −38…−52, `roster` −23…−44 Tok/Zug |
| C-0 KNOWN PEOPLE | 49fb38a6, e53cb3d5 | context.js:1139-1161; knowledge.js:669-676 | Sozialanteil statt freier P1-Abschnitt; nach Abnahme P1 **hinter** den Szenenabschnitten; Einträge mit Kurzgeschichte, Gleichstand nach `salience` | N: praktisch nie geliefert (§4.2); X: KNOWN PERSON CONTINUITY | X: −112…+7 Zeichen je Aufruf (Messung) |
| C-0 Salienz/Rang | 49fb38a6 | knowledge.js:522-531; context.js:1240-1244, :1264-1265, :938 | Gleichstand Gesprächspartner und Ankunft nach Salienz und persönlichem Moment; `named` ohne wartende Mitglieder | Auswahl in `npc_compact`/`npc_arrival` | 0 |
| C-0 Diagnose | 49fb38a6 | context.js:1175-1177 | `diagnostics.social` | Messbarkeit | – |
| C-0 Rolle | 49fb38a6 | world.js `roleReading`; deltas.json | occupation gegen doing/experience | X-System | +40 Tok (.278-Abnahme §4.4) |
| (.278 B1, Kontext) | e5e6ac8e ff. | pulse.js:516-583; settlement.js:194-205; deltas.json `arrive.open`, `unseen` | Halt/Unterwegs-Ereignis, Wache, offene Plätze | Festtexte in `resolved`/`settlement`; X-System | X-System +133 Tok (.278-Abnahme) |
| K1 Namensquelle | df290e23 | knowledge.js:201-356; delta.js:584-592; world.js:1895-1912; extract.js:599-608 | ein Quellenmodell; Dokument als Quelle; Umdeutung nur bei Eindeutigkeit; zwei Lesefehler vor dem Schema behoben | X-Annahme/Ablehnung von `learn` (keine Promptgröße) | 0 |
| K1 Begleiter-Namenswissen | df290e23 | context.js:313-320 | Begleiter ohne eigene Karte: „knows him as …“ / „does NOT know his name“ | `companions` P0 | ≈ +20–30 Zeichen je Begleiter |
| K1 Regel 11 | df290e23 | content/deltas.json | Namensquellenregel neu formuliert | X-System | zusammen mit K2: deltas.json .278 → .279 +305 Byte |
| K2.1 Teilung | a03a2765 | party.js:41-54, :278-279, :301-302; world.js:1946-1948 | 60:40, Prozente, Drittel: keine Buchung, `party_share` + Korrektur „PARTY DISCUSSION“ | `corrections` (P0e) | Korrektur ≈ 215 Zeichen je Fall |
| K2.2 Gleichteilung | a03a2765 | party.js:55-62; runtime.js:461-463; commands.json | „fifty-fifty und mitkommen“ = gewöhnliche Einladung | `party_decision`; P-System | P-System +348 Zeichen |
| K2.3 Sprecher | a03a2765 | party.js:30-37; Erzählervertrag | Vorname als Sprechername; Vertrag PARTY TALK | N statisch | +474 Zeichen Vertrag |
| K5.1 Kampfwahrheit | a03a2765 | combat_truth.js | Reflexivum, Kämpferwörter | `relevant`/Speicher | 0 |
| K5.2 Sprecher geht | a03a2765 | knowledge.js:297-318; world.js:1998 | Gesagtes vor dem Gehen zählt (`thread_source`) | X-Annahme | 0 |
| K5.3 Abwesende Mitglieder | a03a2765 | context.js:332-334; party.js:474-477 | AWAY auch per Vorname; `partySummary` NOT PRESENT (last seen at …) | `companions` (P0), `party` (P1, N), PARTY (P/X) | ≈ +20–45 Zeichen je abwesendem Mitglied |
| K6 / GPT-278-03 | 8ccd337b | knowledge.js:439-446 | Geschichte nur aus dem eigenen Teil des Kampfes | Kartentexte | ± |

**Unverändert .277 → .279 (Code):** `src/v4/catalog.js`, `src/v4/planner.js`, `src/v4/interpret.js`, `src/v4/place_book.js`, `src/v4/place_refs.js`, `src/retrieval.js` (`git diff --stat cd5a9536 8ccd337b`). Messung: P-Nutzerteil auf party/npc/quest/mixed bytegleich (13.710 / 9.123 / 12.988 / 18.273 Zeichen); X-Nutzerteil 18.048 / 11.670 / 15.119 / 26.230 (.277: 18.048 / 11.782 / 15.231 / 26.223). Statisch: P-System 47.717 → 48.065, X-System 54.062 → 55.110 Zeichen.

### 4.2 Langlauf-Verdrängung .277 → .279 (Messung, Budget 1400, letzte 30 Spielerzüge)

| Lauf | P0-Sockel (Tok/Zug) | Überlaufzüge | Median Block | `party` verworfen (volle / kleine Szene) | `present` verworfen | KNOWN PEOPLE: .277 Abschnitt geliefert → .279 Züge mit Eintrag / Kandidatenzüge | `companions` geliefert |
|---|---:|---:|---:|---|---|---|---|
| erinnerung 1.000 | 1.438 → 1.466 | 10 → 10 | 1.688 → 1.707 | 30 → 30 (24 → 18) | 30 → 30 | 0/30 → 0/26 | 30/30 |
| party 1.000 | 1.466 → 1.521 | 23 → 24 | 1.681 → 1.721 | 26 → 26 (22 → 24) | 30 → 30 | 0/30 → 0/7 | 30/30 |
| quest 1.000 | 1.426 → 1.482 | 18 → 18 | 1.721 → 1.784 | 24 → 21 (20 → 18) | 7 → 8 | 6/30 → 4/25 | 30/30 |
| npc 1.000 | 1.021 → 1.059 | 1 → 1 | 1.705 → 1.697 | 19 → 6 (3 → 1) | 19 → 20 | 21/30 → 3/28 | 30/30 |
| mixed 2.500 | 1.622 → 1.675 | 27 → 29 | 1.926 → 1.974 | 30 → 30 (24 → 24) | 30 → 30 | 0/30 → 0/25 | 30/30 |

- **Erläuterungen:**
  - P0-Sockel = Summe der gelieferten gezählten P0-Abschnitte im Mittel.
  - .277-Werte aus Forschung F `rohdaten/langlauf/kontext_verdraengung.json` (dasselbe Werkzeug, dieselben Chats).
  - „kleine Szene“ = derselbe Zustand mit Alaric, einem Begleiter und einer weiteren Person (Kontrolle wie in Forschung F).
- **Verdrängte Nachfrage** (Kontrolle mit Budget 5000, Messung): Mit Platz würden geliefert:
  - `present` in 9–30/30 Zügen (152–474 Tok);
  - `party` in 30/30 (108–165 Tok);
  - KNOWN PEOPLE in 7–28/30 (122–169 Tok);
  - `named` in 4–20/30;
  - `private_recall` in 0/30 (in diesen synthetischen Läufen ohne Inhalt).
- **KNOWN PEOPLE bei leerem Anteil:** In npc@1.000 wurden in 9 von 25 solchen Zügen P2-Abschnitte (`named`, KNOWN DUNGEONS NEAR) geliefert, im Mittel ≈ 123 Tok (§6 B2). In quest@1.000 und npc@2.500 blieb kaum Rest (≥ 120 Tok frei in 0 bzw. 1 Zug).

**Schluss, was Forschung F §2.4/§9.1 Punkt 6 überholt:**
1. Der „Begleiterblock `party`“ heißt seit .278 zweierlei. Die Mechanik (`companions`) ist P0 und fällt nie weg. `party` ist jetzt nur noch PARTY AGREEMENTS (Vereinbarungen, Ansprüche, seit .279 NOT PRESENT). Es fällt weiter in 70–100 % der Züge weg (npc: 20 %).
2. Die Personenkontinuität ist nicht besser, sondern schlechter geworden. Sie wird an anderer Stelle gemessen (`diagnostics.social` statt `dropped`).
3. Der Sockel ist um +28…+56 Tok/Zug gewachsen (Kompaktkarte und Begleiterblock gegen kürzeren Kopf und `roster`). Überlauf und Median sind leicht gestiegen.

Die F5-Abnahmeschwelle (Begleiterblock und Personenkontinuität ≤ 10 % verworfen, Forschung F §9.7) ist für `companions` erfüllt, für `party` und KNOWN PEOPLE klar verfehlt.

---

## 5. Feste Anweisungstexte in budgetierten dynamischen Abschnitten (d)

Größe = Zeichen des festen Literals ohne Einsetzungen (gemessen mit `f5_literal.py`) ≈ Tok (/4). „je Entität“ = wiederholt sich je Person, Vertrag, Population usw.

**Narrator**

| Text | Ort | Bedingung | Größe | Rang | je Entität |
|---|---|---|---|---|---|
| FREE HELP-Regel | context.js:865 | kein NPC-Kampf, neue Kampagne | ≈ 466 / 117 | P0 | nein (Übergabeliste ≤ 4) |
| Setting-Satz im Kopf | :876 | immer | ≈ 290 / 73 | P0 | nein |
| „CHARACTER CREATION is complete …“ | :887 | V4, jeder Zug | 84 / 21 | P0 | nein |
| CURRENT INTERLOCUTORS-Kopf; Kartenwörter, ENGINE STANCE-Satz | :909; :72, :250-254 | Gespräch | ≈ 145 / 36; ≈ 60 je Haltung | P0 | Kartenteile ja |
| ARRIVING AT-Kopf; „; NOT YET SHOWN“ | :910; :1274 | Ankunft | ≈ 125 / 31; 15 je Karte | P0 | Suffix ja |
| COMPANIONS HERE-Kopf; AWAY-Schluss „NOT PRESENT: no part in this scene and no knowledge of it“ | :341; :338 | Begleiter | 47 / 12; ≈ 57 / 14 je Abwesendem | P0 | AWAY ja |
| ACTIVE SCENE-Kopf | :892 | Anwesende | ≈ 215 / 54 | P1 | nein |
| NAMED, NOT PRESENT-Kopf | :939 | Name genannt | ≈ 92 / 23 | P2 | „; NOT PRESENT“ je Karte |
| Combat silence / Combat roleplay; „Here but NOT in the fight …“; Pending XP | :391; :377; :385 | Kampf | ≈ 300 / 75; ≈ 190 / 48; ≈ 60 | P0 | Liste |
| OFFICIAL GUILD OFFERS — ENGINE AUTHORITY | :950 | Halle, Questwort, Titel | ≈ 674 / 169 | P0 | nein |
| PRICES | :958 | Handel | ≈ 525 / 131 | P0e | nein |
| PAID HERE-Schluss | :969 | bezahlte Leistung | ≈ 135 / 34 | P0e | nein |
| AREA LEVELS bzw. Gefahrentexte | :976 / :978 | Gebiet | ≈ 160 / 40 bzw. 315 / 79 | P0 | nein |
| ESTABLISHED WORLD POPULATIONS-Kopf + je Population „…; count and risk follow the actual encounter/contract, not his level.“ | :982 | relevante Population | ≈ 190 / 48 + ≈ 90 / 23 je Population | P0 | **ja** (≤ 6) |
| Ausrüstungsmarkt (Content) | :1004; items.js:167 | Ausrüstungshandel | 3.376 / 844 (Produkt: 786) | **P0, gezählt** | nein |
| LEARNING SOURCES | :1008 | Input-Wort | ≈ 350 / 88 | P1 | nein |
| ESTABLISHED FACTS-Kopf; „(since …; cause: …)“ | :1015 | Fakten | ≈ 75 / 19 | P0 | Klammer ja |
| FEATURES HERE / HIDDEN HERE | :1047-1048 | Merkmale | ≈ 170 / 43; ≈ 115 / 29 | P1 | nein |
| CURRENT DUNGEON ACTORS, DUNGEON, ROOMS/WAYS, HIDDEN WAYS | :1062-1065 | im Dungeon | zusammen ≈ 635 / 159 | P0 | nein |
| LEVEL n (the engine's …) | living.js:1012 | lebender Dungeon | ≈ 414 / 104 | P0 | nein |
| KNOWN DUNGEONS NEAR-Kopf; „(Alaric has not heard of it yet: someone may tell him)“ | :1077 | Halle/Wort | ≈ 115 / 29; ≈ 55 je Dungeon | P2 | Suffix ja |
| ACTIVE QUEST, NOT PURSUED | :1025 | Abstecher | ≈ 160 / 40 (+ „(at X, not reached)“) | P0 | ja |
| ACTIVE QUEST MEMORY-Kopf (Regelwerk 2; Regelwerk 1) | :1027 | aktive Verträge | 211 + 361 = 572 / 143 (RW 1: 315 / 79) | P0 | nein |
| je Gildenvertrag: „\| desired outcome: \| remembered work: \| payout: … (paid only by the Guild on explicit accepted turn-in) \| these are its whole terms: no clause the story adds binds it“ | :1030 | je aktivem Vertrag (letzter Satz nur c-Zug) | ≈ 171 / 43 | P0 | **ja** |
| `proofMemory` (Jagd): „proof: the contract slip, its Guild seal showing READY …; no trophies are required“ | guild.js:480 | c-Zug, Jagdvertrag | ≈ 111 / 28 | P0 | **ja** |
| `readyText` NOT READY FOR TURN-IN … | guild.js:351, :358-365 | Story-READY ohne Zählung | ≈ 100 / 25 | P0 | ja |
| je Privatauftrag (RW 2): „Mere acceptance performs no work/travel. Judge only work …“ | :1031 | Altkampagne | ≈ 133 / 33 + ≈ 60 | P0 | ja |
| „known destination … (existing geography; do not replace with an invented direction)“ | :1033 | Annahme/GO/Name | ≈ 100 / 25 | P0 | ja |
| QUEST PLAY (+ „Once the desired outcome …“) | :1035 | **immer** bei aktiven Verträgen | 324 + 165 = 489 / 122 | P0 | nein |
| `dungeonWork` | :837-842 | Vertrag in lebendem Dungeon | 334 / 84 | P0 | nein |
| ALARIC'S GOALS-Kopf | :1039 | Ziele | ≈ 105 / 26 | P1 | nein |
| Private recall-Kopf | :675 | Anlass | 93 / 23 | P0.5 | nein |
| RELEVANT-Kopf; Quest-Label „(paid by the Guild when turned in at a front desk, never by its client or other locals)“; „Story note on … (engine status: …; a note never changes it)“; „said (their claim, not engine state)“ | :1085; :643; :637; :633 | abgerufene Items | ≈ 55; ≈ 90 je Vertrag; ≈ 75 je Notiz; ≈ 40 je Aussage | P2 | ja |
| KNOWN PEOPLE-Kopf; je Eintrag „— NOT PRESENT; last witnessed at … (minute …, historical)“ | :1152; knowledge.js:675 | Bekannte genannt | 238 / 60; ≈ 60 / 15 je Person | P1s | ja |
| PLAYER ACTIONS-Kopf; ORDINARY WORLD FICTION; HIS THINGS; SEARCH RESOLUTION; PENDING TRADE | :442; :454; :452; :453; :447 | jeder Zug / Reise / Suche / offener Kauf | ≈ 100; 207 / 52; 136 / 34; 174 / 44; 343 / 86 | P0 | nein |
| PULSE: `eventCue` „Consider …“; THE ROAD (passing/halt); REST INTERRUPTED + Wache; Unterstand | pulse.js:516-527; :563, :565; :577-578, :543-552; :581 | offenes Fenster | ≈ 150; 311 / 78; 274 / 68; ≈ 250–450; ≈ 280 | P0 (`resolved`) | nein |
| KNOWN AT-Kopf | commands.js:952 | GO zu bekanntem Ort | 178 / 45 + Liste | P0 (`resolved`) | Liste |
| NOT TAKEN THIS TURN | :486 | Planner-Notiz | ≈ 70 / 18 je Notiz | P0 | ja |
| Wachstum (NEW SKILL, POSSIBLE PASSIVE, POSSIBLE SKILL, CLASS …) | :490-506 | Buchung/Angebot | ≈ 200–330 / 50–83 je Eintrag | P0 | ja |
| „Narrate exactly these resolved steps …“; STATE NOW — BINDING | :556; :477 | Kampf | ≈ 250 / 63; ≈ 60 + je Kämpfer | P0 | Liste |
| OUTPUT | :438 | jeder Zug | 317 / 79 | P0e | nein |
| WORLD ENVELOPE-Regelzeilen | envelope.js:111-120, :143-147 | Akteure mit Grenzen | ≈ 70–200 je Zeile | P0e | je Regelgruppe |
| COMBAT CHRONICLE | combat_truth.js:209 | Kampf | ≈ 200 / 50 | P0e | nein |
| TRAVEL THIS TURN-Varianten; JOURNEY; NOT HERE | :1342-1348; :1320-1327; :1356 | jeder Zug | ≈ 120–250 je Variante; ≈ 205; ≈ 95 | P0e | nein |

**Planner und Extractor** (kein Budget; feste Texte im dynamischen Nutzerteil)

| Text | Ort | Bedingung | Größe | je Entität |
|---|---|---|---|---|
| GEAR MARKET | catalog.js:373 | jeder P/X-Aufruf (c, RW 2), auch im Kampf | 1.817 / 454 | nein |
| FREE HELP (Katalog) | interpret.js:114 | neue Kampagne | 124 / 31 | nein |
| Köpfe GOALS, KNOWN CONTRACTS, FEATURES, EXITS, DUNGEON DESTINATION, CLASS CHOICE | interpret.js:123, 127, 135, 137, 141, 149 | situativ | 40–120 | nein |
| PAYMENT CARD-Satz | catalog.js:227 | offene Zahlkarte | ≈ 145 / 36 | je Karte |
| PAID HERE-Satz | catalog.js:235 | bezahlte Leistung | ≈ 70 / 18 | ja |
| PARTY: „For an actual payment toward … use party act=pay … A general pay card does not settle this debt.“ | catalog.js:351-355 | offener Anspruch, Empfänger anwesend | ≈ 170 / 43 | **ja** |
| `questInfo`: „target population … kills elsewhere are not this contract“, „fixed count rule …; no narrative second condition or substitute; turn in explicitly at the Guild“, `proofMemory`, `readyText` | catalog.js:171, 173, 178-180 | je Vertrag | ≈ 35 + 85 + 111 + 100 | **ja** |
| KNOWN CONTRACTS abgelaufen „no longer on the board (posted on day N; the Guild renews its board every day)“ | catalog.js:334 | gestern abgelaufen | ≈ 97 / 24 | ja |
| P: „His earlier journey stopped short …“ | planner.js:359 | Reise unterbrochen | 199 / 50 | nein |
| P: Dungeonzugang | planner.js:360 | am Zugang | 172 / 43 | nein |
| P: CURRENT HABITAT | planner.js:362 | in Population | 238 / 60 (gemessen bis 337 Zeichen) | nein |
| P: ENGINE FACTS „(context only, no movement authorization)“ | planner.js:328 | je Fakt (≤ 4) | ≈ 44 / 11 | ja |
| P: Köpfe RECENT ROUTE, RECENT, PREVIOUS ARRIVAL | planner.js:373-375 | jeder Zug / situativ | je 105–115 | nein |
| P: HOST HUD SELECTION (+ Handel/GO) | planner.js:393-403 | HUD-Eingabe | ≈ 720 / 180 + Varianten | nein |
| X: LATER ENCOUNTER | catalog.js:436 | Wiederbegegnung | ≈ 291 / 73 | nein |
| X: RECENT DEAD-Kopf | catalog.js:437 | Tote hier | ≈ 104 / 26 | nein |
| X: KNOWN PERSON CONTINUITY-Kopf | catalog.js:439 | immer | ≈ 95 / 24 | Eintragssatz je Person |
| X: FREE HELP + RECENT COIN HANDOVERS-Köpfe | catalog.js:439 | neue Kampagne | ≈ 130 + 95 / 56 | nein |
| X: QUEST OUTCOME CHECK | extract.js:229 | **jeder** X-Aufruf | 319 / 80 | nein |
| X: Zusätze PLAYER ACTIONS (Fortsetzung, Mithilfe, GO-Abschnitt, Standpunkt, Messstein, Suche) | runtime.js:1145-1158 | situativ | 175–320 / 44–80 | GO-Abschnitt ja |
| X: Dungeon-Katalogzeilen (neue Kammer; Schwellen-`creature.new`) | living.js:1043, :1038 | Dungeon/Schwelle | ≈ 170; ≈ 330 | je Begegnung |

**Schluss:** Wiederkehrende feste Texte gehören in den statischen Vertrag oder in ein eigenes Kontingent, die Entitätsdaten ins Budget. Das sind im gezählten Erzählerbudget ≈ 600 Tok bei einem aktiven Vertrag im c-Zug: FREE HELP 117, Quest-Kopf und QUEST PLAY 265, je Vertrag ≈ 71, OFFICIAL GUILD OFFERS 169, wenn in der Halle. Dazu kommen die 21 Tok der Erschaffungszeile und die Populationshinweise. Das entspricht Nutzerentscheidung F-N6 D (Forschung F §9.6). Der Ausrüstungsmarkt (786 Tok, P0 gezählt) erzeugt in jedem Ausrüstungshandelszug allein einen Überlauf, wenn der Sockel schon voll ist.

---

## 6. Befunde für eine gemeinsame Relevanzarchitektur (e)

**B1 – Der Rang P0 ist überladen (Code + Messung).**
- *Code:* P0 enthält drei Arten von Inhalt:
  - mechanische Pflichtangaben (`resolved`, `combat`, `pc`, `facts`, Kopf);
  - ungedeckelte Listen (`roster`, `quests`, Inventar in `pc`);
  - feste Regeltexte (`help`, `guild_authority`, QUEST PLAY, `gear_market`, `creation`).
- *Messung:* Der Sockel liegt bei 1.466–1.675 Tok und damit über dem Budget.
- *Schluss:* Eine gemeinsame Architektur braucht mindestens drei getrennte Klassen: „nie entfallen“ (klein, je Zug geprüft), „Regeltext“ (statisch, cachefähig, außerhalb des dynamischen Budgets) und „relevanzgerankt“ (alles andere, einschließlich Quest- und Populationsdetails).

**B2 – Der Sozialanteil verhungert strukturell und ist schlecht sichtbar (Code + Messung).**
- *Code:* Das Kontingent subtrahiert **alle** P1-Abschnitte, auch die später verworfenen (`context.js:1150`). Der Kopf (≈ 56 Tok) zählt mit (`:1153`). Ohne Eintrag wird kein Abschnitt angelegt (`:1160`).
- *Messung:* Einträge in 0–16 % der Kandidatenzüge. In npc@1.000 flossen in 9/25 leeren Zügen im Mittel ≈ 123 Tok an P2-Abschnitte. Der Kommentar `:1139-1144` verspricht das Gegenteil („displaces only retrieved text“).
- *Schluss:* Kontingente sollten nach dem tatsächlichen Packen vergeben werden. Jede Verwerfung gehört in `dropped`.

**B3 – Sechs parallele Kanäle für abwesende Personen (Code).**
- Die Kanäle:
  - NOT HERE (`where`, P0e, Wörter ≥ 4 Buchstaben des Inputs, :1338-1339);
  - NAMED, NOT PRESENT (P2, Name im Input oder in der letzten Antwort, :349-353);
  - KNOWN PEOPLE (P1s, Name/Rufname/lokale Historie, knowledge.js:634-677);
  - AWAY (`companions`, P0, Partywort/Name, :331-334);
  - Ankunftskarten (P0, GO, :1251-1271);
  - KNOWN AT (`resolved`/X, GO, commands.js:950-952).
- Jeder hat eigene Auslöser, eigene Kappen und eigene Perspektiven.
- *Schluss:* Ein gemeinsames Relevanzmodell sollte eine Personenauswahl liefern, an der alle Rollen sich bedienen, statt sechs Heuristiken.

**B4 – Die Rollen haben asymmetrisches Personenwissen (Code + Schluss).**
- *Code:* X bekommt KNOWN PERSON CONTINUITY ohne Budget in jedem Aufruf. N bekommt dieselbe Funktion nur über den fast immer leeren Sozialanteil. P sieht keine Abwesenden.
- *Schluss:* Der Extractor kann eine Rückkehr korrekt als `enter` buchen, die der Erzähler ohne Vorgeschichte erzählt hat. Das gibt keine Dublette, aber einen Kontinuitätsbruch.

**B5 – Die Wissensperspektiven sind gemischt und nicht als Feld modelliert (Code).**
- Spielerwissen: `known_name`, Handles, E1-B-Ortsfilter (`catalog.js:117-121`), `knownNote`.
- NPC-Wissen: Kartenzeilen aus `knowledgeOf`, Namenswissen über `pcIdentityFor`.
- Erzählerwissen: verborgene Merkmale und Wege, „keeps secret“, Begegnungsplatzierung.
- Weltbestand ungefiltert: Fakten in KNOWN PEOPLE (`knowledge.js:667-668`), `world_populations`, Board-Generator (`guild.js:866`).
- Planner- und Extractor-PRESENT sowie `partySummary` verwenden **wahre Namen** (`catalog.js:44`, `party.js:477`), der Erzählerkopf dagegen `known_name`.
- *Schluss:* Jeder Baustein einer gemeinsamen Relevanzauswahl braucht ein Perspektivattribut. Gefiltert wird **vor** dem Ranking (Forschung F §3.3: „Relevanz darf nie Unbekanntes einblenden“).

**B6 – Was nie entfallen darf (aus Code abgeleitet):**
- `resolved`, auch STATE NOW, Wachstumsbuchungen und NOT TAKEN;
- `combat`;
- `where`/TRAVEL;
- Ort und Zeit aus `header`;
- `pc`-Ressourcen;
- `corrections`;
- `report`;
- `price_contract` und `paid_here` in Handelszügen;
- `envelope`;
- `facts` (harte);
- Namenswissen in `npc_compact`/`companions` (`pcIdentityFor`);
- Begleiter-Mechanik;
- Vertragsstatus und Auszahlung (gildenautoritativ).

Erzählerische Erinnerung, QUEST PLAY und Populationshinweise sind keine Pflichtangaben. *Schluss:* Pflichtangaben sollten als Datenfelder geschützt werden, nicht als ganze Abschnitte.

**B7 – Geisterabschnitt `branch_register` (Code).** Er ist P0, wird gezählt, aber nie ausgegeben (`context.js:946`, fehlt in `:1166`). Er besteht seit `1f353f96` (26.11.2026). *Schluss:* Die Ausgabereihenfolge sollte aus der Abschnittsliste abgeleitet oder geprüft werden.

**B8 – Bei Orten ist eine Katalogbudgetierung sicher, bei Personen und Gegenständen nicht (Code + Schluss).**
- Orte bleiben über `valid_places` und das Ortsbuch erreichbar (§3.1). Lücken sind der Scope fremder Siedlungen (`parent:null` → aktueller Ort) und Namensvarianten.
- Personen sind nur über exakte Namen global auflösbar. Kurz- und Rufnamen gelten nur für Anwesende. KNOWN PERSON CONTINUITY ist der einzige Schutz für Abwesende (≤ 3, namensgetrieben).
- Gegenstände außerhalb des Katalogs sind gar nicht referenzierbar.
- *Schluss:* Für eine P/X-Budgetierung, wie sie GPT-F-06 verlangt (bekannte Ziele nicht unerreichbar machen), brauchen Personen und Gegenstände zuerst eine Namensauflösung analog `resolvePlaceRef`.

**B9 – Die ungedeckelten P/X-Listen sind dieselben wie in Forschung F (Messung).**
- PLACES (Kinder, Geschwister, Ausgänge, Jagdorte), PLACE ANCESTRY (X), OBJECTS, QUESTS, PRESENT, FEATURES/EXITS, KNOWN CONTRACTS (je besuchter Filiale).
- Begrenzt sind: RECENT ROUTE 12, RECENT 600 Zeichen, THREADS 6, KNOWN PERSON CONTINUITY 3, RECENT COIN HANDOVERS 6 (Reducer `domain.js:346`), GOALS 3, BOARD 5, ENGINE FACTS 4/6.
- GEAR MARKET (1.817 Zeichen) steht in jedem P/X-Aufruf, auch im Kampf.

**B10 – Die Messgröße hat sich mit C-0 geändert (Code).**
- KNOWN PEOPLE steht seit .278 in `diagnostics.social`, nicht mehr in `dropped`.
- `private_recall` mit Kontingent ≤ 0 und `branch_register` sind in keiner Liste zu sehen.
- `relevant` rechnet die Kosten über `item.text`, druckt aber `item.label` (`retrieval.js:85`; `context.js:1085`).
- *Schluss:* Die Werkzeuge von Forschung F (`kontext_verdraengung.mjs`) unterschätzen auf .278+ die Verluste der Personenkontinuität. Für die F5-Abnahme `diagnostics.social` mitzählen (wie `f5_kontext279.mjs`).

**B11 – P1 hat keine Situationslogik (Code).** Die feste Reihenfolge `present` → `party` → … (§1 Punkt 6) gibt in Hubs mit vielen Anwesenden die vollen Karten (bis ≈ 1.000 Tok) zuerst frei. *Schluss:* Das ist eine Ganz-oder-gar-nicht-Entscheidung je Abschnitt. Eine Relevanzauswahl auf Personen- und Feldebene (eine Karte je relevanter Person statt aller) würde den Begleiter- und Personenteil retten, ohne das Budget zu erhöhen.

---

## 7. Reproduktion und Grenzen

Alle Skripte liegen in `werkzeuge/` und lesen die Engine nur (`import`). Ausgaben in `rohdaten/f5_mess/`.

| Skript | Zweck | Aufruf (Engine und Momentaufnahmen siehe Herkunft) |
|---|---|---|
| `f5_kontext279.mjs` | Verdrängung wie `kontext_verdraengung.mjs`, dazu `diagnostics.social` und die Kontrolle mit kleiner Szene | `node f5_kontext279.mjs --engine p279/avereth-engine --chats runs/<profil>/chat_1000.jsonl --k 30 --json f5_mess/<profil>_1000_279.json` |
| `f5_social_rows.mjs` / `f5_social_rows2.mjs` | je Zug Budgetrest, Kontingent, verworfene P1; P2-Lieferung bei leerem Sozialanteil | `node f5_social_rows.mjs p279/avereth-engine runs/npc_103/chat_1000.jsonl …` |
| `f5_bigbudget.mjs` | verdrängte Nachfrage (Budget 5000) | `node f5_bigbudget.mjs p279/avereth-engine runs/…` |
| `f5_static.mjs` | P/X-Systemgrößen .277 gegen .279 | `node f5_static.mjs p277/avereth-engine p279/avereth-engine` |
| `f5_content_sizes.mjs` | Ausrüstungsmarkt, Lore, Situationsregeln, OUTPUT | `node f5_content_sizes.mjs p279/avereth-engine` |
| `f5_literal.py` | feste Literale je Quellzeile | `python3 -I f5_literal.py p279/avereth-engine/src/context.js 865 950 …` |
| Forschung F `katalog_wachstum.mjs` | P/X-Nutzerteil je Abschnitt, .277 und .279 | `--engine p277/… bzw. p279/… --json f5_mess/katalog_277.json` / `katalog_279.json` |

**Grenzen:**
- Die Langläufe sind synthetisch (.277-Kampagnenregie), sie wurden mit .279 neu gefaltet (0 Fold-Fehler im Test).
- `turnBlock` nutzt die Engine-Lore (`lore` an). Im Produkt mit Lorebook entfällt `lore`; das ändert nur P3.
- Eine natürliche Langzeitabnahme ersetzt das nicht. Die Größen fester Texte sind Literalzählungen ohne Einsetzungen.
