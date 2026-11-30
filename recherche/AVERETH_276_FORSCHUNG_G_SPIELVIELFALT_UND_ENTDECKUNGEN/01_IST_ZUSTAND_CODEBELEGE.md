# Forschung G · Beleg 01 – Verifizierter Ist-Zustand .276 (mit Blick auf .277)

[Hauptbericht](../AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Belegordner](README.md)

Gelesen am festen Produkt .276 `d2a4ba58` (Pfade relativ zu `avereth-engine/`), ergänzend .277 (Produkt `cd5a9536`, Branchkopf `27bd6846`, technisch abgenommen, GPT-Diffreview ausstehend). Zeilennummern .276, sofern nicht anders vermerkt. **[C]** = Code gelesen, **[P]** = mit Prototyp ausgeführt (G04–G06 rufen die Funktionen auf), **[Z]** = Zensus der Originale (G01).

## 1. Was die Welt heute an „Besonderem“ hat

| Baustein | Stand | Beleg |
|---|---|---|
| **Weltinhalt** | 8 benannte Siedlungen (3 Startstädte, 3 Hauptstädte, 2 Monstersitze), 3 Inhalts-Dungeons (Mossback Warrens F–E, Glimmerdeep Grotto F, Old Crown Catacombs F–E), 19 Körperpläne (`anchors`). Alles Weitere entsteht erst im Spiel. | `content/lore.json`, `content/monsters.json` [C] |
| **Neue Dungeons im Spiel** | Technisch möglich: Extractor-Delta `dungeon` (how seen/guild/hidden/rumor) klassifiziert einen echten Dungeon; `establishEvents` erzeugt dann aus dem Thema Ebenen, Slots, Guardian/Boss, Gesellschaften. | `src/v4/dungeon.js:110` `classified`, `src/v4/world.js:3216`, `src/v4/living.js:166` [C/P] |
| …natürlich genutzt | **Nie**: in 17 persönlichen Läufen nur die drei Inhalts-Dungeons. | G01 [Z] |
| **Dungeonzyklus** | Reset je Rang (F 3 Tage, E 4 Tage); neue Ziehung von Art/Anzahl/Stufe je Slot, Ressourcen aufgefüllt, Liegengebliebenes verfällt. Keine Zyklusvarianten. | `living.js:136` `floorRun`, `:635` `cycleEvents`, `:665` `decayEvents` [C] |
| …natürlich erlebt | **Kein einziger Reset** im persönlichen Korpus (kein `dungeon.reset`); Läufe ≤ 1,23 Spieltage. | G01 [Z] |
| **Ressourcen im Dungeon** | Nur Glimmerdeep: eine Kristallader (3 × 4 cp je Zyklus), gesammelt per `gatherEvents`. | `lore.json` (glimmerdeep `resources`), `living.js:834` [C] |
| **Fremde Gesellschaften** | Je Dungeon 2 benannte Gesellschaften mit Anführer, Größe, Reichweite; besuchen, räumen, nehmen Slots. Außerhalb von Dungeons keine wiederkehrenden Abenteurer. | `living.js:120` `partiesFor`, `rules.json living.party_names` [C]; WELT-16 |
| **Return Stone** | Guardian 25 %, Boss 60 % je Sieg; bringt zum Tor. | `loot.js:138–145`, `living.js:855` [C] |
| **Bossloot V1** | Elite 25 %, Guardian erst 100 %/wdh. 35 %, Boss erst 100 %/wdh. 60 %; Ausrüstung fine–exceptional, Tränke, Material, selten Skill Stone (Guardian 1–2 %, Boss 3–6 %); Trophäe beim ersten eigenen Endboss. | `special_rewards.js:42–92`, `monsters.json loot.special` [C/P] |
| …natürlich erlebt | 3 Guardian-Erstsiege, 1 Boss-Erstsieg; 1 Skill Stone, 2 superior Waffen, 2 Trophäen. Keine Waffe angelegt, Stone sollte verkauft werden. | G01, Beleg 02 [Z] |
| **Elite/Boss außerhalb** | Regeltext erlaubt Elite/Boss nur ausdrücklich etabliert („DESIGNATION LOCK“). `creature.new stronger` gibt individuelle Variation. | `monsters.json elite_boss_text`, `deltas.json` delta-0.15 [C] |
| …natürlich erlebt | 0 Elite, 0 Boss außerhalb von Dungeons; 2 von 42 Kreaturen mit Variation. | G01 [Z] |
| **Populationen** | Ort trägt `population {species, anchor}`; Kreaturen gehören zu genau einer oder sind „independent“. Kein Konzept „außergewöhnliches Individuum einer Population“. | `src/v4/population.js:13–58` [C] |

## 2. Funde und Erkundung

| Baustein | Stand | Beleg |
|---|---|---|
| **Kampfbeute** | Automatisch, deterministisch je Kampf und Gegner: Körpermaterial (nur mit anatomischem Beleg), bei Humanoiden Münzen und Waffe, bei Menschen Ausrüstung/Inventar/Börse. | `loot.js:50–190` [C] |
| **Ortsmerkmale** | `feature` = Hindernis oder Gefahr (auch verborgen), Prüfwurf PER/…; Suche findet verborgene Merkmale und Wege. | `features.js:1–40`, `:254` `searchFinds` [C] |
| **Lager** | Campausstattung L1 (.204): Umschauen in einem etablierten Lager zeigt Bodenfunde; Suche nach Verborgenem gesondert. | `camp.js:23` `campInspection` [C]; WELT-07 |
| **Funde außerhalb von Kampf** | Nur was die Erzählung als Objekt etabliert (`object.new`), Lagerinhalt, Dungeonressource. Kein Fundvorrat, keine verborgenen Schätze als Weltbestand. | G01: 32 erzählte Objekte (meist Alltagsdinge) [Z] |
| **Bekannte Orte (.277 K3)** | Jeder Ort des Weltbestands ist `unknown`, bis `place.reported` (Erzählung), Board oder Ankunft ihn bekannt macht. `#go` und „Wege & Ziele“ zeigen nur Bekanntes. | `.277 src/v4/known.js:12, 29–43, 68–90`, `domain.js:645–671` `seedPlaces` [C] |
| **Anker (Fachplan D, nicht umgesetzt)** | Drei Schichten Weltbestand/Spielerwissen/Begegnung; Ankerorte als HIDDEN-Zeile für Erzähler nur im Elterngebiet; Objektanker per Suchwurf bindbar. | [Fachplan D §6](../AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#6-weltbestand-spielerwissen-und-tatsächliche-begegnung) |

## 3. Händler, Lehrer, Lernquellen

| Baustein | Stand | Beleg |
|---|---|---|
| **Gewerbe** | Neun Gewerbefunktionen nach Siedlungsgröße (Teileankauf und Apotheke ab Stadt, Arkanbedarf nur Großstadt). Keine benannten Läden im Inhalt, keine reisenden Händler, kein Kalender. | `rules.json settlements.trades`, `settlement.js:1–20` [C] |
| **Ausrüstungsmarkt** | Basen × Qualität (crude–exceptional); Preise F fine 140, superior 260, exceptional 480 cp; „Names, material and price grant no stats“; E-Ware nur bei Spezialisten. | `gear.json instances`, `items.js:163–190` [C] |
| **Lehrer** | Jede anwesende Person mit belegter Disziplin (Bogen/Vorlage/Skills der Tags) und Lehrzusage (gekaufte Ausbildung oder Fakt „teaches“). E-Technik nur mit E-Technik des Lehrers. Kein Konzept „Meister“, keine besondere Lehrquelle, keine Bedingungen außer Geld/Zusage. | `growth.js:101–200` (`teacherTags`, `trainingOfferWhy`, `teacherNow`) [C] |
| **Stones/Manuale** | Quelle nur mit Wortart + `teaches`; Richtwerte Stone 400/800 cp (F/E), Manual 120/240 cp; Passive Stone nur durch Engine (Legendary-Schatz). | `rules.json growth.sources`, `items.js` [C] |
| …natürlich erlebt | Kein gebuchter Unterricht, 1 neu definierter Skill, keine Evolution im Korpus. | G01 [Z] |

## 4. Ausrüstung, Unikate, Effekte

| Baustein | Stand | Beleg |
|---|---|---|
| **Qualität** | fünf Stufen mit Faktor 0,75–1,85; „enchanted, runed, rare, legendary, ancient“ sind nur Wörter der Stufe exceptional. Keine Eigenschaft außer ATK/MATK/DEF/MDEF. | `gear.json instances.quality`, `items.js:80` `qualityOf` [C/P] |
| **Gemeinsames Effektvokabular** | `core_stat_bonus`, `stat_bonus`, `max_bonus`, `cost_reduction`, `resist`; Bedingungen `hp_at_most_pct`, `foe_engaged`; von Passiven und Klassenmerkmal gemeinsam genutzt (`effectErrors`), Gesamtgrenzen in `passiveTotals` über `effectSources` (Passive + Klassenmerkmal). | `passives.js:81, 161, 170` [C/P G06] |
| **Taten** | `career.feats`: giant, odds, survival, development; `classQuality` liest nur Feats. Fachplan D plant `career.deeds` getrennt. | `feats.js:6, 27, 99` [C] |

## 5. Zufall, Determinismus und Revision

- Alle Weltziehungen sind Hashes aus Seed und Anlass (`util.js:59` `hash32`, FNV-1a), gespeichert in Events; Swipe/Reload würfeln nicht neu [C].
- **Methodischer Befund für spätere Umsetzung [P G-Lib]:** Liest man aus `hash32` die hohen Bits (`/ 2^32`) und unterscheiden sich Schlüssel nur am Ende („…|17“), korrelieren benachbarte Werte stark (mittlerer Abstand 0,04 statt 0,33). PULSE liest per Modulo (`pulse.js:68` `% 10000`), Bossloot liest hohe Bits, aber mit festem Suffix hinter der variablen Stelle – beide unproblematisch. Neue seltene Ziehungen (1–5 %) sollten dieselbe Lesart einhalten; ein Regressionstest auf Gleichverteilung wäre billig.
- Dungeonzyklen werden im `dungeon.reset`-Event mit allen gezogenen Slots gespeichert (`living.js:647`): eine natürliche, revisionssichere Stelle für Zyklusmerkmale [C].

## 6. Was .277 für G ändert

- **K3 organisches Ortswissen (WELT-23, ENT-69)** ist die wichtigste Grundlage für Entdeckung: „unbekannt → gemeldet → besucht“ existiert jetzt als Enginezustand. Verborgene Orte sind dadurch keine Spoiler mehr, sobald sie im Weltbestand liegen.
- K4 (First Strike abgeschafft, Gruppe über Bänder) betrifft die Kampferöffnung; G übernimmt das ohne eigene Folgerung.
- Keine .277-Änderung an Beute, Bossloot, Händlern, Lernen oder Dungeonzyklen [C, Diffstat d2a4ba58..27bd6846].
