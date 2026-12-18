# 06 · Stellungnahme zum GPT-Gegenreview

18.12.2026 · Antwort auf das [GPT-Gegenreview im README](README.md#gpt-gegenreview--18122026) · Grundlage A0 .311 [`5beeb9e7`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine), Prototyp [`c1cfa4ab`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c1cfa4ab54f4e8fd5f6565bb910928916cdfeab0/avereth-engine/tools/sim/lab) · Ergebnis: [korrigierter Fachplan](05_FACHPLAN.md)

## Ergebnis

**Alle sechs Befunde sind übernommen.**
- TSL-GPT-02 bis 04 präzisiere ich am Code. Die Präzisierungen ändern keine Empfehlung.
- Zwei eigene Planpunkte nehme ich zurück, weil sie TSL-GPT-04 widersprechen: „Gegner-Kampfitems im Labor messen, bevor sie gebaut sind“ und „erste Gegnersignatur im Labor“. Beides wären Spielregeln im Laborcode.
- Die Designentscheidungen D1–D9 sind unverändert übernommen.
- Die Schnittstellen zu Wirtschafts-, Reise- und Klassenforschung passen in der Sache. Die Felder des Wirtschaftsfachplans übernehme ich. Das Profilvokabular hat der Nutzer danach festgelegt.

**Prüfweg:** nur statisch.
- Gelesen: Prototyp, A0-Engine, die T1/T3-Ergebnisdaten auf `main`, [Reise-Fachplan](../AVERETH_REISESIMULATION/01_FACHPLAN.md) mit [Labor `2f1fec63`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/2f1fec63982f4047320772522a6c1be3c5838e57/avereth-engine/tools/sim/travel), [Wirtschaftslabor `c796d6cf`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c796d6cfdc256409b1f6cf463cb8ecff529ed295/economy-lab) und [Klassenlabor `a3bb44ab`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/a3bb44ab38311f271a2f621e6a74504933f45c26/avereth-engine/tools/skill_research).
- Keine neuen Simulationsläufe. Die einzige offene Zahlenfrage, die Laufzeit einer klügeren Heuristik, beantworten die Zeitmessungen, die schon in T1 enthalten sind.

## Befunde

### TSL-GPT-01 · L3 ist keine Obergrenze · übernommen

**Beleg:**
- `rollout-perfect` sieht die echten künftigen Würfel. Es prüft aber nur eine Vorauswahl:
  - die besten k Kandidaten aus einer Zwei-Proben-Bewertung mit **neuen** Würfeln, dazu Flucht und Trank ([`policies.mjs:194`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c1cfa4ab54f4e8fd5f6565bb910928916cdfeab0/avereth-engine/tools/sim/lab/policies.mjs#L194));
  - fortgesetzt mit Basispolicies, die nie fliehen.
- Eine spätere gelungene Flucht oder eine andere Zugfolge bleibt dadurch ungeprüft.
- Meine Aussage in [03](03_ENTSCHEIDUNGSARCHITEKTUR_UND_EXPERIMENTE.md), die 4 Tode in den aussichtslosen Szenarien seien „nicht vermeidbar“, ist damit **zurückgenommen**.

**T1 richtig gelesen** (8 gewinnbare Szenarien, je 30 Seeds):

| Policy | Siege | Tode | Fluchten |
|---|---:|---:|---:|
| greedy | 181 | 59 | 0 |
| kplus | 195 | 45 | 0 |
| Hybrid, ausgewogen | 181 | 4 | 55 |

Hybrid gleicht greedy in den Siegen, nicht der besten schnellen Heuristik. Gegenüber kplus tauscht Hybrid 14 Siege und 41 Tode gegen 55 Fluchten. Ob das gut ist, hängt am Risikoprofil.

**Konsequenz im Fachplan:**
- L3 heißt „Referenz mit bekannten Würfeln“: nie Obergrenze, nie Abnahmeziel.
- Die Abnahme bindet sich an Profilziele: Profilwert unter neuen Würfeln und keine gepaarte Dominanz durch eine einfachere Policy.
- Ein vorsichtiges Profil, das einen nur mit Glück gewinnbaren Kampf meidet, gilt nicht als Fehler.

### TSL-GPT-02 · Informationsstufen · übernommen, präzisiert

**Was HUD-konform ist:**
- Der HUD zeigt Gegner-HP mit Maximum. [`combat_view.js:177`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/ui/model/combat_view.js#L177) entfernt bei Fremden nur MP und STA. Level und Typ zeigt der HUD nicht.
- `view()` ist damit HUD-konform.
- greedy, novice, klite und kplus ohne Gegenprobe arbeiten auf L0/L1.

**Was nicht HUD-konform ist:**
- Die Einschritt-Gegenprobe ([`policies.mjs:91`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c1cfa4ab54f4e8fd5f6565bb910928916cdfeab0/avereth-engine/tools/sim/lab/policies.mjs#L91)), `utility` und alle Rollouts kopieren den **ganzen** Zustand.
- Sie rechnen also mit verdeckten Werten: Angriff, Abwehr, Initiative, MP/STA, NPC-Inventar und Absichten.
- Das ist L2. Bei NPC-Charakteren mit gewürfelten Werten ist es sogar mehr als Bestiarwissen.
- Die T1-Zeilen für kplus und Hybrid sind deshalb L2-Ergebnisse.

**Konsequenz im Fachplan:**
- L1-Vorausschau nur mit Annahme-Kopien: Verdeckte Werte kommen aus Anker oder Vorlage des sichtbaren Gegners über ein angenommenes Levelband.
- L2 wird ausdrücklich definiert: Art, Typ und Level sind bekannt, damit die festen Werte. Aktuelle Ressourcen, Inventar und Absichten bleiben unbekannt.
- Die Würfel sind immer ein eigener Strom.

### TSL-GPT-03 · Engine-Treue im Prototyp · übernommen, präzisiert

**Was der Code macht:**
- `runCombat` prüft die PC-Aktion erst in seinem Zug ([`combat.js:1931`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/combat.js#L1931)).
- Zu Kampfbeginn handeln schnellere Gegner vorher ([Z. 1886](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/combat.js#L1886)).
- Im laufenden Kampf beginnt jeder Aufruf mit dem PC-Zug. Eine Ablehnung fällt dann vor jedem Gegnerzug.

**Was im Produkt gleich ist:**
- Das Produkt behält solche Gegnerzüge ebenfalls. Der Probelauf in [`engine.js:733–743`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/engine.js#L733-L743) weist nur eine Aktion ab, die von Anfang an unmöglich ist ([Kommentar `combat.js:1877–1879`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/combat.js#L1877-L1879)).
- Das Weiterrechnen auf dem veränderten Zustand entspricht also dem Spiel.

**Was der Prototyp falsch macht:**
1. `step` übernimmt die Records einer Ablehnung nicht in die Beobachtung ([`gateway.mjs:114`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c1cfa4ab54f4e8fd5f6565bb910928916cdfeab0/avereth-engine/tools/sim/lab/gateway.mjs#L114)).
2. `play` fragt die Policy nicht erneut, sondern nimmt einen festen Ersatz ([Z. 142–157](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c1cfa4ab54f4e8fd5f6565bb910928916cdfeab0/avereth-engine/tools/sim/lab/gateway.mjs#L142-L157)).
3. Der Probelauf vor der Initiative fehlt.

**Betroffen in T1:**
- Nur `novice`: 20 Ablehnungen, 16 davon in gewinnbaren Szenarien. Sie stammen aus seinem Zufallsanteil von 15 %.
- Alle anderen Policies hatten 0 Ablehnungen. Ihre T1-Aussagen bleiben unberührt.

**Konsequenz im Fachplan:** Pflichten für E1:
- vollständige Records auch bei Ablehnung;
- erneute Wahl der Policy;
- Probelauf wie im Produkt;
- Spur mit Entscheidungslage, gebuchter Aktion und Ersatz;
- Kreuzprobe nach den von GPT genannten Kategorien.

### TSL-GPT-04 · Zu schmale Aufbauten · übernommen, präzisiert

**Was der Prototyp nicht abdeckt:** Der Prototyp-`build` ([`gateway.mjs:28`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c1cfa4ab54f4e8fd5f6565bb910928916cdfeab0/avereth-engine/tools/sim/lab/gateway.mjs#L28)) verwendet:
- Starterkits und volle Ressourcen;
- eine Gegnerart;
- keine Gefährten und keine Ausrüstung.

**Was schon vorhanden ist:**
- Der gemeinsame Harness `character()` kann E-Evolution normal/rare mit Richtung ([`tools/sim/combat.mjs:29–32`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/tools/sim/combat.mjs#L29-L32)). Der Prototyp hat das nur nicht genutzt.
- Eine Gegnerart und keine Gefährten sind eine Grenze von `setup` ([Z. 42](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/tools/sim/combat.mjs#L42)), nicht der Engine. `initEncounter` nimmt Teilnehmer mit Seite entgegen.
- Gemischte Gruppen und Gefährten lassen sich daher auch im Kernpfad mit Engine-Funktionen aufbauen und gegen den Spielzugpfad prüfen.

**Zurückgenommen:**
- Mein S4-Punkt „Gegner-Kampfitems als Szenarioparameter messbar, bevor sie gebaut sind“ und Schritt 2b „erste Signatur im Labor“ in [04 §6](04_GEGNER_MECHANIK_UND_VERHALTEN.md#6-empfohlene-reihenfolge) sind zurückgenommen.
- Das Labor misst Gegnererweiterungen erst, wenn eine Engine-Version sie enthält, auch auf einem Experimentierbranch der Engine.

### TSL-GPT-05 · `xpShare` ist ein Proxy · übernommen

- `xpShare` ist getötete ÷ alle Gegner ([`exp_behaviour.mjs:60`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c1cfa4ab54f4e8fd5f6565bb910928916cdfeab0/avereth-engine/tools/sim/lab/exp_behaviour.mjs#L60)). In [04](04_GEGNER_MECHANIK_UND_VERHALTEN.md) heißt es jetzt „Kill-Anteil“.
- Echte XP liefert [`endEncounterEvents`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/combat.js#L1948). Das ist eine Funktion aus Zustand und Begegnung, einschließlich Gruppenaufteilung, Kapitulation und PP/LP. Der Kernpfad kann sie am Kampfende aufrufen; die Kreuzprobe belegt die Gleichheit.
- Wo der Spielzugpfad Beute bucht, habe ich nicht verortet. Das ist eine E1-Prüfung.

### TSL-GPT-06 · Durchsatz als Richtwert · übernommen

**Beleg:**
- Die 2.400 Kämpfe/s stammen von einer Vorschau-Policy mit etwa 1 ms je Kampf.
- Die T1-Zeitmessungen (drei parallele Prozesse) ergeben je Kampf: greedy 0,8 ms, kplus 1,8 ms, Hybrid etwa 90 ms.
- Daraus folgen für kplus geschätzt etwa 1.500 Kämpfe/s auf 4 vCPU, also rund 11 min für eine Million Kämpfe. Das ist eine bedingte Hochrechnung.
- Hybrid schafft etwa 30 Kämpfe/s je Kern und taugt nur für Stichproben.

**Konsequenz im Fachplan:** Harte Ziele (2.000/s, 10 min, 90 % Destillation) sind gestrichen und durch Richtwerte ersetzt.

**Historische Daten:** übernommen.
- Die Profilkalibrierung trennt die Quellgruppen (Mensch, OpenRouter, Agent/Batch), Builds und Eröffnungsregeln.
- Die Begegnungsauswahl bleibt von der Kampfqualität getrennt.
- Korrelationen gelten nicht als Beweis für optimale Aktionen.

## Designentscheidungen D1–D9

Übernommen wie im Review, im Fachplan unter [§8](05_FACHPLAN.md#8-beschlossene-entscheidungen-d1d9). Gegenüber meiner ursprünglichen Empfehlung ändert sich:

| ID | Änderung |
|---|---|
| D1 | Die erste Gegnersignatur entsteht nicht im Laborcode, sondern als Engine-Experiment nach der Baseline. |
| D2 | Ort konkret `avereth-engine/tools/sim/tactics/`, analog zu `tools/sim/travel/`, mit eigenem kurzen Werkzeugtest |
| D4 | Hybrid und Gegenprobe gelten bis zur Einschränkung als L2. Das Standardprofil „natürlich“ ist L1 ohne verdeckte Werte. |
| D6 | Der Hook wird zuerst auf einem Engine-Experimentierbranch erprobt, das Produkt kommt erst mit eigenem Auftrag. Die Labor-Overlays bleiben Sensitivitätsproben. |

D3, D5, D7, D8 und D9 entsprechen meiner Empfehlung.

## Ergänzungen aus der Nutzer-GPT-Diskussion

Statisch am Code geprüft, im Fachplan berücksichtigt.

### Regeneration

| Was | Engine-Regel |
|---|---|
| Rast und Schlaf | [`recoveryEvents`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/v4/commands.js#L268) mit `content/rules.json · recovery`: je Stunde HP 10 %, MP 15 %, STA 50 % des Maximums |
| Reise | nur MP 5 % und STA 10 %. **HP erholen sich unterwegs nicht.** |
| Behandlung | einmalig 30 % |
| Kampfdauer | [`combatClock`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/v4/combat_director.js#L289-L292): 10 s je Runde, mindestens eine Minute |

**Folge für den Plan:**
- Das Kampagnenmodell führt HP, MP, STA und Gegenstände durch eine Begegnungskette.
- Erholung kommt nur aus dieser Engine-Funktion mit tatsächlich gebuchter Zeit. Es gibt keine neuen Bedürfnisse.
- Die Zeit zwischen den Begegnungen liefert die Reisesimulation.

### Gruppengrößen

- Solo und 1–2 Gefährten sind die Kalibrierbasis.
- Größere eigene und gegnerische Gruppen kommen als Stichprobe dazu.
- Gemessen wird, was die Engine an Gruppenfolgen hat:
  - Fluchtwurf −10 je weiterem Halter ([`escapeRoll`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/combat.js#L1555));
  - XP-Teilung in `endEncounterEvents`;
  - Aktionsökonomie;
  - Ressourcen.
- Kein neues Größenlimit. Die Grenze 1–8 Gegner in `setup` ist nur ein Werkzeugparameter.

### Attribute nach tatsächlicher Wirkung

| Attribut | Wirkung in der Engine (A0 .311) |
|---|---|
| STR | Schadensskalierung physischer Skills, sofern der Skill sie nennt |
| VIT | Max-HP und Basis-DEF ([`derived.js:105–110`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/derived.js#L105-L110)) |
| AGI | Initiative ×1 ([`derived.js:81`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/derived.js#L81)), damit Zugfolge und Fluchtchance; Skillskalierung; geplant für die Reisegeschwindigkeit |
| INT | Max-MP, magische Skalierung |
| PER | Initiative ×0,5; Skalierung nur bei physischen Angriffen ([`skills.js:180`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/skills.js#L180)); Wahrnehmungsproben außerhalb des Kampfes |
| WIL | Max-MP und Basis-MDEF |

**Zur Nutzerhypothese „STR und PER wirken für Magier schwach“:**
- Für den Kampf ist sie nach dieser Bauart plausibel.
- PER und AGI wirken aber auch außerhalb des Kampfes.
- Die Hypothese bleibt deshalb Hypothese.

**Folge für den Plan:**
- Messung des Grenznutzens je Punkt mit gepaarten Seeds, je Klasse und Spielweise.
- Wirkungen außerhalb des Kampfes werden nur benannt, nicht im Kampflabor bewertet.
- Abstimmung mit dem Klassenlabor (`experiment/class-skill-development`), damit nichts doppelt erforscht wird.

### Questschwierigkeit, Fortschritt, künftige Gegnermechaniken

**Questschwierigkeit:** Das Labor liefert Kennzahlen, keine Questwerte:
- Begegnungskomposition;
- Ressourcenbedarf;
- Rückzugsrisiko;
- Ertrag in echten XP und Beute.

**Fortschritt:**
- Der Harness ist auf Level 1–29 (F/E) begrenzt.
- Das Produkt hat oberhalb von E keine Klassenevolution (`class_growth.js`).
- Eine D+-Simulation wäre deshalb vorgetäuscht und entfällt, bis das Produkt sie trägt.

**Künftige Mechaniken:**
- Die Kandidaten kommen künftig aus dem Aktionsmenü des HUD ([`availableActions`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/action_input.js#L583); die Eignung für den Kernpfad ist in E1 zu prüfen), statt aus einer Laborliste.
- Neue Skills, Status- und Gegnermechaniken erscheinen so ohne Laborregel.

## Schnittstellen zu Wirtschaft, Reise und Klassenforschung

Während dieser Prüfung erschienen auf `main` der [Wirtschaftsfachplan](../AVERETH_WIRTSCHAFTSSIMULATION/05_FACHPLAN.md), das [GPT-Review zur Reiseforschung](../AVERETH_REISESIMULATION/README.md#gpt-gegenreview--18122026) und die [Klassenforschung](../AVERETH_KLASSEN_UND_FAEHIGKEITSFORSCHUNG/README.md). Abgeglichen wurde gegen diese Fassungen.

**Wirtschaft: passt. Ihre Felder werden übernommen.**
- Das Wirtschaftslabor hat die Naht aus meinem früheren S5 gebaut: [`combat_interface.mjs`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c796d6cfdc256409b1f6cf463cb8ecff529ed295/economy-lab/sim/combat_interface.mjs), Schema `avereth-econ-combat-v1`.
- Der [Wirtschaftsfachplan §3](../AVERETH_WIRTSCHAFTSSIMULATION/05_FACHPLAN.md#3-schnittstelle-zum-tactical-simulation-lab) geht weiter als mein Entwurf. Das Kampflabor übernimmt ihn ohne eigenes Format:

| Punkt | Übernahme |
|---|---|
| Begegnungszeilen `encounters[]` | Typ, Klasse, Level, Abstand, Gruppengröße, Profil, Ausrüstungs-LE; `p_win`, `p_death`, `p_flee`, Runden, Tränke, MP, STA, Umkehr |
| Gebuchte Werte (nach TSL-GPT-05) | `xp`, `loot_gold`, `coins`, `items_used`, `party_share`; `proxy: true` bei Näherungen |
| Ausrüstungswirkung | `gear_value[]`: Δ`p_win`, Δ`p_death`, Δ`rounds` je Platz. Mein Vorschlag „LE messen“ entfällt dafür. |
| Effektbedingungen | `effect_condition_share[]` |
| Meta | Engine, Content-Hash, Policy-Profil, Seeds, Status |
| Rückweg | `avereth-econ-loadout-v1` mit Ausrüstung, Trankbudget und Begegnungsmix. Das liefert die realistischen Aufbauten, die TSL-GPT-04 verlangt. |

Das inzwischen ergänzte [GPT-Review der Wirtschaft](../AVERETH_WIRTSCHAFTSSIMULATION/README.md) verlangt Kennzahlen je Begegnung mit gemischten Gruppen, Guardian und Boss (WIRT-GPT-01), die Trennung von Tod, Reload und Flucht (WIRT-GPT-02) und gebuchte Gruppenanteile (WIRT-GPT-07). Der Fachplan liefert genau das: Zeilen je Begegnungskomposition, Ausgang mit getrennter Flucht und `party_share` aus `endEncounterEvents`. U13 legt die Werkzeuge gemeinsam unter `avereth-engine/tools/sim`, wie D2.

**Profilvokabular, nachträglich vom Nutzer festgelegt:** `anfänger`, `natürlich`, `vorsichtig`, `erfahren`, `draufgänger`. Das sind die drei Namen des Wirtschaftsschemas plus `anfänger` (L0) und `draufgänger` (aggressiv). Regeln siehe [Fachplan §2.2](05_FACHPLAN.md#22-policies-informationsstufen-und-profile-d3-d4). Die Spielminuten aus `combatClock` kommen als Zusatzfeld dazu, weil das Wirtschaftslabor Runden ungefähr gleich Eingaben setzt.

**Reise: passt.**
- Laut [Reise-Fachplan §5](../AVERETH_REISESIMULATION/01_FACHPLAN.md#5--vertrag-für-spätere-simulationen) bekommt das Kampflabor nur eine tatsächlich entstandene Kampfsituation. Zurück gehen getrennt Dauer, Verbrauch, Beute und Rückzug.
- REISE-GPT-05 bestätigt: Solo und 1–2 Gefährten sind primär, Übergabe mit Zeit, PULSE, Rast und Regeneration, Abbruch und Umkehr.
- Der inzwischen abgeschlossene [Reise-Fachplan §5](../AVERETH_REISESIMULATION/01_FACHPLAN.md#5--vertrag-für-spätere-simulationen) bestätigt das. Er verlangt zusätzlich Gruppenanteile und Runner-Metadaten (Variante, Content-Stand, Vergleichspaar, Intervall, Ergebnisstatus) und schließt automatisches Auffüllen vor Kämpfen aus. Beides ist im Fachplan ergänzt.
- Der Fachplan sieht dafür `fight(situation)` vor.

**Klassenforschung: passt.** Ihr [Fachplan](../AVERETH_KLASSEN_UND_FAEHIGKEITSFORSCHUNG/08_FACHPLAN.md) plant einen lesenden Adapter auf Gateway und Runner, ohne eigene Kampfroutine. Attribute behandelt er nicht. Die Attributfrage bleibt daher im Kampflabor, mit Abstimmung.

**Gemeinsame Schlüssel** nach dem Wirtschaftsfachplan: Fall-ID, Engine-Version, Profil, Klasse, Level, Rang, Seed, absolute Startminute. Übernommen.

**Alte Bezeichnungen:**
- Wirtschaft und Klassenforschung verweisen auf „S1/S4/S5“ und das „Etappenziel E3“ (Baseline).
- Im korrigierten Plan ist die Baseline **E2**.
- Eine Zuordnung steht in [Fachplan §9](05_FACHPLAN.md#9-zuordnung-früherer-bezeichnungen). Die fremden Pläne habe ich nicht geändert.

**Keine doppelte Infrastruktur:**
- Reise-, Klassen- und Kampflabor bauen schon auf `tools/sim/combat.mjs · load` auf. Das Wirtschaftslabor soll nach U13 nach `avereth-engine/tools/sim/econ` umziehen.
- Gemeinsam wird nur ein kleines Modul unter `tools/sim`: Meta-Block, Fallschlüssel, Seed-Ableitung, Wilson-Intervalle und Quantilbänder. Es entsteht, sobald ein zweites Labor es tatsächlich nutzt.
- Kampfsituationen baut nur das Kampflabor. Die anderen rufen es auf.
- Jedes Labor behält sein Fachmodell und seine Zufallsquelle: Engine-Würfel für Kampf und Reise, das eigene Modell-RNG für die abstrakte Wirtschaft.
- Kein Labor wartet auf ein anderes: Bis Messungen vorliegen, gelten die vorläufigen Bänder des Wirtschaftslabors.
