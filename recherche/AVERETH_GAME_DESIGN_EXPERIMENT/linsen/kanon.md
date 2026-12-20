# GD1 · Linse „kanon“ – Verbindlicher Kanon, entschiedene und verworfene Ideen, offenes Potenzial, Verknüpfungsaudit

**Stand:** 20.12.2026 · Produktcode A0 .324 (`c3c9b121`, `avereth-engine`, nur gelesen) · Doku main-Snapshot unter `scratchpad/main-docs` (Register-Meta `stand 2026-12-19`).
**Rolle:** kreativer Game Designer / erfahrener RPG-Spieler. Keine Produktänderung, keine Kanon- oder Registeränderung, keine Modellaufrufe. Proben und Skripte liegen unter `scratchpad/gd1/kanon/`.

**Kurzfassung in fünf Sätzen.** Avereth hat keinen Mangel an Ideen, sondern einen **Stau entschiedener, aber ungebauter Ideen**: 25 Spieldesign-Einträge sind vom Nutzer „beschlossen“ und „nicht umgesetzt“, weitere 34 „beschlossen“ und nur „teilweise“ gebaut. Der Kanon schützt Engine-Autorität und Spielerhoheit sehr streng; er verbietet aber erstaunlich wenige *spaßstiftende* Mechaniken. Verboten sind vor allem Bürokratie (Traglast, Hunger, Pflichtbestätigungen), PC-Skalierung, Punktesysteme für Beziehungen, Zufallsschleifen ohne Determinismus und LLM-erfundene Mechanik. Das Verknüpfungsaudit .315 ist in .317 zu 32/33 umgesetzt; die verbleibenden Lücken sind keine Anschlussfehler mehr, sondern **fehlende Wirkketten** (Taten → Welt, Material → Handwerk, Aspekte → Kampf, Hinweise → Ertrag, Population → Ausnahmeindividuum, eigene Hilfe → Verbündete). Jenseits von Rang E existieren nur Zahlenformeln; Gold ist ab Level 30 sogar konstant.

---

## 1 Wie es wirklich funktioniert

### 1.1 Verbindlichkeitsordnung (was „Kanon“ praktisch bedeutet)

| Ebene | Quelle | Wirkung |
|---|---|---|
| Nutzer | ausdrückliche Entscheidungen, persönliche Tests | höchste Autorität; jüngere Entscheidung schlägt ältere (`01_ARBEITSWEISE_GPT_CODEX.md`, Kurzeinstieg Punkt 5) |
| Kanon | `02_DESIGN_KANON.md` mit Markern **[VERBINDLICH]**, **[GEPLANT]**, **[OFFEN]** (Kopfabsatz) | geltende Spielregeln; Änderung nur auf Nutzerbeschluss, Nachzug beim Etappenabschluss (`01` §Register, „Kanonabgleich“) |
| Register | `ideenregister/register.json` (einzige gepflegte Quelle, `01` §Register) | Status getrennt in **Umsetzung** (`umgesetzt/teilweise/nicht umgesetzt/ungeklärt`) und **Entscheidung** (`beschlossen/gewünscht/vorgeschlagen/zur Entscheidung/zurückgestellt/abgelehnt`) plus `ENT-NN`-Entscheidungen (`festgelegt/verworfen/ausgeschlossen/ersetzt/archiviert`) |
| Empfehlung | GPT, Claude, Codex, Fachpläne, Kataloge | **nicht** verbindlich; „Ein verworfener Ansatz lebt nur durch ausdrückliche Nutzerentscheidung wieder auf“ (`01` §Register, „Wer entscheidet“) |

Zwei Regeln sind für dieses Experiment entscheidend:
- **„Ein Registereintrag ist keine Implementierungsfreigabe.“** Auch „beschlossen“ heißt nur: Richtung bestätigt, Bau gesondert beauftragen (`01` letzter Spiegelstrich; fast jede ENT-Begründung endet mit „Beschlossene Zielrichtung, keine Implementierungsfreigabe“).
- **Experimentbranch ist erlaubt**, wenn ausdrücklich begründet: „Eine größere risikoreiche Alternative darf in einem separaten lokalen Worktree oder mit einem temporären Commit-/Tag-Snapshot geprüft werden. Einen zusätzlichen Remote-Branch nur mit ausdrücklichem Grund/Freigabe“ (`01` §Branches, Ausnahme). Der Nutzerauftrag dieses Experiments ist diese Freigabe; „Keine Produktintegration“ entspricht `01` („Ein Dokumentationscommit, Modelltest oder positiver Review ist kein automatischer Produktmerge“).

### 1.2 Das Register in Zahlen (Probe P5)

- 213 Einträge, 521 Entscheidungen (40 verworfen, 5 ausgeschlossen, 4 ersetzt, 1 archiviert, 471 festgelegt).
- Spieldesign-Domänen (WELT, NPC, PARTY, KAMPF, MON, PROG, QUEST, HANDEL, PLAN = 153 Einträge): 31 umgesetzt+beschlossen, **34 teilweise+beschlossen, 25 nicht umgesetzt+beschlossen**, 23 nicht umgesetzt+zurückgestellt, 8 nicht umgesetzt+vorgeschlagen, 7 nicht umgesetzt+gewünscht, 2 abgelehnt.
- Herkunft der Ablehnungen (verworfen/ausgeschlossen, 45): Reviewer 13, Kanon 12, Nutzer 9, Fachplan 7, Rest 4. **Nur ein Fünftel der Ablehnungen stammt direkt vom Nutzer**; der Rest ist Kanon-Grundsatz oder Empfehlung.

Die 25 „beschlossen + nicht umgesetzt“: WELT-21, WELT-22, NPC-06, NPC-12, MON-07, PROG-11, PROG-13, PROG-14, PROG-16, QUEST-03, QUEST-10, QUEST-12, HANDEL-08, HANDEL-09, WELT-28, PROG-17, MON-08, KAMPF-18, KAMPF-19, KAMPF-20, PROG-18, QUEST-16, QUEST-17, HANDEL-13, HANDEL-14.

### 1.3 Die Kernmechanik im Code, soweit sie Kanonfragen berührt

- **XP und Level:** Schwelle `100 × Level` (`content/rules.json` `progression.xp_to_next_per_level`; `src/progression.js:56–75`). Kampf-XP `Level × 12 × Ranglücke × Typ × Stärke × 5` (`src/progression.js:23–28`; `rules.json:456`). Quest-XP `Level × 15 × Questtyp × 5` (`src/progression.js:79–82`). Rangbänder F 1–14, E 15–29, D 30–44 … S 90–104 (`rules.json:50ff`).
- **Proficiency:** 12 PP je qualifiziertem Kampf × höchste Klassenaffinität (0,75–1,5; `content/classes.json` `affinity`), Beförderung nach **`f_balance`** 50/75/100 PP für C1/C2/C3 (`src/skills.js:295–297`, `rules.json:239`) – nicht nach der Kerntabelle 75/100/150 (`rules.json:146`). Offensive F-Skills qualifizieren nur gegen Gegner bis PC-Level −4 (`rules.json` `proficiency.award.challenge`).
- **Taten (Tatenbuch):** genau vier Arten `giant`, `odds`, `survival`, `development` (`src/v4/feats.js:6`), alle aus Kampf oder Skill-Entwicklung (`feats.js:54–87`, `:90–114`). Sie wirken bereits mechanisch: `classQuality()` gibt „rare“ frei, wenn ein `giant` vorliegt oder genug Kontexte gesammelt sind (`feats.js:134–145`).
- **Klassenentwicklung:** ab Level 15, Richtungen aus `career.style`; seit .317 `classRenewal`, Bogenpraxis als Precision, Mobility mit eigener Wirkung (`src/v4/class_growth.js`, `05_CLAUDE_UMSETZUNGSBERICHT.md` §2). **D–S existieren nicht:** „Higher class evolutions D–S and Domains are not implemented; Power Rank still follows Level.“ (`src/v4/class_growth.js:219`).
- **Auftragslohn:** Goldband nach Questlevel `pay_bands` nur bis Level 29 (`rules.json:565`), darüber greift `bands.at(-1)` (`src/v4/quests/core.js:103`). Familienraten F/E in `core.js:60–75` (z. B. E-Lebendfang 52 % Gold/60 % XP, E-Jagd 86 %/80 %).
- **Ausrüstungseffekte:** 14 Varianten, gültig nur für Rang F/E (`content/gear.json:718ff`, `ranks: ["F","E"]`), sämtlich `stat_bonus`, `resist`, `max_bonus` oder `cost_reduction` (Probe P4). Zusatzfund 20 % je Ebene (`gear.json:728`).
- **Stärkere Einzeltiere:** nur Variation +20 % HP/ATK, `hunt_pct` 10 %, `sought_pct` 35 % (`content/monsters.json:533–535`, ENT-460). Ein echtes Ausnahmeindividuum (MON-07) gibt es nicht.
- **Aspekte (Fire, Ice …):** werden validiert und angezeigt, haben aber keine Kampfwirkung (`src/skills.js:89–93`, `:125–126`, `:261`). Einzige Gegnerzustände sind seit .318 Frost- und Widerhakenpfeile (`src/combat.js:486`, `:527`).
- **Unterstützung:** Kein PC-Skill kann einen Verbündeten als Ziel nehmen (Probe P4: keine Ally-Zielart in `src/combat.js`/`src/skills.js`; bestätigt Forschung J §0.3 „Alles, was nicht angreift, wirkt auf den Handelnden selbst“).
- **Ziele:** `intents` kennen nur Reiseziele (Ort oder Suche), nie Wesen, Lehrer oder Fertigkeiten (`src/v4/intents.js:1–9`).
- **Anker:** Der Ankerkern kennt bereits `site`, `object` und `being` mit Herkunft `content`, `plan`, `guild` (`src/v4/anchors.js:27–28`). Genutzt wird er heute von Gildenaufträgen; Welt-Anker (G-M1) fehlen.

---

## 2 Entscheidungen des Spielers (echte Entscheidungen vs. Scheinentscheidungen)

Der Kanon garantiert Entscheidungs*hoheit* (§3: „Der Spieler entscheidet freiwillige Bewegung, Worte, Gedanken, Zustimmung, Questwahl, Angriffsziele, Skills und Beziehungen“). Ob eine Entscheidung *spielerisch* bedeutsam ist, regelt der Kanon nicht. Aus Designersicht:

| Entscheidung | Bewertung | Beleg |
|---|---|---|
| Passivwahl (4 Plätze unter B, atomarer Tausch) | **echt**: knappe Slots, dauerhafte Folge | Kanon §8 „Passive-Lore“ |
| Klassenrichtung ab L15 (2–3 Optionen, seit .317 erneuerbar bei neuer Praxis) | **echt**, aber spät und einmal; vor .317 teils Schein (Mobility = schwächere Defense, GV-02) | `03_GPT_EIGENSTAENDIGER_AUDIT.md` GV-02/03; .317 behoben |
| Attributpunkte (5 je Level, ~70 in F) | **echt, aber routiniert**: Level kommen alle ~1,7 gleichstufigen Kills (Probe P1), daher kaum Gewicht je Entscheidung | `rules.json` `progression`; Probe P1 |
| Questfamilie wählen (13 Familien, Brett 5 Plätze) | **teilweise Schein**: gewaltfreie Familien zahlen systematisch weniger (E-Lebendfang 210 g/1.350 XP vs. Jagd 345 g/1.800 XP auf L15, Probe P2); widerspricht ENT-113 („Nichtkampf nicht automatisch geringer bewerten“) | `src/v4/quests/core.js:60–63`, Probe P2 |
| Teilabrechnung T1 annehmen oder weiterversuchen | **echt** (50 % Lohn, keine Beförderung); seit .317 per Knopf | Kanon §6, MV-03 |
| Kapitulation annehmen / Verhandeln | **echt**, aber ohne Belohnung für Gnade (keine Kill-XP, Beute nur von Getöteten, MV-11) | Kanon §5, KAMPF-07 |
| PULSE-Gelegenheit übergehen / beobachten / nachgehen | **weitgehend Schein**: „Eine Gelegenheit bucht weder eine Spielerhandlung noch einen Kampf, Auftrag oder Ertrag“ | Kanon §8 PULSE II (ENT-519) |
| Leise oder offen annähern | **echt seit .317** (MV-12), Hinterhalt ×1,5 (ENT-520) | `05_CLAUDE_UMSETZUNGSBERICHT.md` §2 |
| Dungeonroute | **keine Entscheidung**: Ebenen sind lineare Abschnittsfolgen ohne Seitenkammern | Kanon §7 D1a, ENT-30 |
| Ausrüstungsstück wählen | **flach**: alle 14 Effekte sind Zahlenboni ohne Verhaltensänderung | `gear.json` Pool, Probe P4 |
| Unterstützen statt angreifen (Party) | **nicht möglich**: keine Verbündetenziele | Probe P4, KAMPF-18 |
| Einzelgegner „Alpha“ jagen vs. Rudel meiden | **nur erzählerisch**: es gibt kein Ausnahmeindividuum; Sim zeigt, dass ein Elite-Einzeltier kaum gefährlicher ist als ein Normaltier (Probe P3) | MON-07; Probe P3 |

**Befund:** Die stärksten Scheinentscheidungen liegen nicht im Kampf-Composer (der ist seit .317 konsistent), sondern bei **Belohnungsasymmetrien** (gewaltfrei < Gewalt), **Gelegenheiten ohne Ertrag** und **fehlenden Zielen jenseits der Gilde**.

---

## 3 Wechselwirkungen mit anderen Systemen

### 3.1 Was das Verknüpfungsaudit .315 fand und was .317 behob

Quellen: `recherche/AVERETH_MECHANIK_VERKNUEPFUNG_315/01` (Claude, MV-01–19), `02` (GPT-Gegenreview), `03` (GPT-Audit GV-01–12), `05` (Umsetzungsbericht .317), `06` (GPT-Gegenreview der Umsetzung).

- **Diagnose 01 §2:** 85 Befehle in U37 gebucht, keiner abgelehnt; der Spieler wich **genau dort auf Freitext aus, wo eine vorhandene Funktion keinen Bedienweg hatte** (Jagdsuche 6×, Feldarbeit 4×, Beförderung 2×).
- **Kernbefunde:** MV-01 Unterorte kosten pauschal 60 statt ≈315 min Reise; MV-09 vier verschiedene Waffen-/Skillregeln; MV-12/13 Stealth kein durchgängiger Stil; GV-01 Bogenpraxis zählt nicht für Precision; GV-02 Mobility mechanisch schwächer als Defense; GV-03 eingefrorenes Klassenangebot; GV-04 Lernschritt macht Reise PULSE-frei; GV-05 falsches Sammeln leert Ader.
- **Umsetzung .317** (`389631ee`): **32 von 33 umgesetzt, 1 teilweise** (MV-15/GV-11 ohne Abwesenheitsaussage), plus CP317-01–04 und Pfeilpreis 1 Gold nach GPT-Review (`05` §1, §11). Probe P4 bestätigt die Funktionen in .324 (`classRenewal`, `ppMissed`, `chaseOdds`, `weaponNeed`, `questTarget`, `learningNeed`, `shopClosed`, `growthAnswer`, `#goal drop`, `fieldNotes`).
- **Offene Entscheidungen** (`05` §7): E6 Kapitulierte im Gruppenkampf; Abwesenheitsaussage; Schwellen der Klassen-Neuauswahl; Spielgefühl der Mobility-Wirkung; Kristallankauf; Proviant-Rückkauf.
- **Verbindliche Folge:** Seit 19.12.2026 gilt der **Mechanik-Anschlusscheck** für jede neue Mechanik (`01` §Anschlusscheck): betroffene Gegenstellen benennen, gemeinsamer Handler statt Doppelpfad, mindestens eine systemübergreifende Kette mit Fold/Reload (Referenz `tests/v4/u38_chains.test.js`), offene Anschlussentscheidungen transparent.

### 3.2 Wirkkettenmatrix nach .317 (Designersicht)

Legende: ● vorhanden · ◐ teilweise · ○ fehlt (Register-ID der beschlossenen/offenen Abhilfe)

| Von → nach | Stand | Beleg / ID |
|---|:-:|---|
| Kampf → XP, PP, Beute, Quest, Taten | ● | `feats.js`, `progression.js`, Kanon §5 |
| Taten → Klassenqualität | ● | `feats.js:134–145` |
| Taten → Lehrzugang / Meisterbedingung | ○ | ENT-237 (T-B/T-C), PROG-16 |
| Taten → Weltwahrnehmung (Titel) | ○ | ENT-237 (T-D) |
| Nichtkampfleistung → Taten | ○ | ENT-104 (Rettung, Schutz, Erkundung), PROG-08 |
| Population → Ausnahmeindividuum | ◐ (nur +20 %-Variation) | ENT-460 umgesetzt; MON-07/ENT-150 offen |
| PULSE-Hinweis → mechanischer Ertrag | ○ (bewusst) | Kanon §8 PULSE II; Abhilfe über Anker WELT-24/ENT-148 |
| Gerücht → Folgeauftrag | ○ | QUEST-10, ENT-65 |
| Questergebnis → Weltfolge | ○ | WELT-22, WELT-27 |
| Material → Handwerk | ○ (nur Verkauf, seit .317 Kristall-Material) | HANDEL-08, ENT-153/497 |
| Aspekt (Fire/Ice) → Kampf | ○ | KAMPF-20, PROG-05 |
| Eigene Fähigkeit → Verbündeter | ○ | KAMPF-18 |
| Nahkämpfer → Schutz des Fernkämpfers | ○ | KAMPF-19 (zurückgestellt via ENT-371) |
| Rang → Probenschwierigkeit / Wahrnehmung | ○ | PROG-17, MON-08 |
| Spielerziel → Ziel jenseits Reise | ○ | QUEST-12 |
| Stealth → Hinterhalt | ● seit .317 (MV-12) | KAMPF-22 offen: wann genau |
| Reise → Zeit → PULSE | ● seit .317 (MV-01) | `routes.js` |
| Handel ↔ Lernquelle | ● seit .317 (GV-07, CP317-04) | `learningNeed` |

**Kernaussage:** Nach .317 sind die *Bedienwege* verbunden. Die verbleibenden Lücken sind **Belohnungs- und Konsequenzketten**, und fast jede hat bereits eine beschlossene Register-ID.

---

## 4 Skalierung auf höhere Ränge (was ist jenseits von E definiert?)

### 4.1 Im Code und Content definiert

| Bereich | Jenseits von E | Beleg |
|---|---|---|
| Rangbänder, Gildenränge | definiert bis S (L104) bzw. Legend | `rules.json:50ff`, `guild.ranks` |
| XP-Formeln | generisch, **vollständig selbstähnlich**: je Rangband ≈25 gleichstufige Kills oder 10 Standardaufträge | Probe P1 |
| Auftragsgold | **konstant ab L30** (700 g Mitte des letzten Bands), XP wächst weiter (L60: 700 g/9.000 XP) | `rules.json:565`, `core.js:103`, Probe P2 |
| Ausrüstungswerte | lineare Formel `1 + 0,75 × Rangindex` (D ×2,5, S ×5,5 von F) | `src/v4/items.js:137`, `gear.json` `rank_scaling` |
| Ausrüstungseffekte | nur F/E | `gear.json:718ff` |
| Skills im Content | 54, **alle Rang F** | `content/classes.json` (Probe P4) |
| Ausrüstungsprofile | 22 F, 1 E | `content/gear.json` (Probe P4) |
| Dungeons | 3 Content-Dungeons (F–E), regionale Entwürfe 6 F- und 5 E-Ebenen | `content/lore.json`, `src/v4/regional_dungeons.js` |
| Klassenentwicklung D–S, Domains | nicht implementiert | `class_growth.js:219` |
| E-Erstausrüstung | „D und höher bleiben gesperrt“ | Kanon §5 |

### 4.2 Was der Kanon für D–S beschlossen hat (Richtung, keine Freigabe)

- **R2** (ENT-102): moderate Zahlen plus *qualitative* Rangschwellen; „keine festen Freischaltlisten oder Klassenbäume“.
- **Drei Achsen** (ENT-228): Zugang zu Merkmalsfamilien, Vertiefung, Wirkungsgrad; Erwerb nur aus belegtem Spiel.
- **Erste D-Familien** (ENT-229): Schutz, Reaktion, Abfangen, Grundkontrolle mit Wirkungsschwelle; Gegnersignaturen parallel.
- Hindernis-/Probenrang (ENT-230), Kreaturenwahrnehmung nach Rang (ENT-231), Affordanzmatrix Nichtkampf (ENT-232), Wirkungsschwellen statt Rangimmunität (ENT-233/249), Domain als Gesetzesfeld ohne Rangunterdrückung (ENT-234), vier Passive auch ab B (ENT-242), S zunächst nur Welt-NPC (ENT-243), Unikatbudget nach Herkunft und Rang (ENT-240), Tiergefährten/Beschwörungen erst C (ENT-239).
- **Vor jeder D-Freigabe** Pflicht: explizite D-Waffen- und Preistabelle (PROG-13; ENT-103 Waffen ≈ ×1,4, ENT-112 Wirtschaft ≈ ×2,5 je Rang). Der Code nutzt bisher die *andere*, lineare Formel (4.1), d. h. vor D muss Content die Formel ersetzen.
- Kein Levelcap, keine XP-Kürzung bei L29/30 (ENT-187).

### 4.3 Designurteil

Die Zahlenachse skaliert automatisch, **die Entscheidungsachse nicht**. Forschung J hat das quantifiziert: Feste „very hard“-Proben gelingen bei F (L7) zu 55–62 %, bei D zu 84–88 %, bei S zu 93–95 %; Heimlichkeit gegen Kreaturen (fester Wert 5) gelingt ab D zu 94 % – auch gegen einen B-Wyrm (`AVERETH_FORSCHUNG_J_…` §0 Punkt 4). Ohne PROG-17/MON-08 werden Stealth und Hindernisse jenseits E trivial. Gute Spaßmechaniken für dieses Experiment sind deshalb solche, die **an einem Weltobjekt mit eigenem Rang hängen** (Anker, Individuum, Hindernis, Meister), nicht am PC.

---

## 5 Schwachstellen mit Belegen

**S1 · Entschiedene Spaßmechaniken stauen sich.** 25 beschlossene Spieldesign-Einträge sind ungebaut, darunter MON-07 (Ausnahmeindividuen), PROG-16 (Meister), QUEST-10 (Folgeaufträge), QUEST-12 (Vorhaben), HANDEL-08 (Anfertigung), KAMPF-18/19/20 (Unterstützung, Schutz, Zustände). Die letzten Etappen (.309–.324) waren Ausrüstung, Kampfregie, Handel, Munition, Figuren und Anschlusspflege (`03_AKTUELLER_PROJEKTSTAND.md`). Inhaltliche Vielfalt wurde seit Forschung G (30.11.) kaum gebaut.

**S2 · Welt jenseits der Gilde liefert keinen mechanischen Wert.** Forschung G, Zensus G01: „17 persönliche Läufe ohne Fundstätte, ohne im Spiel entdeckten Dungeon, nur F-Funde“ und „außerhalb von Dungeons 40 normale Kreaturenprofile, 0 Elite, 0 Boss“ (Register WELT-24, MON-07, Feld *beobachtung*). PULSE-Gelegenheiten buchen per Kanon keinen Ertrag (§8 PULSE II). U37 wollte ausdrücklich frei ein Gebiet bespielen (U37-22, `01_CLAUDE_AUDIT.md` §10).

**S3 · Einzelgegner sind HP-Schwämme, Gefahr kommt nur aus Anzahl.** Probe P3 (`tools/sim/combat.mjs`, 300 Läufe je Szenario, einfache Policy): Rogue L5 gegen Wolf L4 normal 97 % Rest-HP, als Elite 90 %; gegen drei normale Wölfe 61 % (min. 27 %). Warrior L10 gegen Eber L7: normal 91 %, Elite 82 %, sogar Boss-Profil 67 % Rest-HP. Erst Elite +3 Level über dem PC wird ernst (Eber L13 Elite: 23 %, min. 7 %). Alle Einzelkämpfe 100 % Sieg, Streuung klein. Gegner haben keine Signaturen (KAMPF-04 nur „vorgeschlagen“), keine Resistenzen/Schwächen (`content/monsters.json` ohne solche Felder).

**S4 · Unterstützung existiert nicht.** Party ist kanonisch vollwertig (§„Dauerhafte Party“), aber alle Schutz-, Heil- und Stärkungseffekte wirken nur auf den Anwender (Forschung J §0.3; .324 Probe P4). J03 nennt das Verbündetenziel den größten Hebel des gesamten Fähigkeitskatalogs (KAMPF-18).

**S5 · Ausrüstungseffekte sind reine Zahlen.** Alle 14 F/E-Varianten sind `stat_bonus` (DEF/MDEF/ATK/MATK), `resist`, `max_bonus` oder `cost_reduction`; keine verändert eine Handlung (Probe P4). Die Nutzerrichtung nennt „Elementarschaden, kritische Treffer, Widerstände, Ressourcen und Fähigkeitenspezialisierung“ als Vorrang (Kanon §8 Ausrüstung) – Elementarschaden und Krit fehlen im Pool.

**S6 · Aspekte sind Etiketten.** „Fire“, „Ice“ usw. werden validiert, aber nie ausgewertet (`src/skills.js:89–93`). Ein Magier-Build hat dadurch keine elementare Identität. Der Pfeil-Prototyp .318 (Frost, Widerhaken) beweist, dass Zustände technisch billig sind (`combat.js:486/527`).

**S7 · Gewaltfreie Lösungen werden schlechter bezahlt.** Probe P2 auf L15: Jagd 345 g/1.800 XP, Vertreiben 250 g/1.643 XP, Lebendfang 210 g/1.350 XP. Auf L3: Jagd 55 g, Lebendfang 40 g, Vertreiben 35 g. Das widerspricht dem Geist von ENT-113 („anspruchsvolle Ermittlung/Rettung kann mehr wert sein als gewöhnliche Jagd“) und lenkt Spieler zum Töten.

**S8 · Ökonomie und Belohnung enden bei E.** Ab L30 ist das Auftragsgold konstant 700 (Probe P2), Ausrüstungseffekte enden bei E, alle Content-Skills sind F. F→E-Einkommensdelle: Jagd L14 475 g → L15 345 g (−27 %), Register PROG-12 „zurückgestellt“.

**S9 · Level sind billig, Meisterschaft ist teuer.** Ein Level braucht auf jeder Stufe ≈1,67 gleichstufige Kills (Probe P1). Eine Rangstufe ≈25 Kills. P1→P5 eines Skills braucht 11–33 qualifizierte Kämpfe, und Kämpfe gegen Gegner unter PC-Level −4 qualifizieren nicht. Der Nutzer hat das beobachtet und bewusst so gelassen (ENT-105 „Meisterschaftstempo zunächst beobachten“; ENT-48/460 keine XP-Senkung). Folge für das Spielgefühl: Level-ups sind Routine (fünf Punkte), keine Höhepunkte.

**S10 · Taten bleiben unsichtbar.** Vier Tatarten, alle Kampf (`feats.js:6`). Erkundung, Rettung, Schutz, Erstentdeckung fehlen (ENT-104 nennt sie als Kandidaten). Taten erscheinen nur in `#feats`; die Welt reagiert nicht.

**S11 · Positionsspiel ohne Konsequenz für Nahkämpfer.** Kein First Strike (R2-05), kein Abfangen, keine Gelegenheitsangriffe, keine Nahkampfbindung (ENT-371 „vorerst“), „Bewusstes Warten lässt den Zug verstreichen“ (ENT-521). Ein Nahkämpfer kann einen Fernkämpfer in der Party nicht schützen; „Person schützen“ „fängt keine Angriffe ab“ (Kanon §5 K4).

**S12 · Lineare Dungeons ohne Routenwahl.** „Keine Abzweige: keine Seitenkammern (D1a), keine Schleifen“ (Kanon §7; ENT-30, Nutzer). Für ein Dungeon-RPG ist das die wichtigste Risiko/Ertrag-Entscheidung, die fehlt. Hort-Abschnitt (MON-06) zurückgestellt.

---

## 6 Kanon-Schranken und frühere Entscheidungen

### 6.1 Unverrückbar (darf ein Game-Design-Experiment nicht brechen)

1. **Engine-Autorität:** Zahlen, Kampf, Zeit, Orte, Ressourcen, Inventar, Geld, Quests, Fähigkeiten und Population bucht nur die Engine; Zustand aus dem Eventlog, keine zweite Zustandsbank (Kanon §2; ENT-08, ENT-409/410).
2. **Keine Mechanik vom Narrator:** „LLM beschreibt/bietet Namen, keine freien Zusatzwirkungen oder ausführbaren Freitextcode“ (§8 Ruleset 2); Bossloot: „Der Erzähler beschreibt den Fund, erfindet keine Gegenstände oder Effekte“ (§4); Elite nur durch Engine-Festlegung, „Designation Lock“ (MON-07 Leitplanke).
3. **Spielerhoheit:** keine autonomen freiwilligen PC-Handlungen (§10), kein Autopilot, keine Pflicht-Continues (ENT-07); Kauf, Zahlung, Kampf, Abrede, dauerhafte Charakterentscheidung brauchen eigene Autorisierung (§1 Gewichtung .265).
4. **Kein verdecktes Auto-Play:** gleiche Handler für HUD und Freitext, UI-Aktionen deterministisch 100 % (`01` Nutzerpräzisierung 17.12.2026); „Eine Position allein begründet keine Kampfbeteiligung“ (§5 P03 E1).
5. **Keine PC-Skalierung:** „Stärke folgt Ort, Population, Rank und Profil, nie dynamisch dem PC-Level“ (§5; ENT-05, ENT-460 „nie nach Alarics Stufe“).
6. **Determinismus und Revision:** Seed + Zug; Swipe/Reload darf nichts neu würfeln (PULSE §8; ENT-161 Begründung); Revision entfernt Fund, Bindung, Wissen und Tat (WELT-24 Leitplanke).
7. **Höchstens ein PULSE-Wurf je Zug**, kein zweiter Reisewurf (§8; ENT-13/14/44).
8. **Keine zusätzlichen Modellaufrufe** ohne Entscheidung (§10; ENT-17).
9. **Pre-Beta:** keine Save-Migration, neue Kampagnen nach größeren Updates (§0; `01` §Pre-Beta).
10. **Anschlusscheck und Teststrategie** für jede neue Mechanik (`01` §Anschlusscheck, §Abnahmestrategie); keine unaufgeforderte Kampf-/Ökonomie-Neubalance (`01` §Verantwortung).

### 6.2 Verworfene Spielmechaniken – nicht naiv neu vorschlagen

| Idee | ENT | Wer | Grund | Was erlaubt bleibt |
|---|---|---|---|---|
| Traglast, Haltbarkeit, Hunger/Durst | ENT-01 | Kanon | „bürokratisch, kein Spielwert“ | Munition und Köcher als Ressource (.318) |
| Geskriptete Kampagne, Pflicht-Hauptquest, starres Dungeon-Drehbuch | ENT-02 | Kanon | freie Entwicklung | Legenden-Anker (ENT-159), optionale Vorhaben (QUEST-12) |
| Feste Skill-/Klassenbäume, feste Freischaltleiter je Rang | ENT-03, ENT-255 | Kanon / Reviewer | organische Entwicklung | Rangprofile als Leitbilder (ENT-244) |
| PC-Level-Skalierung von Gegnern/Boards | ENT-05 | Kanon | Stärke folgt Ort | Ausnahmeindividuen mit eigenem Rang (ENT-150) |
| Formale Privatquests, Trophäenbeweise | ENT-06 | Kanon | nur Gildenquests formal | persönliche Vorhaben ohne Lohn (ENT-156) |
| Beziehungs-/Sympathiepunkte, Zuneigung aus Flirt | ENT-09 | Kanon | E3 D2 | Haltungsnotizen, Anker, gemeinsame Geschichte (§3) |
| Globaler Ruf, Gerüchte-Stufenabstieg | ENT-20 | Reviewer | nur Quellenwissen | Titel als Weltwahrnehmung (ENT-237 T-D) |
| Gratis-Rettung, Downed, Wiederbelebung | ENT-12 | Nutzer | Systemkarte und Swipe genügen | – |
| Teleport/Schnellreise | ENT-16 | Kanon | kompakte bekannte Wege | Return Stone (persönlich, ENT-345) |
| Spielerwürfe per Knopf, modellbefüllte Tracker | ENT-17 | Nutzer | – | – |
| Gegner-Intent jeden Zug | ENT-19 | Reviewer | Großumbau | nur starke Angriffe ankündigen (KAMPF-04, ENT-238) |
| Bestiarium als Datenbank, Ökosimulation, Moral-/Temperamentzahl, Lootbox, **Nemesis** | ENT-22, ENT-28 | Reviewer / Kanon | Ankermodell genügt | Spieleransicht erworbenen Wissens (UI-I4), Ausnahmeindividuum ohne Wachstum |
| Endliche Händlerlager, Bank, Kredit, Marktsimulation | ENT-23 | Fachplan | Nichtziel | Anfertigung (ENT-153), Kalender (ENT-64) |
| Dungeon-Seitenkammern und Schleifen | ENT-30 | **Nutzer** | lineare Abschnittsfolge | Hort-Abschnitt als Zyklusmerkmal (MON-06, zurückgestellt) |
| Party: Default-Ja, XP an Anwesende, Gruppeninventar, Loyalitätsdatenbank | ENT-32 | Nutzer | natürliche Kooperation | – |
| Balance ohne Datenbeleg (pauschaler Bossbuff) | ENT-33 | Reviewer | nur mit Messbefund | Gefolge, Signaturen, Ausnahmeindividuen |
| Stealth-Ressource, Geräuschtabelle, Dauerstealth | ENT-39 | Fachplan | S1 eng | leiser Schritt (MV-12) |
| AP-Pool, Gratisschritt, Prozent-Siegchancen, garantierte Flucht | ENT-43 | Fachplan | Kanon §5 | Haupt-/Nebenaktion |
| Uhr als Drehbuch, Tagespläne als Engine-Zustand | ENT-56 | Reviewer | – | Absichten (NPC-16), Kalender als reine Funktion |
| **Pity/Dürreschutz, Neu-Würfeln, Echtzeit-Events, Beutebonus für freiwillige Erschwernis** | ENT-161 | Reviewer | Farmhebel 5,05, FOMO, Determinismus | Taten ohne Bonus (ENT-157) |
| Kampfbalance F2–4 entschärfen | KAMPF-21 | **Nutzer, abgelehnt** | Risiko bleibt beim Spieler | Warnzeichen (ENT-493) |
| XP senken / Farmnerf / Levelcap | ENT-48, ENT-460, ENT-187 | **Nutzer** | „XP ist nicht zu wenig“ | stärkere Gegner natürlich (ENT-460) |
| User15-D2 (P2-Regel Basic Attack) | ENT-18 | Nutzer | – | – |
| First Strike | R2-05 (Kanon §5) | Nutzer | – | echter Hinterhalt ×1,5 |

### 6.3 Prinzipien, die neue Mechaniken formen

- **„Uhr bildet Absicht ab, kein Drehbuch; nie XP/Geld/Kampf“** (WELT-04 Leitplanke) – gilt sinngemäß für jede Weltentwicklung: Alter allein erzeugt keine Tatsache (ENT-65, WELT-22).
- **Belohnung nur aus gebuchter Leistung**, einmalig, ohne Challenge-Multiplikator (ENT-157), keine doppelte Abenteuer-XP/Tat (QUEST-03, ENT-113).
- **Einmaligkeit statt Seltenheitsschleife:** weltverankerte Besonderheiten haben Farmhebel 0,13–0,17 gegenüber 4,5–5,1 bei Fensterspielarten mit Wert (WELT-24 Beobachtung G02). Das ist der kanonische Weg zu „besonderen Funden“.
- **Gegenmittel pflicht:** jede Signatur „nur mit Enginewirkung“ und taktischer Gegenmöglichkeit (KAMPF-04 Einwand GPT; J-Module mit „mindestens zwei Gegenmitteln“).
- **Keine neue Klassenwirkung aus Taten** ohne gesonderte Entscheidung (ENT-81/104/171/251).
- **NPC-Autonomie:** Meister dürfen ablehnen, keine Lehrerrufpunkte (ENT-154).
- **Kein neuer Validator je Einzelfall**, keine Wortlisten (ENT-38; `01` §Spielerhoheit).

### 6.4 Kanonentscheidungen, die ein Designer begründet hinterfragen darf

Hinterfragen heißt hier: mit Messbeleg dem Nutzer vorlegen, nicht still umgehen.

1. **ENT-30 lineare Dungeons (Nutzer).** Routenwahl ist die klassische Dungeonentscheidung (OSR, Darkest Dungeon). Kanonverträgliche Zwischenform: ein *optionaler* Abschnitt *am Ende* der Ebene hinter dem Boss („Hort“, MON-06/G04 ≈22 cp Mehrwert je Zyklus bei 30 % Merkmalschance) – das ist keine Seitenkammer, sondern eine Verlängerung der Linie.
2. **ENT-371 kein Abfangen (Nutzer, „vorerst“).** Ein explizit gewähltes, teures „Lauern“ (Hauptaktion) ist keine allgemeine Gelegenheitsattacke und gehört zur beschlossenen D-Familie „Reaktion“ (ENT-229).
3. **PULSE-Gelegenheit ohne Ertrag (ENT-519).** Richtig gegen Farmen, falsch als Gewohnheit: Spieler lernen, Gelegenheiten zu ignorieren. Abhilfe ohne Kanonbruch: Ertrag nur über *einmalige* Anker (ENT-148 „PULSE liefert Hinweise und seltene erste Kontakte“).
4. **Belohnungsasymmetrie gewaltfrei < Gewalt** (`core.js:60–63`) gegen ENT-113. Keine Kanonänderung nötig, nur Kalibrierung – aber nach `01` „Keine unaufgeforderte Ökonomie-Neubalance“: als Nutzerentscheidung vorlegen.
5. **Reviewer-Ablehnungen** (ENT-19, ENT-56, ENT-161, ENT-255 u. a.) sind ausdrücklich „keine Nutzerentscheidung“. Sie sind mit neuer Evidenz verhandelbar, aber nur durch den Nutzer wiederzubeleben.

---

## 7 Frühere Arbeiten (Forschung/Experimente) und ihre Ergebnisse

| Arbeit | Ergebnis für Spielspaß | Status |
|---|---|---|
| Forschung B (PULSE, Welt) | Halt nur bei echter Gefahr; Gerüchte zuerst; Uhren zurückgestellt (ENT-57–68) | teils gebaut (.278/.281/.314) |
| Forschung C (NPC) | Haltung, Absichten, Anlass, Einladung (C-0 bis C-3) ohne Punkte | gebaut .278/.281; C-3.4/C-4 offen |
| Forschung D (Abenteuer) | Zielbausteine, Ankerkern, Tatenbuch Phase 2, Folgeaufträge, Vorhaben | Ankerkern .281, Familien .297; QUEST-10/12 offen |
| Forschung E (Progression/Wirtschaft) | R2 (ENT-102), E-Kalibrierung, obere Etagen, Teilstufe T1 | E gebaut .263; PROG-11/12 offen |
| Forschung G (Spielvielfalt) | **Weltanker G1–G12**: Fundstätten, Ausnahmeindividuen, Anfertigung, Meister, Kalender, Vorhaben, Taten ohne Bonus; Zensus G01/G02 mit Farmhebeln | fast alles ungebaut |
| Forschung H (Inventur) | Register als einzige Quelle; 134→213 Einträge | abgeschlossen |
| Forschung I (Welt/Content) | Atlas, Siedlungseigenart, Legenden L0–L6 | teils gebaut (.281/.292/.306) |
| Forschung J (D–S) | Drei-Achsen-Modell, 86-Module-Katalog, J01–J06-Prototypen; „größte Lücke: alles wirkt auf sich selbst“ | nur Richtungsentscheidungen ENT-228–255 |
| Ausrüstungsforschung (.309) | 14 Effekte, Superior 25 %, Zusatzfund 20 % | gebaut, Effekte rein numerisch |
| Questfamilien (.297) | 10 neue F/E-Familien | gebaut; Raten benachteiligen Gewaltfreiheit (S7) |
| PULSE II (.314) | 51 regionale Begegnungsfamilien | gebaut; Gelegenheit ohne Ertrag |
| Fährte / Frontier II (.315) | Krit, Hinterhalt ×1,5, Guard als Nebenaktion, neue Starter | gebaut, Balance nach Nutzerfeedback |
| Verknüpfungsaudit 315 → .317 | 32/33 Anschlusslücken geschlossen (§3.1) | gebaut, natürliche Bewährung offen |
| Munition (.318) | Pfeile mit Effekt, Köcher, Einsammeln; **erste Gegnerzustände** (Frost, Widerhaken) | gebaut; Gift fehlt (kein DoT-Primitiv) |
| Figuren-/Skill-Overhaul (.322/.323) | sechs neue Starterstile, 97 Paare geprüft | gebaut (Kunst außerhalb dieser Linse) |
| Simulationslabore (Tactical, Adventure, Economy, Gesamtbalancing F/E) | Werkzeuge auf eigenen Branches; `tools/sim/combat.mjs` auf A0 | Werkzeug, keine Produktfreigabe |
| Kreative Questwelt (QUEST-19) | 150 Ideen, 132 F/E-Aufträge | Sammelpool, Auswahl offen |

**Muster:** Die Forschungen G und J haben die spaßrelevanten Fragen bereits gestellt und die Richtung entschieden. Die Bauetappen danach galten Infrastruktur, Konsistenz und Darstellung. Ein Spaß-Experiment muss deshalb kaum neu erfinden; es muss **auswählen, verbinden und simulieren**.

---

## 8 Chancen

Auswahl nach den Kriterien des Auftrags: hoher Spaßgewinn, geringer Regelaufwand, dynamische Skalierung über Ränge, kanonverträglich. Alle Einträge haben bestehende Register-IDs; keiner verlangt, eine verworfene Entscheidung zu kippen (Ausnahmen markiert).

### C1 · Ausnahmetier mit Zeichen („Alpha“) — MON-07 (beschlossen, ENT-150), ENT-148/149, ENT-460, PROG-08
- **Problem:** S2/S3. 0 Elite außerhalb von Dungeons; die +20 %-Variation erzeugt keine Geschichte; ein Elite-Einzeltier ist laut Probe P3 nur ein HP-Schwamm.
- **Mechanik:** Eine etablierte Population trägt über `hash(seed, population)` mit kleiner fester Chance genau ein Ausnahmeindividuum als Anker der Art `being` (`anchors.js:27`). Es hat das vorhandene Elite-Profil, **ein sichtbares Merkmal** und **eine Signatur aus C2**. Zeichen kommen über den vorhandenen Hinweisplatz (Spur, Schäden, Gerücht). Ein Sieg bucht die vorhandene Tat `giant`, sofern die Lücke ≥ 5 ist, und einmal anatomisches Material (Kanon §4 A1). Optional kann es Ziel eines Kopfgeldes werden (`TARGET`-Familie existiert).
- **Regelaufwand:** klein–mittel. Ankerkern, Elite-Multiplikatoren, Hinweisplatz und Tat existieren; neu sind eine Auswahlregel und eine Signatur.
- **Spaßgewinn:** hoch. Ziel für freie Erkundung, Rogue-Duellant-Wunsch (`03_GPT…` §4), Erzählanker ohne Narratormechanik.
- **Skalierung:** Das Populationsfenster setzt den Rang. Ein „Rang-Irrläufer“ (E in F-Gebiet) folgt derselben Regel mit verschobenem Band. Signaturen wachsen mit den D-Familien.
- **Inspiration:** Monster Hunter (tempered), Witcher-Kontrakte, Far Cry „legendäre Tiere“, OSR-Lairs.
- **Test:** Verteilungsprobe über 1.000 Seeds (Anteil Populationen mit Alpha). Sim P3-Erweiterung: Elite + Signatur gegen PC im Fenster (Ziel: Rest-HP-Streuung deutlich größer als normal). Anschlusskette nach `01`: Gerücht → Reise → Spur → Kampf → Tat → Material → Verkauf → Fold/Reload.
- **Leitplanken:** kein Nemesis, kein Wachstum über Zeit (ENT-22/65), nie aus Prosa (Designation Lock), keine PC-Skalierung.

### C2 · Erste Gegnersignatur „Ansturm“ — KAMPF-04 (vorgeschlagen), ENT-238 (festgelegt: Ansturm oder Rudeltaktik zuerst), ENT-19
- **Problem:** S3/S11. Gegner sind statistisch, Positionen haben wenig Folgen, die Nebenaktion hat kaum Gegner-Anlass.
- **Mechanik:** Eine geeignete Kreatur (Eber, Bär, Widder, Panzertier) kündigt in Runde n an („senkt den Kopf“). In ihrem nächsten Zug bewegt sie sich bis zu zwei Bänder auf der gemeinsamen Linie und trifft ×1,5. Wer sich vorher mit Schritt oder Ausweichen (Nebenaktion) aus der Linie nimmt, wird nicht getroffen; Guard halbiert. J04 stellte fest, dass eine Ankündigung nur auf ENGAGED wegen der freien Nebenaktion wertlos ist – deshalb startet der Ansturm aus SHORT/MEDIUM.
- **Regelaufwand:** klein. Eine angekündigte Angriffsart und eine Gegenmaßnahme mit vorhandenen Primitiven (`enc.line.x`, Nebenaktion, Guard).
- **Spaßgewinn:** hoch. Lesen–Reagieren alle paar Runden.
- **Skalierung:** Dasselbe Primitiv mit größerem Faktor oder mehr Bändern bei höheren Rängen. Die D-Familie „Reaktion“ (ENT-229) liefert Konterfertigkeiten. Bosse können zwei Signaturen tragen.
- **Inspiration:** Darkest Dungeon, Monster-Hunter-Tells, Into the Breach, PF2e-Telegraphs, Battle Brothers.
- **Test:** Sim mit zwei Policies (ignoriert/weicht aus). Erfolgskriterium: ≥ 15 Prozentpunkte Rest-HP-Unterschied, sonst ist die Entscheidung bedeutungslos.

### C3 · Verbündetenziel für vorhandene Effekte — KAMPF-18 (beschlossen, ENT-229)
- **Problem:** S4. Die Party ist kanonisch vollwertig, Unterstützung ist unmöglich.
- **Mechanik:** `temp_def`, `barrier`, `heal`, `restore`, `next_attack_buff` dürfen einen anwesenden Verbündeten in Reichweite zum Ziel haben. Gleiche Kosten, gleiche Caps.
- **Regelaufwand:** klein (ein Zieltyp, vorhandene Effekte).
- **Spaßgewinn:** hoch für Party- und Mage/Guardian-Spiel. J03: „schaltet die meisten Vorschläge frei“.
- **Skalierung:** genau die beschlossene erste D-Familie „Schutz“. **Kanonhinweis:** KAMPF-18 ist als D-Baustein beschlossen, „bestehende F/E-Freigaben bleiben unverändert“. Ein F/E-Vorgriff (etwa „Trank reichen“ als Nebenaktion) braucht eine eigene Nutzerentscheidung.
- **Inspiration:** jedes Party-RPG; Darkest Dungeon (Guard), Divinity.
- **Test:** Sim mit Verbündetem (`combat.js` unterstützt Seite `ally`). Messgrößen: Partyverluste und Kampfdauer.

### C4 · Fundstätten-Anker v1 — WELT-24 (teilweise, beschlossen), ENT-148/149, WELT-07, WELT-30
- **Problem:** S2. Freie Erkundung ohne mechanischen Fund.
- **Mechanik:** Je Landschaft (Ebene 3) legt `hash(seed, region)` 0–2 Fundstätten-Anker aus einem geschlossenen Katalog nach Gebietsrang fest (Versteck, Schrein, Wrack, Ruine, Lager). Der Inhalt kommt aus einer geschlossenen Tabelle: Material, Trankbündel, Ausrüstung mit einem der 14 Effekte, Handbuch, Überlieferung. Hinweise kommen über Hinweisplatz, Gerücht und Atlas-Notiz. Sichtbare Funde gibt es direkt, verborgene über die vorhandene PER-Suche (ENT-446). Jeder Fund ist einmalig und eine Tat „Erstentdeckung“ (C6).
- **Regelaufwand:** mittel (Katalog plus Platzierung); der Kern existiert seit .281.
- **Spaßgewinn:** hoch. Das ist der Erkundungs-Kreislauf, den U37-22 verlangt.
- **Skalierung:** Der Katalog folgt dem Gebietsrang. Legenden-Anker (ENT-159) tragen A/S.
- **Inspiration:** OSR-Hexcrawl mit Schlüsselorten, Elden Ring, Witcher-„?“, Kenshi.
- **Test:** Platzierungsprobe über Seeds (Anzahl je Region und Rang). Farmhebel-Messung wie G02 (Ziel ≈0,15). Anschlusskette Gerücht → Suche → Fund → Ausrüsten → Kampf → Fold.

### C5 · Meister als Weltanker mit Bedingung — PROG-16 (beschlossen, ENT-154/182), ENT-237 (T-C Lehrbedingung)
- **Problem:** Lernquellen in U37 nie genutzt (`01_CLAUDE_AUDIT.md` §11); es fehlen Fernziele vom Typ „ich will X bei Y lernen“.
- **Mechanik:** Wenige feste Lehrpersonen je Reich mit je einer besonderen Technik (E oder seltene Disziplin). Jede nennt im Spiel eine Bedingung, die die Engine prüfen kann: P-Stufe eines Skills, eine Tatart, gelieferte Materialien, eine bezeugte Handlung. Dafür reicht die vorhandene Lehrerprüfung (`src/v4/growth.js` `teacherNow`, `trainingOfferWhy`). Die NPC-Autonomie bleibt: Die Person darf ablehnen.
- **Regelaufwand:** klein–mittel (Content plus Bedingungsprüfung aus vorhandener Evidenz).
- **Spaßgewinn:** hoch: Reise- und Charakterziel in einem.
- **Skalierung:** Das ist der kanonische Weg für die Achse „Zugang“ (ENT-228) ohne Freischaltleiter: D-Meister lehren D-Familien, C-Meister Signaturen.
- **Inspiration:** Jade Empire/Wuxia, Kingdom Come, Sekiro, Prestigeklassen-Voraussetzungen in Pathfinder.
- **Test:** Kette Tat → Bedingung erfüllt → Lernsitzungen → Skill → Fold/Reload; Gegenprobe bei Ablehnung des NPC.

### C6 · Tatenbuch Phase 2 und Titel — PROG-08 (teilweise), ENT-104, ENT-157, ENT-237 (T-D), ENT-251
- **Problem:** S10.
- **Mechanik:** Drei bis vier neue Tatarten aus gebuchten Fakten: Erstentdeckung einer Fundstätte (C4), abgeschlossene Rettung (Familie `rescue`), Schutz (Begleiter überlebt, während Alaric eine belegte Schutzhandlung ausführte), Ebene ohne Rast geräumt. Die höchste Tat wird zum **Titel**, den der Erzähler als öffentliche Wahrnehmung erhält. Es gibt keine Zahl und keine Klassenwirkung (ENT-251).
- **Regelaufwand:** klein (`feats.js` ist erweiterbar, `fightFeats` zeigt das Muster).
- **Spaßgewinn:** mittel–hoch: Anerkennung, Wiedererkennung in der Welt.
- **Skalierung:** Taten sind über Lücke und Rang parametriert; Titel werden Meisterbedingung (C5) und später Entwicklungsquelle (ENT-237).
- **Inspiration:** Mount & Blade (Renommee), Fable (Titel), Pendragon (Glory, qualitativ).
- **Test:** Unit-Test je Tatart plus Budgetprüfung des Erzählerkontexts (Sozialanteil 180 Tokens, Kanon §3 C-F2-B).
- **Leitplanken:** kein globaler Ruf als Zahl (ENT-20), keine Kill- oder Tageszähler (ENT-104).

### C7 · Persönliche Vorhaben über `#goal` — QUEST-12 (beschlossen), ENT-156
- **Problem:** Ohne Gilde gibt es nur Reiseziele (`intents.js:1–9`).
- **Mechanik:** Das vorhandene `#goal` (seit .317 mit `drop`) akzeptiert zusätzlich Ziele auf vorhandene IDs: Wesen-Anker (C1), Fundstätte (C4), Meister (C5), Skill-P-Stufe, Gildenrang. Der Fortschritt ist aus dem Zustand lesbar. Der Abschluss bringt kein Gold und keine XP; er ist gegebenenfalls eine Tat (C6).
- **Regelaufwand:** klein.
- **Spaßgewinn:** mittel–hoch: selbstgeschriebene Bögen.
- **Skalierung:** automatisch, weil die Ziele aus dem Rang-Content kommen.
- **Inspiration:** Blades in the Dark (Langzeitprojekte), Pendragon (Passions), Kenshi.
- **Test:** Revisions- und Fold-Tests der Intents (vorhanden), Kette Ziel → Erfüllung → Tat.
- **Leitplanken:** keine automatische Anlage aus beiläufiger Absicht oder Extraktor (QUEST-12).

### C8 · Ein kausaler Folgeauftrag je Brett — QUEST-10 (beschlossen), ENT-65, WELT-05
- **Problem:** Bretter sind unabhängige Ziehungen (13 Familien, Jagd 3, Räumen 2, sonst 1; `rules.json` `guild.board.weights`), deshalb fehlen Konsequenzen. Das deckt sich mit dem Nutzerwunsch „statt Hinlaufen, Anschauen, Zurückgehen“ (QUEST-19).
- **Mechanik:** Höchstens ein Platz je Brett speist sich aus gildenbekannten Fakten: geflohene Überlebende eines früheren Auftrags (die nach Kanon §7 erhalten bleiben), ein gesichtetes Ausnahmetier (C1), eine verfehlte Vertreibungsfrist (das Rudel kehrt zurück). Bedingungen und Lohn werden bei Veröffentlichung fixiert (QUEST-09 Leitplanke).
- **Regelaufwand:** mittel.
- **Spaßgewinn:** hoch: Die Welt reagiert auf Taten und Versäumnisse.
- **Skalierung:** gleiche Regel je Rang; regionale Identität entsteht von selbst.
- **Inspiration:** Battle Brothers, Darkest Dungeon, Dungeon-World-„Fronts“ (leichtgewichtig).
- **Test:** Brettgenerierung über Seeds mit gesetzten Fakten; keine Doppelvergütung (QUEST-03).

### C9 · Anfertigung beim Handwerker mit Effektwahl — HANDEL-08 (beschlossen, ENT-153/497), ENT-152, ENT-240
- **Problem:** S5. Beute endet im Verkauf, Effekte nur zufällig (20 % Zusatzfund, Superior 25 %).
- **Mechanik:** Schmied oder Arkanist in größeren Städten. Ein Auftrag besteht aus Grundstück des Rangs, Materialeinheiten aus anatomischer Beute, Gold und Zeit. Der Spieler wählt aus 2–3 Effekten, die für die Basis zulässig sind (aus dem vorhandenen Pool, deterministisch nach `seed + Material`). Die Qualität folgt dem Material.
- **Regelaufwand:** mittel (Angebot und Buchung über das gemeinsame Angebotsbuch, Zeit, Übergabe).
- **Spaßgewinn:** hoch: gezielter Build, Grund für Jagd (Monster-Hunter-Schleife).
- **Skalierung:** Materialrang = Stückrang; D+ erweitert nur den Effektpool.
- **Inspiration:** Monster Hunter, Witcher-3-Diagramme, Kingdom Come.
- **Test:** Ökonomieprobe (Einnahmen je Räumung 8–55 cp laut G05 gegen Preis), Farmhebel, Kette Jagd → Material → Auftrag → Abholung → Kampf.
- **Leitplanken:** keine Rezeptbuchpflicht, kein Grind, keine Reparaturschleife (ENT-153), keine Traglast (ENT-01).

### C10 · Geschlossene Zustandsliste und Aspekte mit Wirkung — KAMPF-20 (beschlossen, ENT-233/249), PROG-05
- **Problem:** S6.
- **Mechanik:** Vier Zustände: Frost und Wunde existieren als Pfeileffekte (.318), dazu Taumeln (verliert die Nebenaktion) und Brennen (Schaden über Zeit; das Primitiv fehlt laut `03_AKTUELLER_PROJEKTSTAND.md` .318 „Gift nicht umgesetzt“). Jeder Aspekt bekommt genau einen Zustand mit einer Wirkungsschwelle je Rang. Nur engine-erzeugte Fertigkeiten tragen Zustände.
- **Regelaufwand:** mittel (DoT neu, Rest vorhanden).
- **Spaßgewinn:** mittel–hoch: elementare Identität, Kombinationen.
- **Skalierung:** Schwellen nach Rang, keine globale Immunität (ENT-249).
- **Inspiration:** Pathfinder-Zustände, Divinity (leicht), Darkest Dungeon (Bleed/Blight).
- **Test:** Sim Aspekt-Build gegen Basis; Prüfung der Caps (gemeinsame Effektgrenzen).

### C11 · „Lauern“ als vorbereitete Reaktion — KAMPF-12 (Teil C, vorgeschlagen), ENT-229 (Reaktion als D-Familie); Spannung zu ENT-371
- **Problem:** S11. Warten verfällt, Nahkampf kann Annäherung nicht bestrafen.
- **Mechanik:** Hauptaktion „Lauern“: Der erste Gegner, der bis zum nächsten eigenen Zug das gewählte Band betritt, erhält vor seiner Aktion einen Basisangriff. Keine allgemeinen Gelegenheitsangriffe.
- **Regelaufwand:** klein (ein Reaktionshaken).
- **Spaßgewinn:** mittel–hoch (XCOM-Overwatch).
- **Skalierung:** Riposte und Parade als D-Varianten (J B-04).
- **Inspiration:** XCOM, Darkest Dungeon (Riposte), PF2e (Ready).
- **Test:** Sim Kiting gegen Nahkampf; Dominanzprüfung wie KAMPF-11 (Sidestep-Dominanz).
- **Kanon:** ENT-371 „vorerst keine“ Abfangmechanik – ausdrückliche Nutzerentscheidung nötig.

### C12 · Siedlungskalender als reine Funktion — WELT-21 (beschlossen, ENT-64/155)
- **Problem:** Städte sind statische Händler; der Tag hat außer Ladenzeiten wenig Bedeutung.
- **Mechanik:** `f(seed, Siedlung, Tag)` ergibt Markttag (zusätzliches Los seltener Ware aus dem Katalog), Fest (Wettbewerb mit einer vorhandenen Probe und kleinem Preis) oder Händlerzug. Es gibt keinen Zustand (G03).
- **Regelaufwand:** klein.
- **Spaßgewinn:** mittel: Planung, Wiederkehr, Atmosphäre.
- **Skalierung:** Ware nach örtlichem Rang; Hauptstädte bieten mehr.
- **Inspiration:** Stardew Valley, Kingdom Come, Majora's Mask.
- **Test:** Häufigkeitsprobe über 30 Spieltage (G03: Fest in einer Tagessitzung 2–7 % sichtbar).
- **Leitplanken:** keine Hintergrundsimulation und keine automatisch gebuchten NPCs, Waren oder Aufträge (WELT-21).

### C13 · Fail-forward bei Hindernissen — WELT-10 (gewünscht, User09)
- **Problem:** Hindernisproben sind binär. Ein Fehlschlag bedeutet „nichts geändert“, bei Gefahren zusätzlich Schaden (`src/v4/features.js:206–226`).
- **Mechanik:** Drei Ausgänge: Erfolg, **Erfolg mit Preis** (Zeit +X, STA, Lärm als PULSE-Exposition, kleiner Schaden) oder Fehlschlag mit Erkenntnis. Den Preis bucht die Engine.
- **Regelaufwand:** klein (`check` liefert bereits Wurf und Schwelle).
- **Spaßgewinn:** mittel–hoch: weniger Sackgassen, mehr Spannung.
- **Skalierung:** zusammen mit C14 über den Hindernisrang.
- **Inspiration:** PbtA (7–9), Blades in the Dark (Devil's Bargain).
- **Test:** Verteilungsprobe der Ausgänge über Stat und Schwierigkeit.

### C14 · Rang von Hindernissen, Proben und Wahrnehmung — PROG-17, MON-08 (beschlossen, ENT-230/231)
- **Problem:** §4.3. Proben und Stealth werden jenseits von E trivial (J01).
- **Mechanik:** Weltobjekte und Kreaturen tragen einen eigenen Rang; Schwierigkeit = Basis + k × Rangindex des *Objekts*.
- **Regelaufwand:** klein (ein Feld, eine Formel).
- **Spaßgewinn:** indirekt, aber Voraussetzung dafür, dass Stealth- und Erkundungsstile über E hinaus Entscheidungen bleiben.
- **Skalierung:** Das *ist* die Skalierung.
- **Inspiration:** PF2e-Level-DCs (hier am Objekt, nie am PC).
- **Test:** J01-Rechnung neu: Erfolgsquoten je Rang mit und ohne Objektrang.

### C15 · Obere Etagen mit Gefolge — PROG-11 (beschlossen), MON-04 (gewünscht), ENT-99/100/167
- **Problem:** Inhaltslücke im oberen Band. U37 hatte nach Erreichen von E nur noch einen Kampf gegen fünf L1-Wölfe (`03_AKTUELLER_PROJEKTSTAND.md`, User37). Bossbuff ohne Daten ist verworfen (ENT-33).
- **Mechanik:** Zusätzliche statische F-Etagen (L10–14) und E-Etagen (L25–29) mit verteilten Begegnungen und optional *einem* artgerechten Gefolgsmann beim Boss. Kombinierbar mit C2-Signaturen.
- **Regelaufwand:** klein (Daten in `regional_dungeons.js`-Form).
- **Spaßgewinn:** hoch im E-Spiel.
- **Skalierung:** Rollenfenster je Rang (`rules.json` `living.role_spans`).
- **Test:** Sim Boss + 1 Gefolge gegen E-Builds; E2-Checkliste aus Forschung I.

**Weitere beschlossene Kandidaten (nicht priorisiert):** QUEST-03 (Kopfgeld und Populationsjagd parallel, ohne Doppelcredit), KAMPF-19 (Abfangen/Linie halten, mit ENT-371 abzustimmen), WELT-22 (Entwicklungsstände offener Angelegenheiten bei Rückkehr), PARTY-05 (Begleiterwachstum, E-Söldner), MON-06 (Hort-Abschnitt, siehe §6.4).

**Empfohlene Reihenfolge für das Experiment:** C2 → C1 → C6 → C4 → C7 → C5 → C8. Diese Kette bildet einen geschlossenen Kreislauf „Gerücht → Ziel → Jagd/Erkundung → Tat → Titel → Meister → neues Ziel“. Sie nutzt fast nur vorhandene Bausteine (Anker, Hinweisplatz, Elite-Profil, Taten, Intents, Lehrerprüfung) und braucht keine Kanonänderung. C3/C10/C11/C14 sind die D-Vorbereitung; C9/C12/C13/C15 sind unabhängige Ergänzungen.

---

## 9 Proben (was ich ausgeführt habe und was herauskam)

Alle Proben liefen lesend gegen A0 .324 (`/home/user/Claude-AI-RPG-Game/avereth-engine`), Skripte und Ausgaben unter `scratchpad/gd1/kanon/`.

**P1 · XP- und Meisterschaftskurve** (`probe_xp.mjs`, lädt `src/content.js` und `src/progression.js`):

| Rang | Level | XP für das Band | gleichstufige Kills | Standardaufträge |
|---|---|---:|---:|---:|
| F | 1–14 | 10.500 | 23,3 | 9,3 |
| E | 15–29 | 33.000 | 25,0 | 10,0 |
| D | 30–44 | 55.500 | 25,0 | 10,0 |
| S | 90–104 | 145.500 | 25,0 | 10,0 |

Jedes Level braucht auf jeder Stufe 1,67 gleichstufige Kills (L1: 100/60, L60: 6.000/3.600). Ein Kill eine Rangstufe tiefer ergibt ×0,5, einer höher ×2. Meisterschaft mit den *aktiven* `f_balance`-Werten: C1 P1→P5 = 16,7 Kämpfe (Affinität 1,0) bzw. 11,1 (1,5); C2 25,0/16,7; C3 33,3/22,2.

**P2 · Auftragslohn je Familie und Level** (`probe_reward.mjs`, ruft `contractReward` aus `src/v4/quests/core.js`, Schema `track`):

| Art | L3 | L14 | L15 | L29 | L30 | L60 |
|---|---|---|---|---|---|---|
| Jagd ×1 | 55 g/450 | 475 g/2.100 | 345 g/1.800 | 600 g/3.480 | 700 g/4.500 | 700 g/9.000 |
| Lebendfang | 40 g/405 | 340 g/1.890 | 210 g/1.350 | 365 g/2.610 | 700 g/4.500 | 700 g/9.000 |
| Vertreiben | 35 g/450 | 325 g/2.100 | 250 g/1.643 | 435 g/3.176 | 700 g/4.500 | 700 g/9.000 |
| Kopfgeld | 65 g/450 | 545 g/2.100 | 460 g/2.250 | 805 g/4.350 | 700 g/4.500 | 700 g/9.000 |
| Andere (Rettung, Geleit …) | 55 g/450 | 475 g/2.100 | 400 g/2.250 | 700 g/4.350 | 700 g/4.500 | 700 g/9.000 |

Befunde: Gewaltfreie Familien zahlen weniger (S7). Der F→E-Übergang hat eine Delle (S8). Ab L30 ist das Gold flach, weil die Bänder bei L29 enden.

**P3 · Ausnahmetier-Vorprobe** (`tools/sim/combat.mjs --config sim_alpha*.json --seed 100 --runs 300`, 3.300 Kämpfe, einfache Policy, offener Kampf ohne Hinterhalt):

| Szenario | Sieg | Rest-HP PC Mittel (min) | Runden |
|---|---:|---|---:|
| Rogue L5 vs Wolf L4 normal | 100 % | 97 % (91 %) | 2,3 |
| … Wolf L4 Elite | 100 % | 90 % (89 %) | 3,0 |
| … 3 × Wolf L4 normal | 100 % | 61 % (27 %) | 5,0 |
| … Wolf L7 normal / Elite | 100 % | 86 % / 65 % | 3,0 / 4,0 |
| Warrior L10 vs Eber L7 normal / Elite / Boss | 100 % | 91 % / 82 % / 67 % | 2,9 / 3,9 / 5,2 |
| … Eber L10 Elite / L13 Elite | 100 % | 62 % (46 %) / 23 % (7 %) | 4,9 / 6,5 |

Befund: Ein Elite-Profil allein macht ein Einzeltier im Populationsfenster nicht interessant; Gefahr entsteht nur durch Anzahl oder deutliche Levelüberlegenheit. Daraus folgt die Kopplung C1 + C2. Grenze: Die Sim nutzt einfache PC-Policies und keine Flucht- oder Hinterhaltsphase.

**P4 · Code- und Contentprüfungen:**
- Content je Rang: Skills 54 × F; Ausrüstungsprofile 22 × F, 1 × E; regionale Dungeon-Ebenen 6 × F, 5 × E; Content-Dungeons 3 (F–E). Ausrüstungseffekte `ranks ["F","E"]`.
- Alle 14 Effektvarianten sind `stat_bonus`/`resist`/`max_bonus`/`cost_reduction`.
- Aspekte haben keine Kampfwirkung (`src/skills.js:89–93`), keine Zielart „Verbündeter“ in Kampfskills, keine Resistenz-/Schwäche-Felder in `monsters.json`.
- Tatarten genau vier (`feats.js:6`); `classQuality` nutzt sie (`feats.js:134–145`).
- `class_growth.js:219`: D–S und Domains nicht implementiert.
- Aktive Beförderungswerte 50/75/100 aus `f_balance` (`src/skills.js:295–297`), nicht 75/100/150.
- .317-Funktionen sind in .324 vorhanden (`classRenewal`, `ppMissed`, `chaseOdds`, `weaponNeed`, `questTarget`, `learningNeed`, `shopClosed`, `growthAnswer`, `goal drop`, `fieldNotes`).
- `anchors.js:27–28` kennt bereits `being`; `intents.js` nur Reiseziele.
- Hindernisproben binär (`features.js:206–226`).

**P5 · Registerstatistik** (Python über `register.json`): 213 Einträge, 521 Entscheidungen; 153 Spieldesign-Einträge, davon 25 beschlossen-ungebaut, 34 beschlossen-teilweise; Ablehnungsherkunft Reviewer 13, Kanon 12, Nutzer 9, Fachplan 7.

**Nicht geprüft:** natürliches Modellverhalten, Browser/HUD, die Simulationslabore auf ihren eigenen Branches, Playtest-Originale (andere Linsen).

---

## Prüfung

**Prüfer:** adversarialer Faktencheck, 20.12.2026, nur lesend gegen A0 .324 (`c3c9b121`) und main-Docs. Nachgerechnet: Registerstatistik (Python über `register.json`), Rest-HP aus den JSONL der Probe P3 (`kanon/sim_out*/results.jsonl`), Lohnformel aus `src/v4/quests/core.js`. Der Text oben bleibt unverändert; Korrekturen stehen nur hier.

### Urteile je Schwachstelle

| ID | Urteil | Begründung und entscheidender Beleg |
|---|---|---|
| S1 | **bestätigt, mit Korrektur** | 25 „nicht umgesetzt + beschlossen“ und 34 „teilweise + beschlossen“ exakt nachgerechnet. Aber: 9 der 25 sind ausdrücklich D+-Vorbereitung ohne F/E-Freigabe (KAMPF-18/19/20, PROG-13/14/17/18, MON-08, HANDEL-09; Feld `bedingung`: „bestehende F/E-Freigaben bleiben unverändert“). 4 sind Verwaltung (QUEST-16/17, HANDEL-13/14). Für F/E baubare Spaßmechanik bleiben etwa 11. Falsch ist „.309–.324 waren Infrastruktur und Darstellung“: .309 brachte 14 Ausrüstungseffekte, .314 51 Begegnungsfamilien, .315 Krit, Hinterhalt und Guard, .318 Pfeileffekte, .322 sechs Starterstile (`03_AKTUELLER_PROJEKTSTAND.md` Z. 19, 47, 62, 64, 81). |
| S2 | **unsicher** (Kern stimmt, Überschrift nicht) | Bestätigt: Es gibt keine weltverankerten Fundstätten. Kein Code außerhalb der Dungeon-Slots vergibt `elite` (grep in `population.js`, `quarry.js`, `pulse_encounter.js`, `world.js` leer). Eine PULSE-Gelegenheit bucht keinen Ertrag (`02_DESIGN_KANON.md:138`). „Ohne mechanischen Ertrag“ ist dagegen falsch: freie Jagd inklusive Suche nach stärkerer Beute (`commands.js:1181–1189`, `monsters.json` `variation.hunt_pct/sought_pct`), Beute und XP aus jedem Kill (`loot.js:72`), die PER-Suche nach verborgenen Dingen (`commands.js:1197`, ENT-446) und Regionaldungeons im Atlas seit .294 (`regional_dungeons.js`, Commit 15.12.). Der Zensus G01 stammt vom 30.11. auf .277 und liegt damit vor .289 und .294. |
| S3 | **bestätigt** | Die Rest-HP aus den JSONL stimmen: 97,5 / 90,3 / 61,5 (min 27) / 91,2 / 82,0 / 66,7 / … / 23,2 (min 6,5) %. `monsters.json` hat 19 Anker nur mit hp/atk/def/mdef/init/attack/damage_type/range/temperament und keine Resistenzfelder. Korrekturen: ENT-238 (Nutzer) hat Ansturm/Rudeltaktik bereits als erste Signaturen festgelegt, KAMPF-04 ist also nicht nur „vorgeschlagen“. `elite_boss_text` erlaubt einem Elite „one explicit defining Trait“, die Engine hat dafür aber kein Primitiv. Schwache Unterscheidung existiert: DEF/MDEF-Profil (armored_beast DEF 5, spirit MDEF 5) und magische Fernangreifer (spirit, goblin_shaman auf MEDIUM). Die Sim deckt nur Gegner auf oder unter PC-Level ab. |
| S4 | **bestätigt** | Alle Nichtangriffseffekte sind `on: 'self'` (`src/skills.js:24–37`). `itemAction` wirkt nur auf den Handelnden (`src/combat.js:1029–1045`). Einziger Verbündetenhebel ist die Taktikanweisung „protect“ an Begleiter (`src/party.js:520–530`), und die vergilt nur, statt abzufangen (`02_DESIGN_KANON.md:219`). |
| S5 | **bestätigt, leicht überzeichnet** | Pool 14 (`gear.json:718ff`), nur `stat_bonus/resist/max_bonus/cost_reduction`, Ränge F/E. Allerdings sind 8 der 14 bedingt (`foe_engaged`, `hp_at_most_pct`, `skill_in`, `ambush_opening`) und damit situativ, nicht reine Zahlen. Aus der Vorrangliste des Kanons (`02:337`) sind Widerstände, Ressourcen und Skillspezialisierung abgedeckt; es fehlen nur Elementarschaden und Krit. |
| S6 | **bestätigt** | `src/skills.js:90`: „nothing in the engine acts on them“. Aspekte erscheinen sonst nur in UI, Wachstumsabgleich und Akademie-Etiketten (`fe_market.js:10–16`: Ice Bolt, Earth Ward ohne Wirkung). Gegnerzustände: Frost DEF −2 und Widerhaken +10 % eingehender Schaden (`gear.json` `ammunition.effects`; `combat.js:486/527`). |
| S7 | **widerlegt** (als allgemeine Aussage) | `core.js:76–95` (`noticeRates`) senkt nur den Lohn für Lebendfang (BRING Tier) und DRIVE. Alle anderen Einzelpflichten, also Rettung, Geleit, Bergung, Beschaffung und Wegöffnung, erhalten [100,100] (`core.js:113`). Auf L15 zahlen sie 400 g/2.250 XP und damit **mehr** als die Jagd mit 345 g/1.800 XP (eigene Tabelle P2). Ein Gewaltaufschlag gilt nur für Kopfgeld (115 %) und Räumen (110 %). Der Abschlag ist eine dokumentierte Aufwandskalibrierung (`recherche/AVERETH_GESAMTBALANCING_F_E_CODEX/FE-econ.md:15, :34`: „Für eine Rettung mit Frist gilt der Fangabschlag nicht“) im Rahmen von ENT-113 („Berichtsfaktoren 0,5–1,4 … Kalibrierungsvorschläge“). Der wahre Kern ist schmal: E-Lebendfang 52 %/60 % ist der Tiefstwert, und der Aufwandsvergleich DRIVE/Fang ist laut FE-econ offen. |
| S8 | **bestätigt, mit Korrektur** | `rules.json:565` endet bei L29, `core.js:103` nimmt `bands.at(-1)` → 700 g, die Familienraten gelten nur bis L≤29 (`core.js:111`). Die Delle von 475 auf 345 g ist nachgerechnet. Aber: L30+-Aufträge sind derzeit unerreichbar, denn es gibt keine D-Populationen, Veteran verlangt Power Rank D (`guild.rank_power`), und ENT-187 (Nutzer) sperrt D-Aufträge und D-Content ausdrücklich. „Skills 54×F“ unterschätzt E: Die E-Kalibrierung existiert (`rules.json` `skill_design.e_rank`, `skills.js` „only F- and E-rank Skills have calibrated bounds“), E-Angebote laufen über das Wachstum (.322 P6), E-Ausrüstung über `rank_scaling`. PROG-12 hat der Nutzer zurückgestellt. |
| S9 | **bestätigt, aber unvollständig** | XP: 60·L je gleichstufigem Kill gegen 100·L Schwelle = 1,67 (`progression.js:23–28`, `rules.json` `xp`). PP-Basis 12, `f_balance` 50/75/100. Übersehen: Übung außerhalb des Kampfs gibt 12 PP je bekanntem Skill und Spieltag ab 60 min (`rules.json:267` `growth.train_pp`; `src/v4/growth.js:526–537`). Meisterschaft ist damit zeit-, nicht kampfgebunden: C1 P1→P5 ≈ 17 Übungstage, parallel für mehrere Skills. ENT-105 (Nutzer) beobachtet das Tempo bewusst. |
| S10 | **bestätigt** | `feats.js:6` kennt vier Arten. Genutzt nur in `classQuality` (`feats.js:134–145`), in der Evidenz der Klassenentwicklung (`class_growth.js:119–122, 151`) und im Panel `#feats` (`commands.js:567`). Weder Welt noch Erzähler verwenden sie. Kleine Korrektur: `development` ist keine Kampftat. |
| S11 | **bestätigt** (eng gefasst) | Kein First Strike (`02:239`), keine Bindung, keine Gelegenheitsangriffe, kein Abfangen (`02:215`, ENT-371 „vorerst“). Warten verstreicht (`02:251`), Schutz fängt nicht ab (`02:219`). „Ohne Nahkampfkonsequenz“ ist überzeichnet: Guard als Nebenaktion (`02:249`), aggressive Gegner reagieren auf offene Annäherung (ENT-521), `foe_engaged`-Effekte, `caster_engaged`-Flächen, Sidestep/Teildeckung auf Distanz (`combat.js:465`). |
| S12 | **bestätigt** | ENT-30 ist „ausgeschlossen“ durch den Nutzer, `regional_dungeons.js` baut feste Slotfolgen je Ebene, MON-06 ist zurückgestellt. Es handelt sich um eine Nutzerentscheidung, nicht um eine Lücke. |
| S13 | **bestätigt** | `features.js:194–226`: Erfolg → passed/disabled, Misserfolg → unverändert plus Schaden bei Gefahr. Neuer Versuch mit anderer Methode oder Werkzeug ist erlaubt, ein Werkzeug senkt die Schwierigkeit um eine Stufe. Einen Erfolg mit Preis gibt es nicht. WELT-10 ist „gewünscht“. |
| S14 | **bestätigt, eher untertrieben** | `checks.js:9–13` rechnet A/(A+O), `very_hard` 15 (`rules.json:540`, Status „proposed“), Kreaturen-Detection fest 5 (`checks.js:28`). J01 wurde auf .277 gemessen, die Formel ist in .324 unverändert. Heimlichkeit gegen Tiere ist schon in F leicht: Rogue L5 mit AGI 16 gegen 5 ergibt 76 %. |

**Bilanz:** 10 bestätigt (davon 5 mit Korrektur oder Lücke), 1 widerlegt (S7), 1 unsicher (S2). Bei S1, S5 und S11 ist der Befund richtig, die Formulierung aber zu absolut. Die größten Folgefehler für Empfehlungen: §8 und §6.4 Punkt 4 bauen auf S7 auf; C7/C5 übersehen die vorhandenen Lernziele; die Kalibrierung von C1 übersieht den vorhandenen Elite-Beutehaken.

### Übersehene oder falsche Fakten (für Game Design relevant)

1. **Meisterschaft durch Übung:** 12 PP je Skill und Spieltag ab 60 min Übung, auch ohne Kampf (`rules.json:267`, `growth.js:526–537`). Das widerlegt „Meisterschaft nur über 11–33 Kämpfe“.
2. **Ziele jenseits der Reise gibt es schon:** Lernziele mit geprüftem Lehrer, Studium und gewöhnliche Passivziele (Attributtraining) (`src/v4/growth.js:1–20`). C5/C7 sollten daran anknüpfen statt an `intents.js`.
3. **Elite hat bereits einen Beutehaken:** 25 % Sonderbeute (50 % Ausrüstung, fine/superior), Wächter und Boss garantiert beim ersten Mal (`monsters.json:554` `loot.special.tiers`; `special_rewards.js:15–18`). Ein Alpha aus C1 erbt diese Belohnung ohne neuen Code.
4. **Benannte Unikate existieren:** Floodwatch und Night's Due sind an Dungeonebenen gebunden (`gear.json:1037` `equipment_effects.uniques`). Der Weg „einmaliger Weltfund“ ist für C4 also schon vorhanden.
5. **Gewaltfreie Familien sind nicht benachteiligt:** Rettung, Geleit, Bergung und Beschaffung zahlen 100 % und in E mehr als die Jagd. Gekürzt sind nur Lebendfang und Vertreiben (`core.js:61–62, 76–95, 113`).
6. **Die Welt außerhalb der Gilde hat Ertrag:** freie Jagd mit Suche nach „stärkerer Beute“, verborgene Dinge per PER-Suche, Regionaldungeons im Atlas seit .294 (`commands.js:1181–1197`; ENT-446/460).
7. **Das Alter der Belege wird nicht genannt:** Register-`meta.produkt` ist `cd5a9536` (.277). G01 und J01 wurden auf .277 gemessen (`recherche/AVERETH_FORSCHUNG_J_…/10_PROTOTYPEN.md:7`), also vor .289 (stärkere Einzeltiere), .294 (Regionaldungeons), .309 (Ausrüstungseffekte) und .315 (Krit/Hinterhalt).
8. **Neun der 25 „beschlossenen“ Einträge sind D+-gebunden** und haben keine F/E-Freigabe. KAMPF-18 (C3) und KAMPF-20 (C10) als F/E-Bau brauchen eine neue Nutzerentscheidung, nicht nur einen Bauauftrag (Register-Feld `bedingung`).
