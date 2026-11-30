# Forschung D · Beleg 04 · Vergleich mit anderen Rollenspielen und Forschung

**Kennzeichnung:** **[B]** konkretes Spielbeispiel · **[P]** etabliertes Designprinzip oder Fachliteratur · **[A]** eigener Vorschlag für Avereth.

**Prüfstand:**
- **selbst geprüft:** Primärquelle im Bericht D gelesen.
- **Agentensichtung:** Ein Rechercheagent hat die URL abgerufen; ich habe die Quelle selbst nicht erneut gelesen.
- **unverifiziert:** Die Angabe stammt aus dem Gedächtnis oder ist nicht abrufbar.

Datum der Abrufe: 30.11.2026.

## 1. Storylets und Qualitäten

- **[P] Emily Short, „Beyond Branching: Quality-Based, Salience-Based, and Waypoint Narrative Structures“ (2016)**, https://emshort.blog/2016/04/12/beyond-branching-quality-based-and-salience-based-narrative-structures/ · Agentensichtung.
  - Inhalte werden durch Zustandsqualitäten freigeschaltet (Fallen London) oder nach bester Passung aus einem Pool gewählt.
  - Schwächen: Spieler verlieren den Überblick über Ursachen, und der Buchhaltungsaufwand steigt.
- **[P] Emily Short, „Storylets: You Want Them“ (2019)**, https://emshort.blog/2019/11/29/storylets-you-want-them/ · Agentensichtung.
  - Ein Storylet besteht aus Inhalt, Vorbedingungen und Effekten.
  - Für Fortschritt und Bedrohung empfiehlt Short je eine eigene Qualität.
- **[P] Kreminski & Wardrip-Fruin, „Sketching a Map of the Storylets Design Space“ (ICIDS 2018)**, https://mkremins.github.io/publications/Storylets_SketchingAMap.pdf · Agentensichtung.
  - Parametrisierte Storylets binden Rollen per Abfrage an vorhandene Figuren und Gegenstände (Starfreighter).
  - Ein Storylet erscheint nur, wenn alle Rollen gebunden werden können.
- **[P] Story Sifting**, Felt (ICIDS 2019) und Winnow (AIIDE 2021), https://ojs.aaai.org/index.php/AIIDE/article/view/18903 · Agentensichtung.
  - Muster erkennen erzählenswerte Folgen in einem Ereignisprotokoll.
  - Winnow erkennt auch begonnene, noch offene Folgen.

**Bezug zu Avereth:** Das Eventlog und die Threads sind ein fertiges Siftingsubstrat. Ein organischer Folgeanlass darf nur an existierende Personen, Orte und Gegenstände gebunden werden, so wie ein parametrisiertes Storylet. **[A]**

## 2. Emergente Simulation

- **[B] Caves of Qud**, Grinblat & Bucklew, „Subverting Historical Cause & Effect“ (FDG 2017), https://pcgworkshop.com/archive/grinblat2017subverting.pdf · Agentensichtung.
  - Zuerst steht das Ereignis fest, danach wird eine Ursache aus dem Zustand der Beteiligten rationalisiert.
  - Diese Rationalisierung ist nur durch bereits Enthülltes begrenzt.
- **[B] RimWorld-Storyteller**, https://rimworldwiki.com/wiki/AI_Storytellers (Community-Wiki) · Agentensichtung.
  - Ereignisse werden nach Kolonielage und der Zeit seit dem letzten großen Ereignis gewichtet.
  - Verschiedene Spannungsprofile stehen zur Wahl.
- **[B] Shadow of Mordor, Nemesis**, Bericht zum DICE-Vortrag 2015, https://gamesbeat.com/shadow-of-mordors-nemesis-system-draws-from-burnout-football-and-an-architecture-book/ · Agentensichtung.
  - Gegner erinnern sich an den Spieler.
  - Wenige feste Kernpunkte genügen; den Rest füllen die Spieler.
- **[B] Wildermyth**, https://wildermyth.com/wiki/Event_design_philosophy · Agentensichtung.
  - Ein Event setzt passende Figuren und Hooks voraus und wird nach seinem Auftreten seltener.
  - Je Kapitel sind höchstens zwei Hook-Quests erlaubt.
- **[B] Skyrim Radiant Story**, Nesmith laut GamesBeat (2012), https://gamesbeat.com/bethesdas-nesmith-reflects-on-the-difficult-birth-of-skyrims-radiant-story-system/ · Agentensichtung.
  - Realistische, aber unspaßige Reaktionen wurden gestrichen.
  - Füllaufträge sind nur in begrenzter Zahl erwünscht.
- **[B] Mount & Blade II: Bannerlord**, Dev-Blog laut GameBanshee (2018) · Agentensichtung, Original nicht abrufbar.
  - Aufträge entstehen als Reaktion auf eine Lage, zum Beispiel blockierten Handel.
  - Man kann sie ignorieren.

**Bezug:** Weltlage statt Aufgabenliste. Ein Anlass ist eine Folge vorhandener Fakten. Ein abgelehnter oder ignorierter Anlass bleibt Welt, kein Fehlschlag. **[A]**

## 3. Prozedurale Questgenerierung

- **[P] Doran & Parberry, „A Prototype Quest Generator Based on a Structural Analysis of Quests from Four MMORPGs“ (PCGames 2011)**, https://ianparberry.com/pubs/pcg2011.pdf · **selbst geprüft** (S. 1–5).
  - **Datengrundlage:** über 750 Quests aus EverQuest, Vanguard, World of Warcraft und EVE Online.
  - **Neun NPC-Motivationen** (Tabelle 3): Conquest 20,2 %, Equipment 18,5 %, Knowledge 18,3 %, Protection 18,2 %, Serenity 13,7 %, Reputation 6,5 %, Wealth 2,0 %, Comfort 1,6 %, Ability 1,1 %.
  - **Strategien:** Je Motivation gibt es 2–7 Strategien, zum Beispiel „Rescue captured NPC“, „Check on NPC“, „Recover lost/stolen item“, „Guard Entity“ und „Visit a dangerous place“.
  - **Atomare Aktionen:** 20 Aktionen mit Vor- und Nachbedingungen in Weltbegriffen (Tabelle 5). Beispiele: kill „They're dead“, give „They have it, and you don't“, goto „You are there“, report „They have information that you have“, escort „They will now accompany you“.
  - Wörtlich: „Our decomposition is closely related to world state, which makes it fairly straightforward to select a quest type which modifies some piece of state.“
  - Die allgemeine Planung ist NP-vollständig bzw. PSPACE-hart. Die Autoren weichen auf Muster mit impliziten Vor- und Nachbedingungen aus.
- **[P] Ashmore & Nitsche, „The Quest in a Generated World“ (DiGRA 2007)**, https://dl.digra.org/index.php/dl/article/view/312 · Agentensichtung.
  - Schlüssel-Schloss-Quests werden aus dem Raum erzeugt.
  - Doran & Parberry kritisieren am Ansatz den fehlenden Sinn aus NPC-Zielen.
- **[P] Smith u. a., „Situating Quests“ (ICIDS 2011)** · Agentensichtung, bibliografisch nicht vollständig geprüft. Die Arbeit sammelt Quest- und Levelmuster aus über 20 RPGs.
- **[P] PCG-Buch (Shaker, Togelius, Nelson 2016)**, Kap. 7 „Planning with applications to quests and story“, http://pcgbook.com/ · Agentensichtung.

**Bezug:** Avereths 13 Verben entsprechen weitgehend dieser Aktionsfamilie. Der entscheidende Unterschied für Avereth: Geprüft wird die Nachbedingung, nicht die Schrittfolge. Fehlendes Wissen wird zu einem Hinweis, nicht zu einem Pflichtschritt. **[A]**

## 4. Tabletop-Praxis

- **[P] Justin Alexander, „Don't Prep Plots“**, https://thealexandrian.net/creations/misc/prep-scenario.html · Agentensichtung.
  - Man bereitet Situationen vor, keine Ereignisfolgen.
  - Jeder vorgeschriebene Schritt ist eine Fehlerstelle.
- **[P] Justin Alexander, „Three Clue Rule“ (2008)**, https://thealexandrian.net/wordpress/1118/roleplaying-games/three-clue-rule · Agentensichtung.
  - Für jede notwendige Schlussfolgerung gibt es mindestens drei Hinweise.
  - Kluge Spielerideen werden großzügig belohnt.
- **[P] Justin Alexander, „Node-Based Scenario Design“ (2010)**, https://thealexandrian.net/creations/misc/node-design/node-design5.html · Agentensichtung.
  - Knoten sind durch Hinweise verbunden; es gibt Trichter, Schichtkuchen und Schleife.
- **[P] Ben Robbins, „West Marches“ (2007)**, https://arsludi.lamemage.com/index.php/78/grand-experiments-west-marches/ · Agentensichtung.
  - Es gibt keinen Plot. Die Spieler setzen ihre Ziele selbst.
  - Regionen haben unterschiedliche Gefahr; Wissen wird in der Taverne getauscht.
- **[P] Dungeon World, Fronts**, https://roll20.net/compendium/dw/Fronts · Agentensichtung.
  - Gefahren schreiten fort, ob die Figuren zusehen oder nicht.
  - Vorzeichen („grim portents“) kündigen die Eskalation an.
- **[P] Blades in the Dark, Progress Clocks**, https://bladesinthedark.com/progress-clocks · Agentensichtung. Uhren haben 4, 6 oder 8 Segmente; Fraktionen verfolgen Langzeitziele.
- **[P] Justin Alexander, „Quantum Ogre“** (2011), https://thealexandrian.net/?p=8157 · Agentensichtung. Auch die Entscheidung, eine Information nicht zu beschaffen, ist eine bedeutsame Wahl.

**Bezug:**
- Ein Gildenvertrag beschreibt eine Lage und einen Zielzustand.
- Für die Aufklärung ist die Drei-Hinweis-Regel ein Gestaltungsauftrag an Narrator und Generator, keine Enginepflicht.
- Fronts und Uhren berühren Forschung B (PULSE, Weltleben). Für D genügt, dass ein Auftrag eine echte Frist haben kann. **[A]**

## 5. Open World, Scheitern und Wissen als Fortschritt

- **[B] The Witcher 3**, Kotaku (2015), https://kotaku.com/how-the-witcher-3s-developers-ensured-their-open-world-1734855380 · Agentensichtung.
  - Ein Versuch mit generierten Monsteraufträgen war „very unsatisfying“.
  - Am Ende war nichts im Spiel prozedural erzeugt.
- **[B] Outer Wilds**, Bericht zum GDC-Vortrag 2021, https://gamedeveloper.com/business/explaining-the-value-of-show-don-t-tell-storytelling-in-i-outer-wilds-i- · Agentensichtung.
  - Fortschritt ist Wissen.
  - Das Schiffslog unterscheidet Gesehenes und nur Gehörtes.
- **[B] Disco Elysium**, Kurvitz 2018, https://www.gameanalytics.com/blog/disco-elysium-rezzed-2018-interview · Agentensichtung. Nebenfälle können mit dem Hauptfall verschmelzen. Gescheiterte Proben erzeugen eigenen Inhalt.
- **[B] Kingdom Come: Deliverance** · Agentensichtung über Guides, keine Entwicklerquelle. Aufträge laufen ab oder scheitern mit Weltfolgen.
- **[B] Darkest Dungeon**, https://darkestdungeon.wiki.gg/wiki/Expedition · Agentensichtung. Expeditionsziele sind prüfbare Aggregate, zum Beispiel ein Anteil erkundeter Räume, gesammelte Gegenstände oder ein besiegter Boss.
- **[B] Fallout: New Vegas**, Sawyer laut GamesRadar · Agentensichtung. Ein RPG darf harte Entscheidungen verlangen, weil sich nicht alles retten lässt.

**Bezug:** Avereth hat mit Fakten und Claims bereits die Unterscheidung „gehört, gesehen, bestätigt“. Eine Aufklärung ist erfolgreich, wenn aus einem Claim eigenes Wissen wird. Der Witcher-Befund warnt vor generischen Massenaufträgen. Generierte Anlässe brauchen deshalb Bindung an bestehende Welt. **[A]**

## 6. LLM-Erzählung mit symbolischem Zustand

- **[P] Värtinen, Hämäläinen, Guckelsberger, „Generating Role-Playing Game Quests With GPT Language Models“ (IEEE ToG 2024)**, https://research.aalto.fi/en/publications/generating-role-playing-game-quests-with-gpt-language-models/ · Agentensichtung. Nur etwa jede fünfte generierte Questbeschreibung bestand die menschliche Kritik.
- **[P] Wang u. a., „Can Language Models Serve as Text-Based World Simulators?“ (ACL 2024)**, https://arxiv.org/abs/2406.06485 · **Abstract geprüft durch Zweitabruf.** Dort steht: GPT-4 „is still an unreliable world simulator without further innovations“. Genauere Prozentangaben des Rechercheagenten stehen nicht im Abstract und werden hier nicht verwendet.
- **[P] Peng u. a., „Player-Driven Emergence in LLM-Driven Game Narrative“ (IEEE CoG 2024)**, https://arxiv.org/abs/2404.17027 · Agentensichtung. Eine Engine hält den Zustand. Das Modell übersetzt Eingaben und spricht NPCs. Beobachtet wurden erfundene Gegenstände und vergessene Aussagen.
- **[P] PANGeA (AIIDE 2024)**, https://ojs.aaai.org/index.php/AIIDE/article/view/31876 · Agentensichtung, nur Abstract. Spielereingaben werden gegen Regeln geprüft.
- **[P] PAYADOR (ICCC 2024)**, https://arxiv.org/abs/2504.07304 · Agentensichtung. Das Modell sagt Ergebnisse in einer minimalen Weltrepräsentation voraus. Konsistenzprüfungen blockieren ungültige Änderungen.
- **[P] Concordia (DeepMind 2023)**, https://arxiv.org/abs/2312.03664 · Agentensichtung. Ein Spielleiteragent prüft die Plausibilität von Handlungen.

**Bezug:**
- Die Literatur stützt Avereths bestehende Trennung: Das Modell schlägt vor, die Engine entscheidet.
- Für Abenteuerziele folgt daraus ein geschlossenes, engine-instanziiertes Zielvokabular. Das Modell formuliert nur Anlass, Ton und Dialog.
- Erfolg wird nie aus einem frei formulierten Erzählziel abgeleitet. **[A]**

## 7. Transfer: Was Avereth übernehmen sollte und was nicht

| Ansatz | Übernehmen | Nicht übernehmen |
|---|---|---|
| Zielprädikat statt Schrittfolge (Doran & Parberry, Alexandrian) | Abschluss über wenige Nachbedingungen auf Engine-Fakten | Generierte Schrittketten und Pflichtunterziele |
| Parametrisierte Storylets | Anlässe nur mit gebundenen, vorhandenen Rollen | Eine allgemeine Storylet-Datenbank mit eigenen Qualitäten als zweite Zustandsbank |
| Story Sifting | Folgeanlass aus belegter Vorgeschichte (Thread, Fakt, Tatenbuch) | Ständige automatische Anlasserzeugung |
| Fronts/Clocks | echte Fristen eines konkreten Auftrags | Allgemeine Fraktionsuhren (Forschung B) |
| Wissen als Fortschritt | Claim → eigenes Wissen als Erfolgsbedingung | Zusätzliches Journal neben Fakten/Claims |
| Expeditionsziele (Darkest Dungeon) | Räumung, Erkundung, Bergung als Aggregat vorhandener Dungeonfakten | Prozentziele ohne Bezug zum Living Dungeon |
| Radiant/Witcher-Lehre | wenige, weltgebundene, verschiedenartige Aufträge | Massen-Füllaufträge |
