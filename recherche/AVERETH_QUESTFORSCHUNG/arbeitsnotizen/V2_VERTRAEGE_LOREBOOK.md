# V2 · Verträge und Lorebook: Quest-, Brett- und Vertragsregeln auf .295 (Inventur)

Stand: Produkt .295 (A0 `c7958ede`), gelesen im Worktree `<A0-Checkout .295>/` (nur lesen). Alle Pfade unten sind relativ dazu.
Messskripte (nur lesend, keine Modellaufrufe) liegen unter `<Arbeitsordner>/verein/v2/`: `prompts.mjs`, `board_prompt.mjs`, `hunt_catalog.mjs`, `hunt_narrator.mjs`, `count_planner.py`, `count_extractor.py`. Die Ausgaben stehen daneben (`planner_story.txt`, `extractor_system.txt`, `board_novice.txt`).

Kategorien: **modell_kreativ** (das Modell soll es erzeugen) · **engine_ableitbar** (folgt aus Daten oder Zustand) · **redundant** (an anderer Stelle schon gesichert) · **entfaellt** (dient einem Weg, den es nicht mehr gibt oder geben soll) · **vereinfachen** (der Kern bleibt, Text oder Code schrumpft) · **bleibt**.

## 0 · Grundlage: unterstützter Pfad und Abschlusslogik (gelesen)

- **Unterstützt:** V4-C, Ruleset 2, `private_quests:false`, Start-Build ≥ .132 (src/v4/runtime.js:103, :109, :121; src/engine.js:90).
  - Der Private-Jobs-Weg ist historisch (src/v4/private_jobs.js:2-3).
  - Die Planner-Regel „Private jobs“ wird herausgefiltert, wenn `privateQuests` false ist (src/v4/planner.js:105, :380).
- **Neue Bretter:**
  - Profil mit 3 Jagden, 0 Lieferungen und 1 Dungeonräumung, dazu 1 variabler Auftrag und 1 Ersatzjagd (src/v4/guild.js:1515, :1517).
  - Der variable Auftrag ist nur `reach`; `recover` ist pausiert (content/rules.json:559 `variable.families.recover.paused`).
  - Fremdnahme ist abgeschaltet: `taken_by_others_pct_per_day: 0` (content/rules.json:559).
- **Wer entscheidet die Erfüllung?** `contractReady` (src/v4/guild.js:901-959):
  - **Vertrag v2:** nur `goalState`. „Neither the story's quest.ready nor a proof nor a note decides it“ (:902-909).
  - **Dungeonräumung:** `clearDone`, also Zustand der Etage und Credit (:911-915).
  - **Feste Jagd** (`count_rule`): nur die Engine-Zählung (:916-922).
  - **Nur Altverträge** (ohne v2, `count_rule` oder Räumung) laufen über `quest.ready` oder Beweis: `story_outcome`/`legacy_verification` (:947-953).
  - Bei Altverträgen kann `quest.ready.alternative` sogar die Engine-Zählung überstimmen (:936, :951; Feld in content/deltas.json:1224, Speicherung in src/v4/domain.js:445-446).
  - **Folge:** Für neue Verträge auf .295 ist jede Erfüllungsbehauptung aus der Antwort mechanisch schon wirkungslos. Die Regeln, die sie absichern, schützen nur Altbestand.
- **Wer bekommt das Lorebook?** Nur der Erzähler, über SillyTavern World Info mit Schlüsselwörtern (index.js:244-277). `content/lore.json` ist die Ersatzquelle (src/context.js:1415-1418). `rules_text.json` dient nur der BM25-Suche bei #system (core/content; src/context.js:926-940, :1426).

## 1 · Zahlen (gemessen, Zeichen)

| Größe | Wert | Quelle |
|---|---|---|
| Planner-Systemprompt Story (Ruleset 2, ohne private Aufträge) | 52.034 | v2/planner_story.txt aus src/v4/planner.js:376-391 |
| davon rein questbezogen | 6.590 (12,7 %) | v2/count_planner.py |
| davon gemischte Zeilen mit Questanteil | 4.978 gesamt, Questanteil ≈ 1.800 (Schätzung) | v2/count_planner.py |
| Planner-Systemprompt Kampf | 21.018, keine Questregeln | v2/planner_fight.txt |
| Extractor-Systemprompt | 38.187 | v2/extractor_system.txt aus src/v4/extract.js:180 |
| davon rein questbezogen | 4.227 (11 %): Regeln 2.624 + Typzeilen 1.603 | v2/count_extractor.py |
| Extractor-Nutzerprompt „QUEST OUTCOME CHECK“ | ≈ 265 je Aufruf | src/v4/extract.js:213 |
| Erzählervertrag v4 | 39.295 (361 Zeilen) | content/narrator/Avereth_Narrator_Contract_v4.txt |
| davon rein questbezogen | 5.301 (13,5 %); dazu gemischte Zeilen 2.744 | Zeilen 29, 30, 139, 206-214, 333, 334-339 |
| Engine-Block des Erzählers, Questtext bei 1 aktiven Jagd | ≈ 2.000 von 6.576 | v2/hunt_narrator.mjs (Aufbau wie tests/v4/p3h_hunt_area.test.js) |
| Katalogzeile einer Jagd im Planner | 1.105 je Aufruf | v2/hunt_catalog.mjs, src/v4/catalog.js:360-381 |
| Katalogzeile einer Jagd im Extractor | 1.153 je Aufruf | v2/hunt_catalog.mjs, src/v4/catalog.js:636-712 |
| Wiederholungen in dieser Zeile | Zählregel 3×, Zahl „5“ 5× | v2/hunt_catalog.mjs |
| Brett-Generator `board-5.9` | System 11.831 + Nutzer 1.572 | v2/board_novice.txt, src/v4/guild.js:45, :1464-1560 |
| Lorebook gesamt | 75 Einträge, 55.262 | lorebook/Avereth_World_Lore_v0.15.json |
| Lorebook Quest/Gilde (22-28, 60) | 9.069 (16,4 %) | Einträge :1092-1400, :2987 |
| lore.json Gilde (adventurers_guild + guild_contracts) | 853 + 803 = 1.656 | content/lore.json:73, :93 |
| Gildenbefehle in commands.json (7 Befehle) | 3.459 | content/commands.json:518-619 |
| guildRule / CONTRACT_V2_RULES / dungeonWork | 672 / 501 / 336 | src/context.js:1211; src/v4/guild.js:843; src/context.js:952 |
| Modellaufrufe mit Questregeln | 4 (Planner, Extractor, Erzähler, Brett), dazu Kapitulationsverhandlung src/v4/surrender.js:209 (Kampf, nicht Quest) | src/v4/planner.js:93, src/v4/guild.js:45 |

## 2 · Planner (src/v4/planner.js, src/v4/interpret.js, content/commands.json, src/v4/catalog.js)

| # | Ort | Inhalt | Zweck / Fehlerbezug | Kat. | Begründung | Zeichen |
|---|---|---|---|---|---|---|
| P1 | planner.js:105 (Filter :380) | MECH-Regel „Private jobs“ | private Aufträge, Ruleset 1 | entfaellt | im unterstützten Pfad schon herausgefiltert; toter Text und Code | 642 |
| P2 | planner.js:381; interpret.js:13-16, :147 | FREE HELP: nur Gildenverträge sind Quests | Hilfe für NPC soll nicht zu `quest.accept` werden | bleibt | gilt in der neuen Architektur unverändert | 260 |
| P3 | planner.js:166-180 | CONTRACT_RULES: Zettel ≠ Quest, Abgabe nur ausdrücklich, „decline myself“ ist kein Befehl | Liveläufe 03.10.2026 („ill decline the quest myself“, Zettel-ID statt Quest-ID) | vereinfachen | Kern (drei Sätze) bleibt; die Zettel-ID-Hälfte ist doppelt gesichert durch die Reparatur in parsePlan :813-818 | 2.047 |
| P4 | planner.js:185 | HANDOVER: Registrierung getrennt von Vertrag | Annahme ohne Registrierung | bleibt | Gildenablauf bleibt | in 1.262 (P4-P6) |
| P5 | planner.js:186, :189 | HANDOVER: Lieferung übergeben; „here to deliver“ ist Zweck | Lieferquests | entfaellt | neue Bretter bieten keine Lieferung (guild.js:1517); nur Altbestand | Teil von 1.262 |
| P6 | planner.js:195 | Beispiel „this one?“ für den Zettel | Zettel/Quest-Verwechslung | redundant | gleicher Inhalt wie P3 und Reparatur :813-818 | Teil von 1.262 |
| P7 | planner.js:213-221 (:218-219) | ORDER-Beispiel Vertrag | Reihenfolge Annahme/Abgabe | vereinfachen | ein Beispiel reicht; ORDER selbst ist allgemein | 570 |
| P8 | planner.js:226-280 | Regex-Wächter `announcedAbandon` (Zweck/Zeigen, owed→deliveryHandover) | Liveläufe: Ankündigung als Abbruch geplant | vereinfachen | Code ohne Promptkosten; der Lieferzweig (owed) entfällt mit P5 | Code |
| P9 | planner.js:813-818 | parsePlan-Reparatur Zettel→Quest | Zettel-ID statt Quest-ID | bleibt | deterministisch und billig; macht P6 und die halbe P3 überflüssig | Code |
| P10 | interpret.js:48-54, :58 | Beispiele Gildenschalter und Zettel unterschreiben | Fehlplanung im Büro | vereinfachen | auf ein Beispiel (accept/turn_in) kürzen | in 854 (P10-P11) |
| P11 | interpret.js:55-58; commands.json:15, :619 (journey.continue) | JOURNEY READY (Wagenbeispiel, Regel, Befehl) | Lieferreise fortsetzen | entfaellt (für neue Verträge) | `journeyWork` gilt nur für ESCORT/DELIVER (catalog.js:447); neue Bretter haben beides nicht | 361 + 772 + Beispiel |
| P12 | interpret.js:164-170 | Katalogblöcke QUESTS / COMPLETED / BOARD / KNOWN CONTRACTS | IDs für Befehle | vereinfachen | IDs bleiben nötig, Begleittext schrumpft (P13) | dynamisch |
| P13 | catalog.js:360-381 | questInfo je Vertrag: Ziel, Population, Zählregel, Wunschzustand, Gedächtnis, Fortschritt, Zählung, READY, Beweis | Kontext für Abgabe und Teilauszahlung | redundant | Planner braucht nur `id (Titel · Status[, Teilstufe])` ≈ 45; Zählregel steht 3× in einer Zeile | 1.105 je Jagd und Aufruf |
| P14 | catalog.js:430 | REGISTRATION CARD | Registrierungsablauf | bleibt | Gildenablauf | dynamisch |
| P15 | commands.json:7, :8 | Verpflichtungen nur bei ausdrücklicher Entscheidung; Zweck ≠ Handlung | allgemeiner Agency-Schutz | bleibt | nicht questspezifisch | 123 + 257 |
| P16 | commands.json:14 | board.read nur beim Lesen des Bretts | Brett ungewollt angezeigt | bleibt | Brettanzeige bleibt ein Befehl | 477 |
| P17 | commands.json:16 | Zettel unterschreiben lassen ≠ turn_in | Beweisunterschrift als Abgabe geplant | vereinfachen | ohne Beweisfelder (Brett `proof []`) kaum noch Anlass; ein Halbsatz in P3 genügt | 230 |
| P18 | commands.json:518, :536, :557, :573, :584, :595 | Befehle quest.accept/turn_in (Teil)/abandon, guild.register/promote, board.read | Spielerhandlungen an der Gilde | bleibt | Freitext braucht sie; HUD-Weg läuft schon lokal ohne LLM (guild_routine.js:10-80) | 2.687 |
| P19 | planner.js:499-525 | Nutzerprompt PRIVATE JOBS | private Aufträge | entfaellt | nur bei `privateQuests` | 0 im unterstützten Pfad |

## 3 · Extractor (src/v4/extract.js, content/deltas.json `delta-2.3-atlas`, Wächter in src/v4/world.js und src/v4/firewall.js)

| # | Ort | Inhalt | Zweck / Fehlerbezug | Kat. | Begründung | Zeichen |
|---|---|---|---|---|---|---|
| E1 | extract.js:25-40; deltas.json:11, :1154, :1080 | quest.offer, Regel „Paid work“, coin.gift für Jobs | private Aufträge | entfaellt | wird im unterstützten Pfad schon gefiltert; toter Vokabularteil | 383 + Typ |
| E2 | deltas.json:7, :940 | Overreach-Arten accept/turn_in/register/guild_listing | Erzähler erfindet Verpflichtungen | vereinfachen | allgemeiner Schutz bleibt; Gildenarten auf accept/turn_in kürzen, guild_listing siehe E3 | 1.299 (gemischt) |
| E3 | deltas.json:10; firewall.js:293, :374 | Verträge nur vom BOARD, sonst overreach guild_listing | Erzähler erfindet Aushänge | vereinfachen | mit Engine-Brett genügt „q.*-IDs sind reserviert“ (N-neu-2) | 149 |
| E4 | deltas.json:9 | Preise und Lohn gehören der Engine | Lohn aus Prosa | bleibt | Engine bleibt verbindlich | 312 |
| E5 | deltas.json:12, :1258; world.js:2930-2965 | listing.gone (taken_by_other/withdrawn), nicht in der ersten Anzeige | Fremdnahme aus der Erzählung | entfaellt | Fremdnahme 0 (rules.json:559); world.js:2956 verwirft taken_by_other für das heutige Brett im c-Pfad | 263 + 124 |
| E6 | deltas.json:14 | Ort nur sparsam, u. a. „contract or search target“ | Ortsflut, Ziele | vereinfachen | Zielorte setzt die Engine (Reach-Ort aus dem Brett); Teilsatz streichen | 240 (gemischt) |
| E7 | deltas.json:18, :1177; world.js:2884-2921 | quest.detail für Kontakte, Routen und Funde | Gedächtnis zum Vertrag | vereinfachen | als reines Gedächtnis (thread/fact) haltbar; Jagd-Korrektur und Behälter-Rückgabe hängen an Erfüllungsbehauptungen | 371 + 252 |
| E8 | deltas.json:21 | Plakette/Zettel nicht neu anlegen | Doppelte Objekte, wenn die Engine sie schon gibt | bleibt | Engine erzeugt die Objekte | 182 |
| E9 | deltas.json:24 | GATHER-Mengen melden | Sammelaufträge | entfaellt | GATHER ist nicht im neuen Brett | 456 |
| E10 | deltas.json:25 | Beweis ist erzählerische Orientierung | Beweisstring-Gate (Review 4.1.2, guild.js:897-898) | entfaellt | Brett schreibt `proof []`; Erfüllung nach guild.js:901-922 | 241 |
| E11 | deltas.json:26, :1216; extract.js:213 | quest.ready MUSS bei erreichtem Ziel; QUEST OUTCOME CHECK | Abschluss ohne Engineweg (Altverträge) | entfaellt | v2, Zählung und Räumung ignorieren quest.ready (guild.js:902-922) | 566 + 483 + 265 je Aufruf |
| E12 | deltas.json:1224; domain.js:445-446; guild.js:936, :951 | quest.ready.alternative überstimmt die Zählung | Ziel „auf anderem Weg“ erreicht, z. B. Tiere aus der Szene gegangen (guild.js:300-305, :896) | entfaellt | widerspricht (b); „vertrieben“ ist im c-Pfad schon Engine-Ausgang (guild.js:300-305 fled) | Teil von 483 |
| E13 | deltas.json:27 | ESCORT nur durch Begleiten | Eskortbehauptung | entfaellt | keine Eskorten im neuen Brett | 298 |
| E14 | deltas.json:1193 | quest.progress | Fortschrittsgedächtnis | entfaellt | Fortschritt aus Zählung/goalState (guild.js:568, :648) | 156 |
| E15 | deltas.json:1236 | quest.close (privater Wortlaut) | Abschluss privater Jobs | entfaellt | Gildenabschluss nur über Engine (turn_in) | 588 |
| E16 | deltas.json:285; catalog.js:688; recovery.js | object.for_quest/anchor, ANCHORS HERE | Questgegenstand aus der Erzählung finden oder platzieren | entfaellt | unter (a) stellt die Engine Ziele selbst; recover pausiert (rules.json:559) | Teil des Objekttyps |
| E17 | deltas.json:184; living.js:1380-1410 | Kreaturzeile und Echo eines Engine-Encounters mit reservierter Ref | Zählung braucht Extractor-Kreatur | vereinfachen | unter (a) kann die Engine die Einzelmitglieder direkt setzen; Beiläufige Fauna bleibt | gemischt |
| E18 | catalog.js:360-381 (Extractor-Katalog :636-712) | questInfo je Vertrag im Extractor | Abgleich READY | redundant | ohne E11 braucht der Extractor nur IDs oder nichts | 1.153 je Jagd und Aufruf |
| E19 | catalog.js:706 | FREE HELP + RECENT COIN HANDOVERS | Münzübergaben ohne Vertrag | bleibt | Münzfluss bleibt | dynamisch |
| E20 | deltas.json:78; commands.js:1072-1081 | expected `desk`, handled_by | Zeuge am Schalter (NPC E2-A) | vereinfachen | Schalterkraft ist Gildenpersonal; prüfen, ob die Engine sie direkt setzen kann (offen) | Typ |
| E21 | firewall.js:274, :317, :331, :305, :323, :367 | Wächter guild_completion, guild_quest_detail, guild_failure, engine_owned_fact | Ausgaben aus Prosa | bleibt (billig) | Code ohne Promptkosten; schützt Altbestand und Engineeigentum | Code |

## 4 · Erzähler (Vertrag v4 und Engine-Block)

| # | Ort | Inhalt | Zweck / Fehlerbezug | Kat. | Begründung | Zeichen |
|---|---|---|---|---|---|---|
| N1 | Vertrag:29 | Ziele/Beweis sind Gedächtnis; keine Tokenbürokratie; „Zettel“ | Beweisphrasen erzwingen Zusatzhürden | vereinfachen | Beweis entfällt im neuen Brett; Rest: „kein Erfüllt/Bezahlt ohne Engine-Zeile“ | 1.187 |
| N2 | Vertrag:30 | Brett stabil, andere nehmen keine Aushänge | Fremdnahme erzählt | redundant | Engine verbietet (rules.json:559, world.js:2956) und Lorebook 28 sagt es | 388 |
| N3 | Vertrag:139 | FREE HELP | private Quests | bleibt | wie P2 | 623 |
| N4 | Vertrag:206-214 | QUEST FRICTION: Komplikation mit lebendem Akteur, aus Ort und Ursache | Quests ohne Spiel | modell_kreativ (vereinfachen) | Kern ist kreativ und bleibt; Liefer- und Eskortbeispiele (:210), Beweisphrase (:212) und Empfänger (:213) entfallen | 2.042 |
| N5 | Vertrag:333 | Engine-Katalog nicht wiederholen | doppelte Brettanzeige | bleibt | Brett bleibt Engine-Karte | 392 |
| N6 | Vertrag:334-339 | Auswahllisten statt Prosa | Lesbarkeit | bleibt | allgemein | 669 |
| N7 | Vertrag:15, 20, 44, 81, 98, 197-198, 218-233, 275, 284, 349, 356 | Agency, NOT DONE, Gildengebäude ≠ Absicht | allgemeine Spielerhoheit | bleibt | nicht questspezifisch | 2.744 (gemischt) |
| N8 | context.js:1211 | guildRule, u. a. „bleibt verfügbar, wenn ein NPC das Papier nimmt“ | Fremdnahme, Gildenablauf | vereinfachen | Fremdnahme-Teil redundant (N2) | 672 |
| N9 | context.js:1321 | questHead: Gedächtnis, kein Abhaken; Lohn und Status gehören der Engine; Lieferklausel | Abschluss aus Prosa, Lieferung | vereinfachen | Lieferklausel erscheint auch bei Jagden (gemessen) | ≈ 572 |
| N10 | context.js:1334 | QUEST PLAY: Komplikation; „let the extractor store quest.ready“ | Fortschritt erzeugen | vereinfachen | Komplikation = N4 (doppelt); quest.ready-Hinweis entfällt mit E11 | ≈ 490-554 |
| N11 | guild.js:843 (eingefügt context.js:1337) | CONTRACT_V2_RULES: Sache erst durch eigene Suche; Vertrag bringt keine eigenen Monster; kein Erfüllt/Bezahlt/Teillohn ohne Engine-Zeile | v2 (Fachplan D) | vereinfachen | Satz 3 ist Kern der Engine-Hoheit und bleibt; Satz 1 dient recover (pausiert, rules.json:559) und geht unter (a) in N-neu-1 auf; Satz 2 (keine eigenen Monster) widerspricht einer Engine, die Ziele auf die Bühne stellt, und muss dann umformuliert werden | 501 |
| N12 | context.js:1347-1350; guild.js:815, :827 | contract_scene / Kurzzeile | Daten des verfolgten Vertrags | vereinfachen | Szene braucht Bühne + Ort, keine Regelwiederholung | dynamisch |
| N13 | Engine-Block (hunt_narrator) | ACTIVE QUEST MEMORY Jagdzeile + Populationen | Gedächtnis der Jagd | vereinfachen | Zählregel mehrfach; Population und Ort genügen | 541 + 242 |

## 5 · Lorebook und weitere Texte

| # | Ort | Inhalt | Zweck | Kat. | Begründung | Zeichen |
|---|---|---|---|---|---|---|
| L1 | Lorebook 22 (Zeile 1092) | QUEST Generation: Ursache, Körper, Reibung | Generierungsgerüst | entfaellt | Schlüssel sind Metawörter („quest generation“, „quest template“), lösen im Spiel kaum aus; erzeugt wird nicht im Erzähler | 814 |
| L2 | Lorebook 23 (1143) | Motiv, Strategie, Schritte | Generierungsgerüst | modell_kreativ | nur als Vorlage für einen schlanken Kreativvertrag (K) sinnvoll | 1.798 |
| L3 | Lorebook 24 (1198) | Komplikationen, Zweige, Folgen | Reibung | redundant | deckt sich mit Vertrag:206-214 | 1.351 |
| L4 | Lorebook 25 (1249) | Private Arbeit und Lohn | private Aufträge | vereinfachen | private Rahmung widerspricht FREE HELP (Vertrag:139); Lohn-Teil auf Kanon kürzen | 1.023 |
| L5 | Lorebook 26 (1302) | Gilde, Ränge, Verträge | Kanon | bleibt | Weltwissen | 1.617 |
| L6 | Lorebook 27 (1351) | Beförderung | Kanon | bleibt | | 770 |
| L7 | Lorebook 28 (1400) | Brett: 5 am Tag, Arten, „never take a listing“ | Kanon Brett | vereinfachen | „recovering a thing“ pausiert (rules.json:559); als einziger Fremdnahme-Satz behalten | 1.077 |
| L8 | Lorebook 60 (2987) | Emblem, Plakette | Kanon | bleibt | | 619 |
| L9 | lore.json:93 guild_contracts | Kunden bestätigen Beweis (Unterschrift, Siegel, Trophäen) | Ersatzlore | vereinfachen | widerspricht Vertrag:29 und `proof []` sowie guild.js:897-898 (Trophäen zählen nicht) | 803 |
| L10 | lore.json:73 adventurers_guild | Gilde | Ersatzlore | bleibt | | 853 |
| L11 | rules_text.json:253 (core.25) | Quest-XP „Double … once“ | #system-Regeltext | vereinfachen | veraltet gegenüber rules.json:437 `reward_multiplier: 5` und progression.js:79-82 | Teil von 253 |
| L12 | rules.json:549 guild.contract | „Guild accepts once the story credibly achieved…“ | alte Vertragsbeschreibung | entfaellt | in src nicht verwendet (grep ohne Treffer); widerspricht guild.js:902-922 | 725 |

## 6 · Brett-Generator `board-5.9` (src/v4/guild.js:1440-1560, content/rules.json:542-559)

| # | Ort | Inhalt | Kat. | Begründung | Zeichen |
|---|---|---|---|---|---|
| B1 | guild.js:1483 | Jagd-, Kull- und Räumungsbullet mit Beweis | engine_ableitbar | Ziel, Menge und Ort aus Population und Profil | 1.018 |
| B2 | guild.js:1490 | keine doppelten Zähljagden | engine_ableitbar | Engine kennt aktive Jagden | 351 |
| B3 | guild.js:1491 | „Engine schreibt Aufgabe und Endzustand“ | entfaellt bei (c) | Hinweis an das Modell über Engine-Pflicht | 190 |
| B4 | guild.js:1496, :1517 | DELIVER/GIVE-Regel plus „Lieferungen ausgesetzt“ | entfaellt | Widerspruch im selben Prompt | 210 + 225 |
| B5 | guild.js:1497, :1499-1502 | Ranggrenzen, Vielfalt, Herkunft, zwei Strukturbeispiele | modell_kreativ | Ton, Anlass und Auftraggeber; Vielfalt der Orte und Populationen kann die Engine wählen | 269 + 215 + 192 + 240 + 227 |
| B6 | rules.json:542; guild.js:1508-1512 | Jagden über F wählen; Art und Habitat; Intro; Körperpläne; erwachsene Tiere; Populationen bindend | engine_ableitbar | alles liegt in Populationen und Landschaftsprofilen vor | 319 + 459 + 184 + 526 + 333 + 330 |
| B7 | guild.js:1515 | FIXED BOARD 3/0/1 + variabel | engine_ableitbar | Slotlayout ist Engine-Sache | 382 |
| B8 | guild.js:1447-1451 / :1455-1459 | variabler Auftrag (reach): Anker, Objective, Level, Ersatzjagd | engine_ableitbar (Name und Aufgabe modell_kreativ) | Ort, Level und Lohn aus Daten | 441 + 359 + 183 + 270 + 248 |
| B9 | rules.json:545 | Lohnrichtwerte je Level | engine_ableitbar | Formel | 288 |
| B10 | guild.js:1521, :1530-1535 | eine DEFEAT; Kull-Menge; „1 bis 4 Objectives / 13 Verben“; Beweis 0-2; GO; GENAU EINE DEFEAT | entfaellt | allgemeines Schema widerspricht festem Jagdschema | 240 + 415 + 262 + 415 + 316 + 299 |
| B11 | guild.js:1537 | JSON-Ausgabeschema | vereinfachen | nur Titel, Auftraggeber, Anlass je Engine-Slot | 807 |
| B12 | guild.js:1555; :1426 ff. | KNOWN DUNGEONS, PLACES OF THIS LAND | engine_ableitbar | Engine wählt Dungeon und Ort | 812 + 459 |

## 7 · Prüfung der drei Annahmen

**Welche Regeln gibt es nur, weil das Modell etwas behaupten kann?**
- *Ziele und Orte:* E6 (Teil), E16, B8 (Ort), B12; dazu der Satz „a contract's thing is not found until …“ in CONTRACT_V2_RULES (guild.js:843, N11).
- *Questgegenstände:* E9, E16, P5, E7 (Behälter-Rückgabe in world.js:2884-2921), recovery.js.
- *Fremdnahme:* E5, N2, N8 (Teil), L7 (Satz). Fünf Stellen sichern denselben Fakt, die Engine schließt ihn schon aus (rules.json:559, world.js:2956).
- *Erfüllung:* E10, E11, E12, E13, E14, E15, N1 (Beweis-Teil), N10 (quest.ready-Hinweis), N4 (:212), L9, L12, P17.

**(a) Die Engine stellt Ziele auf die Bühne (Bühnengesetz):**
- Es entfallen E16 und ANCHORS HERE (catalog.js:688), der Satz „contract or search target“ in E6, B12, B8-Ort und Satz 1 von N11.
- Das Echo in living.js:1390-1405 wird zum Direktweg der Engine (E17).
- Neu nötig ist **ein** Erzählersatz: N-neu-1.

**(b) Es zählen nur Engine-Ankünfte und Engine-Ausgänge:**
- Es entfallen E10-E15 (Typen quest.ready, quest.progress, quest.close; Pflichtregel :26; OUTCOME CHECK in jedem Nutzerprompt), N10-Hinweis, N1-Beweisteil, L9-Beweisstelle und L12.
- Im Code bleiben die Wächter (E21), sie werden aber nur für Altbestand gebraucht.
- `ready_alternative` (E12) widerspricht (b) direkt. Vertreiben ist im c-Pfad schon Engine-Ausgang (guild.js:300-305 `fled`).
- Für neue Verträge ist (b) **heute schon** mechanisch so (guild.js:902-922). Es fehlt nur das Aufräumen der Prompts.

**(c) Brett ohne Modell oder mit schlankem Kreativvertrag:**
- Es entfallen B1-B4, B6-B10, B12 und der größte Teil von B11.
- Bleiben würden B5 (kreativ) und ein Schema aus Titel, Auftraggeber und Anlass je Slot.
- E3 und P16 bleiben als Anzeige- und Reservierungsregeln, werden aber kürzer.
- L1 (Eintrag 22) hat dann keinen Leser mehr; L2 (Eintrag 23) nur noch als Vorlage für K.

**Bleibt nötig:**
- P2, P3-Kern, P4, P9, P14-P16, P18;
- E2-Kern, E4, E8, E19, E21;
- N3, N4-Kern, N5-N7, N11 Satz 3;
- L5, L6, L7 (gekürzt), L8, L10.

## 8 · Neue Minimalregeln (Vorschlag, zusammen < 600 Zeichen)

- **N-neu-1, Erzähler, ≈ 230 Zeichen:** „STAGE: What the engine puts on stage (its lines and ids) is there. Never add, move, remove or resolve a contract target yourself; never state a count, arrival, completion or payout the engine block does not give.“ Ersetzt N1-Beweisteil, N2, N8-Fremdnahme und N10-Hinweis.
- **N-neu-2, Extractor, ≈ 90 Zeichen:** „Ids q.* and engine-staged refs are reserved; never create, close or mark them.“ Ersetzt E3, E5, E11, E14 und E15.
- **K-Vertrag, nur falls ein Modell schreibt, ≈ 250 Zeichen:** je Engine-Slot nur `title`, `client`, `hook`. Fakten wie Ort, Art, Menge, Lohn und Rang stehen gegeben im Prompt und dürfen nicht geändert werden. Der Parser ist total: Fehlt ein Feld, steht ein Datentext statt eines Reparaturaufrufs.

## 9 · Veraltet oder widersprüchlich (gelesen)

- lore.json:93: Beweis durch Unterschrift und Trophäen. Das widerspricht guild.js:897-898 („Trophies in hand are no count“) und Vertrag:29.
- rules.json:549 guild.contract: „story credibly achieved“. Unbenutzt; widerspricht guild.js:902-922.
- rules_text.json:253 Quest-XP „Double“ gegen rules.json:437 (`5`).
- Lorebook 28 nennt „recovering a thing“, aber recover ist pausiert (rules.json:559).
- Brettprompt: DELIVER-Regel (guild.js:1496) neben „deliveries suspended“ (:1517); „1 to 4 objectives / 13 Verben“ (:1531) neben „EXACTLY ONE DEFEAT“ (:1535).
- questHead (context.js:1321) spricht bei einer reinen Jagd von physischer Übergabe (gemessen in hunt_narrator).

## 10 · Offen

- Haben unterstützte Kampagnen (≥ .132) noch laufende Liefer-, Eskort- oder Altverträge ohne v2/count_rule? Davon hängt ab, ob E9-E15, P5 und P11 sofort oder erst mit Migration entfallen. Nicht geprüft.
- Wer emittiert `quest.journey` (domain.js:450-454)? Gilt JOURNEY READY (catalog.js:497-499) auch für reach? Nicht geprüft.
- Treffer auf Jagd-Zählung ohne Extractor-Kreaturzeile (E17): Entscheidung, ob nur engine-gesetzte Einzelmitglieder zählen.
- Kann die Schalterkraft (E20, `handled_by`) aus dem Gildenpersonal abgeleitet werden?
- dungeonWork (context.js:952, 336) und Teilstufe T1 (contractSettlement, guild.js:974 ff.) inhaltlich nicht einzeln bewertet.
- Die Zahl der gemischten Zeilen im Planner (≈ 1.800) ist eine Schätzung, keine Zeilenzählung.
- Wirkung auf Antwortzeiten nicht gemessen (keine Modellaufrufe erlaubt); die Zeichenzahlen sind Promptumfang, keine Latenz.
