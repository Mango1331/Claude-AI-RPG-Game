## Situation ivo:32

### Zustand vor dem Zug (gekürzt)
Ort: Old Crown Catacombs (loc.old_crown_catacombs), Uhr: Tag 2 13:20
Anwesend: Alaric (pc); robed in temple grey, warded oak staff, stool and jug, watching the stair mouth (npc.templewardenstair)
Spielfigur: Alaric, Stufe 6 mage, HP 105 MP 139 STA 100, Gold 120
Inventar: small_pouch×1, obj.guild_plate×1, obj.loot.river_slime.gel.f×3, obj.loot.enc_t21.mon_creaturegrainimpsign.1×1, obj.t59.primer_of_ward×1, obj.loot.splitwater_pike.scale.f×5, obj.loot.splitwater_pike.tooth.f×2, obj.slip.the_gallery_warden×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_arcane_staff_r2, armor=starter_light_robes
Offene Aufträge: The Gallery Warden [active]; A bough spirit in Crownmeet [listed]; 2 reed serpents in Reedmere [listed]; A mud spirit in Reedmere [listed]

### Eingabe des Spielers
I enter Old Crown Catacombs, keeping out of sight.

### Antwort des Erzählers
He left the warden to her jug and went down into the dark, keeping his boots soft on the treads. The stair was old work, each step worn to a hollow in the middle, and the air changed within ten steps of the top — cooler, damper, with a smell like a cellar and a wet stone, and under it something older, the dry dust-and-iron scent of bones that had lain a long time.

The scraping went on below, and grew no nearer and no farther for a while, and then stopped, which was worse.

Lamps burned in niches along the descent — temple work, little iron lamps with oil in them, throwing small circles of light on walls of mortared rubble. Between the pools of light the dark was honest dark. He kept to the shadows between two lamps where the wall was furred with pale moss, and moved when the light shifted, which was often enough to make a slow thing of it.

The stair turned twice and ended on a landing, and the landing opened into the first gallery.

It was a long low room of stone, its ceiling held up by squat pillars, and along its walls ran niches like bread ovens — some empty, some holding bones still laid out with something like care, brown and pale in the lamplight. Chains hung at intervals from hooks in the ceiling, and one of them held the rusted shape of a candelabrum. The floor was cracked flagstone, dust on it, and a scatter of old candle stubs near the entrance where someone had once worked by their light.

Two of the risen ones stood in the middle of it, at the far end of the gallery.

They had the look of skeletons given a second job to do: bone yellow-grey, joints pinned with old wire and a little leather, each with a short sword hanging from a baldric of rotted leather and a round shield slung on its back. They stood a body's length apart, not moving, not rattling, just — standing, facing each other as if in the middle of some patient disagreement. One of them turned its head, slow as a millstone, and looked at nothing in particular near the entrance.

The warden had said pairs. There were the pairs.

The gallery offered him its middle: a broken pillar at the mouth of it, three steps in, and beyond that only flagstone and dust between him and them. The lamps made their circles. One of the risen ones shifted its weight, and the dry grinding of its neck ran out through the quiet like a file on stone.

Down the stair behind him, far below, something scraped once — and then the catacombs went silent again, all of them, him and the two standing bones and whatever else held its breath deeper in.

### In allen Varianten gleich gebucht
- place.created {"place":{"id":"loc.old_crown_catacombs.l1_s1","name":"part 1 of level 1","kind":"interior","parent":"loc.old_crown_catacombs","realm":"realm.valedorn_crown","tags":[],"level":1,"section":1}}
- link.set {"link":{"id":"link.1","a":"loc.old_crown_catacombs","b":"loc.old_crown_catacombs.l1_s1","name":null,"both":true,"hidden":false,"feature":null,"dir":null,"found":{"how":"dungeon"}}}
- entity.updated {"id":"npc.templewardenstair","set":{"at":"loc.old_crown_catacombs"}}
- scene.moved {"at":"loc.old_crown_catacombs.l1_s1","location":"realm.valedorn_crown","place":"Old Crown Catacombs › part 1 of level 1","reset_present":true,"track_history":true}
- place.updated {"id":"loc.old_crown_catacombs.l1_s1","set":{"visited":{}}}
- dungeon.part {"id":"loc.old_crown_catacombs","cycle":1,"instance":"l1c1","floor":1,"at":"loc.old_crown_catacombs.l1_s1"}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc"]}
- resource.changed {"id":"pc","resource":"mp","value":141,"why":"travel","fraction":4500}
- scene.entered {"id":"mon.old_crown_catacombs_c1_l1_e1_1","band":"MEDIUM"}
- scene.entered {"id":"mon.old_crown_catacombs_c1_l1_e1_2","band":"MEDIUM"}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"habitat":"loc.old_crown_catacombs","life_stage":"adult"}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"habitat":"loc.old_crown_catacombs","life_stage":"adult"}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"group":"old_crown_catacombs_c1_l1_e1"}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"group":"old_crown_catacombs_c1_l1_e1"}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"level":4,"type":"normal","slot":{"dungeon":"loc.old_crown_catacombs","cycle":1,"floor":1,"id":"bones","role":"minion","instance":"l1c1"}}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"level":5,"type":"normal","slot":{"dungeon":"loc.old_crown_catacombs","cycle":1,"floor":1,"id":"bones","role":"minion","instance":"l1c1"}}}

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"mon.old_crown_catacombs_c1_l1_e1_1","kind":"creature","name":null,"descriptors":["pinned joints, short sword on baldric, r","old_crown_catacombs_c1_l1_e1 1"],"traits":"pinned joints, short sword on baldric, round shield slung on back","status":"alive","location":"realm.valedorn_crown","created":{"turn":44,"minute":2255},"source":{"kind":"narration","msg":94},"card":{},"species":"r …(gekürzt)
- entity.created {"entity":{"id":"mon.old_crown_catacombs_c1_l1_e1_2","kind":"creature","name":null,"descriptors":["pinned joints, short sword on baldric, r","old_crown_catacombs_c1_l1_e1 2"],"traits":"pinned joints, short sword on baldric, round shield slung on back","status":"alive","location":"realm.valedorn_crown","created":{"turn":44,"minute":2255},"source":{"kind":"narration","msg":94},"card":{},"species":"r …(gekürzt)
- dungeon.slot {"id":"loc.old_crown_catacombs","cycle":1,"instance":"l1c1","floor":1,"slot":"bones","set":{"entities":["mon.old_crown_catacombs_c1_l1_e1_1","mon.old_crown_catacombs_c1_l1_e1_2"],"at":"loc.old_crown_catacombs.l1_s1","met_turn":44}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":4,"rank":"F","type":"normal","max_hp":48,"atk":17,"def":4,"mdef":1,"init":9,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs.l1_s1"}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":5,"rank":"F","type":"normal","max_hp":54,"atk":19,"def":4,"mdef":1,"init":10,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs.l1_s1"}}
- scene.position {"id":"mon.old_crown_catacombs_c1_l1_e1_1","band":"LONG","cover":"none"}
- scene.position {"id":"mon.old_crown_catacombs_c1_l1_e1_2","band":"LONG","cover":"none"}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_1","level":"suspicious"}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_2","level":"suspicious"}
- thread.set {"thread":{"text":"The slow dry scraping from below the stair stopped for a while, then scraped once far below and fell silent again.","kind":"sign","status":"open","updated":{},"at":"loc.old_crown_catacombs","recall_at":"loc.old_crown_catacombs","who":["npc.templewardenstair"]}}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2255}
- scene.concealed {"ids":["pc"]}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_1","level":"unaware"}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_2","level":"unaware"}
- check.recorded {"label":"Stealth (AGI 11) vs Detection of pinned joints, short sword on baldric, r (PER 5)","actor_score":11,"opposition":5,"chance":68.75,"roll":18,"success":true,"note":null,"what":"arrival stealth","at":"loc.old_crown_catacombs.l1_s1"}

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"mon.old_crown_catacombs_c1_l1_e1_1","kind":"creature","name":null,"descriptors":["wire-pinned skeletons, each with a short","old_crown_catacombs_c1_l1_e1 1"],"traits":"wire-pinned skeletons, each with a short sword and a round shield slung on its back","status":"alive","location":"realm.valedorn_crown","created":{"turn":44,"minute":2255},"source":{"kind":"narration","msg":94},"car …(gekürzt)
- entity.created {"entity":{"id":"mon.old_crown_catacombs_c1_l1_e1_2","kind":"creature","name":null,"descriptors":["wire-pinned skeletons, each with a short","old_crown_catacombs_c1_l1_e1 2"],"traits":"wire-pinned skeletons, each with a short sword and a round shield slung on its back","status":"alive","location":"realm.valedorn_crown","created":{"turn":44,"minute":2255},"source":{"kind":"narration","msg":94},"car …(gekürzt)
- dungeon.slot {"id":"loc.old_crown_catacombs","cycle":1,"instance":"l1c1","floor":1,"slot":"bones","set":{"entities":["mon.old_crown_catacombs_c1_l1_e1_1","mon.old_crown_catacombs_c1_l1_e1_2"],"at":"loc.old_crown_catacombs.l1_s1","met_turn":44}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":4,"rank":"F","type":"normal","max_hp":48,"atk":17,"def":4,"mdef":1,"init":9,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs.l1_s1"}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":5,"rank":"F","type":"normal","max_hp":54,"atk":19,"def":4,"mdef":1,"init":10,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs.l1_s1"}}
- scene.position {"id":"mon.old_crown_catacombs_c1_l1_e1_1","band":"MEDIUM","cover":"none"}
- scene.position {"id":"mon.old_crown_catacombs_c1_l1_e1_2","band":"MEDIUM","cover":"none"}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_1","level":"suspicious"}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_2","level":"suspicious"}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2255}
- scene.concealed {"ids":["pc"]}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_1","level":"unaware"}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_2","level":"unaware"}
- check.recorded {"label":"Stealth (AGI 11) vs Detection of wire-pinned skeletons, each with a short (PER 5)","actor_score":11,"opposition":5,"chance":68.75,"roll":18,"success":true,"note":null,"what":"arrival stealth","at":"loc.old_crown_catacombs.l1_s1"}

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"mon.old_crown_catacombs_c1_l1_e1_1","kind":"creature","name":null,"descriptors":["old_crown_catacombs_c1_l1_e1 1"],"traits":"","status":"alive","location":"realm.valedorn_crown","card":{},"species":"risen bones","anchor":"skeleton"}}
- entity.created {"entity":{"id":"mon.old_crown_catacombs_c1_l1_e1_2","kind":"creature","name":null,"descriptors":["old_crown_catacombs_c1_l1_e1 2"],"traits":"","status":"alive","location":"realm.valedorn_crown","card":{},"species":"risen bones","anchor":"skeleton"}}
- dungeon.slot {"id":"loc.old_crown_catacombs","cycle":1,"instance":"l1c1","floor":1,"slot":"bones","set":{"entities":["mon.old_crown_catacombs_c1_l1_e1_1","mon.old_crown_catacombs_c1_l1_e1_2"],"at":"loc.old_crown_catacombs.l1_s1","met_turn":44}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":4,"rank":"F","type":"normal","max_hp":48,"atk":17,"def":4,"mdef":1,"init":9,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs.l1_s1"}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":5,"rank":"F","type":"normal","max_hp":54,"atk":19,"def":4,"mdef":1,"init":10,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs.l1_s1"}}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2255}
- scene.concealed {"ids":["pc"]}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_1","level":"unaware"}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_2","level":"unaware"}
- check.recorded {"label":"Stealth (AGI 11) vs Detection of old_crown_catacombs_c1_l1_e1 1 (PER 5)","actor_score":11,"opposition":5,"chance":68.75,"roll":18,"success":true,"note":null,"what":"arrival stealth","at":"loc.old_crown_catacombs.l1_s1"}

#### Variante D — Extraktion FEHLGESCHLAGEN – nur die Grundbuchungen der Engine, Zug als unvollständig markiert; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"mon.old_crown_catacombs_c1_l1_e1_1","kind":"creature","name":null,"descriptors":["old_crown_catacombs_c1_l1_e1 1"],"traits":"","status":"alive","location":"realm.valedorn_crown","card":{},"species":"risen bones","anchor":"skeleton"}}
- entity.created {"entity":{"id":"mon.old_crown_catacombs_c1_l1_e1_2","kind":"creature","name":null,"descriptors":["old_crown_catacombs_c1_l1_e1 2"],"traits":"","status":"alive","location":"realm.valedorn_crown","card":{},"species":"risen bones","anchor":"skeleton"}}
- dungeon.slot {"id":"loc.old_crown_catacombs","cycle":1,"instance":"l1c1","floor":1,"slot":"bones","set":{"entities":["mon.old_crown_catacombs_c1_l1_e1_1","mon.old_crown_catacombs_c1_l1_e1_2"],"at":"loc.old_crown_catacombs.l1_s1","met_turn":44}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":4,"rank":"F","type":"normal","max_hp":48,"atk":17,"def":4,"mdef":1,"init":9,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs.l1_s1"}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":5,"rank":"F","type":"normal","max_hp":54,"atk":19,"def":4,"mdef":1,"init":10,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs.l1_s1"}}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2255}
- scene.concealed {"ids":["pc"]}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_1","level":"unaware"}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_2","level":"unaware"}
- check.recorded {"label":"Stealth (AGI 11) vs Detection of old_crown_catacombs_c1_l1_e1 1 (PER 5)","actor_score":11,"opposition":5,"chance":68.75,"roll":18,"success":true,"note":null,"what":"arrival stealth","at":"loc.old_crown_catacombs.l1_s1"}

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 4
- scene.moved {"at":"loc.old_crown_catacombs","location":"realm.valedorn_crown","place":"Old Crown Catacombs","reset_present":true,"track_history":true}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc"]}
- resource.changed {"id":"pc","resource":"mp","value":143,"why":"travel","fraction":5400}
- quest.detailed {"id":"quest.the_gallery_warden","note":"The Gallery Warden is in the first gallery of Old Crown Catacombs, level 1.","schedule":null}
- entity.created {"entity":{"id":"mon.old_crown_catacombs_c1_l1_e1_1","kind":"creature","name":null,"descriptors":["old_crown_catacombs_c1_l1_e1 1"],"traits":"","status":"alive","location":"realm.valedorn_crown","card":{},"species":"risen bones","anchor":"skeleton"}}
- entity.created {"entity":{"id":"mon.old_crown_catacombs_c1_l1_e1_2","kind":"creature","name":null,"descriptors":["old_crown_catacombs_c1_l1_e1 2"],"traits":"","status":"alive","location":"realm.valedorn_crown","card":{},"species":"risen bones","anchor":"skeleton"}}
- dungeon.slot {"id":"loc.old_crown_catacombs","cycle":1,"instance":"l1c1","floor":1,"slot":"bones","set":{"entities":["mon.old_crown_catacombs_c1_l1_e1_1","mon.old_crown_catacombs_c1_l1_e1_2"],"at":"loc.old_crown_catacombs","met_turn":44}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":4,"rank":"F","type":"normal","max_hp":48,"atk":17,"def":4,"mdef":1,"init":9,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs"}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":5,"rank":"F","type":"normal","max_hp":54,"atk":19,"def":4,"mdef":1,"init":10,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs"}}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2270}

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 2
- entity.created {"entity":{"id":"mon.old_crown_catacombs_c1_l1_e1_1","kind":"creature","name":null,"descriptors":["old_crown_catacombs_c1_l1_e1 1"],"traits":"","status":"alive","location":"realm.valedorn_crown","card":{},"species":"risen bones","anchor":"skeleton"}}
- entity.created {"entity":{"id":"mon.old_crown_catacombs_c1_l1_e1_2","kind":"creature","name":null,"descriptors":["old_crown_catacombs_c1_l1_e1 2"],"traits":"","status":"alive","location":"realm.valedorn_crown","card":{},"species":"risen bones","anchor":"skeleton"}}
- dungeon.slot {"id":"loc.old_crown_catacombs","cycle":1,"instance":"l1c1","floor":1,"slot":"bones","set":{"entities":["mon.old_crown_catacombs_c1_l1_e1_1","mon.old_crown_catacombs_c1_l1_e1_2"],"at":"loc.old_crown_catacombs.l1_s1","met_turn":44}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":4,"rank":"F","type":"normal","max_hp":48,"atk":17,"def":4,"mdef":1,"init":9,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs.l1_s1"}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":5,"rank":"F","type":"normal","max_hp":54,"atk":19,"def":4,"mdef":1,"init":10,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs.l1_s1"}}
- scene.position {"id":"mon.old_crown_catacombs_c1_l1_e1_1","band":"MEDIUM","cover":"none"}
- scene.position {"id":"mon.old_crown_catacombs_c1_l1_e1_2","band":"MEDIUM","cover":"none"}
- fact.asserted {"fact":{"s":"mon.old_crown_catacombs_c1_l1_e1_1","p":"desc","o":"bone yellow-grey, joints pinned with old wire and a little leather, each with a short sword hanging from a baldric of rotted leather and a round shield slung on its back","since":{"turn":44,"minute":2255},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg":94,"b …(gekürzt)
- fact.asserted {"fact":{"s":"mon.old_crown_catacombs_c1_l1_e1_1","p":"behavior","o":"standing, facing each other as if in the middle of some patient disagreement, not moving, not rattling, slow as a millstone, just standing, shifting its weight, dry grinding of its neck","since":{"turn":44,"minute":2255},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"na …(gekürzt)
- fact.asserted {"fact":{"s":"mon.old_crown_catacombs_c1_l1_e1_1","p":"voice","o":"dry grinding of its neck like a file on stone","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.old_crown_catacombs_c1_l1_e1_1","p":"agenda","o":"standing, facing each other as if in the middle of some patient disagreement","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.old_crown_catacombs","p":"desc","o":"lamps in niches along the descent, walls of mortared rubble, furred with pale moss, stair turns twice and ends on a landing, opening into the first gallery, a long low room of stone, ceiling held up b","since":{"turn":44,"minute":2255},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"na …(gekürzt)
- fact.asserted {"fact":{"s":"loc.old_crown_catacombs","p":"smell","o":"cooler, damper, with a smell like a cellar and a wet stone, and under it something older, the dry dust-and-iron scent of bones that had lain a long time","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.old_crown_catacombs","p":"sound","o":"scraping went on below, and grew no nearer and no farther for a while, and then stopped, which was worse, down the stair behind him, far below, something scraped once — and then the catacombs went sil","since":{"turn":44,"minute":2255},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":" …(gekürzt)
- fact.asserted {"fact":{"s":"loc.old_crown_catacombs","p":"light","o":"lamps burned in niches along the descent, little iron lamps with oil in them, throwing small circles of light on walls of mortared rubble, between the pools of light the dark was honest dark, the lamp","since":{"turn":44,"minute":2255},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind": …(gekürzt)
- fact.asserted {"fact":{"s":"loc.old_crown_catacombs","p":"feature","o":"stair was old work, each step worn to a hollow in the middle, the stair turns twice and ends on a landing, opening into the first gallery, a long low room of stone, ceiling held up by squat pillars, n","since":{"turn":44,"minute":2255},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind …(gekürzt)
- fact.asserted {"fact":{"s":"loc.old_crown_catacombs","p":"feature","o":"lamps in niches along the descent, little iron lamps with oil in them, throwing small circles of light on walls of mortared rubble, between the pools of light the dark was honest dark, the lamps made ","since":{"turn":44,"minute":2255},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind …(gekürzt)
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2255}
- scene.concealed {"ids":["pc"]}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_1","level":"unaware"}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_2","level":"unaware"}
- check.recorded {"label":"Stealth (AGI 11) vs Detection of old_crown_catacombs_c1_l1_e1 1 (PER 5)","actor_score":11,"opposition":5,"chance":68.75,"roll":18,"success":true,"note":null,"what":"arrival stealth","at":"loc.old_crown_catacombs.l1_s1"}

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 2
- entity.created {"entity":{"id":"mon.old_crown_catacombs_c1_l1_e1_1","kind":"creature","name":null,"descriptors":["old_crown_catacombs_c1_l1_e1 1"],"traits":"","status":"alive","location":"realm.valedorn_crown","card":{},"species":"risen bones","anchor":"skeleton"}}
- entity.created {"entity":{"id":"mon.old_crown_catacombs_c1_l1_e1_2","kind":"creature","name":null,"descriptors":["old_crown_catacombs_c1_l1_e1 2"],"traits":"","status":"alive","location":"realm.valedorn_crown","card":{},"species":"risen bones","anchor":"skeleton"}}
- dungeon.slot {"id":"loc.old_crown_catacombs","cycle":1,"instance":"l1c1","floor":1,"slot":"bones","set":{"entities":["mon.old_crown_catacombs_c1_l1_e1_1","mon.old_crown_catacombs_c1_l1_e1_2"],"at":"loc.old_crown_catacombs.l1_s1","met_turn":44}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":4,"rank":"F","type":"normal","max_hp":48,"atk":17,"def":4,"mdef":1,"init":9,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs.l1_s1"}}
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":5,"rank":"F","type":"normal","max_hp":54,"atk":19,"def":4,"mdef":1,"init":10,"attack":{"name":"Bony strike","damage_type":"physical","range":"ENGAGED"}},"met_at":"loc.old_crown_catacombs.l1_s1"}}
- scene.position {"id":"mon.old_crown_catacombs_c1_l1_e1_1","band":"MEDIUM","cover":"partial"}
- scene.position {"id":"mon.old_crown_catacombs_c1_l1_e1_2","band":"MEDIUM","cover":"partial"}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_1","level":"unaware"}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_2","level":"unaware"}
- fact.asserted {"fact":{"s":"the gallery","p":"has_a_broken_pillar","o":"at the mouth of it, three steps in","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the gallery","p":"has_chains","o":"hanging from hooks in the ceiling","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the gallery","p":"has_niches","o":"like bread ovens, some empty, some holding bones","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the gallery","p":"has_a_candelabrum","o":"rusted, hanging from one chain","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the gallery","p":"has_a_floor","o":"of cracked flagstone, dust on it","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the gallery","p":"has_candle_stubs","o":"near the entrance, scattered","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the gallery","p":"has_lamps","o":"in niches, iron, oil-burning","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the stair","p":"has_worn_steps","o":"each hollowed in the middle","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the air","p":"has_changed","o":"within ten steps of the top: cooler, damper, with cellar and wet stone smell","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the air","p":"has_a_scent","o":"like dry dust and iron — bones that have lain long","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the scraping","p":"has_stopped","o":"below the stair, and then the catacombs went silent","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the scraping","p":"was_heard","o":"below the stair, and grew no nearer or farther","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the warden","p":"said","o":"pairs","until":null,"visibility":"public","importance":0.5,"hard":false}}
- thread.set {"thread":{"id":"thread.t42.1","text":"The slow dry scraping from below the stair: the Temple Warden says it is old bones settling on the second stair most days, some days it isn't","kind":"sign","status":"resolved","since":{"turn":42,"minute":2240},"updated":{"turn":44,"minute":2255},"source":{"kind":"narration","msg":90},"at":"loc.old_crown_catacombs","recall_at":"loc.old_crown_catacombs","resol …(gekürzt)
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2255}
- scene.concealed {"ids":["pc"]}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_1","level":"unaware"}
- scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_2","level":"unaware"}
- check.recorded {"label":"Stealth (AGI 11) vs Detection of old_crown_catacombs_c1_l1_e1 1 (PER 5)","actor_score":11,"opposition":5,"chance":68.75,"roll":18,"success":true,"note":null,"what":"arrival stealth","at":"loc.old_crown_catacombs.l1_s1"}