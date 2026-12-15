# R6 – Inventory of the current world/atlas data usable by quests (A0 .292, commit 2d6d393d)

Scope: what the world *is* today (docs: Welterweiterung Phase 1–3C, Atlas) versus what the *engine* knows (src/v4, content/),
and how the atlas UI (src/ui/stage/world/*, atlas-model.js) joins the two, especially quest markers ("Auftragsziel",
"Abgabe") and escort routes ("Eskortenrouten"). All numbers were extracted with read-only node one-liners from the product
plates (`src/ui/stage/world/plates/*.json`), the 3C research data (`recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/gebiete/*.json`)
and `content/*.json`.

Legend: **[IMPL]** implemented in A0 code · **[UI-ONLY]** exists only as drawing/plate data in the UI, the engine never reads
it · **[RESEARCH]** only in research data/docs (not in product) · **[DECIDED]** user decision (ENT-xxx) · **[PLANNED]** doc plan,
not built · **[CONTRA]** contradiction / gap.

Paths: product = `<A0-Checkout>` (below abbreviated `A0/`), docs =
`<Doku-Repo>` (abbreviated `DOC/`).

---

## 0. The one-paragraph answer

The atlas (build .292, ENT-488) ships a large, hand-authored, campaign-independent world as **UI plate data only**:
7 Level-2 sheets (5 realms + 2 independent margins), 98 landscapes, 392 sub-areas, 107 settlements (42 cities, 65 villages),
132 wards, 578 prepared addresses ("Anlaufstellen"), 33 dungeon targets, 26 ruins, 39 named forests, 30 named
"Jagdgebiete" (field names), 53 local discovery sites and 69 named roads with stop lists. **The engine (`src/v4`) never
imports any of it.** The engine's world is still the old `content/lore.json` stock: 5 realms, 8 settlements, 8 generic
"`<town>` countryside" regions, 6 Guild halls, 3 living dungeons (Mossback Warrens, Glimmerdeep Grotto, Old Crown Catacombs)
plus whatever the narrator/board creates at runtime. The atlas connects the two **read-only and by name**
(`src/ui/stage/world/projection.js`): an engine place is drawn at a precise spot only if its saved name uniquely equals an
atlas item of the right type under the right parent; otherwise it appears "Ohne genaue Lage" at the sheet margin. Quest
markers come only from active PC contracts (`q.hunt.at`, `q.clear.dungeon`, v2 site anchor, turn-in hall); escort lines
need an explicitly written "A → B via `<named road>`" itinerary that no producer currently writes. Danger grades
(1–4), fauna and "fantastic families" per sub-area exist only in 3C research data, not in product plates, and are not the
engine's danger model.

---

## 1. Sources read

| Source | What it contributes |
|---|---|
| `DOC/recherche/AVERETH_ATLAS/UEBERNAHME.md` | Product integration .292 (ENT-488): 107 town plans, 98 landscapes, 392 sub-areas, 132 wards, 578 addresses "sind der grafische Bestand. Die Bühne registriert dadurch keine neuen Reiseziele oder Handelsangebote." Gold = known targets of accepted own contracts, turquoise = Alaric; escort line rule. Tests: core 4,222/4,222, UI 464/464, ST campaign 78/78, stage 51/51, atlas 28/28; release profile **red** (5,120/5,121; 37 open replay deviations about objects/trade offers, unrelated to atlas). |
| `.../AVERETH_ATLAS/README.md`, `WERKSTATT.md` | Kartentisch probe paths, 737 map views from 123 drawings, the five sample states, the recommendations "Spätere Anbindung" §1–5, the escort/hunt marker semantics, "Autorenblick" with "übliche Gefahr". |
| `.../AVERETH_ATLAS/abnahme/*.json` | Check lists only (result.json: `guild, hunt, journal, dungeonTarget, organic, alderwatch, noGeneration…` all true; timings first open 521 ms). No world data. |
| `.../AVERETH_WELTERWEITERUNG_PHASE_1/README.md, 01_WELTGRUNDLAGEN.md, 02_KONTINENT.md, 03_ATLAS.md` | Continent, ENT-478/479/480, GPT-WELT-01..03, realm character table, three separate questions (what lies where / what holds in this campaign / what Alaric knows). |
| `.../PHASE_2/README.md, 01_GRUNDLAGEN.md, blaetter/*.md, quelle/*.txt` | 7 Level-2 sheets, counts, ENT-482/483, per-realm profiles with "Spielräume F–E / D–C / B–A / S" and "Expeditionen und Ungeheuer" (quest seed material). |
| `.../PHASE_3/README.md, 02_MARK.md` | Ashbridge + Ashbridge March study (16 local places, "Low Choir" organic dungeon example). |
| `.../PHASE_3B/README.md, 06_INDEX.md` | Preparation depth: 8 detailed, 5 medium, 94 slim settlements; 8 of 98 landscapes with own exploration sheet. |
| `.../PHASE_3C/README.md, 01_ENTWURF.md, gebiete/*.json, orte/*.md, orte.json` | 392 sub-areas with habitat, size, danger 1–4, two animals, one fantastic family; 578 address book; "Später beobachten" (no cap on organic growth). |
| `DOC/ideenregister/REGISTER.md` ENT-69, 195, 213, 289, 409, 410, 478–488, WELT-33 | Decisions (quoted below). |
| `.../AVERETH_FACHPLAN_I_.../07_DUNGEONS_I-P7.md` | Planned (not built) specs for Howling Cleft, Scarp Hold, Bellwater Crypt, Singing Seam. |
| Code: `A0/src/ui/stage/world/projection.js`, `view.js`, `atlas-model.js`, `atlas-layout.js`, `atlas.js`; `A0/src/v4/domain.js`, `place_book.js`, `place_refs.js`, `world.js`, `known.js`, `known_routes.js`, `settlement.js`, `population.js`, `dungeon.js`, `living.js`, `guild.js`, `contract_terms.js`; `A0/content/lore.json`, `rules.json`, `monsters.json`; `A0/tests/ui/stage_world.test.js` | Engine/UI behaviour. |

---

## 2. (a) The five realms and two independent margins

Atlas ids from `A0/src/ui/stage/world/plates/world.json` (8 entries: `world` + 7 sheets with outline `d`, `box`, label
point `p`, named `waters`, motto `sub`, colour, engine realm id `realm`).

| Sheet id | Name · motto | Engine realm id | Capital / seat (engine kind) | Character (lore.json `realm.*` + Phase 1/2) | Public S-ranks |
|---|---|---|---|---|---|
| `vale` | **Valedorn Crown** · "Die beiden Fluten" | `realm.valedorn_crown` | **Crownheart** (capital) at the Alder/Crownwash confluence (GPT-WELT-02 moved it to (957,630)) | Strongest human kingdom; court, temples & healer orders (soul-return specialists), river trade, nobility, one of the largest Guild HQs. Landlocked, no control of the Crownwash mouth (ENT-479); shares the high border with the Dominion. Two spring floods (brown Alder flood, later bright Rimewall melt) are the signature. Political spaces: Häuser der Höhen 5, Kronvogtei 4, Tempelgüter 3, Stromstädte 3. | 3 |
| `cael` | **Caelreth** · "Die spiegelnden Ufer" | `realm.caelreth` | **Asterhall** (capital) on the Mereflow | Magic research/academies, archives, Skill-Stone exchange, old mage houses, lens/crystal cutting at Glassmere; cautious scholarly/commercial relations with the Court. Political spaces: Quellgemeinden 5, Waldverträge 4, Rat der Siegel 4, Akademiebesitz 2. | 2 |
| `dusk` | **Duskreach** · "Die trockenen Rücken" | `realm.duskreach` | **Blackgate** (engine: capital; atlas art "Herrschaftssitz") | Hard frontier: monster hunting, hides & bone glue, mercenaries, garrisons, contract court; no known S-rank, depends on Valedorn; faces the Dominion in the east. Moors with "Gastrecht", hunters' lodges paying widows' shares. Political spaces: Ostforts 4, Gastrecht der Moore 4, Bund der Jagdhäuser 3, Mark der Brücken 2. | 0 |
| `ash` | **Ashen Scale Dominion** · "Die Länder des Quelleneids" | `realm.ashen_scale_dominion` | **Cinder Throne** (engine kind `seat`, in an extinct open caldera) | Strongest monster realm; draconic/scaled bloodlines, kobold communities, personal oaths over water ("Quelleneid"), basalt halls with heat zones for different bodies, guest-host protection in markets, glass valleys lending against the next firing. Political spaces: Schwefeleide 4, Marktfrieden 4, Glastäler 4, Alter Ring 3. | 3 |
| `fang` | **Verdant Fang Court** · "Das Gedächtnis der Bäume" | `realm.verdant_fang_court` | **Thornheart** (engine kind `seat`; meeting place on the Mossbraid high ground) | Loose ancient polity of beast lineages, transformed predators, forest spirits; status negotiated via territory, lineage, favours, challenges, pacts; dusk pacts protect game paths; bodies of very different size meet without one hall. Political spaces: Quellhüter 4, Klippenlinien 4, Dämmerpakte 4, Hain der Stimmen 2. | 2 |
| `nord` | **Rimewall Wilds** · "Die wandernde Schneegrenze" | `margin.north` (**no engine realm**) | none; market towns Sounding, Wick Sound | Independent thin highland & fjord coast, summer pastures, no state (ENT-479: not a country). Political spaces: Fjordnachbarn 4, Sommerweiden 3, Eisfreie Buchten 3, "Ohne Dauervertretung" 3. | – |
| `sued` | **Saltgrass Downs** · "Die Mündungen ohne Krone" | `margin.south` (**no engine realm**) | none; Highfair, Measure End, Fleeceport, Letterhaven, Grasswake | Independent, politically small-scale delta & downs: dike communities, free granaries, salt gardens, herding cooperatives; sea trade of wool/salt. Political spaces: Salzgärten 4, Weidegenossen 3, Freie Speicher 3, Deichgemeinschaften 3. | – |

Sizes (Phase 1, 02_KONTINENT): continent ≈1,940 × 1,340 km, ≈1.60 M km²; Valedorn 346k km² (21.6%), Dominion 328k, Caelreth 246k,
Duskreach 198k, Court 196k, North 149k, South 136k. GPT-WELT-03: km are design-only, no travel times derived.

Lore realm one-liners in engine: `A0/content/lore.json` entries `realm.valedorn_crown` … `realm.verdant_fang_court` (texts quoted
above), `lore.geopolitics` ("Additional states may exist; borders, minor lordships, free towns, noble holdings and most history
stay open until needed.") – **[CONTRA]** with ENT-479 ("Es bleibt bei fünf Großmächten. Nord- und Südrand sind unabhängig und
bilden keine weiteren Länder") only in tone; the engine content has no margin regions at all. `lore.json` `_source` still says
"Lore v0.8, revised with Lorebook v0.14"; the shipped lorebook is v0.15 (75 entries, realms #42–46, subcultures #50–59,
species #65–72, legends #73–74).

### Cultural motifs useful for quest flavour (Phase 2 profiles, "Warum hierher reisen?")
- Valedorn: chalk-figure re-enactment of a cavalry retreat at Chalkhill (Barrow Downs), lost field altar; mills/orchards/cider;
  ferrymen pay for early flood warnings.
- Caelreth: right of the first person who recognises himself in an unfinished mirror to object at its acceptance; failed prisms
  as teaching pieces; academy licensing of witnesses.
- Duskreach: dry leather tallies of flood-helpers; touching the blackened bridge beam; widows' shares in winter wood.
- Dominion: second unglazed bowl at inn doors for the next traveller without supplies (Second Bowl); kobold master in a basalt
  hall; long-lived protectors' oaths over generations.
- Court: guests get both hands free at dusk, host holds the cup; gestures bind as long as the light-line could see it.
- Rimewall: children learn the other shore's house names first; a house answers from the last verse of a children's song.
- Saltgrass: wool bought with a song-line; good singers are the best witnesses.

---

## 3. (b) The 33 prepared dungeon targets

Extracted from the product plates (`t: "D"`, parent = sub-area `wild`) joined with 3C research sub-area data
(`gebiete/<realm>.json` → `teile[].zeichen`). **No floors or level ranges exist for 30 of 33** – the atlas item is only
`{id, n, t:"D", up, sub, p}`. The rank hint column quotes where a Phase-2 profile places a play idea ("Spielräume") at that
dungeon – this is *not* a dungeon rank decision.

| # | Realm | Dungeon (atlas id) | Landscape (political space, biome) → sub-area | Sub-area habitat · 3C danger · fantastic family | In engine? | Rank/level info found |
|---|---|---|---|---|---|---|
| 1 | vale | **Old Crown Catacombs** (`vale.old-crown-catacombs`, "Unter der alten Kapelle") | Alder Vale (Tempelgüter, wood) → Bell Vale | Flussauen · 2 erhöht · Flussschleime | **YES** `loc.old_crown_catacombs` | lore.json: rank F–E; floor 1 F (sealed), floor 2 E; see §3.1 |
| 2 | vale | Bellwater Crypt ("Gewölbe flussabwärts") | Alder Vale → Bell Vale | 2 · Flussschleime | no | ENT-213 "D3 danach"; I-P7 sketch F (undead, bells); profile: D–C idea |
| 3 | vale | The Molten Choir | Crown Steps (Häuser der Höhen, hill) → Copper Wind | Felsbänder · 4 sehr gefährlich · Felsottern | no | – |
| 4 | vale | Blind Ledger | Barrow Downs (Häuser der Höhen, hill) → Sunless Downs | Felsbänder · 3 · Geröllwächter | no | – |
| 5 | vale | Reed Palace | Reedmere (Stromstädte, fen) → Whisper Canes | Ried/Torf · 3 · Schlammgeister | no | profile: **S** idea (wakes when both floods coincide) |
| 6 | cael | **Glimmerdeep Grotto** (`cael.glimmerdeep-grotto`, "Quellbecken am Höhlentor") | Spring Hills (Akademiebesitz, hill) → The Waterglass | Felsbänder · 3 · Geröllwächter | **YES** `loc.glimmerdeep_grotto` | rank F, one floor; see §3.1 |
| 7 | cael | Singing Seam ("Singender Aufschluss") | Spring Hills → Singing Banks | Binnensee · 3 · Wasserschatten | no | ENT-213 "D4 danach"; I-P7 F sketch; profile: D–C idea |
| 8 | cael | Mirror Stair | Mirror Weald (Waldverträge, wood) → Still Reflection | Binnensee · 2 · Schilfschleime | no | expedition "Das aufrechte Meer" |
| 9 | cael | Crayfish Vault | Cress Pools (Quellgemeinden, fen) → The Outer Shell | Ried · 4 · Moorlichter | no | – |
| 10 | cael | The Tilted Light | Needle Coast (Quellgemeinden, cliff) → Sunken Horizon | Steilküste · 4 · Klippenrochen | no | – |
| 11 | dusk | **Mossback Warrens** (`dusk.mossback-warrens`) | Ashbridge March (Mark der Brücken, plain) → Mossback Rise | Felsbänder · 3 · Felsottern | **YES** `loc.mossback_warrens` | rank F–E; floor 1 F, floor 2 E |
| 12 | dusk | Scarp Hold | Ashbridge March → Scarp Steps | Felsbänder · 3 · Felsottern | no | ENT-213 "D2 zuerst"; I-P7 upper F, 2 floors, spans L7–12, `public:false`; profile D–C witnesses |
| 13 | dusk | Howling Cleft | Thornfell (Bund der Jagdhäuser, pine) → Wolf Steam | Felsbänder · 4 · Geröllwächter | no | ENT-213 "D1 zuerst"; I-P7 upper F, 2 floors, spans L7–12; profile: D–C idea |
| 14 | dusk | The Sunk Mill | Drowned Heel (Gastrecht der Moore, fen) → Millwake | Ried · 3 · Moorlichter | no | profile: B–A idea |
| 15 | ash | Wind Lung | Yellow Thread (Schwefeleide, lava) → Long Exhale | Sinter/Dampf · 4 · Glutkäfer | no | profile: S idea |
| 16 | ash | Nine Furnaces | High Slag (Alter Ring, lava) → Furnace Roots | Sinter · 4 · Schlackengeister | no | profile: D–C idea; expedition "Die wandernde Esse" |
| 17 | ash | Glass Molt | Lens Basin (Glastäler, lava) → Molten Skin | Sinter · 4 · Glutkäfer | no | expedition "Die Haut des Berges" |
| 18 | ash | The Unfired Oath | Grey Head (Marktfrieden, pine) → Cold Kilns | Sinter · 4 · Schlackengeister | no | profile: B–A idea |
| 19 | ash | Hollow Step | Cinder Hook (Marktfrieden, hill) → Echo Steps | Felsbänder · 4 · Felsottern | no | – |
| 20 | fang | Heartwell | Hart Stair (Quellhüter, hill) → First Sip | Mischwald · 2 · Waldgeister | no | – |
| 21 | fang | The Dry Hollow | Still Chase (Dämmerpakte, wood) → Night Root | Mischwald · 4 · Waldgeister | no | profile: D–C idea |
| 22 | fang | Eyrie Below | Wing Coast (Klippenlinien, cliff) → Upturned Spires | Felsbänder · 4 · Geröllwächter | no | – |
| 23 | fang | Otter Maze ("Gänge hinter den Reusen") | Doe Mirror (Quellhüter, fen) → Chiming Reeds | Ried · 2 · Schlammgeister | no | – |
| 24 | fang | The Sleeping Mouth | Cub Wood (Dämmerpakte, wood) → Honey Tongue | Mischwald · 2 · Waldgeister | no | – |
| 25 | nord | Nail Crypt | Whale Roads (Eisfreie Buchten, cliff) → Bone Cliffs | Eisbuchten · 4 · Frostschatten | no | – |
| 26 | nord | Ash Below | White Furnace (Ohne Dauervertretung, snow) → Ashen Thaw | Sinter · 4 · Glutkäfer | no | – |
| 27 | nord | The Ninth Note ("Eingang am Schneegrat") | Rimewall (Ohne Dauervertretung, snow) → The Deep Chord | Firn · 4 · Eisgreife | no | profile: S idea |
| 28 | nord | Frozen Fold | Milk Glacier (Ohne Dauervertretung, snow) → Pale Meadows | Firn · 4 · Frostwürmer | no | profile: D–C idea; expedition "Die Festung im Schneefall" |
| 29 | sued | Foam Kilns | Lime Sails (Salzgärten, cliff) → White Draft | Felsbänder · 3 · Geröllwächter | no | – |
| 30 | sued | The Grass Below | Hurdle Sky (Weidegenossen, plain) → The Brine Runs | Flussauen · 3 · Kieslinge | no | – |
| 31 | sued | Lost Post | Sandlark Cape (Freie Speicher, hill) → The Lost Calls | Windige Kuppen · 2 · Windgeister | no | profile: B–A idea |
| 32 | sued | Thirteenth Gate ("Stufen in den East Fans") | East Fans (Deichgemeinschaften, fen) → The Buried Mouth | Ried · 4 · Schlammgeister | no | profile: D–C idea; expedition "Die unterste Flut" |
| 33 | sued | Salt Mirror | White Heel (Salzgärten, sand) → Sun Pans | Salzsand · 2 · Glasquallen | no | profile: S idea |

Per realm: vale 5, cael 5, dusk 4, ash 5, fang 5, nord 4, sued 5. ENT-483: "Die 33 vorbereiteten Dungeonziele begrenzen den
Bestand nicht. Auf Ebene 3 und 4 dürfen weitere lokale Dungeonziele organisch entstehen …". Phase 2 README: 26 of the 33 are
"neue Entwürfe dieser Phase"; 3 are product stock, 4 are ENT-213 planning (Howling Cleft, Scarp Hold first; Bellwater Crypt,
Singing Seam later).

Dungeon access paths drawn as roads: `Kapellenritt` Alderwatch→Old Crown Catacombs, `Glockenfurt` Alderwatch→Bellwater Crypt
(vale); `Passweg … → Glimmerdeep Grotto → Glassmere`, `Bruchpfad` Glimmerdeep Grotto→Singing Seam (cael); `Alter Steinbruchpfad`
Ashbridge→Mossback Warrens→Scarp Hold (33 km), `Hirtensteig` Ashbridge→Howling Cleft (35 km) (dusk).

### 3.1 The three engine dungeons [IMPL] (`A0/content/lore.json` `dungeons[]`, lines ≈532–820; seeded by `A0/src/v4/domain.js:1012-1020`)

| | Mossback Warrens | Glimmerdeep Grotto | Old Crown Catacombs |
|---|---|---|---|
| near / where | `loc.ashbridge`; "a moss-grown hill half a day's walk east of Ashbridge, off the old quarry track" | `loc.glassmere`; "a cleft … a morning's walk north of Glassmere" | `loc.alderwatch`; "beneath a ruined chapel an hour's ride west of Alderwatch" |
| theme | goblin warrens, shaman deeper | crystal caverns, beetles, slimes | undead catacombs, skeletons, ghouls deeper |
| rank / floors | F–E; floor 1 **F**, floor 2 **E** | F; 1 floor **F** | F–E; floor 1 **F** (`sealed: true`), floor 2 **E** |
| control / gate | Guild of Ashbridge ledger; `requires: "guild"`, fee 0 | academy; `requires: "guild"`, fee 10 gold, `contract_free: true`; resource "glimmer crystal vein" (3 shards × 4 g) | temple wardens; `requires: null`, fee 0 |
| capacity / reset / parties | 8 / 3 days / 2 | 6 / 3 days / 2 | 6 / 3 days / 2 |
| slots | F1: scouts 2–3, warband 2–3, guard "Palisade Chief"; F2: guards 2–3, boss "Moss Shaman" | F1: beetles 2–4, slimes 1–2, boss "Glimmer Queen" | F1: bones 2–3, gallery 1–2, guard "Gallery Warden"; F2: ghouls 1–2, boss "Ossuary Lord" |

Level windows (computed from `rules.living.role_spans` {minion [0,.3], guard [.25,.5], boss [.35,.6]} × rank bands
`rules.ranks.bands`, `A0/src/v4/living.js:90-100 spansFor`):
- F (L1–14): minion **L1–5**, guard **L4–8**, boss **L5–9**.
- E (L15–29): minion L15–19, guard L18–22, boss L20–24.
- D (L30–44): minion 30–34, guard 33–37, boss 35–39.

So the only F-rank clear targets that exist in the engine are: Mossback F1 (no boss → reference = guard L4), Glimmerdeep F1
(boss L5), Old Crown F1 (guard L4, sealed). Both second floors are E-rank (L20 reference), i.e. Proven work. The clearance
reference level is the lower bound of the boss span, else guard, else minion (`living.js:1127 clearReference`).
Capitals (Crownheart, Asterhall, Blackgate) have **no** dungeon nearby in the engine stock.

Narrated dungeons: a narrated place can be classified as a true Dungeon (`dungeon` delta how ∈ seen/guild/hidden →
`dungeon.js:110 classified` sets `real: true`); `living.js:187 establishEvents` then builds a living structure from
`rules.living` defaults (generated slots from the theme, F reset 3 days, capacity 8). So ENT-483's organic local dungeons are
mechanically possible today; they appear in the atlas only as margin entries unless their name equals an atlas D item.

### 3.2 Planned new F dungeons (Fachplan I, Beleg 07 I-P7) [PLANNED, ENT-213 "keine Produktimplementierungsfreigabe"]
- Howling Cleft (`loc.howling_cleft`, near Ashbridge, region Thornfell): beast gorge, `public:false`, 2 floors F/F,
  spans floor 1 minion 7–9 / guard 9–10 / boss 10–11, floor 2 8–10 / 10–11 / 11–12; wolves, boar, lynx, old she-bear (guard),
  pack leader (boss); signature reward leather armour (superior).
- Scarp Hold (`loc.scarp_hold`, region Ashbridge March): goblin-occupied border fort, `public:false`, 2 floors F/F (same spans),
  discovery via survey book in the Quarrymen's Hut; signature reward warlord's spear; "Gefangene befreien; Verhandlung mit dem Bau".
- Bellwater Crypt, Singing Seam: identity cards only.
- Requires E2 fields (`spans`, `with`, `retinue`, `band`) and G-M6 (`public:false`, `founding`) – "nicht im Produkt".
- Note: these "upper F" plans (L7–12) are exactly the band the user wants for varied F-level offers; the Phase-2 profile
  however places Howling Cleft/Scarp Hold story ideas under "D–C" **[CONTRA, mild]**.

---

## 4. (c) Settlements per realm and Guild halls

### 4.1 Atlas stock [UI-ONLY] (product plates; `t: city|village`; each with `art`, `landscape` = sub-area id, `form` A/H/L/…)

| Realm | Cities | Villages | Total | Wards | Addresses (services) | Atlas Guild halls (`sym: guild`) |
|---|---:|---:|---:|---:|---:|---|
| vale | 9: Crownheart, Alderwatch, Snowcount, Abbotshorn, Combmarket, Charterford, Rookfair, Matwick, Maltrow | 10: Goatbell, Greenchime, High Perch, Red Sieve, Birchplank, Pippin, Raft End, Chalkhill, Last Gauge, Coltfield | 19 | 29 | 116 | Crownheart ("Great Guild Hall", Schlichter und Gastmeister), Alderwatch ("Aufträge am Mühlenarm"), Charterford* |
| cael | 7: Asterhall, Glassmere, Sandprism, Roofmarket, Loomhaven, Wintercress, Chalkport | 10: Nib End, Icecell, Mast End, Upper Ferry, Spillwell, Weighton, Sealpost, Bobbin, Flaxen, Inkwick | 17 | 23 | 100 | Asterhall ("Suche nach Lehrstücken"), Glassmere ("Anfragen aus den Hügeln"), Loomhaven*, Chalkport* |
| dusk | 6: Blackgate, Ashbridge (id `town.stadt_bild`), Waywain, Redhurdle, Spearbeck, Cairnwall | 10: Pinefold, Gorse, Sickle, Dyewick, Hospice End, East Croft, Lodge End, Reedcross, Wicklowe, Netter | 16 | 21 | 96 | Blackgate ("Die zweite Garnison"), Ashbridge ("Gildenhalle und Auftragsbuch"), Waywain*, Spearbeck*, Cairnwall* |
| ash | 8: Cinder Throne, Second Bowl, Ochre Quay, Open Palm, Black Mirror, Wheelport, Red Landing, Copperhaven | 8: Snowpot, Threadwell, Goat Loom, Deep Grate, Charpine, Kilnvoice, Stairfoot, Netcross | 16 | 24 | 89 | none |
| fang | 5: Thornheart, Blue Taste, Cordmarket, Suncourt, Peltwater | 9: Antler Rest, Crowlip, Barkrain, Wingpost, Palm Sign, Little Reed, Pale Nursery, Honeyshare, Cradle End | 14 | 16 | 71 | none |
| nord | 2: Sounding, Wick Sound | 10: Tine, Nail Bay, High Wool, Twinboats, Grey Hole, Gutstring, Skyhook, Fence End, Windrack, Lichen Ring | 12 | 6 | 44 | none |
| sued | 5: Highfair, Grasswake, Measure End, Fleeceport, Letterhaven | 8: Shear Song, Shade Lot, White Smoke, Saltcress, Twin Sills, Shellbank, White Room, Seedboat | 13 | 13 | 62 | none |
| **Σ** | **42** | **65** | **107** | **132** | **578** | **12** (6 "Bestand 3/3B" + 6 template additions marked *) |

`*` = tag `Gilde` ("Halle der Abenteurergilde"), i.e. template-town additions; the six `Bestand 3/3B` halls are exactly the six
engine halls. 3C 01_ENTWURF: "Die Abenteurergilde tritt dort auf, wo sie zum Ort passt. Im Dominion und im Court übernehmen etwa
Tauschterrassen, Gastmulden, gemeinsame Ernten oder Trageäste Teile der Versorgung." Address density: village 2–4, template
city 6–8, seat 15–19. Service tags: Bestand 3/3B 143, Ortsprofil 94, Unterkunft 53, Ankauf 51, Ausrüstung 48, Versorgung 48,
Heilung 30, Markt 30, Alchemie 20, Schmiede 20, Lager 16, Lehre 9, Gilde 6, Magie 6, Kult 4. Symbols include `oath` 13,
`vent` 23, `pod` 23, `tent` 31, `vats` 42 – culture-specific institutions usable as quest clients.

Preparation depth (3B 06_INDEX): 8 detailed (3 start cities + 5 seats), 5 medium (Rookfair, Open Palm, Cordmarket, Wick Sound,
Fleeceport), 94 slim. 8 of 98 landscapes have an own exploration sheet (Ashbridge March, Alder Vale, Spring Hills, Long Fen,
Red Stair, Doe Mirror, Harp Lake, Fork Marsh).

Example addresses (3C `orte/dusk.md`): **Ashbridge**: Ash Bridge, Crown Toll, Adventurers' Guild ("Halle & Buch von Mossback"),
Bell Market, Copper Kettle (inn), Nine Names (memorial grove), White Ward (infirmary), Horn Exchange / The Dry Scale (hunt-goods
buyer), Flint & Bell (smithy at east gate), Hide Yards, Bone Pots, Spindle Court, Last Lamp, The High Keep, Rush Stairs, Bread
Cross, Blue Bottle, East Fitting, False Tracks (tracker school). **Blackgate**: Black Gate, War Council, East Watch, The
Armouries, Contract Court, Adventurers' Guild, The Measure (hound trials), Hard Hides, Last Share (spoils division), Clean Hands,
Returned Coin, Quiet Square, **Lost Company ("Namen vermisster Trupps")**, Iron Bell, Gate Leather, White Mortar, First Weigh.

### 4.2 Engine stock [IMPL] (`A0/src/v4/domain.js:998-1029 seedPlaces`, `A0/content/lore.json locations[]`, `rules.guild`)

| Engine id | Kind (`sub`) | Realm | Guild hall node | Supported board ranks (`rules.guild.supported_ranks`) |
|---|---|---|---|---|
| loc.alderwatch | city | valedorn | `loc.alderwatch.guild_hall` | Novice, Proven, Veteran |
| loc.glassmere | city | caelreth | yes | Novice, Proven, Veteran |
| loc.ashbridge | city | duskreach | yes | Novice, Proven, Veteran |
| loc.crownheart | capital | valedorn | yes | + Elite |
| loc.asterhall | capital | caelreth | yes | + Elite |
| loc.blackgate | capital | duskreach | yes | + Elite |
| loc.cinder_throne | seat | ashen scale | **none** (`branch_kinds: ["city","capital"]`) | – |
| loc.thornheart | seat | verdant fang | **none** | – |

Per settlement also `<id>.umland` = "`<Name>` countryside" (kind region, `tags:['open']`, `danger:'settled'`), plus the start
spot `<start>.verge`. Organic start (ENT-69, .277 E1-B): everything except start city, its hall, its umland, the realm and the
verge starts `known: 'unknown'`. Only Alderwatch, Glassmere, Ashbridge, Asterhall, Blackgate have a `character` profile.

Runtime growth: the narrator can establish a Guild branch on an identified premises in any settlement (`world.js:2586
case 'guild.branch'` → `establishBranch`, `world.js:4301`), and a story-created settlement gets the default ranks
`['Novice']` (`domain.js:983 supportedRanks`). So boards can appear in towns the engine did not seed (e.g. a narrated
"Waywain"), but nothing ties them to the atlas list of 12 halls.

---

## 5. (d) Landscapes (98) and sub-areas (392): data model, danger, fauna

### 5.1 Product plate model [UI-ONLY] (`A0/src/ui/stage/world/plates/<realm>.json` = `{items, roads}`)

| `t` | Count | Fields | Meaning |
|---|---:|---|---|
| `scene` | 98 | id (`dusk-04`), n, up (realm), `bio` (wood/pine/plain/fen/hill/cliff/lava/snow/heath/sand), `sub` (one-line conflict idea), `rule` (political space), `d` (outline), `box`, `p` | Landscape (Level III sheet) |
| `wild` | 392 | id (`dusk-04d`), n, up (scene), `bio` (habitat letter), `sub` (habitat text), `water[]`, `roads[]` (road names passing), `d`, `box`, `p` | Sub-area (Level IV sheet); 299 have roads, 199 water |
| `D` / `R` / `F` / `H` | 33 / 26 / 39 / 30 | id, n, up (sub-area), sub, p | Dungeon / ruin / named forest / "Jagdgebiet" (UI label for H, `view.js:61`) |
| `site` | 53 | id, n, up (sub-area), sub, `sym`, p | Local discoveries (camps, huts, shrines, pits, pools, wrecks…) |
| `city` / `village` | 42 / 65 | id (`town.<slug>`), n, up (realm), sub, `art`, `landscape` (sub-area id), `form`, p | Settlements |
| `ward` | 132 | id (`town.x.N`), n, up (town), d, box, p | Quarters |
| `service` | 578 | id (`town.x.atN`), n, up (ward or town), sub, `sym`, `tag`, p | Addresses |
| `roads` | 69 | name, `points[]`, `stops[]` (names; `""` = unnamed bend) | Named roads (vale 12, cael 10, dusk 12, ash 10, fang 9, nord 7, sued 9) |

Landscapes per realm: vale 15, cael 15, dusk 13, ash 15, fang 14, nord 13, sued 13. Sub-areas: 71, 62, 51, 74, 51, 44, 39.
Habitat codes (sub-area `bio:sub`): b Flussauen 69, r Felsbänder 47, u Windige Kuppen 46, w Mischwald 35, m Ried/Torf 35,
e Hecken/Haine 27, p Nadelwald/Windbruch 26, h Firn 21, c Steilküste 21, v Warmer Sinter 20, a Ackerflur 18, l Binnensee 14,
s Salzsand 7, i Eisbuchten 5, o Tiefwasser 1.

**The product plates carry no danger, level, fauna or monster population.** `A0/tests/ui/stage_world.test.js:28` asserts
`!o.escort && !o.visibility && !o.life && !o.risk` for every item – these research fields were deliberately stripped.

### 5.2 3C research model [RESEARCH] (`DOC/recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/gebiete/<realm>.json`)
Per landscape `{landschaft, nr, leitfauna, grenzwasser[], teile[]}`; per sub-area
`{zeichen, name, lage, km2, breite, hoehe, zentrum, schild, ring, bezug[], seen, fluesse[], wege[], typ, habitat, gefahr 1–4,
eindruck, tiere ("Felsenkrähen, Eidechsen"), familie ("Felsottern")}`.

Danger ("übliche Gefahr", 3C 01_ENTWURF table): 1 ruhig **38**, 2 erhöht **129**, 3 gefährlich **158**, 4 sehr gefährlich **67**.

| Realm | G1 | G2 | G3 | G4 |
|---|---:|---:|---:|---:|
| vale | 15 | 34 | 18 | 4 |
| cael | 9 | 24 | 24 | 5 |
| dusk | 4 | 12 | 27 | 8 |
| ash | 2 | 20 | 34 | 18 |
| fang | 1 | 15 | 24 | 11 |
| nord | 0 | 8 | 17 | 19 |
| sued | 7 | 16 | 14 | 2 |

Semantics (3C 01_ENTWURF): "Die vier Ziffern sind Lesehilfen für die Autoren. Es gibt keine feste Stärke, Untergrenze,
Obergrenze, Häufigkeit, Rangprüfung, Anpassung an den Spieler oder Kopplung an Belohnungen." ENT-484: "Übliche Gefahr
beschreibt eine Erwartung ohne feste Ranggrenzen, Anpassung an die Spielerentwicklung oder Zugangsschranken." Rejected:
"Begegnungstabellen aus der Gebietsfarbe". Sub-areas are big: 2,500–5,200 km² (≈50–100 km across), so a sub-area is a
"search area", never a spot.

29 fantastic families (count of sub-areas): Kieslinge 36, Flussschleime 33, Windgeister 28, Felsottern 25, Geröllwächter 22,
Rindenwandler 20, Kammgreife 18, Schlammgeister 18, Dornläufer 17, Moorlichter 17, Waldgeister 15, Nadelluchse 14,
Frostwürmer 13, Harzschleime 12, Klippenrochen 11, Glutkäfer 11, Heckenkobolde 10, Gischtgeister 10, Ährenschleime 9,
Kornwichtel 9, Schlackengeister 9, Eisgreife 8, Schilfschleime 8, Wasserschatten 6, Glasquallen 5, Frostschatten 3,
Riffnattern 2, Eisrochen 2, Spiegelaale 1. None of these is an engine species; the engine has 19 anchors
(`A0/content/monsters.json anchors`: rat, wolf, boar, deer, horse, bear, feline, serpent, raptor, arthropod, aquatic, goblin,
ogre, armored_beast, spirit, skeleton, ghoul, slime, goblin_shaman). A family→anchor table does not exist.

### 5.3 Engine danger model [IMPL] (what actually sets monster levels outdoors)
- `monsters.json outdoor.F.windows` [[1,1],[1,3],[4,7],[8,11],[12,14]] with text "Ecology sets typical local danger, never PC
  level: managed L1, wild L1–3, remote L4–7, deep L8–11, perilous F L12–14." E: [15],[15–17],[18–21],[22–25],[26–29].
- `monsters.json level_selection`: settled L1, wilderness L1–3, deep_wilderness L4–7, hunting_territory L1–14 ("explicitly
  established dangerous F-rank hunting/Quest territory"), unknown L1.
- Populations hang on areas (`A0/src/v4/population.js`): an area = an umland, or a place of kind region/wilderness; a
  population `{species, anchor, levels:[lo,hi]}` is created when a board hunt is booked (`guild.js:2139 bookBoard`, place creation at 2175 with
  `huntGround`, `guild.js:1219`). `contract_terms.js:114 dangerSpan` derives the "established danger" of a place from these
  populations or a narrated `encounter_levels`. No link to atlas danger grades.

### 5.4 Start-area sub-areas (useful for "first board must have an L1–4 combat contract")
From 3C research data (danger is an author expectation, not engine data):

| Start city | Its landscape → sub-areas (danger · animals · family) |
|---|---|
| Ashbridge | **Ashbridge March** (Leitfauna Flusshechte und Keiler): Miller's Run 2 (Wasseramseln, Otter · Flussschleime; Ashbridge, 3 roads) · **Plover Reach 1** (Feldhasen, Lerchen · Ährenschleime) · Mossback Rise 3 (Felsenkrähen, Eidechsen · Felsottern; Mossback Warrens, Quarry Hills) · Scarp Steps 3 (Scarp Hold). Neighbour **Thornfell** (Wölfe und Luchse): Gorse Crown 2, Tumbled Grey 3, The Quiet Teeth 4, Wolf Steam 4 (Howling Cleft). |
| Alderwatch | **Alder Vale** (Laubwölfe und Schleime): Bell Vale 2 (Alderwatch, both crypts) · Pippin Banks 2 (Rotfüchse, Hasen · Heckenkobolde) · Copper Leaves 3 · Boar Mantle 3. **Westmoor** (Moorlichter und Keiler): **Plank Meadows 1**, Birch Rush 2, Sisters' Brake 2, Pale Wicks 3, Sunken Veils 3. |
| Glassmere | **Glassmere Lakelands** (Kristallkäfer am Erz): **Lantern Edge 1** (Glassmere), Ferryman's Blue 2, Last Glimmer 2, The Deep Lens 3. **Spring Hills** (Felsottern und Schleime): Spill Meadows 2, High Prism 3, The Waterglass 3 (Glimmerdeep), Singing Banks 3 (Singing Seam). |
| Capitals | Crownmeet: Petitioner's Bank 1, Three Banners 1, Silt Tongue 2, Wax Shade 2 · Star Basin (Asterhall): Readers' Bend 1, Silver Balance 1, Evening Pens 2, Meridian Fields 2 · Gate Vale (Blackgate): The Long Musters 1, Spearwater 2, East Watch Flats 3. |

### 5.5 Other named quest-hook inventory (product plates) [UI-ONLY]
- **Ruins (26)**: vale Tithe Arch, Sunken Mint, Nine Piers · cael Snow Dial, Fallen Meridian, Empty Hall, Weavers Arch · dusk
  White Kilns, Crooked Bell, Horn Keep, Hollow Beacon · ash White Crown, First Table, Broken Sluice, Red Lantern · fang Forked
  Crown, Empty Seat, Leaf Graves, Salt Cradle · nord Beacon Cradle, Day Lantern, Tenth Mast · sued Old Shears, Shade Court, Last
  Toll, Drowned Choir.
- **"Jagdgebiete" H (30)**: e.g. dusk Copper Cut, Quarry Hills, Snappers Reach ("Bisskerben an den Stämmen"), Lantern Mire,
  Black Tors; vale White Mantle, Beer Flats, Foal Bank; ash Red Stair ("Stufen aus rotem Sinter") …
- **Forests F (39)**: e.g. dusk Hush Pines, Wain Covert, Madder Oaks, Pitch Grove, Resin Stand.
- **Local sites (53)**: dusk 19 (Ashbridge March study: Whitewheel mill, Plover Farm, Burnt Orchards, Old Quarry, Quarrymen's Hut,
  Sheep Ford, Broken Shrine, Cairn Hollow, Rookery lodge, Marl Watch tower, Blue Pitch kilns, Wicker Pool; Long Fen: Half Oar,
  Sunk Pens, White Clutch "Bewachte Schildkröteneier", Long Sleep, Broken Stern wreck, Frog Seat, Mud King cave), vale 5 (Stilt
  Mill, The Low Press, Wolf Pear "Laubwölfe in den Birnbäumen", Vigil Field, Grey Cross), cael 5 (Fang Light, The Low Window,
  Moult Shelf "Brut der Kristallkäfer", Spill House, False Moon "Schleime in Spiegelpfützen"), ash 7, fang 6, nord 5, sued 6.
  WERKSTATT says "55 lokale Einträge"; the Kartentisch has 55 site items, the product 53 (the demo "Thread Camp" etc. were
  removed – "Keine Beispielquests … im Produkt").
- **Phase 2 per-realm play ideas** (blaetter/*.md "Spielräume" F–E / D–C / B–A / S and two "Expeditionen und Ungeheuer" each):
  e.g. dusk F–E "An Crooked Bell hängt ein Stück Witwenleder…"; D–C Howling Cleft herds / Scarp Hold goblins with "Erpresste,
  Nutznießer und Leute, die das Fort verlassen wollen"; expeditions "Das Geweih an der falschen Fährte" (moss giant luring
  hunters with comrades' voices), "Horn Keep erwacht" (shadow hounds at ebb tide). Valedorn: millers' barrel seals (F–E),
  "Die Ritter unter dem Pflug", "Der Ritt im Sturm" (griffins). Caelreth: disputed lens (F–E), slimes in Singing Seam (D–C),
  "Splitterbrut", "Das aufrechte Meer". Dominion: warm cold bowl (F–E), Nine Furnaces heirs (D–C), "Die wandernde Esse",
  "Die Haut des Berges". Court: confused trade gestures (F–E), mist cat in Dry Hollow (D–C), "Der läutende Rücken", "Unter den
  Wurzeln". Rimewall: missing children's-song verse (F–E), Frozen Fold frost worms (D–C), "Die Festung im Schneefall", "Der Berg,
  der lauscht". Saltgrass: wrong wool colour for its verse (F–E), Thirteenth Gate boring crabs (D–C), "Piraten im Rigg",
  "Die unterste Flut". ENT-482: "klassische Fantasy-Abenteuer und außergewöhnliche Herausforderungen für hohe Ränge ausdrücklich
  erwünscht. Keine Freigabe einzelner Questverläufe."
- Phase 3 02_MARK (Ashbridge March, 16 places) gives ready local hooks: a young griffin asleep in Plover Farm's barn; Quarrymen's
  Hut survey plan pointing to Scarp Hold; "Zug der Kronenhirsche" with a wanderer stuck in an antler; organic dungeon example
  "Low Choir" shown to Alaric by a huntress at "Thread Camp".

---

## 6. (e) Quest markers and escort routes – data model and examples [IMPL, UI]

### 6.1 Which quests produce markers
`A0/src/ui/stage/atlas-model.js:38-40 activeAtlasQuests`: `questsModel(s, content)` filtered to `status === 'active'` and
`taker` empty or `'pc'` (never offered/listed, foreign, done, abandoned). `questsModel` (`A0/src/ui/model/panes.js:31-68`) gives:
- `target = q.hunt?.at || q.clear?.dungeon || site` where `site` = the place of a contract-v2 anchor of kind `site`
  (`panes.js:44-45`).
- `hall` = turn-in hall, only when the contract can be settled now and he is not in a hall (town hall, else `q.source.board`,
  else branch hall) (`panes.js:47`).

### 6.2 Projection to atlas items (`A0/src/ui/stage/world/projection.js:184-210`)
For each active PC quest, per quest de-duplicated by atlas id:
1. if `q.hall`: marker type **"Abgabe"** at `links.get(q.hall)`; then stop (the target switches to the Guild when ready).
2. else for each open objective: if `o.verb === 'ESCORT'`, try an escort route (below) → type **"Eskorte"** with `route`;
   else, only when the quest has no `q.target`, a marker at `resolve(o.delivery?.place || o.where)` (type "Eskorte" or
   "Auftragsziel").
3. marker **"Auftragsziel"** at `links.get(q.target)`.
Job record: `{n: title, type, symbol: 'route'|'quest', target: atlasId, route, text}`. `view.js` shows them on the current
sheet via `project(target, page)` (drills up to the visible ancestor; a D/H/R/F under a landscape shows on realm and scene
sheets), one gold diamond per target with a count, a "Verfolgen" (track) toggle and "Ziel zeigen". `atlas-model.js:87-90` also
attaches `{label: 'Auftragsziel'|'Abgabe'}` to the Ortsbuch entries.

### 6.3 Escort route rule (`projection.js:38-58 escort`)
Accepted text: objective `where`, or a contract `details`/`notes` entry starting with `Route:` / `Strecke:`; regex
`/^(?:(?:from |von )?(.+?)\s+(?:→|->|to|nach)\s+)?(.+?)\s+(?:via|über|along|on)\s+(.+)$/i`. Start defaults to the town of
`saved.journey.from`. Conditions: start and end resolve (engine id or unique known name → atlas item), start ≠ end, both
directly under the same land as a **uniquely named road** of that land, both are in `road.stops`, and **every stop between them
is known** (`seen`) in that land. Then the road's point slice is drawn (reversed if needed) with text
`"Ashbridge → Blackgate · Königsstraße"`. Otherwise: no line ("Aus Start und Ziel allein wird kein Verlauf errechnet").
Examples (tests only): `A0/tests/ui/stage_world.test.js:76-99` – ESCORT objective `where:'Blackgate'`, `journey.from
'loc.ashbridge'`, note `'Route: Ashbridge → Blackgate via Königsstraße'` → `route.land 'dusk'`, points = Ashbridge→Blackgate;
the line disappears when Blackgate is unknown, the quest is offered, taken by an NPC, or the objective done.
`A0/tools/st_live/world_sheets.mjs:40` uses `Route: loc.ashbridge → loc.blackgate via Königsstraße` in a private test copy.
UEBERNAHME: "Die Archivfälle enthalten keine eindeutig kartierbare Eskortenvereinbarung."

**[CONTRA/gap]** No producer writes this format: the board prompt, the variable-contract schema and the narrator have no
"Route:" convention (grep over `A0/src/v4` finds none). ESCORT still exists as a continuity verb in the old contract verb list
(`guild.js:52 VERBS`), and `arrival.js:119`, `catalog.js:447-483`, `world.js:3530-3585` treat ESCORT/DELIVER journeys, but the
map line is effectively test-only today.

### 6.4 Hunt / dungeon / variable-site targets in practice
- **Dungeon clear**: `q.clear.dungeon` is an engine dungeon id (Mossback/Glimmerdeep/Old Crown) → binds precisely to the atlas D
  item by name under the realm (UEBERNAHME: "Nach 41 Nachrichten zeigt die Karte den Dungeon mit Auftragsziel").
- **Hunt**: `q.hunt.at` is the hunting-ground place created by `huntGround` (`guild.js:1219-1255`) from the **LLM-written
  `where` text** of the notice (e.g. "the old quarry track east of Ashbridge", id `loc.ashbridge.umland.<slug>`, kind
  wilderness/site). It maps precisely only if that text equals an atlas D/R/H/F/site/scene/wild name under the umland's
  landscape; otherwise it becomes a margin entry "OHNE GENAUE LAGE … Lage nicht kartiert" on the landscape sheet (screenshot
  `DOC/recherche/AVERETH_ATLAS/abnahme/hunt.jpg`: "the old quarry track east of Ash…", "the Ashbridge countryside pastur…",
  "old parish boundary stone on the…"). UEBERNAHME: "Die Jagd führt zum nur grob verorteten Quarry Track."
- **Variable "Aufsuchen" (REACH)**: site anchor place created in `contract_terms.js:249-266 bookTerms` with an LLM-written name
  (`known:'unknown'`, `by:'guild'`) → same name-matching fate as hunts.
- The atlas never shows: offered/listed notices, foreign or finished contracts, NPC whereabouts as points ("Bei unsicherem
  NPC-Wissen höchstens das zuletzt belegte Gebiet"), exact monster spots ("Ein Monsterpunkt lässt sich daraus nicht ablesen").

---

## 7. (f) Drawn/UI vs. actually known to the engine

### 7.1 How engine places map to atlas items (`projection.js:60-155`), read-only, never written back
| Engine place | Atlas item it binds to | Rule |
|---|---|---|
| realm (`realm.duskreach`) | sheet (`dusk`) | `lands` map from `world.json` `realm` field |
| settlement | city/village of the same normalised name **in that land** | `named(p, ['city','village'], landOf(p))`; name normalisation = NFKC, lower case, strip leading "the", drop apostrophes |
| `<town>.umland` ("Ashbridge countryside") and the start `.verge` | the **landscape scene** containing the town (`town.landscape` sub-area → its `up`) – e.g. Ashbridge countryside → Ashbridge March (`dusk-04`) | `projection.js:103-105` |
| Guild hall (art `guild`) | the unique service with `sym:'guild'` or `tag:'Gilde'` in that town/ward | `projection.js:110-111` |
| district | ward of same name in the town (special case "market district" ↔ "Marktviertel") | `projection.js:88,112` |
| other site in a town | service of same name in the town/ward | `named(p, ['service'], scope)` |
| place out in the land (dungeon, hunting ground, narrated site) | D/R/H/F/site/scene/wild of the same name under the parent landscape, else under the realm | `projection.js:113-116` |
| dungeon room | the dungeon's atlas item | `projection.js:100-101` |
| anything unmatched (not realm/settlement) | synthetic `guest` entry `local-N` at the margin of the nearest map sheet, sub "`<type>` · `<parent>` · Lage nicht kartiert", symbol by type (forge/inn/town/store/cave/tree/star) | `projection.js:133-154` |
| **unmatched settlement** | **nothing** (`local()` returns for kind settlement/realm) | `projection.js:139` |

Visibility (`projection.js:120-130`): a land is "visited" when a bound place in it is the current place, visited, or a
visited settlement; then its public terrain (all scenes + wilds) and the wards of visited towns are shown; **every D, R, H, F,
site, city, village and service needs a bound known engine place** (`seen`). Hence the 30 non-engine dungeons, 26 ruins, 99
non-engine settlements etc. become visible only if the narrator/board happens to create a known place with the exact same name
in the right land. Knowledge = `knownPlace` (`A0/src/v4/place_book.js:25-39`; `known:'unknown'` hides, except a town's Guild
hall once the town is known; `known:'false'` hides).

### 7.2 Matrix
| Thing | Drawn (UI plates) | Engine state | Used by board / narrator context |
|---|---|---|---|
| 5 realms | yes | yes (factions) | yes |
| 2 margins (Rimewall Wilds, Saltgrass Downs) | yes (`margin.north/south`) | **no** | no |
| 98 landscapes / 392 sub-areas (names, habitat) | yes | **no** (only 8 generic "countryside" regions; hunting grounds created ad hoc) | **no** – even the ENT-289 start landscapes (Ashbridge March, Thornfell, Alder Vale, Westmoor, Glassmere Lakelands, Spring Hills) appear nowhere in `A0/content`, `A0/lorebook`, `A0/src/v4` |
| sub-area danger 1–4, animals, families | **no** (research only) | no | no |
| 107 settlements | yes | 8 | 8 (+ narrated) |
| 12 Guild halls | yes | 6 (+ narrated branches) | 6 (+ narrated) |
| 578 addresses | yes | none (trade is the .291 Handel; "Auch ein bekanntes Gildenhaus macht andere vorbereitete Geschäfte nicht bekannt") | no |
| 33 dungeon targets | yes | 3 | 3 ("KNOWN DUNGEONS NEAR THIS BRANCH", `guild.js:1555`) |
| 69 roads with stops | yes | no (engine travel = `travel_options.js`, `known_routes.js` = previously visited local destinations only, `known_routes.js:7-15`) | no |
| Escort line | drawn if itinerary text matches | ESCORT verb in old families | no format producer |

Engine never imports the plates: `grep plates A0/src/v4` → nothing; the plates are fetched lazily by `world/view.js:8-17`
(`fetch('./plates/<key>.json')`). WERKSTATT §5: "SVG, sämtliche Gebietsgrenzen und fernes Händlerwissen gehören nicht in den
Modellkontext."

---

## 8. (g) The organic-extension rule (ENT-478 / 483 / 484 / 485 / 488) and its implementation

Decisions (quotes from `DOC/ideenregister/REGISTER.md`):
- **ENT-478** "Ebene 1 und 2 sind vollständig vorgegeben und kampagnenübergreifend gleich. Der Narrator erfindet keine Länder,
  Großregionen oder Städte. … Ebene 3 (Stadt oder Gebiet) und optional 4 (lokales Detail) verbinden feste wichtige Orte mit
  passenden organischen Ergänzungen im bestehenden Weltgedächtnis. … ENT-409/410 haben Vorrang. Keine mechanische
  Mikrogeografie, zweite Ortsverwaltung oder zusätzlichen Reisezwänge."
- **ENT-483** "Die 33 vorbereiteten Dungeonziele begrenzen den Bestand nicht. Auf Ebene 3 und 4 dürfen weitere lokale
  Dungeonziele organisch entstehen und im vorhandenen Weltgedächtnis bleiben." (README Phase 2: "Ein neuer Zugang ist keine
  automatische Freigabe von Beute, Kampf oder Rang.")
- **ENT-484** "In der Wildnis bleiben lokale Ergänzungen organisch möglich, zunächst ohne feste Obergrenze. Wachstum und
  Wiederbesuche später beobachten. Übliche Gefahr beschreibt eine Erwartung ohne feste Ranggrenzen …"
- **ENT-485** "Nur aktive angenommene Aufträge und tatsächlich bekannte Ziele markieren, Suchgebiete unscharf belassen. Nur
  bekannte oder vereinbarte Routen zeigen. Kein Reiseauslöser, keine Pflichtstopps, keine parallele Orts- oder
  Auftragsverwaltung."
- **ENT-488** (product): "Tatsächlicher Kampagnenstand und Spielerwissen ersetzen sämtliche Beispiele. Nur bekannte
  Auftragsziele und vereinbarte Eskortenstrecken zeigen. Kartennavigation bleibt frei von Spielzügen, Reisen und Modellaufrufen.
  … Wegplaner, Reisezeitschätzung, animierte Reise-Minimap, dynamische Grenzen und Welt-PULSE-Erweiterungen bleiben
  zurückgestellt."
- **ENT-410** ordinary sub-rooms, tables, bends, rocks, clearings, animal dens need no place id; named revisitable places and
  real exceptions (dungeons, mechanical obstacles) keep theirs. **ENT-69** organic knowledge (start city, hall, realm; others by
  report, Guild information, exploration). Phase 1 03_ATLAS case table: a quest naming an unknown spot in a moor → "Ein neu
  etablierter lokaler Schauplatz gehört auf die zugehörige Gebietskarte. Er wird durch wiederholte Erwähnung weder zur neuen
  Großregion noch zu einem zusätzlichen Eintrag im festen Landesbestand."
- 3C "Später beobachten": no cap, no counters, no deletion rules; observe growth, revisits, one-offs, legibility, cost.

Implementation [IMPL]:
- Engine: any narrated/board place is created by `world.js:224 resolvePlace` / `place_refs.js:42-47 placeParent` in the
  flat scaffold realm → area (umland/landscape) → settlement → site; rooms outside dungeons collapse into their holder
  (`place_refs.js:61-76`); the Guild creates hunting grounds and v2 sites as `known:'unknown'` places (`guild.js:2175`,
  `contract_terms.js:262-266`) that become known when the notice is read (`known.js boardPlaceEvents`).
- Atlas: an organic place appears as a `guest` entry with its real name at the margin ("Organische Ergänzungen ohne genaue
  Position stehen mit ihrem tatsächlichen Namen am Blattrand", UEBERNAHME table level IV); it never invents a coordinate,
  street, district or connection ("Die tatsächlich besuchte Schmiede ohne belegtes Viertel bekommt keine erfundene
  Straßenadresse"). On revision (edit/swipe/regenerate/reload) the view is rebuilt from the current fold (test
  `buehne.json`: swipeAtlas, regenerateAtlas, editAtlas, reloadAtlas all true).

**[CONTRA]** ENT-478 forbids new cities/great regions, but the engine still lets the reply create kind `settlement`, `region`
and `wilderness` (`place_refs.js:34-41 FLAT_PARENTS`: settlement under realm/region/wilderness; region/wilderness under realm;
`settlement.js:5`: "one the story created is a village"). The atlas then silently drops an unmatched settlement
(`projection.js:139`). For a trip into the margins the engine has no realm id, so a narrated "Letterhaven" would be filed under
whatever engine realm it was reached from and would not bind to `sued` (inferred from code, not run).

---

## 9. Contradictions / gaps (collected)

1. **Atlas world ≠ engine world.** 33 vs 3 dungeons, 107 vs 8 settlements, 12 vs 6 halls, 98 landscapes vs 8 generic
   countrysides, 2 margins absent from the engine. ENT-483 calls the 33 "festen Bestand"; WELT-33 "Offener Rest: Die Karte
   allein erschließt keine Geschäfte".
2. **Board names vs atlas names.** Hunting grounds/v2 sites are free LLM text, so markers usually land "ohne genaue Lage". The
   board prompt never sees atlas names.
3. **Danger model split.** 3C "übliche Gefahr" 1–4 (+ fauna, families) exists only in research data; the product plates strip
   it; the engine uses `monsters.json` outdoor windows / level_selection and populations created by hunts. No mapping
   (e.g. 1 ruhig ≈ managed/wild L1–3? 4 sehr gefährlich ≈ deep L8–11?) is decided; ENT-484 explicitly forbids rank bounds from it.
4. **Families vs anchors.** 29 fantasy families (Kieslinge, Windgeister, Geröllwächter …) have no engine species/anchor mapping.
5. **Escort lines** require an itinerary format nobody produces.
6. **ENT-478 vs runtime place creation** (see §8).
7. **Upper-F dungeons** (Howling Cleft/Scarp Hold, L7–12) planned in I-P7 but not built; Phase 2 profile lists their story
   ideas under D–C.
8. **"55 local entries"** (WERKSTATT) vs **53 site items** in product (demo entries removed).
9. **Lore tone.** `lore.json lore.geopolitics` "Additional states may exist …" vs ENT-479 (five powers + two independent
   margins, no further countries); `lore.json _source` still "v0.14".
10. **Scale.** Sub-areas of 2,500–5,200 km² vs lore distances ("half a day's walk", "an hour's ride"); fine as fuzzy search
    areas, unusable as precise quest spots.
11. Release profile `npm run test:release` red at .292 (37 open replay deviations about objects and trade offers, inherited
    from .291) – not atlas-caused, but the product line is not "green".

---

## 10. Implications for the guild-board / quest redesign (analysis, not decisions)

- **Clearable dungeons are scarce.** Only Ashbridge (Mossback F1), Glassmere (Glimmerdeep F1, 10 g fee waived by contract) and
  Alderwatch (Old Crown F1, sealed floor) have an F clear target; capitals have none. "One clear contract only if a target is
  actually clearable this cycle" will therefore often mean **zero** clear contracts outside the three start cities unless the
  planned upper-F dungeons (or narrated true dungeons) are added. Reset is 3 days for all three, capacity 6–8, 2 NPC parties.
- **A cheap, reliable precision win:** let the board pick hunting grounds / sites from the atlas inventory of the branch's
  home landscape (sub-area names, H "Jagdgebiete", F forests, R ruins, local sites). The existing name-binding in
  `projection.js` would then place markers exactly, with no new marker mechanics. But the engine would need the list (today it
  never reads plates) – e.g. an engine-side read-only extract of names per landscape, or seeding them `known:'unknown'` like
  `seedPlaces` does.
- **Level variety without scaling:** the 3C danger grades plus engine windows could give each sub-area a stable level window
  independent of the player (e.g. Plover Reach "ruhig" → L1–3 intro hunts; Scarp Steps "gefährlich" → L4–7; Wolf Steam "sehr
  gefährlich" → L8–14). Needs a user decision because ENT-484 says the grade is "eine Erwartung ohne feste Ranggrenzen".
- **First-board L1–4 combat contract:** every start city has at least one G1/G2 sub-area adjacent (Plover Reach, Lantern Edge,
  Plank Meadows / Pippin Banks), matching engine "managed/wild" windows L1–3 (and today's engine-made L1 intro hunt).
- **Creative quest seeds are already authored:** 26 ruins, 53 sites, 14 expeditions, 28 rank-banded "Spielräume", 16 Ashbridge
  March hooks, address book clients (Lost Company "Namen vermisster Trupps", Contract Court, The Measure hound trials, False
  Tracks tracker school, Nine Names memorial grove, temple wardens' lodge…). They are all [UI-ONLY]/[RESEARCH] – none has engine
  state; using them needs either a content extract or narrator-side context.
- **Escort/route quests** would need an itinerary written in the projection's format ("A → B via `<road>`") by the engine when
  the contract is booked; the 69 roads with stop lists are the natural source.
- **Margins** (north/south) cannot host quests reliably until the engine has realm ids for them.

---

## 11. Open questions / surprises

1. Should the engine get a read-only copy of the atlas *names* (landscapes, sub-areas, H/F/R/D/site) so the board can target
   them – or should the atlas stay purely visual (WERKSTATT §5 keeps "sämtliche Gebietsgrenzen" out of the model context, but
   says nothing about names)?
2. Is the 3C "übliche Gefahr" allowed to drive level windows of hunts (contradicts ENT-484's wording), or must danger stay
   population-based (established by hunts/narration)?
3. Will the planned upper-F dungeons (I-P7: Howling Cleft, Scarp Hold) be built? Without them, the "one clearable dungeon"
   rule leaves capitals and most towns without clear offers.
4. Should ENT-478's ban on narrated cities/great regions be enforced in `place_refs.js` (today the engine allows it and the atlas
   hides unmatched settlements)?
5. Margins: give `margin.north`/`margin.south` engine realm ids (and settlements) before any quest can lead there?
6. Escort map lines: who writes the "Route: A → B via `<road>`" itinerary – the engine at booking from the road table, or the
   narrator/board? Today nobody, so the feature is test-only.
7. The atlas has 12 Guild halls but the engine 6; are the 6 template halls (Charterford, Loomhaven, Chalkport, Waywain, Spearbeck,
   Cairnwall) intended board locations?
8. The 29 fantastic families need an anchor mapping (or species entries) if quests are to use them as hunt prey.
9. Surprise: even the six ENT-289 start landscapes (Ashbridge March, Thornfell, Alder Vale, Westmoor, Glassmere Lakelands,
   Spring Hills) exist only in the UI plates; the engine's "Ashbridge countryside" is the only area the board knows around
   Ashbridge.
10. Surprise: the product plates deliberately contain no danger, visibility or life data (`stage_world.test.js:28`), so the
    in-product atlas cannot currently show "Gefahrenberichte" – the Kartentisch probe could only because it used research data.
