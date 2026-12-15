# V3 Weltdaten: Was die Engine auf .295 für Aufträge selbst ableiten kann

Stand 15.12.2026. Auftrag V3 im Workflow „Architekturvereinfachung“. Er folgt der weitergeleiteten Ergänzung des Nutzers (research/00b_USER_ERGAENZUNG.md).

## 0 Grundlage und Methode

- Produkt: .295 (A0 c7958ede). Es wurde nur gelesen, es gab keine Änderung, kein npm install und keinen Testlauf im Produkt.
  - Pfadkürzel **A** = <A0-Checkout .295>. Alle Belege `src/v4/...` und `content/...` beziehen sich auf A.
- Probe: `<Arbeitsordner>/verein/probe_welt.mjs` schreibt nach `<Arbeitsordner>/verein/probe_welt.txt` (368 Zeilen, exit 0, stderr leer).
  - Die Probe importiert Produktmodule lesend und arbeitet nur im Speicher.
  - Kampagnen entstehen mit `startCampaign(..., {runtime:'v4', planner:true})`. Kartenmeldungen laufen wie in tests/v4/living_world.test.js über `parseExtraction` und `applyWorld`.
- Ringe je Halle, aus der Probe:
  - R0: das eigene Teilgebiet der Stadt (Atlaszeile `up`).
  - R1: die eigene Landschaft und ihre übrigen Teilgebiete.
  - R2: Landschaften, die ein benannter Halt einer Straße der Halle berührt. Die Straßen stammen aus den UI-Platten src/ui/stage/world/plates/*.json, weil src/v4 keine Straßentabelle hat.
  - R3: das übrige Reich.
  - Die Ringe gibt es nur in der Probe. Das Produkt hat keine Funktion dafür (Lücke L3).

## 1 Kurzergebnis

1. Für **Jagd** und **Räumung** liegt fast jedes mechanische Feld schon in den Daten. Dazu gehören Ort, Art, Körper, Levelfenster, Gruppe, Spur, Ebene, Rang, Referenzlevel, XP, Reset, Kompanien und Abschlussbedingung.
   - Das Modell muss heute trotzdem `habitat{species, anchor, min_level, max_level}`, `level`, `qtype`, `rank`, `objectives` und `proof` schreiben.
   - Die Engine prüft diese Felder danach gegen ihre eigenen Daten (guild.js:1325-1331) oder überschreibt sie (guild.js:2205-2209, 2222-2226).
2. Kreativ bleiben nur der Titel, der Auftraggeber (Person und Anlass) und die Anlassprosa. Den Lohn kann die Engine setzen, sobald die Richtwerte maschinenlesbar sind. Heute stehen sie nur als Prosa in rules.json:538 und :545.
3. Die Weltdaten tragen die Levelvarianz selbst.
   - In R≤2 hat jede der 6 Engine-Hallen F-Fenster von L1–3 bis L12–14. 4 von 6 Hallen haben dort zusätzlich E 15–17 (probe_welt.txt:302-308).
   - Eine Spreizregel, eine Quote und eine Umrechnung von Gefahrgrad in Fenster sind deshalb unnötig.
4. Drei Lücken halten die Ableitung auf:
   - (L1) Beim Aushang wird keine Atlaszeile zum Kampagnenort. Das geschieht nur bei einer Kartenmeldung (world.js:237-260, :312).
   - (L2) Die neuen regionalen Dungeons sind für die Gilde verdeckt (`guild: []`, regional_dungeons.js:62-69). `nearDungeons(...,{guild:true})` findet sie nicht (guild.js:1713).
   - (L4) Lohn steht nur als Prosa.
5. Für Kopfgeld, Bergung, Geleit/Rettung und Wache fehlen Engine-Bausteine: Kreatur- und Personenanker, eine Straßentabelle mit Reisezeiten, DEFEND und RECOVER (pausiert). Es gibt nur Autorentext.

## 2 Datenbestand .295

| Bestand | Wert | Beleg |
|---|---|---|
| Atlaszeilen | 1.495: realm 7, scene 98, wild 392, D 33, R 26, F 39, H 30, site 53, city 42, village 65, ward 132, service 578 | src/v4/geography_data.js, Index geography.js:5-19; Probe Kopf |
| Gebiete mit Regionalprofil | 490 von 490 (scene + wild) | habitats.js:157-163; Probe-Nebenrechnung |
| Regionalarten | 126 Arten, 127 Paare aus Art und Fenster (glass jelly hat 8–11 und 12–14) | habitats.js:118-153 |
| Profile je Fenster | 1–1: 9 · 1–3: 123 · 4–7: 219 · 8–11: 201 · 12–14: 153 · 15–17: 118 · 18–21: 45 · 22–25: 12 | habitats.js:149 spans |
| Arten je Fenster | 1–1: 1 (husk slime) · 1–3: 17 · 4–7: 30 · 8–11: 30 · 12–14: 23 · 15–17: 15 · 18–21: 8 · 22–25: 3 | dito |
| Räumbare Dungeonwurzeln | 13: 10 regionale Designs (11 Ebenen) und 3 Lore-Dungeons (Mossback, Glimmerdeep, Old Crown) | regional_dungeons.js:25-61; content/lore.json dungeons |
| Atlas-D ohne Besetzung | 20 von 33 (z. B. The Molten Choir, Reed Palace, Otter Maze) | `dungeonAddress` gibt `{}` ohne Design zurück (regional_dungeons.js:62-64) |
| Engine-Gildenhallen | 6: Alderwatch, Glassmere, Ashbridge, Crownheart, Asterhall, Blackgate | domain.js:998-1031 (:1009), rules.json:550 `branch_kinds` |
| Straßen (nur UI) | 69 mit `stops` | src/ui/stage/world/plates/*.json |
| Beschreibungstexte | site 53/53, D 7/33, R 0/26, F 1/39, H 3/30 | Probe-Nebenrechnung über geography_data.js |

Abgleich mit .292 (research/SUM_R6_atlas.md): Das Atlasformat ist gleich geblieben. Neu in .295 sind die Regionalprofile mit `group` und `sign` (habitats.js:150-153) und die regionalen Dungeon-Designs (regional_dungeons.js). Aussagen aus SUM_R6 über „nur 3 Dungeons mit Ebenen“ sind überholt.

## 3 Ableitungstabelle je Auftragsfeld

Kategorien: modell_kreativ, engine_ableitbar, redundant, entfaellt, vereinfachen, bleibt.

| Feld | Datenquelle | Vorhandene Funktion | Lücke | Kategorie |
|---|---|---|---|---|
| Ort / Teilgebiet | Atlas `wild` und `scene` | `regionalProfiles(atlasId)` habitats.js:157-163; `populationsOf` population.js:47-52 liest Regionalprofile nur über `places[id].atlas` | Keine Funktion legt eine Atlaszeile beim Aushang an (L1). `huntGround` guild.js:1219-1255 erzeugt für neue Namen erfundene Orte **ohne** `atlas`. Das Umland hat kein `atlas`, also `populationsOf(umland)` = 0 (Probe). | engine_ableitbar (mit L1) |
| Hallenbezug | Atlaszeile der Stadt, `up` = eigenes Teilgebiet | `fixedAddress` geography.js:25-33 (Siedlungen aus Content per Name); `hallOfSettlement` domain.js:658-662 | Ringe R1 und R2 gibt es nur in der Probe | engine_ableitbar |
| Entfernung / Weg | UI-Platten (Straßen mit `stops`) | `escort()` projection.js:36-58, nur Anzeige | Keine Straßentabelle in src/v4, keine Reisezeiten (L3) | engine_ableitbar (Ring), Dauer: Lücke |
| Art | Population | `profile()` habitats.js:150-153 | – | engine_ableitbar; Modellfeld `habitat.species` redundant |
| Körperprofil | `pop.anchor` und content.anchors | `regionalProfiles`; `speciesAnchor` in habitatWhy guild.js:1315 | – | engine_ableitbar; `habitat.anchor` redundant |
| Levelspanne | `pop.levels` = spans[w] | habitats.js:149; Fensterprüfung guild.js:1312-1314 gegen monsters.json:1252-1259 | Niemals aus dem Artnamen ableiten: cleft wolf ist draußen 12–14, in Howling Cleft 1–9 (Probe) | engine_ableitbar; `min_level`/`max_level` redundant |
| Gruppengröße | `pop.group` = [1, max] | `huntGroupSize` quarry.js:108-113 (r², kleine Gruppen häufig); quarry.js:145 übernimmt pop.group | – | engine_ableitbar |
| Sinnvolle Anzahl | Gruppenmittel (Probe: G1–9 Ø3,56, G1–4 Ø1,93, G1–1 1) | `cullNumbers` guild.js:2018-2041 liefert nur Wortregel (1 oder 3–5) und Dungeon-Obergrenze | Es gibt keine Regel „Anzahl aus Gruppe“. Draußen gibt es keine Obergrenze, weil Populationen nicht abnehmen (04_POPULATIONEN.md:27) | engine_ableitbar (neue kleine Regel) |
| Spur / Hinweis | `pop.sign` (englischer Autorentext) | habitats.js:152; Erzählerblock context.js:1269; `quarryTrail` quarry.js:182-190 | – | engine_ableitbar (Text ist Autorentext) |
| Gefahrstufe | Atlas `risk` (low/guarded/dangerous/severe) | `riskWords`/`knownRisk` geography.js:59-67; `huntDangerText` guild.js:515-522 | Kein Level: Morning Fold ist „gering“, gale spirit 8–11 (07_JAGDGRUENDE.md:5) | engine_ableitbar (nur Wort) |
| Dungeonebene | Design bzw. lore.json; Rang je Ebene | `dungeonAddress` regional_dungeons.js:62-69; `spansFor` living.js:91-102; `establishEvents` living.js:196-231 | Regionale Wurzeln sind für die Gilde verdeckt (L2) | engine_ableitbar |
| Räumbarkeit im Zyklus | `run.floors[n].cleared`, Slots, Kompanien | `resolved` living.js:319; `partyEvents` living.js:1001-1050; `sealRefusal` living.js:847-859 (sperrt nur den Abstieg) | – | engine_ableitbar |
| Fremdräumung | Gutschrift `others` | `clearEvents` living.js:1053-1080 (:1075); `clearDone` living.js:1167-1178 | – | engine_ableitbar |
| Erneuerungstag | `cycle_start + reset_min`; Tage nach **Wurzel**rang (rules.json:740) | living.js:221-225; `cycleEvents` living.js:917-946; zurückgestellt living.js:280 | – | engine_ableitbar |
| Abschlussbedingung | Jagd: `q.hunt` + `count_rule killed`; Räumung: `q.clear` + `clear_credit` | guild.js:2193, 2222-2226; `huntWhyNot` guild.js:368-401; `huntAllocation` guild.js:428-465; `creditContracts` living.js:305-313 | – | engine_ableitbar; Modellfelder `objectives`, `proof`, `desired_end_state` redundant |
| Questlevel / qtype | Jagd: Fenster; Räumung: Boss-Untergrenze | `clearReference` living.js:1151-1157 überschreibt das Modell (guild.js:2205-2209); variabel: `dangerSpan` contract_terms.js:114-122, :208-226 | Für Jagden fehlt eine Referenzregel; die Engine prüft nur `level` im Fenster (guild.js:1312) | engine_ableitbar; Modellfelder redundant |
| XP | Questlevel, qtype | `questXp` progression.js:79-82 (rules.json:451) | – | engine_ableitbar |
| Lohn | rules.json:538/:545 Prosa; maschinenlesbar nur Rangband rules.json:559 | Audit außerhalb des Bands guild.js:2158 | Es gibt keine Tabelle nach Fenster (L4). E 15–17 (100–200) zahlt weniger als F 12–14 (350–600) | vereinfachen → engine_ableitbar |
| Dauer / Frist | `schedule` ist immer null (guild.js:2157); der Aushang fällt beim Tageswechsel (guild.js:2243-2246); eine Räumung gilt bis zur Erneuerung der Instanz | `postBoard`, `listingsGone` | Ohne Reisezeiten gibt es keine Wegdauer (L3) | engine_ableitbar (Ablauf), sonst bleibt null |
| Auftraggeber aus Anlaufstellen | Atlas `service` unter der Stadt (mit deutscher Beschreibung) und `site` im Ring | `atlasChildren` geography.js:5-17; Dienstwörter local_context.js:10-26 | Keine Auswahl nach Auftragsart | engine_ableitbar (Kandidaten), Person und Anlass modell_kreativ |
| Markierung im Atlas | `place.atlas` | panes.js:45 (`q.hunt.at \|\| q.clear.dungeon \|\| site`); exakte Bindung projection.js:101-102 | Erfundene Orte aus `huntGround` haben kein `atlas` → Markerersatz nötig | engine_ableitbar, sobald L1 gelöst ist |
| Geleitweg | UI-Platten | projection.js:36-58 („A → B via road“) | Kein Engine-Format, keine Zeiten (L3) | Lücke |

## 4 Probe je Halle (Auszug aus probe_welt.txt:294-301)

| Halle | Arten R0 / R≤1 / R≤2 | F/E R≤1 | Spanne R≤1 | Räumebenen in R≤2 oder an Straße | Anlaufstellen Stadt |
|---|---|---|---|---|---|
| Alderwatch | 2 / 5 / 15 | 5/0 | 1–14 | Old Crown 1F, 2E; Bellwater 1F (R0, Straße) | 17 |
| Glassmere | 2 / 4 / 20 | 4/0 | 4–14 | Glimmerdeep 1F (R2, Straße); Singing Seam 1F (R2) | 16 |
| Ashbridge | 2 / 4 / 21 | 4/0 | 1–7 | Mossback 1F, 2E; Scarp Hold 1F (R1, Straße); Howling Cleft 1F, 2E (R2, Straße) | 20 |
| Crownheart | 2 / 4 / 22 | 4/0 | 1–11 | Old Crown 1F, 2E; Bellwater 1F (R2) | 19 |
| Asterhall | 2 / 5 / 25 | 5/0 | 1–14 | Crayfish Vault 1E (R2) | 18 |
| Blackgate | 2 / 4 / 15 | 4/0 | 1–11 | Mossback 1F, 2E; Scarp Hold 1F (R2) | 17 |

- **E draußen:** Keine Halle hat in R≤1 eine E-Population. In R2 haben Glassmere 3, Ashbridge 2, Asterhall 2 und Blackgate 1 E-Art, alle 15–17. Alderwatch und Crownheart haben keine (probe_welt.txt:302-308) (z. B. Ashbridge: scree sentinel, ridge griffin; probe_welt.txt:118-120).
  - Höhere E-Fenster (18–25) gibt es im Atlas zwar (Abschnitt 2), aber nicht im R≤2 dieser Hallen.
  - Rang E ist also draußen dünn. Er stützt sich auf E-Ebenen (Mossback 2, Old Crown 2, Howling Cleft 2, Crayfish Vault 1).
- **Einstieg** (Fenster ≤ 3, mit `introAnchor` hp ≤ 35 und atk ≤ 10, guild.js:1261):
  - Alderwatch, Ashbridge und Crownheart haben in R0 river slime 1–3. Sein Körper slime hat HP 36 und fällt deshalb durch `introAnchor`.
  - Blackgate R0 hat grain imp 1–3 (goblin, HP 45).
  - Glassmere hat in R≤1 nichts unter L4. Asterhall R0 hat ebenfalls nichts.
  - Ein Fenster-≤3-Tier, das `introAnchor` erfüllt, gibt es nur in R2: slate crow (raptor HP 18, Glassmere und Asterhall), honey fox (Crownheart), indigo silk moth (Asterhall). Belege: probe_welt.txt:26-28, 75-77, 121-123, 174-176, 228-230, 269-271.
  - **Folge:** Die Regel INTRO_HABITAT (guild.js:1281, :1317-1318: L1, qty 1, minor, max_level 1 und `introAnchor`) lässt sich mit gebundenen Regionalpopulationen bei keiner Halle erfüllen. Die einzige [1,1]-Art ist husk slime, ebenfalls slime mit HP 36.
  - Heute weicht `introSubstitute` (guild.js:1907-1952) aus und erfindet eine L1-Art.

## 5 Durchgespielt

### 5.1 Thornfell, cleft wolf (Ashbridge R2 über den Hirtensteig, 1 Halt)

- Vorschlag des Nutzers: {Population, Anzahl, Auftraggeber, kreativer Inhalt, Belohnung}.
- **Engine aus den Daten:**
  - Population `dusk-02` cleft wolf: wolf, L12–14, Gruppe 1–9.
  - Spur: „a lone caller draws prey across side tracks“.
  - Gebiete: Thornfell-Landschaft, Gorse Crown (guarded), Tumbled Grey (dangerous), The Quiet Teeth (severe), Wolf Steam (severe). Belege: probe_welt.txt:118 und :315-320.
  - Referenzlevel, falls Untergrenze wie bei Räumungen: 12 → standard 1.800 XP (Probe XP-Tabelle).
  - Lohn nach Prosa 12–14: 350–600 Gold (rules.json:545).
  - Marker: dusk-02. Weg: Hirtensteig Ashbridge → Howling Cleft.
- **Gebucht:** `q.hunt = {at, area, species:'cleft wolf', anchor:'wolf', age:'adult', levels:[12,14]}` (guild.js:2193), `count_rule:'killed'` (guild.js:2222).
- **Gruppe und Zählung:**
  - Eine erfolgreiche Suche im exakten Jagdgebiet (quarry.js:57-58, mit lokalem Beleg :68) bringt eine neue Gruppe. Die Größe zieht `huntGroupSize`: 1 in 33,6 %, 9 in 5,5 %, im Mittel 3,56 (probe_welt.txt:322).
  - Jedes Mitglied ist eine eigene Entität `mon.cleft_wolf.hunt.<turn>[_k]` mit gemeinsamem `group` (quarry.js:143-164).
  - Jedes von ihm getötete Mitglied zählt 1, wenn `huntWhyNot` null liefert (guild.js:368-401). Bedingungen:
    - gleiche Familie;
    - Habitat liegt in `huntRegion` und ist kein Dungeon (guild.js:351-354);
    - erwachsen;
    - Level ≥ 12. Das ist immer erfüllt, weil das Level im Fenster bleibt, auch bei Variation (monsters.json:533-535).
    - Ende durch einen Engine-Kampf;
    - Anteil der Gruppe;
    - Ende nach der Annahme.
- **Überlebende:**
  - Bei qty 3 und einer Fünfergruppe leben nach 3 Kills noch 2. Die nächste Suche findet zuerst diese Lebenden wieder (quarry.js:132-141). Eine neue Gruppe entsteht erst, wenn kein Mitglied mehr lebt.
  - Geflohene zählen bei `killed` nicht (defeatTally guild.js:314), werden aber zuerst wiedergefunden.
  - Draußen gibt es keine Fremdjagd: Kompanien erzeugen nur in Dungeons Slots und keine Entitäten (living.js:1033). Tötungen durch andere zählen nie (guild.js:391-393).
  - Laufen zwei Jagdverträge zugleich, zählt jedes Ende nur für einen (`huntAllocation` guild.js:428-465).
- **Fallen:**
  1. Wölfe aus Howling Cleft (L1–9) zählen nie: Ein Dungeon gehört nicht zur Region (guild.js:354), und ihr Level liegt unter 12.
  2. **Elternkette nach Meldereihenfolge:** Wird Wolf Steam vor Thornfell gemeldet, ist sein Elternort das Reich (probe_welt.txt:321). Eine Jagd auf „Thornfell“ zählt dann keine Wölfe aus Wolf Steam, weil die Lineage fehlt (guild.js:354).
     - Bindung an das Teilgebiet, in dem gesucht wird, ist robust. Die Suche erfolgt ohnehin nur im exakten Gebiet.
  3. In Wolf Steam lebt zusätzlich scree sentinel E15–17 (G1). Die Engine kennt das, das Brett muss es nur als Gefahr nennen.

### 5.2 Plover Reach (dusk-04c, Gefahr „low“, Ashbridge R1)

- **Engine:** Elternort ist das Reich, `huntRegion` = Plover Reach (probe_welt.txt:323-324). Zwei Populationen:
  - husk slime L1–1, G1–3 (Ø1,61), Spur „grain bleached in narrow strips“: minor 115 XP / standard 150, Lohn-Prosa 30–80.
  - river boar L4–7, G1–4 (Ø1,93), Spur „roots in the white run-off below tanners“: L4 standard 600 XP, Lohn-Prosa 90–180.
  - river boar lebt auch in R0 Miller's Run und in der Landschaft Ashbridge March. Das Teilgebiet muss die Engine wählen, sonst ist der Ort mehrdeutig.
- **Auftraggeber-Kandidaten aus dem Atlas** (probe_welt.txt:141-143):
  - The Dry Scale „Ankauf von Jagdgut“.
  - Plover Farm [site:farm, Miller's Run] „Weiden & offene Scheune“.
  - Whitewheel [site:mill] „Walkmühle am Greywater“.
  - Lore-Druck „tannery stink and quarrels over river rights downstream“ (lore.json character).
  - Die Spur des Ebers passt zu den Gerbern. Das kommt nur aus dem Autorentext, die Engine kann es nicht prüfen.
- **Kreativ:** Wer (Gerber, Bäuerin, Müller), warum, Titel.
- **Einstieg:** husk slime ist die einzige [1,1]-Art. Mit `qty 1, minor, L1` scheitert sie an `introAnchor` (slime HP 36 > 35). Dadurch springt `introSubstitute` ein. Entscheidung offen (Abschnitt 9).

### 5.3 Räumung einer neuen F-Ebene: Scarp Hold Ebene 1 (Ashbridge R1, Alter Steinbruchpfad, 2 Halte)

- **Engine bei der Meldung** (probe_welt.txt:334-339):
  - `dungeon.real`, verdeckt `[theme, rank, level:1]`, `guild: []`.
  - `establishEvents`: Reset 3 Tage (Wurzelrang F, rules.json:740), Kapazität 8 (rules.json:739).
  - Kompanien: Low Road Brothers (4), Kettle's Company (3).
  - Spannen minion 1–5, guard 4–8, boss 5–9. `clearReference` = 5 standard → 750 XP (living.js:1151-1157).
  - Zyklus 1 mit drei Slots:
    - minion: scarp goblin L4 und 2 shale quill beetles L3/L2;
    - minion: goblin echo caller L1 und scarp goblin L2;
    - boss „the Throat of the Scarp“: echo caller L8 und scarp goblin L3.
- **Gebucht** (wenn die Gilde die Ebene sehen dürfte): `q.clear = {dungeon:'loc.scarp_hold', floor:1}` (guild.js:2199-2201). Level und qtype setzt die Referenz (guild.js:2205-2209), keine Anzahl (guild.js:2020).
- **Zählung über Instanz und Mitglieder:**
  - Jedes Formationsmitglied ist eine eigene Entität (`slotEntityEvents` living.js:574-590). Nur das erste Mitglied einer guard- oder boss-Formation trägt die Rolle (living.js:579-584). Der Goblin L3 des Bosses zählt für Kopfquoten als minion (living.js:1111-1112).
  - Ein Slot ist gelöst, wenn **alle** seine Entitäten tot, geflohen oder ergeben sind (`DONE` living.js:317) oder wenn eine Kompanie ihn genommen hat (living.js:319).
    - **Flucht zählt hier als gelöst**, anders als bei der Jagd mit `killed`.
  - Die Ebene ist geräumt, wenn alle Slots gelöst sind. Gutschrift `pc`, wenn seine Seite mindestens die Hälfte der Slots (hier ≥ 2 von 3) **oder** den Kopfslot gelöst hat (living.js:1072-1075).
  - Nur die erste gültige Räumung je Instanz `l1c1` zählt (living.js:264-271). Danach steht `q.clear_credit` (living.js:305-313).
- **Fremdräumung:**
  - Kompanien nehmen Slots nur, wenn er nicht auf der Ebene steht (living.js:1030). Sie nehmen in Reihenfolge, Kopf zuletzt (`nextWaiting`, living.js:1031-1032).
  - Lösen die Kompanien beide minion-Slots und er den Boss → Gutschrift `pc` über den Kopf.
  - Lösen sie alle drei → `others`. Der Vertrag bleibt aktiv, `clearDone` meldet „cleared by another company; … once the level renews“ (living.js:1167-1178).
  - Die Erneuerung kommt ab Minute 4.860 (Tag 3) (probe_welt.txt:339). Steht er auf der Ebene, wird sie zurückgestellt (living.js:924-926, :280). Überlebende der alten Instanz werden `expired` (living.js:953-967).
- **Hindernis heute:** `guild: []` (regional_dungeons.js:68). `nearDungeons(..., {guild:true})` (guild.js:1713, dungeon.js:85-88) liefert die Ebene nicht, also bietet das Brett heute keine Räumung von Scarp Hold, Howling Cleft oder Crayfish Vault an.
- **E-Gegenstücke:**
  - Howling Cleft Ebene 2 E: Referenz 20 → 3.000 XP, Reset **3** Tage, weil der Wurzelrang F ist. Zyklus 1: 2 steam lynx L18/19, Boss „Copper Sleeper“ spring bear L24 (probe_welt.txt:330-333).
  - Crayfish Vault Ebene 1 E: Reset 4 Tage, Erneuerung ab Minute 6.300 (probe_welt.txt:340-345).
- **Old Crown:** Ebene 1 ist räumbar. `sealed` sperrt nur den Abstieg auf Ebene 2, bis der Wächter fällt (living.js:847-859), auch für Kompanien (living.js:1027).

## 6 Lücken je Auftragsart

| Art | Was existiert | Was fehlt | Nur Autorentext |
|---|---|---|---|
| Kopfgeld (benanntes Einzelwesen) | Benannte Dungeonköpfe (Split Ear, Copper Sleeper, Throat of the Scarp, Pearl Diver; Lore: Palisade Chief, Moss Shaman); Zählung über `cullKind`/`namesBoss` (guild.js:1999-2004). Menschen über Rollenwörter (`peopleNamed`, guild.js:334-336) | Kein von der Engine gesetztes Einzelwesen im Freien. Keine Kreatur- oder Personenanker vor D1b (anchors.js:12-13). `individual_rank` ist nur ein Erzählpfad (world.js:1159-1160, :1402-1410). Ansatz: ein reserviertes Mitglied einer Population über den Wiederfindungspfad (quarry.js:132-141) | Namen der Köpfe in den Designs |
| Bergung | Block RECOVER, Objektanker (contract_terms.js:29, :31) | Pausiert für neue Bretter (rules.json:559, N9-04). Keine Ableitung „was liegt dort“ | Beschreibungen von site (53, z. B. ruin 3, wreck 2, cave 3, shrine 4); R ohne Text |
| Geleit / Rettung | REACH für das Ziel (contract_terms.js:29); Begleiter per Wortabgleich (catalog.js:465-494); Anzeige „A → B via road“ (projection.js:36-58) | Keine Personenanker, keine Straßentabelle in src/v4, keine Reisezeiten, kein Zustand „Schutzbefohlener lebt“ | Straßennamen und Halte in den UI-Platten; „half a day's walk“ in lore.json |
| Wache | – | DEFEND fehlt in BLOCKS (contract_terms.js:29), keine Auswertung; `schedule` ist immer null (guild.js:2157); kein Zeitfenster | Lore-Druck („goblin raids on the quarry track“) |

**Übergreifend:**
- L1: Eine Atlaszeile wird beim Aushang nicht materialisiert. Der Code dafür steht nur inline in world.js:237-260 und :312.
- Elternkette hängt von der Meldereihenfolge ab (Probe).
- L2: Regionale Dungeons sind für die Gilde verdeckt.
- L3: Keine Straßen und keine Zeiten in src/v4.
- L4: Lohn steht nur als Prosa.
- Das Umland hat kein `atlas`, also gibt es dort keine Regionalpopulation.

**Nur Autorentext (kein maschinenlesbares Feld):**
- Lohnbänder (rules.json:538, :545).
- Spuren (habitats.js, englisch).
- Beschreibungen von Anlaufstellen und Schauplätzen (deutsch).
- Lore-Charakter: Institutionen, Druck, Haltung. Gibt es nur für 8 Content-Orte (lore.json).
- Wegtexte der Lore-Dungeons.
- Manifest-Texte der Designs (regional_dungeons.js:10-14).

## 7 Was entfällt oder sich vereinfacht

**Produkt:**
- `habitat` im Listingschema (guild.js:1144), `habitatWhy` mit Konfliktmeldungen (guild.js:1291-1335) und `huntGround` mit dem Pfad für erfundene Orte (guild.js:1219-1255): entfallen für Brettjagden, wenn die Engine Population und Gebiet vorgibt.
- INTRO_HABITAT und `introSubstitute`/`introHunt` (guild.js:1281, :1317-1318, :1907-1953): entfallen. Ersatz ist die niedrigste Population in R≤1 als Einstieg, ohne `introAnchor`, oder eine gelockerte Schwelle.
- `boardQuotaError` (guild.js:1826-1838): entfällt, weil die Engine die Plätze füllt.
- `cullNumbers` mit Wortregel (guild.js:2018-2041) für Außenjagden: entfällt. Ersatz ist die Anzahl aus der Gruppe.
- Audit zu Level und Lohn (guild.js:2158, :2205-2209): redundant, wenn das Modell weder Level noch Lohn sendet.
- Überschreiben von task und end_state (guild.js:2225-2226): bleibt als Engine-Text, das Modellfeld dafür ist redundant.

**Entwurf** (bericht/, proto/, nur gelesen):
- bericht/04_GILDENBRETT.md:40-49, Gefahrgrad→Fenster und E-Vorschlag: entfällt. Fenster und E-Arten kommen aus den Populationen, und der Gefahrgrad ist kein Level.
- bericht/04_GILDENBRETT.md:26, Spreizregel: entfällt, die Varianz liegt in R≤2.
- bericht/04_GILDENBRETT.md:18, Einstiegsrahmen L1–4 mit HP ≤ 45: vereinfachen zur Einstiegspopulation.
- bericht/04_GILDENBRETT.md:61 und proto/brett/planer.mjs:88-89, 350-354, „Old Crown versiegelt, nie ausgeschrieben“: falsch. Ebene 1 ist räumbar.
- bericht/04_GILDENBRETT.md:64, „nur drei Dungeons haben Engine-Ebenen“: überholt. Es sind 13 Wurzeln, in R≤2 hat jede Halle mindestens eine räumbare Ebene, sobald L2 gelöst ist.
- bericht/04_GILDENBRETT.md:96, „12 Hallen“: Das Produkt hat 6 Engine-Hallen.
- proto/data/welt.json: redundant zu Atlas, habitats.js und regional_dungeons.js.
- Markerregeln im Entwurf: entfallen, wenn der Ort ein `atlas` hat (projection.js:101-102).

## 8 Minimaler Vertrag (Vorschlag, keine Schemaentscheidung)

**Engine-Slot** (deterministisch aus Saat, Tag und Halle, vor dem Modellaufruf):
- ERLEGEN: {pop: popKey auf Atlas-Teilgebiet, qty aus Gruppe, level = Fensteruntergrenze, qtype standard, xp, lohn aus Tabelle, gefahrwort, spur, weg/ring, ablauf: Tageswechsel, kandidaten: 3–5 Anlaufstellen}
- RÄUMEN: {dungeon, ebene, instanz, referenz, xp, lohn, erneuerungstag, kompanien, kandidaten}

**Modell** je Slot: {slot, title, client (Person und eine der angebotenen Anlaufstellen), anlass (1–2 Sätze)}.
- Ungültige Kandidatin → die Engine nimmt die erste. Es gibt keinen Reparaturaufruf, und keine Mechanik hängt am Text.
- Fehlerquellen heute mit Reparaturbedarf und was davon bleibt:
  - Fensterfehler, Ankerkonflikt, Populationskonflikt, Einstiegsregel, Quoten: entfallen.
  - Mehrdeutiger Ort und Altersstufe: entfallen, weil die Engine sie setzt.

## 9 Offen

1. Veröffentlicht die Gilde eine regionale Dungeonebene beim Aushang (`guild`-Eintrag setzen), oder erst nach einer Kartenmeldung?
2. Lohntabelle nach Fenster maschinenlesbar machen. Soll E 15–17 wirklich unter F 12–14 liegen?
3. Einstiegsjagd: niedrigste Population in R≤1 (river slime, grain imp), `introAnchor`-Schwelle auf 36 bzw. 45, oder R2-Tiere (slate crow)? Glassmere und Asterhall haben in R0 kein Fenster ≤ 3.
4. Geteilte Funktion „Atlaszeile materialisieren“ aus world.js:237-260 herauslösen, mit vollständiger Elternkette (Landschaft vor Teilgebiet).
5. Jagdreferenzlevel: Fensteruntergrenze (analog `clearReference`) oder Mitte?
6. Anzahlregel: z. B. `max(1, round(Ø Gruppe))` → cleft wolf 4, river boar 2, husk slime 2, Einzelgänger 1.
7. Kopfgeld, Geleit und Wache brauchen eigene Bausteine (Anker, Straßen mit Zeiten, DEFEND). Bis dahin nur ERLEGEN und RÄUMEN als Engine-Plätze?
8. grain imp und hedge kobold (Körper goblin): Sind sie Tiere einer Population oder Personen für `peopleNamed`?
