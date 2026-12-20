# Linse „sozial" – NPCs, Begleiter, Beziehungen, Verhandlung, Kapitulation, Fraktionen, Ruf, Ziele

**Stand:** Produkt A0 .324 (`c3c9b121`), nur gelesen. Planungsdokumente aus `main-docs`. Alle Proben liegen unter `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/sozial/` (p1–p9). Keine Produktänderung, keine Modellaufrufe.

**Kurzurteil aus Sicht eines RPG-Designers:** Avereth hat eine der gründlichsten *Buchhaltungen* sozialer Vorgänge, die ich in einem LLM-Spiel gesehen habe (Belegpflicht für jede Zusage, Anteile, Ansprüche, Namenswissen, perspektivgebundene gemeinsame Geschichte). Es hat aber fast kein soziales *Spiel*: Soziale Handlungen haben kaum mechanische Folgen, die Engine stellt dem Spieler keine sozialen Entscheidungen mit Einsatz, und wo es eine mechanische Konsequenz gibt, bestraft sie ausgerechnet Gnade. In den Spieltests des Besitzers kommt die soziale Schicht praktisch nicht vor (Probe p2: 0 Haltungsnotizen, 0 Haltungsbuchungen in 668 Nutzerzügen).

---

## 1 Wie es wirklich funktioniert

### 1.1 NPCs entstehen als Kampfprofil, nicht als Person mit Zielen
- `src/npcgen.js` baut ausschließlich Kampfwerte: Vorlagen aus `content/npc_templates.json` (`ruleset_2`: commoner L1–3, laborer L1–4, hunter L1–5, guard L2–8, bandit L1–6, hedge_mage L1–6, adventurer L1–14, `experienced` L15–29). Statverteilung 2/2/1 nach Priorität (`distributeFreePoints`, npcgen.js:79), zwei Starterskills nach Rolle (`chooseStarters`, npcgen.js:107).
- Temperamente (`skittish/cautious/aggressive/defensive`) existieren nur noch auf dem Legacy-Pfad; im Produkt (`ctx.c`) entscheidet kein Temperament (combat.js:1201–1204, 1248–1256).
- Persönlichkeit, Wünsche und Beziehungen entstehen **ausschließlich aus Erzählung**, die der Extractor zurückliest.

### 1.2 Was die Engine über Beziehungen speichert
| Baustein | Code | Mechanische Wirkung |
|---|---|---|
| Haltungszahl `rel.<id>.attitude.pc` (−100…100) | delta.js:700–725, policy.js `STANCE = 20` | Nur noch Kampfseite: feindlich ≤ −20 (darf Gewalt eröffnen, `opensViolence`), verbündet ≥ +20 (Seite im Kampf, scene_handles.js:322). V4 setzt nur genau ±20 oder 0 (delta.js:713). |
| Haltungsnotiz (`memory.regard`, 12 Facetten) | knowledge.js:932–1005 | **Keine.** „Never a sum, a score or a number." Max. zwei aktuelle Notizen; Leser: Narratorkarte, Hinweisplatz (hint_slot.js:363–374, nur gratitude/obligation), Einladungsaufruf. |
| Anker `voice/manner/interest` | Kanon §3 E3 | Keine; nur Kontext. |
| Eigenes Anliegen `agenda` | knowledge.js:1007 (`ownConcern`) | Ausdrücklich keine: „nothing mechanical reads it". |
| Salienz 0–4 | knowledge.js:1041 | Nur Kontextauswahl. |
| Gemeinsame Geschichte | knowledge.js:845 (`sharedHistory`) | Projektion für Karten und Einladung; keine Regelwirkung. |
| Threads (promise, debt, rumor, plan …) | threads.js | Nur die Erzählung löst sie; kein Bruch hat eine Folge. |

### 1.3 Party
- **Einladung** (party_actions.js:225–275): genau ein Modellaufruf je Einladung. Nutzlast (Probe p4, echter User22-Zustand): Name, Merkmale, Beruf, Ort, Bedingungen, Aufträge, gemeinsame Geschichte. **Nicht enthalten:** Alarics Level, Machtrang, Gildenrang, Taten; das Level der eingeladenen Person (bei Dole noch nicht materialisiert). Antwort: accept / decline / counter (nur fester Goldbetrag aus einem gelisteten Auftrag).
- **Ablehnungssperre:** dieselbe Einladung wird nach Ablehnung nicht erneut gefragt, bis sich Status, gemeinsames Ziel, Bedingungen oder ein belegter Meinungswechsel ändern (party.js:38–50; Probe p4: „Dole has already declined this invitation.").
- **Abreden:** gleicher Anteil, Hälfte des Auftrags, feste Gebühr, Vorschuss/Teilzahlung, Sachbeute, Erlösanteil. Alles andere (60:40, Prozent, Drittel) ist „PARTY DISCUSSION" ohne Buchung (party.js:66–176). Der Party-Code umfasst rund 1 970 Zeilen (party.js, party_actions.js, party_rewards.js, surrender.js, fight_help.js, party_line.js, ui_party.js), überwiegend Belegprüfung von Freitext.
- **Taktik:** Anfrage = eigener Modellaufruf und Alarics Zug, außer die Abrede gibt ihm die taktische Führung (party_actions.js:160–190).
- **Kampfhilfe ohne Party** (fight_help.js:1–5, 68): ein Modellaufruf, „no party, no share of reward or loot"; Helfer stehen nicht in `enc.participation` (combat.js:338–344) und bekommen keine XP.

### 1.4 Belohnungsteilung
- Kampf-XP: ein Pool je Begegnung, gleich verteilt auf überlebende Teilnehmer (combat.js:2160). Der Pool selbst ist am Rang des PCs bemessen und wächst nicht mit der Gruppe (Kanon Party D4).
- Quest-XP: gleich auf `party_work` verteilt (guild.js:962). Gildenlohn: Sonderansprüche zuerst, Rest gleich (party_rewards.js:147–205).
- Sachbeute bleibt beim Träger, typisch Alaric (Party D6). **Damit kostet ein Begleiter XP und Gildenlohn, aber keine Beute.**
- Begleiterentwicklung: Level-up verteilt 5 Punkte automatisch nach Vorlagenpriorität (progression.js:68–72), PP aus eigener Skillnutzung. Keine neuen Skills, Evolutionen, Käufe (ENT-108 zurückgestellt). Ihr Gold liegt ungenutzt auf dem Bogen (Probe p1: Dole 85 Gold, Brenna/Sera/Tam je 12–13).

### 1.5 Kapitulation und Verhandlung
- **Alaric kapituliert** (surrender.js): Hauptaktion; Bedingungen je Gegenstand/Münze mit wörtlichem Zitat (offer/give/drop); die Erzählung entscheidet über Annahme/Ablehnung/ein Gegenangebot; der Extractor muss jede Zustimmung einzeln belegen (surrender.js:211–347). Kein Wurf (KAMPF-07 zurückgestellt).
- **Ein Gegner gibt auf** nur durch eine erzählte Absicht (combat.js:1240–1243). Ohne Absicht greift jede Person im Produktpfad an, solange sie lebt (combat.js:1248–1256, Kommentar: „flight and surrender come from the story's intent, never from a label").
- **Kampfregie:** Im Standardmodus `adaptive` wird der Beat „ein ansprechbarer Gegner ist schwer verletzt" (combat_director.js:156) nur dann voll erzählt, wenn der Gegner bekannt, Elite oder Boss ist (`socialBeat`, :253–266; Stimme `adaptive`, :69). Ein gewöhnlicher Bandit bekommt einen Kommentar ohne Extraktion: **es kann keine Absicht entstehen.**
- **XP und Beute bei Kapitulation:** Ein kapitulierter Gegner gibt 0 XP und keine Beute (Kanon §5; loot.js:14, 108). Wird er danach erschlagen, zählt seine volle Defeat-XP einmal (combat.js:576–590). Ein Kopfziel (Boss/Wache eines Auftrags) gilt durch Kapitulation an Alaric als erledigt (quests/blocks.js:73–77).

### 1.6 Fraktionen, Ruf, rivalisierende Gruppen
- `content/lore.json`: sechs Fraktionen (Gilde + fünf Reiche), rein als Lore und Ortszuordnung.
- Einziger sozialer Status: Gildenrang Novice…Legend, Beförderung nach 5 vollen Aufträgen des Rangs (guild.js:1111–1147).
- Rivalisierende Abenteurergruppen existieren mechanisch: 2 je Dungeon, 2–4 Personen, mit Anführer und Zugehörigkeit (living.js:135–148, rules.living: `parties: 2`, `visit_pct: 35`). Sie räumen Slots mit eigenem Credit („dealt with by another company"). Interaktion nur erzählerisch.

---

## 2 Entscheidungen des Spielers

### Echte Entscheidungen (mit mechanischem Einsatz)
1. **Solo oder Gruppe** – Sicherheit gegen XP- und Lohnanteil. Probe p5 (120 Seeds je Zelle, Krieger L3, Produktkampf): drei Wölfe L3 solo 100 % Sieg, 27 % HP-Verlust, **540 XP**; mit drei Begleitern 98 %, 1 % HP-Verlust, **133 XP**. Vier Goblins L4: solo 100 % Tod; mit einem Begleiter 77 % Sieg und 504 XP.
2. **Nach oben kämpfen mit Gruppe** – Rangabstand verdoppelt die Defeat-XP. Mit drei L3-Begleitern gegen zwei E-Wölfe L16: 97 % Sieg und **928 XP je Kampf für den PC** – mehr als solo gegen F-Wölfe (540). Das ist eine echte, interessante Abwägung, aber für den Spieler unsichtbar (es gibt keine Vorschau des eigenen Anteils).
3. **Bedingungen einer Einladung** (Gebühr, Hälfte, Sachbeute) und deren Bezahlung.
4. **Eigene Kapitulation:** was man hergibt, um zu überleben.
5. **Warten/Folgen**, taktische Bitten, wer bei einem Dungeon mit hineingeht.

### Scheinentscheidungen
1. **Gnade gegen Töten:** Töten bringt Defeat-XP und Beute, Verschonen 0 und 0, Hinrichtung nach der Kapitulation wieder die volle XP. Probe p7: Ein gleichstufiger menschlicher Gegner ist auf jedem Rang **60 % eines Levels** wert (L3: 180 XP von 300; L50: 3 000 von 5 000). Die Entscheidung ist mechanisch dominiert und belohnt sogar die grausamste Variante.
2. **Mit NPCs reden:** ohne mechanische Wirkung. Haltungsnotizen würden nur über die Einladung und den Hinweisplatz wirken, entstehen in natürlichem Spiel aber nicht (p2).
3. **Wen man einlädt:** Außer Klasse und Level unterscheidet sich ein Begleiter mechanisch nicht. Persönlichkeit, Anliegen und Haltung verändern weder Kampf noch Lohn noch Treue.
4. **Begleiter entwickeln:** keine Wahl. Statpunkte werden automatisch verteilt, Skills wachsen nur durch Nutzung, ihr Geld liegt still.
5. **Versprechen halten oder brechen:** folgenlos außerhalb der Erzählung.
6. **„Überzeugen", „Einschüchtern", „Bestechen":** keine Werte und keine Regel; Alarics Attribute spielen im Gespräch keine Rolle. Es gibt keinen sozialen Build.

---

## 3 Wechselwirkungen mit anderen Systemen

| Verbindung | Befund | Beleg |
|---|---|---|
| Party × Dungeonbalance | Gruppengröße ist der stärkste Hebel; ab drei Personen gewinnt die Gruppe in allen Modellen (Forschung E §5). User21: fünf Personen, Boss (120 HP) fällt nach First Strike und einem NPC-Durchlauf. | testrun_10b/user-20261130-143042-276/REVIEW.md:53 |
| Party × Rang-XP | Ein einziger L12-Begleiter trägt einen L1-PC durch vier Goblins L4: 96 % Sieg, **504 XP je Kampf** (L1→L3 in einem Kampf). Keine Obergrenze, kein Preis für den Stärkeren. | Probe p6 |
| Party × Wirtschaft | Begleiter teilen nur den Gildenlohn, nicht die Beute; ihr Anteil verschwindet ohne Gegenwert. | party_rewards.js:147; p1 |
| Kampfhilfe × Party | Ein Helfer kostet nichts (keine XP, kein Lohn, keine Beute). Wo jemand anwesend ist, ist „um Hilfe bitten" der Einladung mechanisch überlegen. | fight_help.js:68; combat.js:338 |
| Kapitulation × Kampfregie | Der Spielerwunsch nach kurzer Regie bei gewöhnlichen Banditen (U36, testrun_10b/user-20261218-083104-311/REVIEW.md:127) schaltet genau den Moment ab, in dem ein Gegner um Gnade bitten könnte. | combat_director.js:69, 156, 253 |
| Kapitulation × Aufträge | Kopfziele akzeptieren Kapitulation (gut); gewöhnliche Banditen haben keinen Auftragsbezug, gewaltfreie Enden anderer Familien sind beschlossen, aber nicht gebaut (ENT-78). | quests/blocks.js:73 |
| Haltung × Einladung × Hinweis | Die Kette existiert (Notiz → Einladungskontext, Hinweisplatz), bekommt aber keine Eingaben. | p2; hint_slot.js:363 |
| Rivalen × Räumcredit | Fremde Gruppen räumen Slots mit eigenem Credit; der Spieler sieht nur Spuren, kann nicht konkurrieren, verhandeln oder kooperieren. | living.js:1394 |

---

## 4 Skalierung auf höhere Ränge

- **Im Sozialcode ist nichts rangabhängig.** Weder Einladung, Anteil, Taktik, Hilfe noch Kapitulation lesen einen Rang.
- **NPC-Vorlagen enden bei L29** (`experienced` 15–29). D+-Personen hätten keine eigene Vorlage; D+-Ausrüstung für NPCs ist gesperrt (Kanon §5, E-Erstausrüstung).
- **Gildenränge sind bis Legend benannt**, haben aber außer Board-Zugang keine soziale Wirkung.
- **Lohnbänder enden bei L29** (`guild.reward.pay_bands`, Probe p9: ab L29 konstant 600–800 Gold). Ein darauf aufbauendes Kopfgeld würde ab D flach.
- **Begleiter fallen ab E strukturell zurück** (Forschung E §1 Punkt 10: keine Klasse, Evolution, Passive).
- **Forschung J** beschreibt soziale Leitbilder (C: Schüler, Gefährten, regionale Figur; B: Ämter nur bei Annahme; A: umworben, gefürchtet) ohne mechanischen Träger (AVERETH_FORSCHUNG_J …md §5.1).
- **Die Strafe für Gnade skaliert dagegen perfekt:** 60 % eines Levels je verschontem Gegner auf jedem Rang (p7).

Fazit: Jenseits von E ist das Sozialsystem nicht definiert. Positiv ist, dass alles, was mit Defeat-XP, Lohnformel und Gildenrang arbeitet, ohne neue Tabellen mitwachsen kann.

---

## 5 Schwachstellen mit Belegen

| # | Schwäche | Beleg | Schwere |
|---|---|---|---|
| S1 | **Die soziale Schicht kommt im Spiel nicht vor.** In zehn Eventlogs des Besitzers (.283–.290, 380 Nutzerzüge, 51 NPCs): 0 Haltungsnotizen, 0 `relation.*`, 5 `agenda`-Fakten, 2 Anker, 1 Begleiter. In .315/.320 (288 Nutzerzüge): 0/0/0/0, keine Party. Forschung C fand schon 1 Haltungsbuchung in 447 Extraktionen. | p2; Forschung C §4.3 | hoch |
| S2 | **Gnade wird bestraft, Hinrichtung belohnt.** 0 XP und keine Beute fürs Verschonen; volle XP fürs Erschlagen nach der Kapitulation; kein Zeuge, kein Ruf, keine Folge. | combat.js:576–590; loot.js:108; p7 | hoch |
| S3 | **Menschliche Gegner brechen nie.** 600 Produktkämpfe gegen Bandit, Wache, Bürger: 0 Kapitulationen, 0 Fluchten; ein L1-Bürger greift 381-mal an, statt zu fliehen. Im Modus `adaptive` entsteht auch erzählerisch keine Absicht. | p3; combat.js:1248; combat_director.js:69 | hoch |
| S4 | **Rekrutierung ist eine Black Box.** Das Modell entscheidet ohne Alarics Level, Rang oder Taten und ohne das Level der Person; der Spieler hat außer Gold keinen Hebel; Ablehnung sperrt. Das Onboarding (PARTY-02) wird gewünscht, ist aber nicht gebaut. | p4; party_actions.js:251 | mittel–hoch |
| S5 | **Begleiter sind XP-Senken mit Wertebogen.** Ihr Anteil verschwindet; keine Wünsche, keine Treue, kein Weggang aus eigenem Antrieb, kein Mitspracherecht beim Build. | p1; progression.js:68 | mittel |
| S6 | **Kein Gruppenlimit, kein Preis für Stärke.** Ein L12-Begleiter für einen L1-PC zum gleichen Anteil; fünf Personen in einem F-Dungeon. | p5, p6; PARTY-05 | mittel |
| S7 | **Kampfhilfe ist kostenlos** und mechanisch besser als eine Einladung. | fight_help.js:68 | niedrig–mittel |
| S8 | **Kein Ruf, keine Fraktionswirkung, kein Verbrechen.** Mord am helllichten Tag vor Wachen hat keine mechanische Folge außer erzählerischer Reaktion. | lore.json; ENT-20 | mittel |
| S9 | **Hoher Regelaufwand für wenig Spiel:** Rund 1 970 Zeilen Party-/Kapitulationscode prüfen vor allem, ob ein Satz eine Zusage ist. Feilschen über Anteile ist „Gespräch ohne Buchung". | party.js:66–176 | niedrig–mittel |
| S10 | **Rivalisierende Gruppen sind unsichtbare Konkurrenz** ohne Entscheidung. | living.js:135, 1394 | niedrig |

---

## 6 Kanon-Schranken und frühere Entscheidungen

| Schranke | Inhalt | Bedeutung für Vorschläge |
|---|---|---|
| ENT-09, Kanon §3 E3 | keine Beziehungs-/Sympathiepunkte, kein Temperamentspunktesystem, keine Zuneigung aus Flirt | keine Zustimmungsleisten, keine Geschenkwährung |
| ENT-20 | kein globaler Ruf, kein Gerüchte-Stufenabstieg | nur lokale, belegte Folgen |
| ENT-22, Kanon §10 | keine Moral-/Temperamentzahl, keine Temperament-/Fluchtschleifen, kein Nemesis-System | Bruchpunkt nur als Ja/Nein-Bedingung ohne gespeicherten Wert, nur nach ausdrücklicher Entscheidung |
| KAMPF-07 | Verhandlungs-/Zusatzwurf zurückgestellt | kein Wurf |
| ENT-32 | keine Loyalitätsdatenbank, kein Default-Ja/Nein beim Beitritt, kein Gruppeninventar, keine XP an Anwesende | Beitritt bleibt Entscheidung der Person; Bedingungen dürfen sich ändern |
| ENT-77 | keine Privatquests, keine Begleiteraufträge | Anliegen erzeugen keine Aufträge |
| ENT-83 | Gerettete dürfen später freiwillig helfen, ohne neues Belohnungssystem | Schuld nur als Kontext, keine Gefallenwährung |
| ENT-97/98, ENT-146/147 | Anliegen und Geschichte im Einladungsaufruf; nie erzwungen; Wiederholungssperre | Rang/Taten dürfen in den Aufruf |
| ENT-108, PROG-10 | Begleiterkäufe, Lernen, Rare+ erst nach C-/E-Erfahrung | Investitionsvorschlag braucht Entscheidung des Besitzers |
| ENT-78 | vertragsspezifische gewaltfreie Enden („belegte Kapitulation") beschlossen, nicht gebaut | Auslieferung passt hinein |
| Kanon §5 | „Kapitulation gibt kein Kill-/Defeat-XP" (VERBINDLICH) | Vorschlag O1 widerspricht ausdrücklich, braucht Beschluss |
| PARTY-05 | Obergrenze, Wachstum, E-Söldner offen | Gruppenlimit ist kanonfrei möglich |
| PARTY-02 | Party-Onboarding gewünscht, nicht umgesetzt | Rekrutierung über die Gilde ist erwünscht |
| Nutzerpräferenzen | videospielartige Knöpfe statt Erzählschleifen (user-…-290 Userfeedback); gewöhnliche Banditen nur kommentiert (U36) | Entscheidungen als HUD-Aktion, Erzählung nur am Wendepunkt |

---

## 7 Frühere Arbeiten und ihre Ergebnisse

- **Party-Fachplanung D1–D12 und .217** (recherche/AVERETH_PARTY_SYSTEM_FACHPLANUNG.md §12): Autonomie, gemeinsamer XP-Pool, gleiche Lohnteilung, keine Diplomatie- oder Trefferwürfe, keine Loyalitätszahl.
- **.235 Entscheidungsvorlage:** Variante D (native Gruppe, eine situative Modellentscheidung) gewählt; ein rein algorithmisches Ja/Nein wurde verworfen, weil es Eigenständigkeit verschenkt (Default-Ja) oder Sandboxzugang verengt (Default-Nein).
- **.214/.215 Kapitulation:** belegpflichtige Übergabe und Teilfrieden; Zusatzwurf ohne Freigabe.
- **Forschung C (.276):** Recherche zu Wildermyth, RimWorld, Dwarf Fortress, BG3, Dragon Age, Nemesis, Darkest Dungeon, Mount & Blade. Entscheidung: qualitative Notizen statt Zahlen, Geschichte als Projektion, keine Simulation. Befund: Haltung im natürlichen Spiel praktisch nie gebucht (1 in 447 Extraktionen). Umgesetzt C-0 (.278) bis C-3 3.3 (.281); offen C-3 3.4 (Notizen zwischen Begleitern, Vorwarnung vor Bruch) und C-4.
- **Forschung E (.276):** Gruppe ist der stärkste Hebel; Begleiter ab E schwächer; Teilung von Kampf- und Quest-XP bestätigt.
- **Forschung J:** Ränge D–S sollen sich qualitativ unterscheiden (R2); sozialer Wandel nur über gebuchte Ereignisse, keine Rufzahl.
- **User21 (.276):** vier Begleiter, Boss trivial, Doran erhielt durch einen Fehler 0 Lohn; Spieler: Begleiterfortschritt sei „unwichtig zu sehen".

**Lücke der früheren Arbeit:** Sie fragte durchgehend, wie Gedächtnis und Kontinuität korrekt werden, und kaum, *warum der Spieler sozial handeln sollte*. Die Infrastruktur ist besser als ihre Nutzung.

---

## 8 Chancen

Reihung nach Spaß je Regelaufwand. „Spielablauf" zeigt jeweils eine konkrete Szene.

### O1 · Überwinden statt Töten (Gnade wird gleichwertig)
- **Problem:** S2. Gnade ist mechanisch die schlechteste Wahl, Hinrichtung die beste.
- **Mechanik:** Ein Gegner, der im Kampf kapituliert, flieht und entkommt oder einem gebuchten Teilfrieden zustimmt, legt seine Defeat-XP einmal in den Pool, genau wie beim Tod. Ein Schlag gegen einen Kapitulierten bringt nichts mehr (`xp_counted` gilt ab der Kapitulation). Ein Satz Regel; der Code-Ort existiert (combat.js:576).
- **Regelaufwand:** winzig. **Spaßgewinn:** hoch: Jede Begegnung mit Menschen wird eine moralische Entscheidung ohne mechanische Erpressung.
- **Skalierung:** automatisch über `defeatXp` (Level × Rangabstand × Typ).
- **Inspiration:** D&D 5e/Pathfinder 2e (XP fürs Überwinden einer Begegnung, nicht fürs Töten), Fallout 1/2 (Redeprobe = XP), Undertale (Gnade als vollwertiger Weg).
- **Test:** Probe p8 rechnet es nach: Mit Bruchpunkt fällt der XP-Pool nach heutiger Regel um 15–91 % (ein Bandit L4: 240 → 21 XP), mit O1 bleibt er gleich (240). Replay der Kapitulationsfixtures auf Doppelbuchung prüfen (`validate.js` questxp-Muster).
- **Kanon:** widerspricht §5 „Kapitulation gibt kein Kill-/Defeat-XP" → **Beschluss nötig**. Kompromissvariante: 50 % für Flucht, 100 % für Kapitulation.

### O2 · Bruchpunkt und „Ergeben fordern" (ein sozialer Kampfmoment ohne Moralwert)
- **Problem:** S3. Menschen kämpfen bis zum Tod, und die kurze Regie verhindert jede erzählte Gnadenbitte.
- **Mechanik:** Eine Person oder ein sapientes Wesen (nie Elite oder Boss) **wankt**, wenn sie ≤ 25 % HP hat **und** ihre Seite mindestens die Hälfte verloren hat oder sie allein steht. Das ist ein abgeleiteter Zustand aus vorhandenen Zahlen, kein gespeicherter Wert. Die Engine markiert „wankt" im Kampf-HUD und bietet Alaric die Nebenaktion **„Ergeben fordern"** an. Gegen eine wankende Person gelingt sie ohne Wurf (Kapitulation wird gebucht); gegen eine nicht wankende Person ist sie gewöhnliche Rede (erzählte Runde, das Modell entscheidet wie heute). Variante A: der Wankende ergibt sich von selbst in seinem Zug. Variante B (empfohlen): nur auf Alarics Aufforderung. B ist spielerfreundlicher und verträgt sich mit „keine autonomen Fluchtschleifen".
- **Regelaufwand:** klein (eine Bedingung, ein HUD-Knopf, Buchung über den vorhandenen `surrender`-Zweig, combat.js:1437–1444).
- **Spaßgewinn:** hoch. Spielbare Regel im Stil von PbtA („Go aggro") oder der OSR-Moralprobe: erst zermürben, dann fordern. Kurze Kampfregie und Gnade schließen sich nicht mehr aus.
- **Skalierung:** rangunabhängig. Elite/Boss sind ausgenommen, damit Höhepunkte Höhepunkte bleiben. Auf höheren Rängen kann man die Ausnahme für „Ebenbürtige" (A/S) beibehalten.
- **Inspiration:** OSR B/X-Moral (Probe beim ersten Tod und bei halben Verlusten, hier deterministisch), Battle Brothers (Fluchtzustand), Kingdom Come (Kapitulation), Mount & Blade (Rückzug).
- **Test:** Prototyp p8 (Produktkampf, 150 Seeds je Fall): 0,47–0,91 Kapitulationen je Menschenkampf, Kämpfe 0,5–1 Runde kürzer, HP-Verlust des PCs praktisch gleich (66,1 % → 66,1 %; 78,4 % → 78,4 %). Der Wert liegt also in der *Entscheidung danach*, nicht in Zeitersparnis. Goblins sind im Content nicht `sapient` (p8) – vor Einführung die sapient-Kennzeichnung prüfen.
- **Kanon:** berührt ENT-22/§10 (Moralzahl, Fluchtschleifen) und den Codekommentar „never from a label". Kein Zahlenspeicher, keine Schleife, kein Wurf; braucht trotzdem einen Beschluss.

### O3 · Was nach dem Ergeben geschieht: drei Wege
- **Problem:** S2 und S8. Ein Kapitulierter ist heute eine Leiche ohne Beute.
- **Mechanik:** Nach einer Kapitulation bietet die Engine drei Knöpfe:
  1. **Laufen lassen:** öffnet einen Thread der vorhandenen Art `debt` („X verdankt Alaric sein Leben", Parteien X und pc). Dadurch steigt X über die vorhandene Salienzregel auf Stufe 3 (knowledge.js:1059 `agreement`) und kann über Wiederbegegnung und Hinweisplatz zurückkehren. Dankbar oder verbittert entscheidet die Erzählung.
  2. **Entwaffnen:** Waffe und Münzen der Person gehen an Alaric (wie Beute, aber die Person lebt).
  3. **Ausliefern:** Innerhalb von 24 Spielstunden an Wache oder Gilde einer Siedlung führen. Bei einer Person mit Banditenrolle (`hostileRole`) zahlt die Engine ein Kopfgeld aus der vorhandenen Lohnformel (`contractReward`, minor, scope 0) × 50 %: L2 15 Gold, L4 45, L8 100, L12 175 (p9). Kein Gegenstandslohn, keine zusätzlichen XP. Das ist die konkrete Form von ENT-78 („belegte Kapitulation").
- **Regelaufwand:** klein bis mittel (ein Thread, eine Beuteausnahme, eine Kopfgeldbuchung am Gildenschalter).
- **Spaßgewinn:** hoch: Der Spieler bekommt echte Abwägungen (sofort Beute, Geld später, ein möglicher Verbündeter). Wiederkehrende Gesichter entstehen ohne Nemesis-Simulation.
- **Skalierung:** Kopfgeld über die Lohnbänder bis L29. Ab D müssen die Bänder ohnehin fortgeschrieben werden (Linse Wirtschaft).
- **Inspiration:** Blades in the Dark (Schuld und Gefallen als Fäden), Witcher 3 (verschonte Banditen kehren zurück), Red Dead Redemption 2 (Kopfgeld lebend oder tot), Shadow of Mordor (Wiederkehr ohne deren Simulation).
- **Spielablauf (Straße bei Ashbridge):** Drei Banditen L3 greifen an, Alaric ist L6. Kommentarrunden. Runde 5: Fenn steht allein bei 20 % HP, das HUD zeigt „wankt". Alaric wählt „Ergeben fordern" (Nebenaktion) und schlägt den zweiten Banditen nieder. Fenn kapituliert; der Pool erhält seine 180 XP (O1). Drei Knöpfe: Alaric liefert ihn aus (+15 Gold Kopfgeld in Ashbridge, 2 h Umweg) **oder** lässt ihn laufen (Thread „Fenn owes his life"). Neun Tage später wählt PULSE an der Furt eine Wiederbegegnung; Fenn hat Salienz 3 und warnt vor dem Hinterhalt seiner alten Bande. Keine neue Datenbank, kein Modellaufruf extra.
- **Test:** Fixture mit einem kapitulierten Banditen; Rückweg zur Gilde; Revision nimmt Thread und Kopfgeld mit.

### O4 · Gruppenlizenz nach Gildenrang
- **Problem:** S6 und S4 (der Gildenrang bedeutet sozial nichts).
- **Mechanik:** Die Gilde registriert Gruppen. Höchstzahl Begleiter: Novice 2, Proven 3, Veteran 4, Elite+ 5. Kampfhelfer zählen nicht (die Hilfe bleibt eine Gelegenheit). Bei Überschreitung bietet das HUD „Einladen" nicht an; Freitext bekommt die Erklärung.
- **Regelaufwand:** winzig (eine Tabelle, eine Prüfung in `partyControls`/`partyControl`).
- **Spaßgewinn:** mittel bis hoch: Beförderung wird spürbar; frühe Dungeons bleiben eine Herausforderung (Forschung E: ab drei Personen 100 %).
- **Skalierung:** wächst mit dem Gildenrang bis Legend. Ab B könnte statt mehr Kämpfern ein nicht kämpfendes Gefolge (Träger, Späher) folgen (Forschung J).
- **Inspiration:** Darkest Dungeon (Kader- und Lagerausbau), Battle Brothers (Rosterlimit), Isekai-Gilden (Gruppenregistrierung nach Rang), MMO-Gruppengrößen.
- **Test:** p5 mit 0–3 Begleitern zeigt die Wirkung je Größe. Erneut mit Novice 2 gegen die realen F-Etagen laufen lassen.
- **Kanon:** Obergrenze offen (PARTY-05); nichts widerspricht.

### O5 · Rekrutierung lesbar machen: Söldnerforderung und Gildenvermittlung
- **Problem:** S4, S6, PARTY-02.
- **Mechanik:** (a) Der Einladungsaufruf erhält Alarics Level, Machtrang, Gildenrang, die Zahl abgeschlossener Aufträge und das Level der Person (+5 Felder, kein weiterer Aufruf). (b) **Söldnerforderung als Bedingung, nicht als Ja/Nein:** Liegt das Level der Person über Alarics, wird die gleiche Teilung zur Zusatzgebühr; ab höherem Rang verlangt die Person mindestens die Hälfte. Die Person entscheidet weiter selbst (keine Kollision mit ENT-32). (c) Gildenschalter „Gruppe suchen": Der Schreiber nennt 2–3 anwesende Abenteurer im Rangband des Spielers mit Klasse, Level und sichtbarer Forderung. Einladung per Knopf, Entscheidung wie heute.
- **Regelaufwand:** klein (a, b) bis mittel (c: Personengenerierung wie bei den Anführern rivalisierender Gruppen, living.js:675–688).
- **Spaßgewinn:** mittel bis hoch: Lesbares Anwerben wie in Dragon's Dogma (Vasallen über dem eigenen Level kosten), Darkest Dungeon (Postkutsche) oder Battle Brothers (Anwerbegebühr). Starke Begleiter werden ein bewusster Kauf.
- **Skalierung:** über Rangabstand und Gildenrang; Söldner der Ränge E/D werden ein Goldsenker, der mit dem Rang wächst.
- **Test:** p4 mit erweiterter Nutzlast und gestubbten Antworten; p6 zeigt, was ein L12 für einen L1 heute gratis bringt (504 XP je Kampf).

### O6 · Rivalisierende Gesellschaften sichtbar und ansprechbar
- **Problem:** S10, ungenutztes Potenzial in living.js.
- **Mechanik:** Am Dungeontor und im HUD steht, welche Gesellschaft auf welcher Ebene ist und bis wann (Daten liegen vor: `inside`, `booked_to`). Trifft Alaric ihren Anführer, gibt es zwei Optionen über vorhandene Wege: *um Hilfe bitten* (Kampfhilfe) oder *gemeinsam räumen* (Einladung für einen Auftrag mit geteiltem Credit). Ohne Absprache gilt das Rennen um den Credit wie heute.
- **Regelaufwand:** klein (Anzeige plus vorhandene Aktionen).
- **Spaßgewinn:** mittel bis hoch: Zeitdruck, Konkurrenz und Rivalen (Danmachi, Dungeon Meshi, Monster Hunter) ohne Simulation.
- **Skalierung:** Gesellschaften existieren in jedem Dungeon jedes Rangs.
- **Test:** `syncEvents` mit festem Seed über drei Spieltage; prüfen, wie oft eine Gesellschaft auf Alarics Ebene ist (35 % Besuchstage).

### O7 · Der Anteil wird Ausrüstung (Begleiter investieren selbst)
- **Problem:** S5. Der Lohnanteil verpufft, Begleiterentwicklung ist unsichtbar.
- **Mechanik:** Bei einer Rast in einer Siedlung kauft ein Begleiter mit eigenem Gold genau ein besseres Stück für einen eigenen Slot aus dem vorhandenen Angebotsbuch (Qualität oder Rang, nie über dem eigenen Rang), wenn sein Gold reicht. Eine Systemzeile: „Brenna kauft ein fine F-Langschwert (40 Gold)."
- **Regelaufwand:** klein (eine Regel an der Rast, vorhandene Preise und Profile).
- **Spaßgewinn:** mittel: Teilen fühlt sich an wie Investieren. Begleiter wachsen sichtbar mit, und der Rückstand ab E (Forschung E) wird gedämpft.
- **Skalierung:** über die dynamischen Preise je Rang.
- **Inspiration:** Pillars of Eternity (Söldner), Dragon's Dogma, Mount & Blade (Gefährten mit eigener Ausrüstung).
- **Kanon:** ENT-108 stellt „Ausrüstungskäufe aus eigenen Mitteln" zurück → **Beschluss nötig**.

### O8 · Schuld und Geschichte als Entscheidungskontext (kleinster sozialer Hebel)
- **Problem:** S1. Die gebuchte Geschichte wirkt nicht.
- **Mechanik:** Einladung und Hilfsbitte lesen zusätzlich offene `debt`/`promise`-Threads zwischen der Person und Alaric („owes him his life", „he promised to pay 20 gold and did not"). Gebrochene Versprechen entstehen aus vorhandenen Thread-Abschlüssen.
- **Regelaufwand:** winzig (ein Feld). **Spaßgewinn:** mittel: Taten werden über die Annahme oder Ablehnung einer Bitte spürbar, ohne Zahl.
- **Kanon:** deckt sich mit ENT-83/ENT-98.

### O9 · Blutzeugen (später, optional)
- **Mechanik:** Tötet Alaric eine nicht feindliche Person oder einen Kapitulierten vor lebenden Zeugen mit Wachenrolle, bucht die Engine deren feindliche Haltung (−20, vorhandene Regel). Mehr nicht.
- **Regelaufwand:** klein. **Spaßgewinn:** mittel: Taten haben lokale Folgen. **Kanon:** lokal und zeugengebunden, also kein globaler Ruf (ENT-20).

### Verworfene Ideen (und warum)
| Idee | Grund |
|---|---|
| Zustimmungsleiste à la BG3/Dragon Age | ENT-09; Forschung C belegt die Ausnutzung („Kindness Coins") |
| Globaler Ruf je Reich | ENT-20; Zeugenmodell ist besser (O9) |
| Moralwert oder Moralwurf | ENT-22, KAMPF-07; O2 erreicht den Effekt deterministisch |
| Charisma- oder Überzeugungswürfe | kein Attribut dafür; Kanon Party §12 schließt Diplomatiewürfe aus; LLM-Urteil plus O2 ist eleganter |
| Begleiter-Privatquests (Mass-Effect-Loyalität) | ENT-77 |
| Automatischer Austritt bei Unmut | Fachplan C §4.9, ENT-32 |
| Geschenke für Zuneigung | Forschung C: entwertet die Figuren |
| Gefallen als einlösbare Währung | ENT-83 („ohne neues Belohnungssystem"); O8 als Kontext statt Währung |
| XP-Bonus für große Gruppen | widerspricht D4 und verstärkt Trivialisierung |
| Kopfgeld auf jeden Getöteten | würde Töten wieder dominant machen; Kopfgeld nur lebend (O3) |

---

## 9 Proben

| Probe | Datei | Ergebnis |
|---|---|---|
| p1 Partyläufe User21/User22 | `sozial/p1_u21_party.mjs` | U21: PC L3, vier Begleiter L4 (alle am Ende `left`), Lohn 13/12/12 Gold, Doran 0; U22: Dole 85 Gold ungenutzt; 0 Haltung, 0 Anliegen |
| p2 Natürliche Spieltests | `sozial/p2_corpus.py` und Inline-Auswertung | 10 Logs .283–.290: 380 Nutzerzüge, 51 NPCs, 0 regard, 0 relation, 5 agenda, 2 voice, 1 Partyabrede; .315/.320: 288 Züge, 0/0/0/0, keine Party; 44 Monster getötet, 0 Kapitulationen |
| p3 Moral menschlicher Gegner | `sozial/p3_bandit_morale.mjs` | Produktpfad: Bandit L3 190 getötet/10 PC tot, Wache 197/3, Bürger 200/0; **0 Kapitulationen, 0 Fluchten** in 600 Kämpfen |
| p4 Einladungsaufruf | `sozial/p4_invite_payload.mjs` | Nutzlast ohne PC-Level/Rang/Taten und ohne NPC-Level; Wiederholung nach Ablehnung gesperrt |
| p5 Gruppengröße | `sozial/p5_party_sim.mjs`, `p5lib.mjs` | 3 Wölfe L3: 0/1/2/3 Begleiter → PC-XP 540/263/175/133; Goblins ×4 L4: Sieg 0/77/99/100 %; E-Wölfe ×2: Sieg 0/1/46/97 %, PC-XP bis 928 (einzelne Abbrüche durch Sim-Policy, < 5 %) |
| p6 Tragen durch Starke | `sozial/p6_carry.mjs` | PC L1 + ein L12: Goblins ×4 L4 96 % Sieg, 504 XP/Kampf (solo 0 %) |
| p7 Preis der Gnade | `sozial/p7_mercy_xp.mjs` | gleichstufiger Gegner = 60 % eines Levels auf jedem Rang F–S (L3 180 XP … L95 5 700 XP) |
| p8 Prototyp Bruchpunkt | `sozial/p8_breakpoint.mjs` (+ `p8b_check.mjs`) | 0,47–0,91 Kapitulationen je Menschenkampf; Runden −0,5 bis −1; HP-Verlust gleich; XP-Pool heute −15 bis −91 %, mit O1 unverändert. Goblin-Anker nicht sapient. Nebenbefund: drei Banditen L3 töten einen Krieger L5 mit Starterausrüstung in 100 % der Seeds (Gruppen gleichen Levels sind solo hart, wie Forschung E sagt) |
| p9 Kopfgeld aus der Lohnformel | `sozial/p9_bounty.mjs` | minor/scope 0: L2 30, L4 90, L8 200, L12 350, ab L29 flach 600 Gold; vorgeschlagen 50 % davon |

**Grenzen der Proben:** Die Sim-Policy des PCs ist einfach (erster ausführbarer Skill). Begleiter sind generische `adventurer`-Profile. p8 ist ein Prototyp außerhalb des Produkts (setzt `current.surrendered` direkt). Erzählerische Kapitulationen wurden nicht simuliert (keine Modellaufrufe).

## Empfehlung (Reihenfolge)

1. **O1 + O2 + O3 als ein Paket „Gnade hat Gewicht"** (Beschluss zu Kanon §5 nötig). Größter Spielspaß je Regelzeile; skaliert über Defeat-XP; passt zur gewünschten kurzen Kampfregie, weil die Entscheidung als Knopf statt als Erzählschleife kommt.
2. **O4 Gruppenlizenz** sofort machbar (offen in PARTY-05): gibt dem Gildenrang Bedeutung und begrenzt Trivialisierung.
3. **O5 Rekrutierung lesbar** (a+b klein, c als Gildenschalter-Knopf im Sinne von PARTY-02).
4. **O8** als Einzeiler mitnehmen; **O6** bei der nächsten Dungeonarbeit; **O7** und **O9** erst nach Beschluss zu ENT-108 bzw. Ruf.

---

## Prüfung

**Prüfer:** gegnerischer Faktencheck gegen A0 .324 (`c3c9b121`), Planungsdokumente `main-docs`, nur gelesen. Eigene Proben unter `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/verify_sozial/` (`v1_fates.py`: Scan aller 248 Event-/Chatlogs in `testrun_10b` inkl. OpenRouter-Kampagnen). Nachgerechnet: p2b, p5, p6, p7 und p1 laufen reproduzierbar mit denselben Zahlen.

### Urteile je Schwachstelle

| # | Urteil | Kurzbegründung und entscheidender Beleg |
|---|---|---|
| S1 | **bestätigt** (mit Einschränkung) | p2b nachgelaufen: 0 regard, 0 relation.set/changed, 5 agenda, 2 voice. Über alle 248 Logs: 1 relation-Event (Nov., .220) und genau **ein** Regard-Vorschlag in natürlichem Spiel (.320, Ladenbesitzerin „warmth"), der mit `regard_evidence` abgewiesen wurde. `ownConcern` liest keine Regel (knowledge.js:1004–1007). Einschränkung: Die Null ist zum Teil eine Pipeline-Folge: Der Extractor bekommt das Regard-Formular nur für anwesende Personen mit gemeinsamer Erinnerung (v4/catalog.js:674–678), und der Weltprüfer verlangt wörtlich belegte Evidenz (v4/world.js:994–1005). Die *Party* selbst wird gespielt (36 `party.member`-Events, U21 .276 allein 8); „soziale Ebene abwesend" gilt für Beziehungen, nicht für die Gruppe. |
| S2 | **bestätigt**, sogar breiter | combat.js:576–591 (Kill nach Kapitulation gibt XP einmal), :1437–1444 (Kapitulation 0 XP), :2171; loot.js:108; Kanon §5 VERBINDLICH. p7 stimmt: Defeat-XP = L·12·5 = 60·L, Levelbedarf 100·L (rules.json:43, 456–457). **Zusätzlich verpasst:** Verschonen kostet auch Klassenwachstum (feats.js:43–64: `personalDefeats` schließt Kapitulierte aus → kein `fights_won`, keine Stilpraxis) und passive Einsichten/Prüfungsbelege (passive_insight.js:57, passive_growth.js:81). Hinrichtung stellt diese *nicht* wieder her (Flag `surrendered` bleibt), auch keine Beute; „belohnt" gilt also nur für XP. Abmilderung: Auftragsköpfe und Dungeon-Slots zählen Kapitulation **und Flucht** als erledigt (quests/blocks.js:73–77, field.js:10, living.js:316), Lohn und Quest-XP bleiben. |
| S3 | **bestätigt** (Ursache überzeichnet) | Produktpfad: Flucht/Kapitulation nur aus erzählter Absicht (combat.js:1240–1256); kein HUD-Knopf „Ergeben fordern" (der Composer kennt nur Alarics eigenes Kapitulationsangebot, action_composer.js:470–490). Scan aller 248 Logs: **0** NPC-`kind:"surrender"`, 0 `surrendered_to:"pc"`. Aber: p3 (600 Sims) ist tautologisch – ohne Erzähler kann keine Absicht entstehen. Die Aussage „im Modus adaptive entsteht keine Absicht" stimmt nur für reine HUD-Runden: Eigene Worte erzwingen eine erzählte Runde (combat_director.js:216, `own_words`), und U36 will Vollnarration ausdrücklich bei „tatsächlichem Gesprächswunsch" (REVIEW .311:127). Für einen gewöhnlichen Gegner ist der talker-Beat in adaptive nicht einmal ein Kommentar, sondern stumm (combat_director.js:234). Ein Livetest vom 21.10.2026 hatte eine echte Kapitulation (Kommentar combat.js:576). |
| S4 | **bestätigt** (Hebel unterschätzt) | Nutzlast party_actions.js:251–252 + `invitationContext` (:62–90): Name, Merkmale, Beruf, Rolle, Temperament, Ort, Bedingungen, **Spielerworte (`source`)**, Aufträge, gemeinsame Geschichte, Regard, Anker, Anliegen, letzte Antwort. Kein PC-Level/Machtrang/Gildenrang, kein NPC-Level. Aber: Die Sperre (party.js:38–42) löst sich bei geänderten Bedingungen (quest, amount, share, due, goods), einem gemeinsamen Auftrag oder einem Meinungswechsel. Der Spieler hat also mehr Hebel als Gold (Anteil, Sachbeute, gemeinsamer Auftrag, eigene Worte). Dass ein Level-up nicht entsperrt, ist eine bewusste Entscheidung (S9, GR2). |
| S5 | **bestätigt** (Zahlen), Teilbehauptung falsch | p5 nachgelaufen: 540/263/175/133; Dole 85 Gold, Status `left` (p1). **Falsch in §1.4/§3:** Begleiter kosten sehr wohl Beute: Münzbeute wird bei anwesendem Standardmitglied gleich auf alle qualifizierten Teilnehmer verteilt (loot.js:271–280, `splitPool`). Nur Gegenstände bleiben beim Träger. Begleitergold wird einzig bei einer Gruppenkapitulation als Pfand nutzbar (surrender.js:414). „XP-Senke" verschweigt, dass die XP den Begleiter steigern (progression.js:68) und den HP-Verlust des PCs von 27 % auf 1 % senken. |
| S6 | **unsicher** | Zahlen reproduziert (p6: 96 %, 504 XP/Kampf). Dieselbe Probe zeigt aber: Gegen einen Elite-Oger L6 gewinnt PC L1 + L12 nur 5 % (PC tot 95 %), gegen E-Wölfe 7 %. Abenteurer haben Standard-L3 (npc_templates.json:149); ein L12 braucht Story oder Gebietsstufen. **„Keine Gruppengrenze" ist so nicht richtig:** Die Dungeon-Kapazität zählt seine Gruppe mit und sinkt mit dem Rang (rules.json:748: F/E 8, D/C 6, B 5, A/S 4; Abweisung living.js:758), rivalisierende Kompanien belegen Plätze. Der Besitzer will laut U21-REVIEW §4 ausdrücklich: „geeignete 3–4er-Gruppe vergleichsweise leicht", keine Gegner, die mit der Gruppe skalieren. Das ist also teils gewollt. „Kein Preis für Stärke" stimmt (die Nutzlast enthält kein Level). |
| S7 | **bestätigt** (mechanisch) | fight_help.js:5, HELP_DECISION; Helfer bekommen keine Teilnahme (combat.js:339–343), daher volle Pool-XP für den PC. Nuancen: Im Kampf kostet die Bitte Alarics Zug (party_actions.js:122). Die Person kann ablehnen oder eine Bedingung stellen, etwa „erst zahlen"; dann kämpft sie nicht, bis die Bedingung erzählt erfüllt ist (party_actions.js:301–310). Möglich nur bei einem anwesenden Konflikt (fight_help.js:26–33). „Keine Gegenleistung" heißt also: keine *gebuchte*. Schwere niedrig ist angemessen. |
| S8 | **unsicher** | Automatische Folgen fehlen (bestätigt; ENT-20 verbietet globalen Ruf). STANCE ±20 bestätigt (policy.js:17, delta.js:713). Es gibt aber mechanische Folgekanäle über die Erzählung: Amtspersonen dürfen Geld oder Gegenstände einziehen oder büßen (envelope.js:83–93, gebucht in v4/world.js:5700–5716). Die feindliche Haltung eines Zeugen wird gebucht und öffnet Gewalt (policy.js `opensViolence`). Zeugen tragen `seen` an Erinnerungen. Für Verbrechen gibt es keine Spieltestdaten. „Wachen reagieren nicht" ist durch Code nicht belegt. |
| S9 | **unsicher** (Urteil, Zahl falsch etikettiert) | 1 973 Zeilen = party.js 647 + party_actions 312 + party_rewards 227 + surrender 434 + fight_help 68 + party_line 173 + ui_party 112. Darin stecken UI, Lohnteilung, Taktik und Steuerung; knowledge.js gehört nicht dazu (anders als in der Evidenzzeile der Schwachstelle angegeben). Der reine Parsinganteil ist deutlich kleiner. „Selten sichtbar" widerspricht den U21/U22-Partyläufen. |
| S10 | **widerlegt** (in dieser Form) | Kompanien sind sichtbar und wirken: Das Torkärtchen zeigt FULL und Belegung und weist bei vollem Dungeon ab (living.js:758, 1337), HUD-Zeile „inside x/capacity" (living.js:1314). Der Erzähler bekommt „OTHER ADVENTURERS"-Zeilen (living.js:622, 664, 1364), Anführer werden NPC-Entitäten (living.js:679–686). PULSE hat die Art `meeting` mit einer Kompanie (pulse.js:940–951; U21-REVIEW §4: 1 meeting geöffnet, „narrativ interessanter Einstieg in die Party"). Einladen oder um Hilfe bitten geht, sobald der Anführer anwesend ist. Ein fremd geräumter Slot kostet den Auftrag nicht (living.js:1163–1176, ENT-344). Richtig bleibt: keine eigene Entscheidung „kooperieren/konkurrieren". |

### Übersehene oder falsche Fakten (für das Design wichtig)

1. **Münzbeute wird geteilt:** Bei einem anwesenden Standardmitglied geht Münzbeute zu gleichen Teilen an alle qualifizierten Teilnehmer (loot.js:271–280). §1.4 („kostet … aber keine Beute") und die Zeile Party × Wirtschaft in §3 sind falsch.
2. **Es gibt eine Gruppengrenze, die mit dem Rang *sinkt*:** Die Dungeon-Kapazität zählt Alarics Gruppe (rules.json:748; living.js:758). O4 (Lizenz wächst mit dem Gildenrang bis 5) läuft dem entgegen: Auf A/S passen nur 4 Personen in ein Dungeon.
3. **Gnade kostet mehr als XP:** Klassenwachstum (feats.js:43–64) und passive Einsichten (passive_insight.js:57, passive_growth.js:81) zählen Kapitulierte nicht. O1 muss `personalDefeats` und `beaten` mitändern, sonst bleibt Töten dominant.
4. **Flucht zählt bereits als Auftragsende** für Kopfziele und Dungeon-Slots (quests/blocks.js:73–77, field.js:10, living.js:316). Gnade verliert also nur Defeat-XP, Beute und Taten, nicht Lohn oder Quest-XP.
5. **Eigene Worte erzwingen in adaptive eine erzählte Runde** (combat_director.js:216). O2 braucht eine HUD-Aktion und eine Engine-Bedingung, aber keine Änderung der Kampfregie. Ein Knopf „Ergeben fordern" fehlt tatsächlich.
6. **Regard ist eng geschleust:** nur für anwesende Personen mit gemeinsamer Erinnerung (v4/catalog.js:674–678) und mit strenger Evidenzprüfung. Der einzige natürliche Vorschlag scheiterte an `regard_evidence` (.320). O8 und andere Leser von Notizen bringen wenig, solange diese Schleuse nichts durchlässt.
7. **Ausdrückliches Balanceziel des Besitzers** (U21-REVIEW §4): Ein starker F-Rang soll ein Dungeon solo mit Rast und Verbrauchsmitteln schaffen; eine 3–4er-Gruppe soll vergleichsweise leicht sein; keine Gegnerskalierung nach Gruppengröße. Ein Novice-Limit von 2 (O4) widerspricht dem teilweise.
8. **Vorhandene Haken für S7 und S8:** Helfer können eine Bedingung stellen (party_actions.js:301–310). Die Bitte kostet im Kampf den Zug. Amtspersonen dürfen büßen und einziehen (envelope.js:83–93). Das Temperament-Label geht noch in den Einladungs- und Hilfeaufruf (party_actions.js:252, 295), auch wenn es im Kampf nicht mehr entscheidet.
