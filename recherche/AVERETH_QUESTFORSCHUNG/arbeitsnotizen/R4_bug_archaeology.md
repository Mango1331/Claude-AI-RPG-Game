# R4 – Bug-Archäologie: reale Quest-/Vertrags-/Brettfehler (Avereth)

Stand 15.12.2026. Read-only-Recherche. Produktcode-Bezug: Checkout A0 = `2d6d393d` (Build .292, Paket `4.3.0-c.6.6.292`),
Pfad `<A0-Checkout>`. Doku-Repo: `<Doku-Repo>`.
Zeilennummern "A0:" sind selbst am Checkout geprüft; Zeilennummern ohne "A0:" stammen aus den jeweiligen Reviews (älterer Code-Stand, nur als Beleg zitiert).

Legende Status: **IMPL** = im Code A0 vorhanden; **IMPL-exp** = nur auf Experimentlinie belegt / Herkunft unklar; **PLAN** = geplant/beschlossen, nicht umgesetzt; **PAUSE** = bewusst pausiert; **OFFEN** = weder entschieden noch umgesetzt.

## 0. Quellen (Hauptbelege)

- Ideenregister `ideenregister/register.json` (209 Einträge, 488 Entscheidungen; QUEST-01..18, TECH-20..23). Extrakt der quest-relevanten ENT in `<Arbeitsordner>/_ent_quest.txt`.
- Forschung D: `recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/02_HISTORIE_UND_WIEDERGEFUNDENE_IDEEN.md` (Delivery/Escort/Private-Historie) und `03_USER01_USER20_QUESTBEFUNDE.md` (43 Questbefunde U01–U20, Builds .155–.270).
- User-Runs `testrun_10b/user-*/REVIEW*.md` + `Userfeedback Spielgefühl*.txt`: U08 .205, U21 .276, U22 .277, U23 .283, U24 .283, U25 .284, U26 .286, U28/U29 .287, U30 .288, U31 .289, U32/U33 .290.
- Patchpläne `patch_plans_10b/`: PATCH_RUN11 (.77/.78), PATCH_RUN12 (.79–.82), PATCH_USER04_START_BOARD_STATE (.160), USER07_A/B (.204/.205), REVIEW_USER08_206, PAYMENT_SYSTEM_AUDIT §12.3.

## 1. Übersicht der Fehlerklassen

| # | Klasse | häufigste Ursache | Hauptschutz heute (A0) | Restrisiko |
|---|---|---|---|---|
| C1 | Falsche Erfüllung (false READY/complete) | Extractor-/Narratorbehauptung, falsche Ortsgleichheit, Anzeige ohne Prüfung | Engine-owned Readiness: v2 `goalState`, v1 `contractReady` + `finishReady`-Guards (quest_count, dungeon_clear, delivery) | niedrig für Zahlung; mittel für "gefühlte" Erfüllung (Narration sagt fertig, Engine nicht) |
| C2 | Nicht erkannte Erfüllung (Fortschritt verloren) | Identität/Ort/Extraktion: Kreatur nicht gebucht, falsche Familie, Szenenkontext, Kollektivnomen | Populationen, A4 Kollektivnomen (.289), B1 engine_count READY (.289), Mini-Patch U31 | **mittel-hoch**: größte reale Fehlerquelle, jede neue Familie erbt sie |
| C3 | Unklare/widersprüchliche Bedingungen, Narration ≠ Status | Freitextziele, Text-Labels als Empfänger, "open again"-Noten | v2 Objektive mit Ankern, Korrekturtexte "NOT READY for turn-in yet: …" | mittel |
| C4 | Questgegenstände fehlend/falsch zugeordnet (RECOVER) | Objektidentität, Fundort ≠ Ziel, Kopie, Übergabe als Geschenk, Kauf | ENT-118 Reservierung; RECOVER **pausiert** (ENT-442) | hoch, sobald Item-Familien zurückkommen |
| C5 | Doppelbuchung/-zahlung, Party-Split | Narration wiederholt Zahlung; Reducer überschreibt; Split-Parsing | coin_already_received, guild_payout-Firewall, einmaliger Performance-Key (ENT-123) | niedrig (Gold), mittel (Party-Split, Objekte doppelt) |
| C6 | Fremde Räumungen & Dungeonzyklen | lebende Dungeons, fremde Gruppen, Reset-Zyklen vs. Tagesbrett | ENT-344/350 clear_credit; B6-Annotation (.289) | **hoch für Spielgefühl**: A0 bietet zyklus-geräumte Ebenen weiter an (nur annotiert) |
| C7 | Edit/Swipe/Regenerate/Reload | Revisionsbindung, verworfene Varianten | Revision-Service, F4a-Invarianten, Smokes 77/77 (.289) | niedrig belegt, aber kaum natürliche Belege |
| C8 | Startbrett | Quoten → zweiter Request; Schema-Extrafelder; Brett vor Lesen nicht generiert | S14/ENT-377/384 Einstiegsjagd, ENT-406 Brett bei Ankunft | mittel (Latenz, Fallback-Ketten) |
| C9 | Level/Rang des Bretts | Ökologie statt Spannweite; Quoten | ENT-05 kein PC-Scaling; F = L1–14 | mittel (Monotonie, zu leicht) |
| C10 | Angebote verschwinden / wiederholen sich / doppelt | Reducer-Neuanlage, fehlender "zuletzt erledigt"-Input, Narrator-Katalog | listingsGone (.281), P31 RECENTLY COMPLETED (.288), ENT-50 | mittel (Wiederholung/Déjà-vu) |
| C11 | Narrator erfindet Quests/Belohnungen/Regeln | Fehlender Boardzustand im Kontext; organische NPC-Angebote ohne Buchung | ENT-83, Kanon §6 private_quests:false, boardState-Texte (.287) | mittel (organische Aufhänger verpuffen) |
| C12 | (historisch) Delivery/Escort/Private Jobs | Empfänger als Textlabel, READY vor Abholung, erfundene Arbeit | aus Brett entfernt (.87), private_quests:false (.83) | ruht, Code teils vorhanden |
| C13 | Brettlatenz (Spielfluss) | 1–2 große Generator-Requests | Ankunftsbrett (.287), lokale Gildenroutine (.290 exp) | hoch als Ärgernis |

## 2. Katalog im Detail

### C1 – Falsche Erfüllung

Vorfälle:
1. **U23 .283 R1** (`testrun_10b/user-20261202-141141-283`, Ref `8e94fc35`): REACH-Vertrag `quest.check_the_verge_boundary_stone`, Anker `loc.ashbridge.verge`. HUD-GO führte ins benachbarte Jagdgebiet `realm.duskreach.the_plots_by_the_public_roadside_verge_outside_ashbridge`; M16 Narrator: "am Grenzstein", Extractor meldete `quest.progress`/`quest.ready`. `src/display.js:162` (damals) druckte für **jedes** `quest.ready` ungeprüft "QUEST READY FOR TURN-IN". Aufträge-Tab/contractReady war korrekt → unnötige Rückreise, Abgabe M19/M20 abgelehnt, echter Anker M22, Zahlung M27 45 cp einmal. Ursache: Anzeige druckte Extractor-Claim statt Engine-Zustand; Ortsähnlichkeit (Namensgleichheit "verge").
   Fix: `63c3aaf9` (READY nur aus goalState; Story-"done" für offenes Objektiv → Ablehnung `quest_goal`, Korrektur "NOT READY for turn-in yet: `<reason>`", "Outcome achieved" nur solange erfüllt) + R1-Rest `606540fb` (Memory-Projektion "open again (done earlier…)"). Tests `r283_user23` 6 grün (4/6 rot auf Basis), test:core 3660/3660. Register QUEST-01/QUEST-08.
   A0-Stand: `src/display.js:166–169` druckt `quest.ready` nur noch für **nicht-v2** (`!isV2`), v2 und v1-Zählung READY aus Siegel-Markierung `object.marked … SLIP_READY` (A0 `display.js:195–206`). **IMPL.**
   Nutzerzitat: "dann darf nicht fälschlicherweiße Ready für turn in kommen".
2. **Frühe Kill-Behauptungen**: U28 .287 (X meldet 2/2, quest_count lehnt 1/2 ab, `d257bf64`), U29 .287 M32 (Eber erzählt tot, quest.ready abgelehnt 0/1), U30 .288 M114. Guard: A0 `world.js:3498 finishReady` → `countShort` → `reject(d,'quest_count', …)` + Korrektur "This fixed hunt requires its published engine count; narrative alternatives do not complete it." **IMPL**, zuverlässig.
3. **Historisch Delivery .59** (`fe5cc6d1`): `quest.delivered`, weil READY vor Abholung der Kiste; bloßer Besitzverlust und erzähltes READY galten als Lieferung. .60: Abgabe nur am exakten Ort. (Beleg 02.)
4. **Historisch Private Jobs .76 Run10**: Narrator erfand nach bloßer Annahme die Arbeit, Engine buchte 45 min + Abschluss + Lohn → .83 `private_quests:false` (Kanon §6). A0 `world.js` quest.close: "acceptance or progress text is no performed work". **IMPL (Modus aus)**.
5. **PAYMENT_SYSTEM_AUDIT Sol P1**: "smith offers five copper as a reward once the appraiser approves" → +5 cp als Geschenk gebucht (Versprechen als Vollzug gelesen). §12.3: "READY/Abgabe/Questbelohnung bleiben Engine-owned. Narrator-Lohn oder Geschenk darf sie nicht ersetzen."
6. **Abhängiger Erfolg** .82 `d947645`: "nachträglich abgelehnte Questquelle begründet keinen abhängigen Erfolg".

Relevanz nach .287–.289: Prinzip "Readiness gehört der Engine" ist durchgesetzt. Für **v1-Clears** ist die Readiness selbst ebenfalls Engine-owned: `contractReady` → `clearDone` → `q.clear_credit` (A0 `guild.js:911–915`, Siegel A0 `guild.js:877–878` setzt SLIP_READY aus `contractReady`). Residuum (kosmetisch): die Systemzeile "QUEST READY FOR TURN-IN" erscheint für reine Clears nur, wenn der Extractor `quest.ready` sendet (A0 `display.js:166–169`; die Siegel-Schleife A0 `display.js:200–206` filtert auf `isV2 || count_rule`); der Extractor-Claim wird vorher durch `clearDone` geprüft (A0 `world.js:3517–3520`; v2-Guard `goalOpen` A0 `world.js:3516`). TECH-22 "Räumungs-quest.ready gezielt vermeiden" **OFFEN**. Für neue Familien gilt: jede Familie braucht einen Engine-Prüfer; Extractor-Claim darf nur Hinweis sein (v2: "of a contract v2 the story's quest.ready is only a reminder", A0 `world.js:3579`).

### C2 – Nicht erkannte Erfüllung (Fortschritt verloren)

Vorfälle (chronologisch):
- U05: Boss-Quest blockiert (Kampf-HUD-Bindung). U15 .219: erste vier Wölfe zählen nicht (Populationsabbildung, Fix .219). U18 .266/.267: Quest-Echsen verworfen, Jagd hängt bei 0/4. U20 .270: Verlassen/Rückkehr/Abgabe in einem Zug, Fallen-Halt, Abgabe still verloren (Fix .271 D9/GPR2; .276 Turn-Card). U22 .277: HUD GO + Text "turn in" bucht nur Reise (Modusdesign). (Beleg 03 #15–#17, #22, #25.)
- **U26-02 .286** (`user-20261207-020724-286`): Suche erfolgreich, Narrator findet Schlange, `creature.new` wegen `scene_context` abgelehnt (Szene=Elternort ohne Ankunft) → Jagdfortschritt verloren. Altfallzählung: 300 scene_context-Ablehnungen, 64 verlorene Entitäten.
- **U30 C30-03 .288** (`user-20261213-083903-288`, Ref `a4274641`): "boar sounder"/"wolf pack"/"goblin band": Kopfnomen → `familyOf=sounder` (domain.js:778 damals), `huntWhyNot` "another kind" (guild.js:381 damals), Level-1 ohne Population → Kills nicht gezählt, 0/2. Fix .289 A4 Kollektivnomen (`8166f07d`).
- **U30 C30-04**: Engine zählt 4/2, Status bleibt "active", weil `quest.ready` nur vom Extractor kam (world.js:3341 damals), während `contractReady` die Engine-Zählung nutzt (guild.js:904–910 damals). Fix .289 **B1**: READY aus `contractReady(...).mode === 'engine_count'` (A0 `guild.js:560`; Anzeige A0 `display.js:195–206`).
- **U30 C30-05**: eine Suche = ein Tier, Überlebende als verwaiste IDs; **U31 .289**: Rotte von 8 (`mon.crthornfellsounder_1.._8`), _2–8 per scene.left entfernt; Verfolgung erzeugte neuen Ort `loc.after_the_scattered_boar` und neue Sau-ID mit neuen HP (74, passt zu keinem Individuum). Fix Mini-Patch `fbe79bee` + GPT-U31-REST-01 `d53ae656` (Experimentlinie, ohne Originalexporte mechanisch nachgebaut; "Gezielt ausgeführt: 7/7"). Zahlung trotzdem korrekt (M154 READY, M157 150 Gold/1125 XP).
- **QUEST-18 / P3-R-43002-N8-T1 #49**: aufgehobener Kompass nicht gebunden (Firewall `pc_inventory`; foundInTake braucht `for_quest`, Bericht hatte Anker; namesThing braucht Wort im Namen). ENT-441 **vertagt**.
- **QUEST-15**: RECOVER-Gegenstand anderswo gefunden/als Kopie → 15 `reserved_quest_object`-Blockaden K8–K15 (M3-R-32061, -T1, M4-G-31012, M1-G-31012, M3-M-32045, M3-M-32051).

Root-Cause-Muster (Beleg 03): "Fortschritt scheitert an Ort, Identität und Extraktion, nicht an Questlogik." Alle Fälle sind *Bindungsfehler*: die erzählte Welt enthält das Ereignis, die Engine-Welt nicht (oder mit anderer ID/Familie/Ort).

Relevanz: voll relevant. Die neue Architektur (Planner entscheidet vor der Antwort, ENT-458 Gruppengröße durch Engine) reduziert sie, aber jede neue Familie (FIND, BRING, ESCORT, DEFEAT_ONE, Rettung) bringt einen neuen Bindungspunkt. Restrisiko mittel-hoch. Konsequenz fürs Redesign: Erfüllungsprinzipien so wählen, dass die Bindung **vor** der Narration durch die Engine passiert (Ziel-Individuum/Objekt/Ort existiert mit ID ab Annahme bzw. ab Entdeckung durch Engine-Wurf), nicht durch nachträgliche Extraktion.

### C3 – Unklare/widersprüchliche Bedingungen; Narration ≠ Status

- Beleg 03 #42 (U05): Questziel mit falscher Himmelsrichtung gespeichert. #21 (U01): NPC fragt nach bereits abgegebener Quest. #22 (U02): Rückkehr zur Abgabe erst bei zweiter Narration. #23 (U04/U08/U12/U15): Abgabe gebucht, Thekenzeuge scheitert (Fix .219). #27 (U18): Split korrekt, Narration nennt falsche Beträge (.267).
- QUEST-01 P3-Beobachtung: `#quests` zeigt erfüllten RECOVER neben Notiz "open again".
- Delivery-Historie (Beleg 02): Empfänger als Textlabel (Gretha → Gretha Holt; clerk vs. toll clerk), ähnliche Ortsnamen → Sackgassen; Run11 (.77–.80): null Empfangsbestätigungen, 13 Ablehnungen, erfundene Referenznummern, Platzhalterempfänger. Sol-Gegenreview 25.10.: "kein universeller Fix", Delivery vom Brett nehmen.
- U22 .277: Narrator verteilt Engine-Bossbeute "one each"; Zustand korrekt, zweites `object.move` abgelehnt.
- U29 C29-05: abwesender Holzfäller, 75-Gold-Anspruch bleibt paid:0 nach Zahlung an Clerk → Narrator-Prompt "75 gold owed" (Doppelzahlungsrisiko) → **ENT-453** (Gilde hält Anteil Abwesender).
- ENT-85 (N13): nur Ziele, die durch REACH/FIND/RECOVER prüfbar sind: "Ankunft genügt für bewusstes Aufsuchen, Lokalisierung braucht belegte Entdeckung, Aufklärung braucht wirkliche Erkenntnis."

Guard: v2 Objektive mit Anker (Ort-ID) statt Freitext, A0 `guild.js:527–560 goalText` (inkl. "ALREADY ACTIVE under another contract"), Korrekturtexte A0 `guild.js:622, 653–661`. Restrisiko: Narrator-Erzählung widerspricht weiterhin gelegentlich dem Zustand; Engine bleibt korrekt, Spieler verwirrt. Je komplexer die Bedingungen (Mehrstufen, Alternativen), desto höher.

### C4 – Questgegenstände (RECOVER) fehlend/falsch zugeordnet

- QUEST-15 (s. C2): 15 Blockaden; Kopie einmal als Besitz gebucht (M4-G-31012 #8). ENT-431 (D4: "RECOVER item counts, not place") – laut Register nur auf Experimentlinie, nicht A0 `851f6278` zum damaligen Zeitpunkt.
- QUEST-16 GIVE-DESK: "i hand it over" wurde Geschenk an Clerk → Abgabe unmöglich (P3-R-43002 #23/#24, P3-M-43003 #32 auf N7; M3-R-32061-T1 #12). **ENT-436 beschlossen, nicht umgesetzt (PLAN).**
- QUEST-17: gekaufter Recover-Gegenstand (ENT-440 erlaubt) – **PLAN**.
- QUEST-18: Kompass (s. C2) – ENT-441 **vertagt**.
- U29 C29-10: Belohnungstonikum als Bodenobjekt dupliziert.
- U25 .284: RECOVER "The Warden's Missing Census Ledger" auf Brett; Nutzer: "Neue Questfamilien sind cool… die Vielfalt macht spaß".
- **Pause**: N9-04 (ENT-442, `670d8bfb`) – A0 `content/rules.json` → `guild.board.variable.families.recover.paused: true`, `_paused`: "new boards offer no recover contract until it is reworked (D4, E2, E6 the basis); contracts already listed or taken keep their rules". A0 `guild.js:1362` ("only the families not paused … none left, the slot is a hunt"), `guild.js:1431 offeredFamilies`, `guild.js:1435 variableShape` (REACH_SHAPE ohne recover). **PAUSE, im Code wirksam.**

Root cause: Gegenstandsidentität entsteht im Narrator (Fund, Kauf, Kopie, Übergabe), die Engine muss sie nachträglich einer reservierten ID zuordnen; jede Abweichung (anderer Ort, anderer Name, anderer Empfänger) bricht die Kette. Restrisiko hoch. Lehre: Item-Ziele brauchen (a) Engine-Materialisierung des Gegenstands beim Fund-Ereignis, (b) großzügige Übergabe-Semantik an der Theke (ENT-436), (c) "Gegenstand zählt, nicht Fundort" (ENT-431), (d) explizite Duplikatpolitik (ENT-432 harmlose Duplikate ok).

### C5 – Doppelbuchung/-zahlung; Party-Split

Positive Bilanz: Doppelzahlung aus Narration wurde **zuverlässig** blockiert (Beleg 03 #24: U01, U12, U15, U18; U21 M44; U22; U30 `coin.gift:guild_payout` M28/M54/M102, `coin_already_received` M202; U31 Verkäufe 565→717 ohne Doppelzahlung; U32 `coin_already_received`). T6 (.281 Etappe 1): Coin/XP gegen Vorwert gefaltet. ENT-123 Performance-Key einmal. U08 .205: Abgabe 90 cp + 450 XP genau einmal, obwohl desk_handler Zeugenzitat ablehnte.

Fehler:
- **F0 (QUEST-08)**: `quest.created` überschrieb im Reducer bestehende ID → .281 diagnostiziert Doppelanlage (ENT-340). GPT-Gegenreview **E1-01** ("destruktive Neuanlage im Reducer") laut Register **OFFEN**.
- **U21 .276 R2-01** (`user-20261130-143042-276`): questgebundene Abrede (Doran) ohne Gebühr → 0 cp; XP an alle 5, Geld nicht (`party_rewards.js recordWork/vestQuest/settleQuest`; `party.js termsFrom` L176–213 "splitPot evenly"). Fix .277 (ENT-70).
- **U22 .277**: Split still 80/80 statt 96/64.
- **U29 C29-05** → ENT-453 (s. C3). C29-10 Objektduplikat.
- **QUEST-03**: überlappende Jagden ohne Doppelanrechnung – **OFFEN** (ENT-79: spezifisch vor allgemein, Kill zählt einmal; .120: "Die flexiblere Zuordnung einzelner Kills zu überlappenden Verträgen bleibt eine spätere Idee. Jetzt werden neue doppelte Jagdaufträge verhindert." `docs/PATCH_GUILD120_IDENTITY_AND_HUNT_DUPLICATES.md:17`).

Restrisiko: Gold niedrig; Objekt-Duplikate und Party-Anteile mittel; Überlappung (mehrere Verträge, ein Ereignis) wird mit freieren Familien relevanter (z. B. Jagd + "finde die Ursache" am selben Ort).

### C6 – Fremde Räumungen & Dungeonzyklen

- Beleg 03 #12 (U01, U04): bereits geräumte Ebene erneut gelistet. #31 (U07): Ebene teilweise von fremder Gruppe geräumt. #11: fremde Abenteurer "nehmen" Quest nur erzählerisch (Fix .269).
- **U24 .283** (`user-20261202-204327-283`): Grey Pennants hatten Glimmerdeep F1 (Käferpaar) im ersten Zyklus vorgeräumt; M45 `dungeon.cleared` pc 2/others 1, Kredit pc (living.js:1038 damals: ≥ Hälfte der Slots + Boss). Vertrag voll bezahlt, aber 300 XP + Beute verloren (keine Reservierung, ENT-344). Nutzer: Dungeon "etwas leer". QUEST-04.
- **U30 C30-17 .288**: Brett bietet Clear täglich an, obwohl F-Ebene erst nach 3 Tagen zurücksetzt (`renewText` nur im Dungeonpanel). Fix .289 **B6**: nur Annotation.
- U19 .269 #37: PULSE-Umweg landet im Quest-Dungeon.

Entscheidungen: ENT-344 (DQ1-B: gelistete Angebote bleiben bis Tagesablauf, angenommene Clears bleiben über Resets aktiv, fremde Gruppen räumen wirklich, Alaric bekommt keinen fremden Sieg); ENT-350 dauerhafter Clear-Kredit; ENT-348 Floor-Instanz; ENT-346–349; ENT-351 Weltbestand vs. Veröffentlichung vs. Spielerwissen.

A0-Code:
- `living.js:299–302`: `q.clear_credit = { dungeon, floor, instance, cycle, turn, minute }` – **IMPL** (ENT-350).
- `living.js:1143 clearDone`: Texte "cleared by him before he took this contract; once the level renews, his clear of it counts…" / "cleared by another company; the contract stays his: once the level renews…" – **IMPL**.
- `guild.js:541–545` (B6): `const cycle = done ? \` · level ${clear.floor} already cleared this cycle (${done.credit === 'pc' ? 'by him' : 'by others'}); the Dungeon ${renewText(s, x)}: only his clear after the renewal fulfils it\` : '';` – nur Annotation in goalText.
- `guild.js:1555` Generator-Prompt "KNOWN DUNGEONS NEAR THIS BRANCH … At most one listing may be clearance work …" – **kein Filter** gegen in diesem Zyklus geräumte Ebenen.
- `living.js:1253 renewText` ("renews in ${time}${held}").

**Widerspruch zum neuen Eigentümerwunsch**: A0 veröffentlicht weiterhin Clear-Angebote für Ebenen, die in diesem Zyklus schon geräumt sind (eigene oder fremde Räumung) und markiert sie nur. Gewünscht: Clear nur anbieten, wenn das Ziel im aktuellen Zyklus tatsächlich räumbar ist (nicht von Fremden geräumt, nicht bereits angenommen, kein bereits verdienter Clear-Kredit). Außerdem: fremde Vorräumung ohne Reservierung kostet XP/Beute (U24) – Designfrage, ob angenommene Clears die Ebene reservieren.

### C7 – Edit/Swipe/Regenerate/Reload

- U11 .211 (`user-20261125-005145-211`): Edit + Swipe → `avereth_inactive=true`, sichtbare neue Prosa mit altem X/HUD, Schlaf bereits gebucht; Spieler: Narrator ohne Engine. Allgemeiner Revisionsfehler, nicht quest-spezifisch.
- U21 .276 UI-02: Brettziele in "Wege & Ziele" schon vor Narration; Swipe behält Brett (gewollt), Löschen M11 entfernt alles.
- U22 .277: Narrator-Neustart ohne doppelte Brettbuchung.
- U29 REVIEW_02 Forderung: "Save/Load, Swipe/Edit/Regenerate und Wiederbegegnung konsistent halten, verworfene Varianten nicht dauerhaft reservieren".
- Tests: `r281_d1a_acceptance` (Brett, Anker, Swipe, Regenerate, Teilabrechnung, Save/Load); Startbrett-Smoke "Teilabrechnung mit Regenerate und Swipe … Edit"; .289 campaign_current smoke 77/77 inkl. reload/swipe/regenerate/edit; F4a-Invarianten (TECH-23: 44 Chats/3.835 Records, 0 Verletzungen); `world_jobs` revisionsgebunden.
- U23/U30: "Keine Swipes im Upload" / "Kein gespeicherter Alternativswipe … nicht gleichbedeutend mit Nachweis nie gelöschter Swipes"; U30 snapshot_02 ein Swipe M144 ohne Befund.

Bewertung: **keine natürlichen Quest-Fehler durch Swipe/Edit in U21–U33 belegt**; Schutz stützt sich auf Testsuiten. Restrisiko niedrig-mittel; steigt mit (a) lokalen Routinen ohne Modellzug (.290 exp Gildenroutine), (b) Brettgenerierung als eigenem Job, (c) neuen Item-/Fundereignissen. Jede neue Erfüllungsart muss rein aus Events faltbar sein (kein Seiteneffekt außerhalb der Revision).

### C8 – Startbrett

- Beleg 03 #5 (U03, U10, U12): Brett scheitert ganz, Narrator spielt leeres Brett (Fix .159/.208). #4: Brettlesen 105–148 s, zweiter Vollrequest. #3 (U04–08, 14, 18): Narrator listet Katalog doppelt – Ursache .160: `commands.js board.read` "show exactly these…" (PATCH_USER04_START_BOARD_STATE).
- **USER07_A .204/.205**: globale Novizenquote (Pflicht L1-Einstieg-Einzeljagd + mittel L4–7 + oben L8–14) erzwang vollen zweiten Brettrequest; I6 Ashbridge 61,95 s + 56,17 s. Entscheidung: "Die Gilde darf an einem Tag fünf für Alaric zu schwere oder fünf für ihn leichte Aufträge aushängen". L1-Minor-Einzeljagd max. 35 HP/10 ATK.
- **U08 .205**: Schnappschildkröten-Anker → zweiter Brettrequest 55,6 + 60,2 s = 115,8 s; .206 `cecc2c37` lokaler parseInitialBoard-Fix (aquatic → armored_beast; Pike-Heron-Guard).
- **.282 K3 `addd9f5e` S14 / GPT-282-04 board-5.7**: Engine-Einstiegsjagd (QUEST-05 "S14 limit"); ENT-377/384: Garantie über echten gültigen Fallback; ENT-117: Fallback-Jagd ohne Extra-Call. U23 S14: Einstiegsjagd sofort genommen, wenn einziger Grund.
- **U24 .283**: zweiter Brettrequest 74 s wirkungslos, weil Extrafelder `habitat.species_id`/`where` den S14-Fallback blockierten. **U29 .287**: Extrafeld `habitat.place` → Wiederholungsrequest.
- **U26-01 .286**: Brett vor Lesen nicht generiert → Narrator: "mostly bare", "bigger crews clear off what's posted", erfundener alter Aushang; M11 zwei Generatorcalls 79,5 + 88,0 = 167,5 s. Fix .287 QUEST-06/ENT-406 (`0f3ef322`, GPT-287-01 `b4abc8ab`): `runtime.js arrivalBoard`, `guild.js postBoard`, `context.js boardState` ("posted, unread … Do not describe the board as empty… name or invent no contract" / "not confirmed"); `guild.tried` einmal pro Halle/Rang/Tag.
- A0: `guild.js:1804, 1833 (INTRO_MISSING), 1883, 1947, 1953 introHunt` (= level 1, qtype minor, DEFEAT qty 1, Familie hunt). **IMPL**.

Bezug Eigentümerwunsch "erstes Brett ≥1 machbarer Kampfauftrag L1–4": A0 garantiert nur **L1 minor Einzeljagd** (introHunt), nicht ein Band L1–4. Wunsch ist weiter gefasst → Anpassung nötig, aber Lehre aus .204: Garantie **nie** per Quote im Prompt mit Neu-Request erzwingen, sondern lokal (Engine-Fallback/Reparatur eines Slots) erfüllen.

### C9 – Level/Rang des Bretts

- .204/.205 Novizenquote entfernt (s. C8). ENT-05: keine Skalierung auf PC-Level. .263: F = L1–14, E = L15–29, Beförderung 5 Verträge + Power-Rank.
- **U30 C30-12 .288**: schwache Gegner/schnelles Leveln (XP-Formel 12×level×5×rank gap, keine Level-Gap-Skalierung innerhalb Rang; L1→L13 in 121 Zügen); Brettjagden ökologisch L4–7. ENT-462 Test-XP ×1,5. U32/U33: Level 4→8 bzw. 10 in einer Sitzung.
- QUEST-14: Clear-Level aus Floor (living.js clearReference; Boss-Spannen-Untergrenze; F → 5/standard); qtype fehlt → immer standard; natürlicher F1-Clear zahlt 50–180 cp. ENT-111/169.
- U30-15: Nutzer will freiere Questschwierigkeiten.

Restrisiko: Monotonie in Stufe/Belohnung; der Wunsch nach größerer Zufallsvarianz innerhalb F (L1–14) kollidiert nicht mit ENT-05, muss aber Engine-seitig gewürfelt werden (nicht dem Generator überlassen, sonst Klumpung).

### C10 – Angebote verschwinden / wiederholen sich / doppelt

- QUEST-08 R-Befunde (.281): `listingsGone` – ein Pfad mit Grund für verschwindende Angebote (A0 `guild.js:225 withdrawn`, `2244 expired`, `2259 listingsGone`, `2285 taken_by_other`); R1 Wissen nur beim Lesen; R2 Statusübergänge im Reducer; R5 Vertragsobjekte überleben Reset. **IMPL.**
- **U29 C29-09 .287**: Tag-2-Brett bot bereits erledigten REACH "Check the Charcoal-burner's Hut" erneut an; Warrens-Clear 60 → 120. Ursache: Brett-Input ohne "zuletzt erledigt". Fix .288 **P31** (A0 `guild.js:1574–1595`: "RECENTLY COMPLETED HERE (last 3 days): … Prefer variety; repeat one only when the world gives a reason (a new individual, a returning population)"). Nur Prompthinweis, kein Validator.
- **U30-03/15/C30-19 .288**: trotz P31 erneut "Goblins Mill Ford"; Déjà-vu, gleiche Muster.
- ENT-50: Narrator-Brettduplikation tolerieren; U32-08 .290: Questkarten im Narratorfenster doppelt (Prompt + HUD + Bühnenbuch).
- Abgelaufene ungenommene Angebote: korrekt (ENT-344).

Restrisiko: Wiederholung ist ein Fun-Problem, kein Buchungsproblem; ein Prompt-Hinweis allein reicht nachweislich nicht (U30).

### C11 – Narrator erfindet Quests/Belohnungen/Regeln; organische Aufhänger verpuffen

- Fremde Abenteurer "nehmen" Quests nur erzählt (Fix .269). Leeres Brett erzählt (U03/U10/U12, U26). U26 M8: falsche Gildenregel (Bezahlung bei Annahme); M10 erfundener Aushang. U18: im NPC-Gespräch genannte Quest fehlt auf dem Brett.
- Beleg 03 #32/#33/#34/#36: organische NPC-Anfragen (Fuhrmann, Bren, Tomas, Jobangebot 120 cp) bleiben ungebuchte Fäden. #19 (U01): Folgequest endet nach ungebuchter Reise/Schleichen.
- U32 M64: Spontanangebot 50 Gold wegen `no_action_anchor` nicht gebucht (Handel, aber gleiche Mechanik).
- Entscheidungen: ENT-83 (keine narrator-erfundenen mechanischen Belohnungen), ENT-06/Kanon §6 (keine Privatquests/Trophäen), ENT-02 (keine geskriptete Hauptquest), ENT-82 kausale Folgequests (max. 1 pro Brett) – QUEST-10 **OFFEN**, ENT-115 Item-Belohnungen ≤ fine.

Restrisiko: Buchung geschützt; *Spielgefühl* leidet, weil "echte Abenteuer"-Aufhänger, die der Narrator selbst erzeugt, nie zu Verträgen werden. Kanal fehlt: organischer Anlass → Gildenangebot (QUEST-10/ENT-82).

### C12 – Historisch pausierte Familien: Delivery, Escort, Private Jobs

- Delivery: .59 `fe5cc6d1` (s. C1), .60, .75 (Brett 2 Jagden/2 Lieferungen/1 Clear), .77–.80 Run11, .87 `1584dd73` Nutzerauftrag 4 Jagden + 1 Clear (sonst 5 Jagden), Delivery pausiert. QUEST-02: Code bleibt (guild.js:720 `noDelivery`; runtime.js:778, Register-Angaben). ENT-80/128: HANDOVER/BRING Phase 2.
- Escort: READY erst nach gemeinsamer Reise (c.6.6.4: "Alaric walked to the quarry gate alone, the pay wagon came in, READY and paid" – A0 `world.js` finishReady-Kommentar); Escort am Wegrand zurückgelassen (c.6.6.13); Run1 Novizen-Escort 90 cp vs. 4–5 Räuber.
- A0: `guild.js:1515` "Escort is not generated on this board."
- Beleg 03 Muster: kein Spieler hat explizit nach Delivery/Escort/Ermittlung/Rettung gefragt; Wunsch ist "echte Abenteuer", Höhlen, Banditenverstecke, Wunder.

### C13 – Brettlatenz

U08 115,8 s; U23 112,8 s; U24 +74 s; U26 167,5 s; U28 Tageswechsel 2 Requests ≈ 151 s; U32 M5 82,3 s; U33 47,6 s. Nutzer U28: "Quest Generierung bleibt weiterhin harter ausreise was Performance angeht". .290 exp: lokale Gildenroutine (`action_input.guildRoutine=true`, `command.llm=null`, kein N/X-Paar) für Registrierung/Annahme/Abgabe – U33 fünf lokale Gildenantworten, korrekt; Lücke: `memory.recorded` fehlt, Personenkarte 170-Zeichen-Grenze schnitt bezeugte Annahme ab (Codex-Gegenreview U33).

## 3. Fun-Beschwerden (Originalton)

- U23 .283 (REACH): "Neue QUest ausprobiert. war sehr ereignislos".
- U24 .283: Dungeon "etwas leer"; QUEST-04 Dungeon-Vielfalt.
- U25 .284: "Neue Questfamilien sind cool… die Vielfalt macht spaß" (positiv, RECOVER/REACH-Einführung).
- U30 .288: Déjà-vu, Brett wiederholt Muster, freiere Queststärken gewünscht; schwache Gegner/zu schnelles Leveln.
- U01–U07 (Beleg 03): "Spiel geht faktisch von Quest zu Quest"; Wunsch nach Höhlen, Banditenverstecken, Wundern. Muster-Satz Beleg 03: "Das Board ist der lästigste Questmoment, die Questmechanik ist robust."
- U28: Brettlatenz. U32/U33: Brett im Narratorfenster doppelt; Aufträge-Tab soll in der Halle sofort alles zeigen; Annahme/Abgabe ohne Narrator (umgesetzt exp .290).
- U21: Gefährten kennen nach Abschluss Namen nicht; Clerk erinnert Party-Abgabe nicht (U33 erneut: Erinnerung der lokalen Routine prüfen).

## 4. Doku/Code-Widersprüche und Statusunklarheiten

1. **B6 vs. Eigentümerwunsch**: A0 bietet zyklus-geräumte Clears weiter an (`guild.js:541–545` Annotation; `1555` Prompt ohne Filter). Wunsch: nur tatsächlich räumbare Ziele.
2. **Startbrett-Garantie**: A0 `introHunt` = L1/minor/1 Gegner; Wunsch L1–4 "machbar". Register QUEST-05 notiert "S14 limit".
3. **QUEST-15/ENT-431**: Register sagt D4 nur auf Experimentlinie, nicht A0 `851f6278` (damals). .289-Experimentlinie wurde danach verbindliche Basis (U31: "architektur offiziell als neuer standart freigegeben", `9bef629d`), A0 ist .292. Ob ENT-431 im heutigen A0 steckt, ist irrelevant, solange RECOVER pausiert ist (`rules.json recover.paused: true`), muss aber vor Reaktivierung geklärt werden.
4. **Zählungs-READY**: Bis .288 kam `quest.ready` für v1-Jagden nur aus dem Extractor (C30-04); seit .289 B1 aus Engine. Für v1-**Clears** ist Readiness/Siegel Engine-owned (clear_credit), nur die READY-Systemzeile hängt noch am Extractor-Claim (A0 `display.js:166–169` vs. Filter `display.js:200`); TECH-22 offen. Asymmetrie zwischen Familien.
5. **E1-01** (destruktive Neuanlage im Reducer, QUEST-08) laut Register offen; nicht im A0 verifiziert.
6. **U31 Mini-Patch** (`fbe79bee`, `d53ae656`) ohne Originalexporte nachgebaut; "Volle Suiten, Replays und ST wurden auf Auftrag nicht wiederholt".
7. **Versionsgleichheit**: U32-Review: "dieselbe Versionsnummer unterscheidet regulären Stand und Experiment nicht"; Installations-SHA in Nutzerläufen nicht belegt.
8. **QUEST-02**: Register verweist auf `guild.js:720 noDelivery` – Zeilennummer im A0 nicht gegengeprüft (Dateien haben sich seit .281 verschoben).

## 5. Ableitungen für "wenige zuverlässige Erfüllungsprinzipien"

Aus der Fehlergeschichte ergeben sich fünf mechanische Primitive, die bereits zuverlässig laufen oder nahe dran sind – und die Fehlerklassen, die jede Familie erbt:

| Primitive | heute | Zuverlässigkeit (Beleg) | erbt Fehlerklasse |
|---|---|---|---|
| **ARRIVE(anchor)** – Engine-Reise erreicht Ort-ID | REACH v2 | gut seit R1-Fix; Risiko: ähnliche Ortsnamen/Nachbargebiet (U23) | C2/C3 Ortsidentität |
| **COUNT(population, n)** – Engine zählt Siege einer Familie | Jagd v1 | gut seit .289 A4/B1; Risiko: Gruppen/Flucht/neue IDs (U30/U31) | C2 Kreaturidentität |
| **CLEAR(floor, cycle)** – Clear-Kredit an Vertrag | Clear v1 | gut (clear_credit ENT-350); Risiko: Zyklus/Fremde (U24, C30-17) | C6 |
| **HOLD/HANDOVER(object-id)** – reserviertes Objekt in Besitz / an Theke | RECOVER v2 (pausiert) | schwach (15 Blockaden, Geschenk-Fehler) | C4 |
| **DEFEAT_ONE(individual-id)** – benanntes Individuum besiegt | Boss/Clear-Boss implizit; Familie Phase 2 | gut, wenn ID vor Begegnung existiert | C2 |

Querschnittsregeln, die jede neue Familie einhalten muss (alle durch reale Vorfälle begründet):
1. Readiness ausschließlich aus Engine-Zustand; Narrator-/Extractor-Claim = Hinweis + Korrekturtext (U23, U28–U30).
2. Zielidentität (Ort, Individuum, Objekt) existiert mit ID **vor** der Erfüllungsszene; Erfüllung ist ein Engine-Ereignis (Reise, Kampf, Fund-Wurf), nicht eine Extraktion (U26-02, C30-03, QUEST-18).
3. Keine Empfänger/Orte als Freitextlabel (Delivery-Historie).
4. Angebote nur, wenn mechanisch im aktuellen Zustand erfüllbar (C6, C29-09).
5. Garantien (Startbrett, Vielfalt) lokal durch Engine-Fallback, nie durch Prompt-Quote mit Neu-Request (.204, U24, U29).
6. Ein Ereignis zahlt einmal; Überlappung explizit regeln (QUEST-03).
7. Alles faltbar aus Events (Swipe/Edit/Reload), auch lokale Routinen.

## 6. Offene Fragen / Überraschungen

- A0 bietet geräumte Dungeonebenen im selben Zyklus weiter an (nur Text-Annotation) – direkter Konflikt mit dem neuen Wunsch.
- Startbrett-Garantie ist enger als gewünscht (nur L1-Einzelgegner).
- Für v1-Clears hängt nur noch die READY-Ansage (nicht die Readiness) am Extractor (TECH-22 offen) – Ansage-Asymmetrie zwischen Familien.
- RECOVER ist im Code wirksam pausiert; Wiederaufnahme hängt an ENT-431/436/440/441 (zwei davon nicht umgesetzt, eine vertagt).
- Überlappende Verträge (QUEST-03) sind nicht gelöst – mit freieren Familien steigt das Risiko.
- Keine natürlichen Swipe/Edit-Questfehler in U21–U33; Schutz beruht auf Suiten, nicht auf Feldbelegen.
- Die zuverlässigste Fehlerquelle ist nicht die Questlogik, sondern die Bindung von Erzählung an Engine-Identitäten.
- REACH gilt mechanisch als stabil, spielerisch als langweilig – Ankunft allein ist kein Abenteuer.
- Organische NPC-Angebote verpuffen systematisch (kein Kanal zum Brett, QUEST-10 offen).
- Wiederholung trotz P31 belegt: ein Prompt-Hinweis reicht nicht, ein Engine-Filter/Gewicht fehlt.
