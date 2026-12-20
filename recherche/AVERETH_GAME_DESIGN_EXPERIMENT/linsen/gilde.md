# GD1 · Linse „Gilde“ – Aufträge, Brett, Rang, Dungeons

Stand: A0 `.324` (`c3c9b121`, Produkt `4.3.0-c.6.6.324`), nur lesend untersucht. Alle Proben laufen ohne Modell, ohne Netz und ohne Änderung an Engine-Dateien. Ihre Skripte liegen in `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/gilde/` (p0–p9). Pfadangaben ohne Präfix beziehen sich auf `avereth-engine/`.

**Kurzfassung für Eilige.** Die Vertragsmechanik ist technisch robust. Spielerisch ist sie fast entscheidungsfrei:

- **Kein echtes Brett:** Man kann alle fünf Aushänge gleichzeitig annehmen und ohne Kosten wieder abgeben (P8).
- **Ein Lösungsweg:** Jeder Vertrag hat genau einen. Teilstufen gibt es im Code, aber unter rund 900 erzeugten Aushängen trug kein einziger eine (P1).
- **Lohn ohne Bezug zur Mühe:** Proben gegen einen festen Wert von 3, Beschaffung und Geleit zahlen so viel wie Kämpfe oder mehr. Die Beschaffung macht aus 12 Gold für Rationen 380 Gold und 1.690 XP (P2, P6).
- **Quest-XP ohne Rangabstand:** Wiederkehrende Dungeonaufträge machen das stumpfe Wiederholen eines einzigen Dungeons zur dominanten Strategie. Auf einer Laufbahn von 120 Spieltagen war es 53-mal derselbe Aushang (P3).
- **Kein Inhalt jenseits von E:** Ab Veteran ist das Brett leer. Die Welt kennt keine Population über Level 25, und der Lohn bleibt ab Level 30 bei 600–800 Gold (P1, P7).

Die stärksten Hebel kosten wenig Regel:

- Vertragsplätze je Gildenrang;
- Lebendfang abhängig vom Zustand des Tiers;
- Gegenaufträge als exklusives Paar;
- ein Prüfungsauftrag für die Beförderung;
- Lohn nach tatsächlicher Mühe;
- Quest-XP mit dem bereits vorhandenen Rangabstand.

---

## 1 Wie es wirklich funktioniert

### 1.1 Registrierung und Rang
- **Registrierung:** Sie kostet 20 Gold (`content/rules.json:560 ff.`, `src/v4/guild.js:71–97`). Danach ist man Novice, erhält die Gildenplakette, und der Kristall liest den Machtrang.
- **Zwei Skalen** (`guild.js:64–68`):
  - Gildenrang Novice → Proven → Veteran → Elite → Master → Grandmaster → Legend;
  - Machtrang F…S aus dem Level (`rules.json` `ranks.bands`: F 1–14, E 15–29, D 30–44 …).
- **Beförderung** (`guild.js:1111–1129`):
  - Bedingung: **5 volle Verträge des eigenen Rangs** (`promotion_contracts: 5`, `rules.json:562`) **und** der Machtrang des Zielrangs (`rank_power`, `rules.json:561`: Proven braucht E, Veteran braucht D).
  - Eine Teilabrechnung zählt nicht.
  - Der Wert wird abgeleitet, nicht gespeichert.
  - Die Beförderung erfolgt am Schalter per HUD-Routine (`guild_routine.js:42–45`, „Powerstone“).
- Der Gildenrang ist also eine **Kopie des Machtrangs mit einer Mindestzahl von 5**. Das Simulationslabor bestätigt, dass die Beförderung im Median bei Level 15–16 kommt, sofort nach dem Wechsel F → E. Die fünf Verträge sind dann längst erfüllt (`recherche/AVERETH_ADVENTURE_SIMULATION_LAB/07_ABENTEUER.md`, Befund 3).

### 1.2 Das Brett (Engine, kein Modell)
- `src/v4/quests/core.js:147–268` `worldView` liest, was eine Halle erreicht:
  - Wildgebiete nach Ringen (R0/R1 eigene Landschaft, R2–R4 entlang der Straßen, `quests/reach_data.js`, Radius je Rang `rules.json:564`: Novice 2, Proven bis Elite 4);
  - deren Populationen;
  - die bekannten Dungeonebenen samt Kopf;
  - die Landmarken.
- **13 Familien** (`quests/index.js:20`, `families/*`):
  - hunt (Gewicht 3), clear (2), head, recover, reclaim, guard, rescue, escort, capture, drive, open, interrupt und supply (je 1);
  - composite mit **Gewicht 0** (`rules.json:564`).
- **Auswahl** (`core.js:456–554`):
  1. Erstes Brett: eine leichte Einstiegsjagd.
  2. Ein Dungeonplatz (Räumung oder Kopf).
  3. Ein Platz ohne Kampf.
  4. Gewichtete Ziehungen. Seit U37-10 gilt dabei: höchstens 2 derselben Familie, einschließlich der noch hängenden Aushänge (`core.js:486–490`).
  5. Wenn möglich ein weiterer Kampfauftrag.
- **Größe und Laufzeit:** Das Brett hat 5 Plätze, ein Aushang hängt 3 Tage (`hold_days`). Eine Ebene, die vorher erneuert wird, begrenzt die Laufzeit zusätzlich (`core.js:635–638`).
- Deterministisch aus Seed, Halle, Rang und Tag.

### 1.3 Vertrag v2 = Bausteine
- `quests/blocks.js` definiert DEFEAT, CLEAR, TARGET, REACH, RECOVER, BRING, FREE, DRIVE, DISABLE, KEEP und SUPPLY. Jeder Baustein ist eine reine Prüffunktion auf dem gefalteten Zustand.
- **Zeitfenster** (`objectives.js:45–76`): `by` (bis), `at` (Stichtag) und `hold` (durchgehend). Sie gibt es nur bei guard, rescue, drive und interrupt (`families/field.js:87–124`).
- **Bedingungen und Lohn** werden bei der Veröffentlichung fixiert (`core.js:597–655`). `schedule.deadline` ist immer `null` (`core.js:648`): **Ein angenommener Vertrag läuft ohne Fenster nie ab.**
- **Lohn** (`core.js:101–125`):
  - Gold aus `pay_bands` nach Questlevel und Umfang (`scope`), für F/E gewichtet über `guildRates.track` (`core.js:60–74`);
  - Quest-XP = Level × 15 × Typfaktor (minor 1,5 / standard 2 / dangerous 3) × 5 (`src/progression.js:79–82`).
  - Für Arbeit ohne Kampf gilt das `workLevel`. Es entsteht aus der halben Gefahr des Gebiets plus 1 je Ring und wird **auf die Untergrenze des Rangs angehoben**, wenn das Gebiet so gefährlich ist (`core.js:258–264`).
- **Teilstufe T1:** 50 % von Gold und XP, nur auf ausdrückliche Wahl oder bei unmöglichem Vollziel (`contract_terms.js:15`, `guild.js:881–901`).
- **Fehlschlag:** nur bei Unmöglichkeit, also verlorene Sache, falscher Ort, Fristende oder gestorbener Schützling. Es gibt weder Lohn noch Strafe (`guild.js:1005–1019`).
- **Aufgabe:** Sie kostet nichts (`guild.js:179–183`).

### 1.4 Durchführung im Feld
- **Jagd (DEFEAT):** Es zählen erwachsene Tiere der Familie ab der unteren Level-Grenze, im ganzen Umland bzw. Wildgebiet, getötet im eigenen Kampf nach der Annahme (`guild.js:297–326`, ENT-420). Jede Tötung geht an genau einen Vertrag (`guild.js:357–389`). Die Suche würfelt ein Individuum oder eine Spur (`src/v4/quarry.js`).
- **Lebendfang und Vertreiben:**
  - Ein Wurf AGI bzw. WIL **gegen den festen Wert „easy“ = 3** (`field_action.js:66`). Die Chance ist AGI/(AGI+3): 62,5 % bei AGI 5, 76,9 % bei AGI 10 (`src/checks.js:9–14`).
  - Ein Fehlschlag kostet nur 10 Minuten. Der Versuch ist beliebig wiederholbar, solange das Tier da ist (`field.js:92–108`).
  - Weder Level noch Zustand des Tiers spielen eine Rolle.
- **Bewachen:** Mit 75 % Wahrscheinlichkeit kommt 30–89 Minuten vor Ende ein Alarm (`field.js:62–64`). Wer den Posten verlässt, hat verloren (`blocks.js:392`). Das ist die einzige Familie mit eingebauter Spannung.
- **Hindernisse (open/interrupt):** STR bzw. INT gegen 3, 10 Minuten je Versuch (`blocks.js:372`).
- **Beschaffung (SUPPLY):** Novice 3 Rationen, Proven 12, fest im Code (`families/field.js:127–131`). Eine Ration kostet 1 Gold (`content/prices.json:16`).

### 1.5 Dungeons
- **Umfang:**
  - 3 Inhaltsdungeons (`content/lore.json`: Mossback Warrens, Glimmerdeep Grotto, Old Crown Catacombs);
  - 10 regionale Entwürfe (`src/v4/regional_dungeons.js:25–61`);
  - **alle F oder E, 1–2 Ebenen**.
- **Ebene:** eine **lineare Abschnittsfolge** (`sections.js:1–14`, Kanon §7) mit 2–3 Begegnungsplätzen (patrol, patrol, guard/boss) und 0–1 ruhigen Abschnitten davor.
- **Formationen:** Sie wechseln je Zyklus (`living.js:154–180`).
- **Erneuerung:** F alle 3 Tage, E alle 4 (`rules.json:749`).
- **Tor:**
  - Gebühr (z. B. 10 Gold Glimmerdeep);
  - Kapazität, Gildenpflicht;
  - Siegel zur nächsten Ebene, bis der Wächter fällt (`living.js:739–858`).
- **Fremde Gesellschaften:** 2 je Dungeon, 35 % Besuchschance (`rules.json` `living.party`). Sie belegen Plätze und räumen Ebenen.
- **Sonderbeute** (`special_rewards.js`, `content/monsters.json` `loot.special`):
  - Erstsieg Boss: 100 % Ausrüstung;
  - Wiederholung: Boss 60 %, Wächter 35 %, Return Stone mit 25/60 %.
- **Ressourcen:** Genau eine Ressourcenader gibt es: 3 Glimmer-Splitter zu je 4 Gold.

---

## 2 Entscheidungen des Spielers

| Stelle | Echte Entscheidung? | Beleg |
|---|---|---|
| Welche Aushänge annehmen | **Nein.** Alle 5 gleichzeitig annehmbar, Aufgabe kostet nichts. Ein „Brett“ ohne Verzicht ist eine Liste. | P8: 5/5 angenommen, alle aufgegeben, Gold 30 → 30, keine Folge (`guild.js:142–183`) |
| Wie ein Vertrag gelöst wird | **Nein.** Jede Familie hat genau eine Vollbedingung. Kein Ansatz (List, Gewalt, Handel), keine optionalen Ziele. Alternativen Vollstufen (`tiers.full` bis 2) erzeugt keine Familie. | `core.js:645`, `contract_terms.js:67` |
| Aufhören und halb abrechnen | **Totes Feature.** Teilstufe nur in `composite` (Gewicht 0); recover setzt `partial:false`. | P1: 0 Teilstufen unter ca. 900 Aushängen; `families/recover.js:20`, `rules.json:564` |
| Töten oder verschonen | **Latent vorhanden, unsichtbar.** TARGET und FREE zählen Flucht und Kapitulation, DRIVE scheitert an einem Toten. Der Aushang sagt nicht, dass Gnade eine Option ist; kein Unterschied im Lohn. | `blocks.js:73–78`, `:334–349` |
| Fangen | **Scheinentscheidung.** Wiederholbarer Wurf gegen 3, Tier wehrt sich nicht, Lohn höher als die Jagd. | `field_action.js:66`; P6: Novice-Fang ×1,39 Gold einer Einzeljagd; U36-27: 525 Gold/2.700 XP für eine 90,91-%-Probe |
| Zeitdruck | **Selten echt.** Fenster nur bei 4 Familien (P1: 10 von 46 Aushängen in Alderwatch, 0 von 100 in Thornheart). Wache und Vertreiben haben echte Spannung (Alarm, Rückkehr). | `objectives.js:117–141`, `field.js:55–90` |
| Risiko gegen Lohn | **Umgekehrt.** Proven: Weg räumen (STR gegen 3) 400 Gold/2.250 XP, Proven-Jagd Ø 382 Gold/1.551 XP. | P6 |
| Dungeon: tiefer oder zurück | **Echt, aber dünn.** Rast kostet Zeit; Gesellschaften können Plätze nehmen; Return Stone. Der Spieler sieht das kaum, der Lohn hängt nicht daran. | `living.js:892–1086` |
| Promotion | **Keine.** Wartet auf Level 15/30; die 5 Verträge sind nie der Engpass. | Simulationslabor 07, P3 |
| Rangübergreifend arbeiten | **Echt** (Nutzer lobt es, U37). F-Arbeit bleibt annehmbar. Da Quest-XP keinen Rangabstand kennt, ist es aber eher eine Falle für die Balance (siehe 5.4). | `commands.js:2496–2497` |

**Fazit:** Die echten Entscheidungen liegen außerhalb des Vertrags, also im Kampf, auf der Reise und beim Einkauf. Der Vertrag selbst verlangt nur Hingehen, Ausführen und Zurückkommen. Das ist genau der Spielerwunsch in QUEST-19 („Interessantere Ziele … statt Hinlaufen, Anschauen, Zurückgehen“).

---

## 3 Wechselwirkungen mit anderen Systemen

- **Progression:**
  - Ein Standardvertrag auf eigenem Level bringt 150 × Level XP, die nächste Stufe kostet 100 × Level (`progression.js:79–82`, `rules.json` `progression`). **Jeder Vertrag ist also ≈ 1,1–1,5 Level wert**, auf jedem Level gleich (F-Jagd 100 %, E-Jagd 80 % XP-Satz, `core.js:61–62`).
  - 54 % aller XP stammen aus Aufträgen (Simulationslabor 07).
  - User U36-17: L1 → 10 in einem Dungeonauftrag.
  - **Quest-XP ignoriert das Spielerlevel**, Kampf-XP nicht (Rangabstand 0,25–8, `progression.js:23–28`).
- **Wirtschaft:**
  - 90 % des Goldes stammt aus Auftragslöhnen (Labor 07).
  - Supply-Aufträge kaufen Waren zum Spottpreis zurück: 12 Gold Einsatz ergeben 380 Gold (P2).
  - F → E-Lohndelle: L14 360 Gold, L15 310 Gold (P7, PROG-12).
- **Party:** Lohn und XP werden geteilt (`guild.js:958–971`), Schützlinge ausgenommen. Gruppen kommen langsamer voran (Labor 07: mit 2 Gefährten L16 statt L29).
- **Dungeon:**
  - Ein Vertrag erlässt die Torgebühr (`living.js:739–744`).
  - Fremde Räumung lässt den Vertrag bestehen; der Spieler räumt nach dem Reset (ENT-344/350).
  - Sonderbeute und Return Stone laufen unabhängig vom Vertrag.
- **Kampf und Kapitulation:** FREE und TARGET akzeptieren Kapitulation und Flucht. Damit ist Gnade mechanisch möglich, aber ohne Folge.
- **Atlas und Wissen:**
  - Das Lesen des Bretts macht Orte bekannt (`known.js boardPlaceEvents`).
  - Die Abgabe ist ein Bericht an den Schalter (`guild.js:903–921`).
  - Zeugen merken sich Abgaben (`knowledge.js:809–821` `momentsWith`).
  - **Das ist die einzige Weltfolge eines Auftrags**, abgesehen von dauerhaft beseitigten Hindernissen (Q07, `blocks.js:351–374`).
- **Populationen:** Jagden ändern nichts. Dieselbe „Bark Walker Hunt at Copper Leaves“ hing 5-mal in 30 Tagen (P1). Ein Verbrauch ist kanonisch ausgeschlossen („keine Kill-Verbrauchsbuchhaltung“, Kanon §6).
- **PULSE:** Unterwegs kommen Störungen und Begegnungen hinzu. Sie sind die einzige Quelle von „Verwicklungen“ eines Auftrags und vom Vertrag entkoppelt.
- **Skillwachstum:** Kämpfe im Auftrag zählen normal für die Proficiency. Fang, Vertreiben und Hindernisse liefern nichts.

---

## 4 Skalierung auf höhere Ränge

| Element | F/E | D und höher | Beleg |
|---|---|---|---|
| Brett | 13 Familien | **0 Aushänge** in allen 9 Hallen (30 Tage je Halle) | P1 |
| Populationen der Welt | 782 Profile, F 625 / E 157 | **keine** über Level 25 | Probe `habitats.regionalProfiles` |
| Familien | field, recover, supply: `ranks ['Novice','Proven']` | hunt, clear und head wären offen, finden aber nichts | `families/field.js:6`, `recover.js` |
| Dungeons | 13, alle F/E | keine | `regional_dungeons.js`, `lore.json` |
| Lohn | `pay_bands` bis Level 29, `guildRates` nur F/E | **flach 600–800 Gold von L30 bis L104**, XP wächst linear 4.500 → 15.600 | `rules.json:565`, `core.js:111–116`; P7 |
| Supply | 3 bzw. 12 Rationen | hart codiert, keine Regel für D | `families/field.js:127–131` |
| Halle | `supported_ranks`: city bis Veteran, capital bis Elite | **Master+ hat nirgends ein Brett** | `rules.json:563` |
| Beförderung | definiert bis Legend | Veteran erreichbar (P3: Tag 13–22), führt ins Leere | `guild.js:1111` |
| Dungeonregeln | Kapazität und Reset bis S definiert | skaliert, nur ohne Inhalt | `rules.json:749` |
| Sonderbeute | Rang × 3^Rangindex | skaliert | `special_rewards.js:92–95` |

**Bewertung:** Das Gerüst der Lebenden Dungeons und der Sonderbeute ist rangfähig. Gerüst und Lohn des Bretts sind es nicht. Die eigentliche Lücke ist Inhalt (Populationen und Dungeons ab D). Mechanisch fehlen aber drei kleine Dinge, damit neuer D-Inhalt automatisch zu D-Aufträgen wird:

1. eine Lohnformel statt einer Tabelle;
2. Familien ohne harte Rangliste;
3. Supply-Mengen aus einer Regel.

---

## 5 Schwachstellen mit Belegen

### 5.1 Das Brett erzwingt keine Wahl
Mit P8 lassen sich alle Aushänge annehmen und folgenlos aufgeben. In anderen RPGs macht genau dieser Verzicht das Brett aus: Monster Hunter erlaubt eine Quest zur Zeit, Battle Brothers einen Vertrag, Darkest Dungeon eine Expedition. Hier ist das Brett eine Einkaufsliste.

### 5.2 Ein Vertrag, ein Weg
Keine Familie bietet Ansatzwahl, optionales Ziel oder Teilstufe (P1: 0 Teilstufen). Die Abenteuerbibliothek der Forschung hatte 24 von 25 Modulen mit gewaltfreiem Vollweg und 18 mit Teilstufe (`recherche/AVERETH_QUESTFORSCHUNG/05_ABENTEUER.md`, „Auf einen Blick“). Davon ist im Produkt nichts angekommen.

### 5.3 Lohn ohne Bezug zur Mühe (dominante Strategien)
- **Supply (P2):**
  - Novice: 3 Rationen für 3 Gold ergeben 45 Gold und 225 XP;
  - Proven: 12 Rationen für 12 Gold ergeben **380 Gold und 1.690 XP**;
  - 3-mal hintereinander wiederholt, die Engine zahlt jedes Mal volle XP, weil die Leistungsschlüssel neue Objekte nennen (`blocks.js:431`, `guild.js:955–957`);
  - in Thornheart hing er 9-mal in 30 Tagen (P1).
- **Arbeit ohne Kampf bei Proven (P6):** open, interrupt, escort und rescue zahlen 400 Gold und 2.250 XP (×1,66 XP einer Einzeljagd gleichen Levels). Grund: Das `workLevel` wird auf L15 angehoben, Typ „standard“ (`core.js:263`, `families/field.js:80`).
- **Fang (P6, U36-27):** Er zahlt mehr als das Erlegen desselben Tiers bei 62–91 % Erfolg und unbegrenzten Wiederholungen.

### 5.4 Quest-XP ohne Rangabstand und wiederkehrende Dungeonaufträge
- **Strategie maximaler XP (P3, 120 Tage Alderwatch, je Tag ein Aushang, rangübergreifend):**
  - 53-mal „Clear Old Crown Catacombs, level 2“, 33-mal „Bounty on the Ossuary Lord“;
  - nur Quest-XP, kein Kampf: **Level 87** nach 120 Tagen;
  - mit dem vorhandenen Rangabstand der Kampf-XP auf Quest-XP angewandt: Level 56.
- Der Grund: Die Dungeonebene erneuert sich alle 3–4 Tage, der Dungeonplatz des Bretts ist garantiert, und Quest-XP fragt nicht nach dem Spielerlevel.
- Kanon §10 schließt „Farm-Nerfs ohne Beschluss“ aus. Das ist eine Entscheidungsfrage. Die Inkonsistenz zu Kampf-XP ist aber ein Befund.

### 5.5 Wiederholung
P1, 30 Tage je Halle:

| Halle und Rang | Aushänge | verschiedene Titel | verschiedene Rahmen | Auffälligkeit |
|---|---:|---:|---:|---|
| Alderwatch Novice | 46 | 25 | 18 | |
| Alderwatch Proven | 50 | 18 | 12 | |
| Thornheart Proven | 50 | 8 | 7 | 41 Jagden |
| Cinder Throne Novice | 50 | 18 | 14 | nur hunt, recover, supply |

- **Feste Texte:** Bergungsgegenstände stammen aus einer Tabelle von 7 Dingen je Ortstyp (`families/recover.js:4–12`). Supply ist immer „Supply the Caravan“. Die Frames sind fest (`families/field.js`).
- **Dungeonplatz:** Er kommt in Alderwatch immer aus derselben Ruine (P1/P3), weil nur ein Dungeon in Reichweite liegt.

### 5.6 Keine Fallhöhe
Fehlschlag und Aufgabe kosten nichts (`guild.js:179–183`, `:1005–1019`). Verträge ohne Fenster laufen nie ab (`core.js:648`). Es gibt kein „zu spät“ und keinen Preis für Gier.

### 5.7 Beförderung ohne Moment
Der Gildenrang verdoppelt nur den Machtrang (1.1). Der Rangaufstieg ist ein Klick an einem Schalter (U37-23), keine Prüfung und kein Privileg außer „höhere Aushänge“, die es ab Veteran nicht gibt.

### 5.8 Dungeonläufe sind Korridore mit 3–5 Kämpfen
- F-Dungeons haben eine Ebene mit 3 Plätzen.
- Die Ausnahme Old Crown hat zwei Ebenen mit 3+2 Plätzen.
- Keine Ressourcen außer einer Ader, keine Fallen der Engine, keine Belohnung für Tiefgang in einem Zug.
- Die fremden Gesellschaften sind der einzige dynamische Faktor und bleiben unsichtbar.
- Der Kanon verbietet Abzweige (ENT-30). Abwechslung muss also aus Begegnung, Bedingung und Zeitdruck kommen.

### 5.9 Weltfolgen fehlen
- Auftraggeber sind Zeichenketten („the tanners“), keine Personen.
- Ein abgeschlossener Auftrag erzeugt keinen Folgeauftrag. QUEST-10 ist beschlossen (N10-B), aber nicht umgesetzt.
- Jagden ändern das Gebiet nicht.

### 5.10 Kampf-/Feldproben skalieren nicht
„easy = 3“ gilt auf L1 wie auf L29. Mit AGI 45 (Run U36) liegt jede Probe über 93 %. Ab E sind alle Nicht-Kampf-Familien Formalitäten.

---

## 6 Kanon-Schranken und frühere Entscheidungen

Diese Schranken müssen alle Vorschläge einhalten:

- **Nur Gildenaufträge sind formal.** Keine Privatquests und keine automatischen XP für Gefallen (Kanon §6, QUEST-12-Leitplanke).
- **Feste Zielbedingungen statt Schrittketten.** Kein Questskriptinterpreter, kein Plotgraph; Ziel, Anker und Frist bleiben nach der Veröffentlichung unveränderlich (QUEST-09, Forschung D P1–P3).
- **Teilstufe T1:** 50 %, nur vordefiniert, nur auf Wahl oder bei Unmöglichkeit; nur volles Ergebnis zählt zur Beförderung; **kein anteiliges Rangpunktesystem** (QUEST-13, N14).
- **Keine Ruf- oder Haltungszahl, kein globaler Ruf** (ENT-09, ENT-20; Register-Leitplanken). Ein „Gildenvertrauen“-Zähler fällt damit weg.
- **Dungeons linear**, keine Seitenkammern oder Schleifen (ENT-30, Kanon §7 D1a). Neue Merkmale nur in **neuen** Dungeons und anspruchsvolleren Etagen; bestehende Einstiegsdungeons nicht umbauen (G4-B, ENT-151). Zyklusmerkmale erst später.
- **Kein Farm-Nerf ohne Beschluss**, keine PC-Skalierung, keine Beweistrophäen (Kanon §10).
- **Vorerst keine überlappenden gezählten Jagden auf dieselbe Population**, kein Kill-Verbrauch (Kanon §6, QUEST-03).
- **Besondere Aufträge am bezeichneten Ziel sind erlaubt** („bestimmter Hof, Bau, Rudelführer, einzigartige Kreatur“, ENT-420). Seltene außergewöhnliche Individuen in Populationen sind als Richtung beschlossen (ENT-150, G3-B).
- **Folgeaufträge:** höchstens einer je Brett, aus belegtem Gildenwissen, keine Pflichtquote (QUEST-10, N10-B).
- **Kein Zuschlag pro Zielbaustein** (Kanon §6 „Lohn und Level“). Angebote nicht heimlich durch fremde Abenteurer entfernen (Kanon §6).
- **Nutzerpriorität U37-22:** Die Gildenentwicklung ist „für den Moment abgeschlossen“, der Schwerpunkt liegt auf der freien Welt, keine große Familienerweiterung. U37-21: Freie Jagd soll eine vollwertige Alternative sein. Das spricht für **kleine Regeln, die Gilde und freie Welt verbinden**, nicht für neue Familien.
- **Personen als Vertragsziele** nur gegen konkrete Taten auf menschlichem Gebiet (ENT-212).

---

## 7 Frühere Arbeiten und ihre Ergebnisse

| Arbeit | Ergebnis | Was davon heute im Produkt ist |
|---|---|---|
| Forschung D .276 (`AVERETH_276_FORSCHUNG_D_…`) | Lage statt Skript, 10 Zielbausteine, Prototyp 38/38, organische Abenteuer in 4 Stufen, Folgeaufträge | Bausteine ja, Folgeaufträge nein |
| Questforschung 01–14 (`AVERETH_QUESTFORSCHUNG`) | Engine-Brett ohne Modell (.296), 10 F/E-Familien (.297), Korrekturen Q07/Q08 (.298); **Q09 (ungleiche Verteilung, Belohnung, Fristen) offen** | Brett und Familien |
| 05_ABENTEUER | 25 Abenteuermodule mit Entscheidungen, Teilstufen, gewaltfreien Wegen, Fassungen und **Paaren („Luchslinie“: zwei Aushänge schließen sich aus)**; 556 Tests | nichts übernommen; „Stufe 1b“ ließ nur 5 Module spielbar |
| Kreative Questwelt | 150 Ideen, QUEST-19 „gewünscht“, keine Auswahl | nichts |
| Forschung G .276 | Gründungsmerkmal je Dungeon (G-10), Zyklusmerkmal (G-11), G04-Simulation: 30 % Merkmal je Zyklus ≈ 22 cp Mehrwert | nur beschlossen (G4-B), nicht umgesetzt |
| Adventure Simulation Lab 07 | Nur 30 % des Bretts sind ohne Erzählung spielbar; Beförderung folgt dem Machtrang; L15 nach ≈ 6 Spieltagen; Gold zu 90 % aus Aufträgen | Werkzeug |
| Nutzertests U36/U37 | U36-27 Fanglohn, U36-24 Questtexte, U37-10 Wiederholung (→ Diversitätsregel `core.js:486`), U37-21/22 freie Welt, U37-23 Beförderungsknopf | Diversität und Beförderungsknopf umgesetzt |

**Lehre:** Die Forschung hat Tiefe in **Inhaltsmodulen** gesucht (25 Module, je eigener Bühne), und das war zu teuer. Das Produkt hat die **Mechanik** vereinfacht und die Tiefe verloren. Der fehlende Mittelweg sind wenige **generische Regeln über die vorhandenen Bausteine**, die jeden Aushang zu einer Entscheidung machen, ohne neuen Inhalt.

---

## 8 Chancen

Sortiert nach Spaß je Regelaufwand. „Regelaufwand“ meint neue Spielregel und Code, nicht Inhalt.

### G1 · Vertragsplätze je Gildenrang ★ empfohlen
- **Problem:** Das Brett ist keine Wahl (5.1, P8).
- **Mechanik:**
  - Man hält höchstens *n* aktive Gildenverträge: Novice 2, Proven 3, Veteran 4 und so fort (Daten `rules.guild.contract_slots`).
  - Eine Aufgabe am Schalter gibt den Platz sofort frei, eine Aufgabe unterwegs erst bei der Rückkehr. Wer zu viel nimmt, zahlt also mit Wegen.
- **Regelaufwand:** winzig. Eine Prüfung in `acceptContract` (`guild.js:142`), eine Datenzeile, ein Hinweis am Aushang.
- **Spaß:** hoch. Jede Brettlesung wird zur Abwägung (Nähe, Lohn, Kombinierbarkeit, Gefahr). Der Gildenrang bekommt endlich ein spürbares Privileg.
- **Skalierung:** linear mit dem Rang, ohne Inhalt.
- **Inspiration:** Monster Hunter (eine Quest), Battle Brothers (ein Vertrag), Darkest Dungeon, Witcher-Kopfgeldwand.
- **Test:** P3 mit Platzgrenze. Gemessen wird die Wahl je Tag (Anteil abgelehnter Spitzenangebote) und die Zahl der Wege zur Halle; ein Naturtest zählt „Brett gelesen ohne Annahme“.

### G2 · Lebendfang und Vertreiben nach Zustand ★ empfohlen
- **Problem:** Fang und Vertreiben sind risikofreie Proben gegen 3 und werden höher bezahlt als ein Kampf (5.3, 5.10, U36-27).
- **Mechanik:** Die Schwierigkeit folgt dem Zustand des Tiers:
  - unverletzt: hard (10);
  - ≤ 50 % HP: moderate (6);
  - ≤ 25 % HP: easy (3).
  - Ein Fehlschlag beendet die Arbeit nicht. Das Tier **handelt sofort** (Angriff oder Flucht nach seiner normalen Kampflogik). Ein Tod lässt den Fang scheitern.
  - Vertreiben analog mit WIL: ein angeschlagenes Tier flieht leichter.
  - Optional: Ein Lockmittel oder Netz (vorhandene Werkzeug-Logik von `spendTool`, `features.js:104`) senkt die Stufe um eins.
- **Regelaufwand:** klein. Eine Zuordnung HP-Anteil → Schwierigkeit in `field_action.js:66` und Kampfeintritt bei Misserfolg.
- **Spaß:** hoch. Es entsteht eine echte taktische Aufgabe („schwächen, ohne zu töten“), die Klassen unterscheidet. Laut P4 überzieht der Mage mit Flame Lance einen Wolf L12 in **100 %** der Fälle und muss auf Grundangriffe wechseln. Damit erreicht er das 50-%-Fenster in 100 %, das 25-%-Fenster nur in 25 %. Der Krieger erreicht das 50-%-Fenster mit Grundangriffen, kostet dafür aber 44 % seiner HP.
- **Skalierung:** Der HP-Anteil ist rangunabhängig. Die Probe gegen 6 bzw. 10 bleibt bis E eine Probe; ab D könnte die Schwierigkeit mit dem Rangabstand wachsen (Tabelle `difficulty_scores`).
- **Inspiration:** Monster Hunter (Fallen und Fangen erst beim Humpeln), Pokémon (False Swipe), Witcher-Jagdaufträge.
- **Test:** P4 erweitern um Fangversuch, Gegenangriff und Ergebnis je Klasse. Der Lohn wird an der Spielzeit kalibriert; Ziel: Fang ≈ Jagd + 10–20 % bei höherem Risiko.

### G3 · Gegenaufträge (exklusive Paare) ★ empfohlen
- **Problem:** Es gibt keine moralische oder fachliche Wahl; Gnade bleibt unsichtbar (2, 5.2).
- **Mechanik:**
  - Liegen eine Jagd (DEFEAT) und ein Fang oder Vertreiben derselben Art im selben Gebiet im Pool, darf das Brett sie **als Paar** aushängen: zwei Auftraggeber mit gegensätzlichen Interessen, etwa der Schäfer gegen den Naturkundler.
  - Nimmt man einen, zieht die Gilde den anderen zurück (`listingsGone(..., 'withdrawn')`).
  - Keine neue Zielart, keine neue Bausteinregel, nur ein Paar-Schlüssel und eine Rücknahme bei der Annahme.
  - Mit G6 gilt zusätzlich: Ist die Jagd erledigt, hängt an diesem Ort einige Tage keine weitere Jagd auf die Art.
- **Regelaufwand:** klein. Eine Familie `pair` aus vorhandenen Angeboten und die Rücknahme in `acceptContract`.
- **Spaß:** hoch. Eine echte Entscheidung mit Gesicht (zwei Auftraggeber) und Konsequenz (der andere Auftrag ist weg). Laut P9 hat **50 %** der Novice-Jagden (111 von 222) bereits heute einen Gegenpart im Pool, bei Proven 28 %. Dafür ist kein neuer Inhalt nötig.
- **Skalierung:** Jede Rangstufe mit Jagd plus Fang oder Vertreiben.
- **Inspiration:** Luchslinie (eigene Forschung 05_ABENTEUER), Witcher (zwei Auftraggeber), Fallout und Mass Effect (Fraktionswahl), Blades in the Dark.
- **Test:** Paar-Abdeckung je Halle und Tag (P9 über die Zeit). Im Naturtest wird gezählt, wie oft der Spieler die Begründung im Aushang liest bzw. nachfragt.

### G4 · Prüfungsauftrag zur Beförderung ★ empfohlen
- **Problem:** Die Beförderung ist eine Kopie des Machtrangs ohne Moment (5.7); Veteran führt ins Leere (4).
- **Mechanik:**
  - Wer die Bedingungen erfüllt, bekommt am Schalter **einen Prüfungsauftrag**: einen gewöhnlichen Vertrag aus dem Pool des **nächsten** Rangs, der kämpft und Level ≥ Untergrenze des nächsten Rangs hat. Bevorzugt ist ein Kopf (TARGET) oder die härteste Jagd.
  - Erst dessen volle Erfüllung befördert.
  - Gibt es in Reichweite **keine** Arbeit des nächsten Rangs, sagt die Gilde ehrlich: „Für Veteran haben wir hier keine Prüfung.“ So wird die Leere jenseits von E zu einer klaren Weltaussage statt einem stillen Bug.
  - Die 5-Verträge-Bedingung kann bleiben oder auf 3 sinken.
- **Regelaufwand:** klein. Eine Markierung `trial` am Vertrag, eine Ausnahme in der Rangprüfung der Annahme (`commands.js:2496–2497`) nur für ihn, und die Beförderung liest „Prüfung voll erfüllt“.
- **Spaß:** hoch. Rangaufstieg als Höhepunkt; JRPG- und Monster-Hunter-Gefühl („Urgent Quest“).
- **Skalierung:** dynamisch per Definition, denn die Prüfung kommt immer aus dem nächsten Band.
- **Inspiration:** Monster Hunter Urgent Quests und HR-Gates, Final Fantasy XIV Klassenprüfungen, Witcher Kräuterprobe.
- **Test:** P3 mit Prüfung. Gemessen werden der Tag der Beförderung, die Gefahr der Prüfung (Kampfsimulator: Siegquote gegen das Prüfungsziel bei L15) und Hallen ohne Prüfung. Laut P3 wäre das in Alderwatch „Bounty on the Ossuary Lord“ (L20, 565 Gold, 4.500 XP).

### G5 · Quest-XP mit dem vorhandenen Rangabstand (Entscheidung nötig)
- **Problem:** Endloses Wiederholen niedriger Arbeit bleibt maximal lohnend (5.4).
- **Mechanik:** Quest-XP × `rank_gap[Rang(Questlevel) − Rang(Spielerlevel)]`, **dieselbe** Tabelle wie bei der Kampf-XP (`progression.js:23–28`). Gold bleibt unverändert.
- **Regelaufwand:** winzig (eine Zeile in `completeContract`, Anzeige am Aushang).
- **Spaß:** mittel. Er entsteht indirekt: Die rangübergreifende Wahl bleibt (Gold, Gnade, Abkürzung), aber der höhere Aushang wird attraktiv. Höhere Ränge bekommen Sinn.
- **Skalierung:** automatisch.
- **Laut P3:** Level 87 → 56 nach 120 Tagen bei reiner Quest-XP mit maximaler XP.
- **Kanon:** Ein Farm-Nerf braucht einen Beschluss. Das ist als Konsistenzentscheidung vorzulegen, nicht als Balanceänderung im Vorbeigehen.

### G6 · Lohn nach tatsächlicher Mühe und „Ruhe nach Erledigung“
- **Problem:** Supply, Weg räumen, Geleit und Fang sind dominante Strategien (5.3).
- **Mechanik:**
  1. Arbeit ohne Kampf erhält den Typ `minor` und kein Anheben auf die Ranggrenze (`core.js:263`).
  2. Supply zahlt Warenwert × 1,5 + kleiner Botenlohn und **keine Quest-XP**. Es ist eine Besorgung, kein Abenteuer.
  3. Nach einem voll erfüllten Auftrag hängt dieselbe Familie am selben Ort bzw. für dieselbe Population **N Tage** nicht erneut aus (Brettregel, kein Weltverbrauch).
- **Regelaufwand:** winzig bis klein (Daten in `guildRates` und `offerWhy`).
- **Spaß:** mittel. Weniger Fallen, mehr Vielfalt; laut P1 ist der Pool groß genug (Novice 52–120 Kandidaten).
- **Skalierung:** Faktoren statt Beträge.
- **Inspiration:** Battle Brothers (Lohn nach Gefahr und Weg), Witcher-3-Feilschen.
- **Test:** P6 nach der Änderung (Verhältnis zu einer Einzeljagd) und P1 (verschiedene Titel in 30 Tagen; Ziel ≥ 60 % statt 25 von 46).

### G7 · Eilprämie
- **Problem:** Zeit spielt kaum eine Rolle (5.6), Reisen und Rast sind ohne Druck.
- **Mechanik:** Manche Aushänge tragen „Bericht bis Tag X, HH:MM: +25 %“. X = Annahme + 1,5 × kürzester Hin- und Rückweg (Ring). Geprüft wird bei der Abgabe (`takenAt(q)`, `objectives.js:40`). Ein Zuspätkommen kostet nur die Prämie.
- **Regelaufwand:** klein. Ein Feld `bonus.by` bei der Veröffentlichung fixiert und eine Bedingung in der Abrechnung. Kein Zielbaustein-Zuschlag, sondern eine Lieferbedingung.
- **Spaß:** mittel bis hoch. Abwägen zwischen Rast mit halben HP und Weiterziehen, gefährlicher Abkürzung und sicherem Umweg.
- **Skalierung:** über Ringe und Fenster.
- **Inspiration:** Darkest Dungeon (Torch), Blades in the Dark (Clocks), Mount & Blade (Lieferfristen).
- **Test:** Simulationslabor-Abenteuerschleife mit Strategie „vorsichtig“ gegen „eilig“; gemessen werden Prämienquote, Tode und HP bei Ankunft.

### G8 · Ein Folgeauftrag je Brett (QUEST-10 light) – Prototyp lief
- **Problem:** Ein Auftrag hat keine Weltfolge (5.9).
- **Mechanik:** Eine Familie `followup` liest die in den letzten 7 Tagen voll erledigten Verträge dieser Halle und bietet **einen** nächsten Schritt auf denselben Identitäten an:
  - nach einer Jagd die stärkere Population desselben Gebiets („Was hat sie vertrieben?“);
  - nach einer Rückeroberung die Nachtwache am selben Ort.
- **Regelaufwand:** klein. **P5 lief über den vorhandenen Erweiterungspunkt `content.quest_families` ohne eine Engine-Änderung.** 90 Tage ergaben 8 Folgeaufträge mit Ketten wie „Leaf Wolf → Bough Spirit“.
- **Spaß:** mittel bis hoch. Die Welt antwortet und der Bericht an der Gilde hat Folgen.
- **Skalierung:** rangfrei.
- **Inspiration:** Bannerlord (Lage → Auftrag), Witcher-Folgeverträge, Kenshi.
- **Grenzen des Prototyps:** Pluralfehler („Wolfs“) und zyklische Ketten. Gegen die Zyklen hilft eine Markierung `followed`.

### G9 · Besonderes Individuum im Freien (Kopfgeld)
- **Problem:** Weltjagden sind Mengenaufträge; das Gefühl von „Monster mit Namen“ gibt es nur im Dungeon.
- **Mechanik:**
  - Ein TARGET auf **ein** Elite-Individuum einer Population (ENT-150, ENT-420 „einzigartige Kreatur“).
  - Es entsteht wie die Besetzung (`field.js:18–29 individual`) erst bei Ankunft am Ort, mit Typ elite und sichtbarem Merkmal.
  - Sonderbeute: Die Stufe elite existiert bereits (25 %).
- **Regelaufwand:** mittel. Ein Individuum-Anker im Freien (bei BRING schon vorhanden) und ein TARGET ohne Dungeonbezug.
- **Spaß:** hoch.
- **Skalierung:** Das Elite-Profil folgt dem Fenster der Population.
- **Inspiration:** Witcher 3-Verträge, Monster Hunter, Dragon's Dogma.
- **Test:** Kampfsimulator Elite L(Fenster) gegen PC L(Fenster); Ziel 60–80 % Sieg solo.

### G10 · Gnade oder Trophäe beim Kopfgeld
- **Problem:** Verschonen zählt schon heute (`blocks.js:73–78`), aber niemand weiß es und es macht keinen Unterschied.
- **Mechanik:** Der Aushang nennt es. Verschont: voller Lohn, keine Boss-Trophäe; die Gilde vermerkt einen Hinweis, der G8 einen Folgeauftrag ermöglicht. Getötet: Trophäe wie heute.
- **Regelaufwand:** klein (eine Zeile am Aushang und eine Weiche in der Sonderbeute).
- **Spaß:** mittel.
- **Skalierung:** rangfrei.
- **Inspiration:** Undertale, Witcher, Dragon Age.

### G11 · Teilstufen wiederbeleben
- **Mechanik:** Rückeroberung mit Teilstufe „Ort frei, Gerät verloren“ (FREE ohne KEEP), `composite` auf Gewicht 1.
- **Regelaufwand:** winzig (Daten in den Familien).
- **Spaß:** niedrig bis mittel. Es gibt dann einen Plan B.
- **Kanon:** T1 bleibt unverändert.

### G12 · Rangfähigkeit des Bretts vorbereiten
- **Mechanik:**
  - Lohnformel statt `pay_bands`-Tabelle, z. B. Gold = a × Level^1,3 bzw. eine je Rang verlängerte Tabelle;
  - Familien standardmäßig ohne `ranks`;
  - Supply-Menge = f(Rang);
  - `supported_ranks` bis Legend für Hauptstädte.
- **Regelaufwand:** klein.
- **Spaß:** indirekt. Neuer D-Inhalt erzeugt dann sofort D-Aufträge.
- **Test:** P7 und P1 mit einer synthetischen D-Population.

### G13 · Dungeon: sichtbarer Wettlauf und Tiefgang
- **Wettlauf:** Hat eine fremde Gesellschaft einen Kopf bereits im Visier, steht es am Aushang. Nimmt sie ihn, geht der Kopfgeldvertrag nicht verloren, aber die Erstbeute ist weg. Die Spielzeit (Rast) gewinnt Gewicht.
- **Tiefgang:** Wer zwei Ebenen in einem Abstieg räumt, ohne durch das Tor hinauszugehen, erhält Sonderbeute-Chance +X.
- **Regelaufwand:** mittel.
- **Kanon:** Reibung mit „nicht heimlich entfernen“; offen kommuniziert ist es zulässig. Neue Merkmale sollen laut G4-B erst in neuen Dungeons kommen.

### Verworfene oder zurückgestellte Ideen (mit Grund)
- **Gildenruf/Vertrauenszahl:** ENT-09/ENT-20 schließen Rufzahlen aus. G1 und G3 liefern die Wirkung ohne Zahl.
- **Verwicklungen nach der Annahme** (verstecktes Zweitziel): verletzt „Ziel nach Veröffentlichung unveränderlich“ (QUEST-09, P3). Verwicklungen bleiben Sache von PULSE.
- **Bonus je erfülltem Zielbaustein:** Kanon §6 „kein automatischer Zuschlag pro Zielbaustein“. Die Eilprämie (G7) ist deshalb eine Abgabebedingung.
- **Kaution/Anzahlung** (Battle Brothers): erzeugt Schulden und eine neue Buchführung, zu viel Regel für den Gewinn. G1 erzeugt die Fallhöhe billiger.
- **Populationsverbrauch durch Jagden:** Kanon „keine Kill-Verbrauchsbuchhaltung“. G6 Punkt 3 ist eine reine Brettregel.
- **Dungeon-Seitenkammern:** ENT-30.
- **Weitere Inhaltsfamilien aus der Kreativen Questwelt:** passen nicht zur Nutzerpriorität U37-22 und zum Ziel „wenig Regel“.

### Konkreter Spielablauf vorher und nachher (Alderwatch, Novice, L5, AGI 10)
**Heute:**
1. Er liest das Brett, nimmt alle fünf an und kauft 3 Rationen.
2. Er gibt Supply sofort ab: 45 Gold, 225 XP.
3. Er geht zur Bell Vale. Der Fang des River Slime gelingt im 1. oder 2. Versuch, ohne Kampf.
4. Er räumt Old Crown L1, gibt zwei Aufträge ab und lässt den Rest liegen.
5. Am nächsten Tag hängt Old Crown L1 wieder (ab Reset).

**Mit G1–G4 und G6:**
1. Er hat 2 Plätze. Am Brett hängt das Paar „River Slime Hunt at Bell Vale ⟷ Live Capture: River Slime · Petitioner’s Bank“ (P9): Der Bauer will die Schleime tot, der Naturkundler will einen lebend. Daneben Old Crown L1 mit Eilprämie (Bericht morgen 18 Uhr, +25 %) und eine Rückeroberung.
2. Er nimmt den Fang (Neugier, Lohn) und Old Crown. Der Bauer zieht seinen Aushang zurück.
3. An der Bank muss er den Schleim mit dem Stab auf die Hälfte bringen. Flame Lance würde ihn töten (P4).
4. Der erste Fangversuch misslingt (62,5 %), der Schleim greift an, der zweite gelingt.
5. Er schafft Old Crown nur mit Rast. Die Prämie ist weg, aber die Ebene ist geräumt.
6. Sobald er fünf volle Novice-Aufträge und L15 hat, bietet die Gilde die Proven-Prüfung an: „Bounty on the Ossuary Lord“ (L20). Erst ihr voller Abschluss befördert ihn.

Jede Etappe enthält damit eine Abwägung. Dafür kommen nur sechs kleine Regeln hinzu.

---

## 9 Proben

Alle Skripte liegen in `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/gilde/`.

| Probe | Was | Ergebnis |
|---|---|---|
| `tools/quests/board.mjs --seeds 100` (Produktwerkzeug) | Erstes Brett je Rang, Alderwatch | Novice Pool 63, Proven 28, **Veteran bis Legend: „no offer in reach“** |
| p0_state.mjs | Startzustand nach Registrierung | Gold 30, erstes Brett: Vole L1 30 Gold, Gallery Warden L4 165 Gold/600 XP, Fang 45 Gold, Supply 45 Gold, Signal 55 Gold |
| p1_boards.mjs (30 Tage × 9 Hallen × 3 Ränge, Ergebnis in `p1_boards.json`) | Wechsel des Bretts | Teilstufen **0**; Fenster 0–19 je 50; verschiedene Titel Alderwatch N 25/46, P 18/50, Thornheart P 8/50; **Veteran 0 Aushänge überall**; Cinder Throne und Thornheart nur hunt, recover, supply |
| p2_supply.mjs | Supply als Geldquelle | Novice 3×(3 Gold → 45 Gold + 225 XP), Gold 30 → 156; Proven 3×(12 Gold → 380 Gold + 1.690 XP), Gold 30 → 1.134; volle XP jedes Mal |
| p3_career.mjs (Strategie, Kampf-XP-Faktor, Rangabstand) | 120-Tage-Laufbahn auf echten Brettern | maximale XP mit Kampfschätzung +85 %: L15 Tag 7, Proven Tag 8, Veteran Tag 13; 53× Old Crown L2, 33× Ossuary Lord; nur Quest-XP: L87 (ohne Rangabstand) bzw. L56 (mit); Strategie „erster Aushang“: 36 verschiedene Titel unter 120 |
| p4_weaken.mjs (Kampfsimulator der Engine, je 300 Seeds) | Schwächen ohne Töten (G2) | Mage L12 Flame Lance gegen Wolf L12: 100 % zu viel; Grundangriffe: 50-%-Fenster 100 %, 25-%-Fenster 25 %; Krieger L12 Grundangriff gegen Armored Beast L12: 50 % bei 44 % eigener HP, 25 % bei 55 % |
| p5_followup.mjs | Prototyp Folgeauftrag über `content.quest_families` | läuft ohne Engine-Änderung; 8 Folgeaufträge in 90 Tagen; Kettenbeispiele |
| p6_prices.mjs | Lohn je Familie im Vergleich zur Einzeljagd | Proven open/interrupt/escort/rescue 400 Gold/2.250 XP (×1,66 XP) gegen Jagd Ø 382 Gold/1.551 XP; Novice-Fang Gold ×1,39 |
| p7_scale.mjs | Lohn jenseits von E | Gold flach 600–800 von L30 bis L104; XP 4.500 → 15.600; F → E-Delle 360 → 310 |
| p8_takeall.mjs | Echte Wahl am Brett? | 5/5 gleichzeitig angenommen; alles aufgegeben, ohne Folge außer Fakten „accepted_contract“ |
| p9_pairs.mjs | Abdeckung der Gegenaufträge (G3) | Novice 111/222 Jagden (50 %) mit Gegenpart, Proven 26/93 (28 %) |
| Histogramm `regionalProfiles` | Rang der Weltpopulationen | 782 Profile: F 625, E 157, **Maximum Level 25** |
| `checkChance` | Feldproben | gegen easy 3: AGI 5 62,5 %, AGI 10 76,9 %, AGI 30 90,9 % |

**Grenzen:**
- P3 bucht Aufträge als erledigt, ohne den Kampf zu simulieren. Die Dungeonebene ist dort nie wirklich geräumt, deshalb hängt ihr Aushang öfter als im Spiel; im Spiel hängt sie nach jedem Reset (3–4 Tage).
- P4 nutzt die einfachen Strategien des Simulators, kein optimales Spiel.
- P5 ist ein Wegwerfprototyp mit bekannten Textfehlern.
- Keine Probe misst Spielspaß direkt. Sie messen Entscheidungsraum, Wiederholung und Lohnverhältnisse.
