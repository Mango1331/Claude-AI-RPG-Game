## Situation ivo:30

### Zustand vor dem Zug (gekürzt)
Ort: Adventurers' Guild hall, Alderwatch (loc.alderwatch.guild_hall), Uhr: Tag 2 12:20
Anwesend: Alaric (pc); Serra (npc.clerkalderwatch)
Spielfigur: Alaric, Stufe 6 mage, HP 105 MP 131 STA 100, Gold 120
Inventar: small_pouch×1, obj.guild_plate×1, obj.loot.river_slime.gel.f×3, obj.loot.enc_t21.mon_creaturegrainimpsign.1×1, obj.t59.primer_of_ward×1, obj.loot.splitwater_pike.scale.f×5, obj.loot.splitwater_pike.tooth.f×2, obj.slip.the_gallery_warden×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_arcane_staff_r2, armor=starter_light_robes
Offene Aufträge: The Gallery Warden [active]; A bough spirit in Crownmeet [listed]; 2 reed serpents in Reedmere [listed]; A mud spirit in Reedmere [listed]

### Eingabe des Spielers
I head for the gate of Old Crown Catacombs, keeping out of sight.

### Antwort des Erzählers
He slipped out of the Guild hall without a word to Serra, whose quill had already gone back to her ledger, and took the west road out of Alderwatch under the midday sun. The traffic thinned fast once the orchards gave way to open vale — a cart of fodder, a shepherd with two dogs and no interest in him — and he walked the verge rather than the crown of the road, letting the hedgerows keep him.

An hour of it. The vale's green deepened toward the river flats, and then the land rose into a low shelf of old stone where the road forgot itself: a track of ruts and weeds climbing to a broken wall, and beyond the wall the ruined chapel.

It sat squat against the sky, roofless, its windows nothing but gaps in the flint. Nettles grew where a nave had been. Below and to one side, half-hidden by a slope of rubble, the stair went down — a stone descent into the hill, its mouth dark even in full daylight.

And it was watched. A warden stood at the top of the stair, robed in temple grey, a staff of warded oak resting against the wall beside her. She had a stool. She had a jug. She had the settled patience of someone whose whole afternoon was the top of those stairs, and she turned her head now and then to glance down the descent, listening.

Alaric kept to the wall's shadow where the rubble spilled off the slope, out of the sightline she kept, and worked his way around toward the stair from the side where the nettles stood chest-high. A bee worked the flowers beside his ear. Somewhere below the ground, faint on the still air, came a sound like a slow dry scraping — bone across stone, or the memory of it.

The stair mouth waited thirty paces off, and the warden's stool creaked as she shifted her weight.

### In allen Varianten gleich gebucht
- scene.moved {"at":"loc.old_crown_catacombs","location":"realm.valedorn_crown","place":"Old Crown Catacombs","reset_present":true,"track_history":true}
- place.updated {"id":"loc.old_crown_catacombs","set":{"visited":{}}}
- place.updated {"id":"loc.old_crown_catacombs","set":{"known":"visited","visited":{}}}
- intent.set {"intent":{"id":"intent.6","goal":"reach Old Crown Catacombs","place":"loc.old_crown_catacombs","status":"done","updated":{},"quote":"I go to the gate of Old Crown Catacombs","why":"he arrived at Old Crown Catacombs"}}
- time.advanced {"minutes":60,"why":"travel","travellers":["pc"]}
- resource.changed {"id":"pc","resource":"mp","value":139,"why":"travel","fraction":3600}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2240}

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 5
- entity.created {"entity":{"id":"npc.warden","kind":"npc","name":null,"descriptors":["warden","robed in temple grey","staff of warded oak"],"traits":"robed in temple grey, staff of warded oak","status":"alive","location":"realm.valedorn_crown","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.warden","band":null}
- scene.tactical {"id":"npc.warden","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.warden","p":"occupation","o":"warden","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.warden","p":"armed","o":"staff of warded oak","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.updated {"id":"npc.warden","set":{"home":"loc.old_crown_catacombs"}}
- fact.ended {"id":"f.npc_warden.occupation.914cff2c.t42","until":{},"reason":"superseded by npc.warden occupation temple warden"}
- fact.asserted {"fact":{"s":"npc.warden","p":"occupation","o":"temple warden","until":null,"visibility":"public","importance":0.5,"hard":false}}
- scene.concealed {"ids":[]}
- scene.awareness {"id":"npc.warden","level":"aware"}
- check.recorded {"label":"Stealth (AGI 11) vs Detection of warden (PER 5)","actor_score":11,"opposition":5,"chance":68.75,"roll":90,"success":false,"note":null,"what":"arrival stealth","at":"loc.old_crown_catacombs"}
- knowledge.gained {"who":"npc.warden","about":"f.pc.appearance","stance":"knows"}

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.updated {"id":"npc.clerkalderwatch","set":{"away":{"where":null}}}
- entity.created {"entity":{"id":"npc.templewardenstair","kind":"npc","name":null,"source_ref":"npc.templewardenstair","descriptors":["temple warden","robed in temple grey, warded oak staff, "],"traits":"robed in temple grey, warded oak staff, stool and jug, watching the stair mouth","status":"alive","location":"realm.valedorn_crown","created":{"turn":42,"minute":2240},"source":{"kind":"narration","msg":90},"card" …(gekürzt)
- scene.entered {"id":"npc.templewardenstair","band":null}
- scene.tactical {"id":"npc.templewardenstair","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"occupation","o":"temple warden","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.templewardenstair","p":"armed","o":"staff of warded oak","until":null,"visibility":"public","importance":0.5,"hard":false}}
- scene.position {"id":"npc.templewardenstair","band":"MEDIUM","cover":"none"}
- scene.awareness {"id":"npc.templewardenstair","level":"unaware"}
- thread.set {"thread":{"text":"A slow dry scraping, like bone across stone, sounds faintly from below the ground beneath the ruined chapel","kind":"sign","status":"open","updated":{},"at":"loc.old_crown_catacombs","recall_at":"loc.old_crown_catacombs"}}
- scene.concealed {"ids":[]}
- scene.awareness {"id":"npc.templewardenstair","level":"aware"}
- check.recorded {"label":"Stealth (AGI 11) vs Detection of temple warden (PER 5)","actor_score":11,"opposition":5,"chance":68.75,"roll":90,"success":false,"note":null,"what":"arrival stealth","at":"loc.old_crown_catacombs"}
- knowledge.gained {"who":"npc.templewardenstair","about":"f.pc.appearance","stance":"knows"}

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"npc.wardenstair","kind":"npc","name":null,"source_ref":"npc.wardenstair","descriptors":["temple warden","robed in temple grey, staff of warded oa"],"traits":"robed in temple grey, staff of warded oak against the wall, stool and jug, watching the stair mouth","status":"alive","location":"realm.valedorn_crown","created":{"turn":42,"minute":2240},"source":{"kind":"narration","msg":90 …(gekürzt)
- scene.entered {"id":"npc.wardenstair","band":null}
- fact.asserted {"fact":{"s":"npc.wardenstair","p":"occupation","o":"temple warden","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.wardenstair","p":"armed","o":"staff of warded oak","until":null,"visibility":"public","importance":0.5,"hard":false}}
- scene.position {"id":"npc.wardenstair","band":"LONG","cover":"none"}
- fact.ended {"id":"f.npc_wardenstair.occupation.02f6600f.t42","until":{},"reason":"superseded by npc.wardenstair occupation temple warden keeping watch over the catacombs stair"}
- fact.asserted {"fact":{"s":"npc.wardenstair","p":"occupation","o":"temple warden keeping watch over the catacombs stair","until":null,"visibility":"public","importance":0.5,"hard":false}}
- thread.set {"thread":{"text":"a slow dry scraping, bone across stone, faint from below the ground beneath the ruined chapel","kind":"mystery","status":"open","updated":{},"at":"loc.old_crown_catacombs","recall_at":"loc.old_crown_catacombs"}}
- scene.concealed {"ids":[]}
- scene.awareness {"id":"npc.wardenstair","level":"aware"}
- check.recorded {"label":"Stealth (AGI 11) vs Detection of temple warden (PER 5)","actor_score":11,"opposition":5,"chance":68.75,"roll":90,"success":false,"note":null,"what":"arrival stealth","at":"loc.old_crown_catacombs"}
- knowledge.gained {"who":"npc.wardenstair","about":"f.pc.appearance","stance":"knows"}

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 0
- scene.concealed {"ids":["pc"]}
- check.recorded {"label":"Stealth","automatic":true,"success":true,"note":"nobody present to notice (automatic, no roll)","what":"arrival stealth","at":"loc.old_crown_catacombs"}

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 4
- feature.set {"feature":{"id":"feat.1","at":"loc.old_crown_catacombs","name":"stone descent","kind":"obstacle","hidden":false,"status":"active","trigger":"enter","stat":"AGI","difficulty":"moderate","harm":null,"on":null,"found":{"how":"seen"},"history":[{"what":"established"}]}}
- fact.asserted {"fact":{"s":"temple warden","p":"patience","o":"settled, whole afternoon on the stairs","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"Old Crown Catacombs","p":"access","o":"stone descent into the hill, mouth dark even in full daylight","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"Old Crown Catacombs","p":"sound","o":"slow dry scraping — bone across stone, or the memory of it","until":null,"visibility":"public","importance":0.5,"hard":false}}
- thread.set {"thread":{"id":"thread.t14.1","text":"Master Volker offers ward lessons paid in copper and a day's labour, not gold: a first test lesson of one copper and one afternoon at his cellar door, and only if he is not bored will they discuss the second lesson's price","kind":"request","status":"resolved","since":{"turn":14,"minute":690},"updated":{"turn":42,"minute":2240},"source":{"kind":"narration","m …(gekürzt)
- scene.concealed {"ids":["pc"]}
- check.recorded {"label":"Stealth","automatic":true,"success":true,"note":"nobody present to notice (automatic, no roll)","what":"arrival stealth","at":"loc.old_crown_catacombs"}

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"npc.p_warden","kind":"npc","name":null,"descriptors":["warden","robed in temple grey","staff of warded oak","p_warden"],"traits":"robed in temple grey, staff of warded oak","status":"alive","location":"realm.valedorn_crown","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.p_warden","band":null}
- scene.tactical {"id":"npc.p_warden","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.p_warden","p":"occupation","o":"warden","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.p_warden","p":"armed","o":"staff","until":null,"visibility":"public","importance":0.5,"hard":false}}
- scene.concealed {"ids":[]}
- scene.awareness {"id":"npc.p_warden","level":"aware"}
- check.recorded {"label":"Stealth (AGI 11) vs Detection of warden (PER 5)","actor_score":11,"opposition":5,"chance":68.75,"roll":90,"success":false,"note":null,"what":"arrival stealth","at":"loc.old_crown_catacombs"}
- knowledge.gained {"who":"npc.p_warden","about":"f.pc.appearance","stance":"knows"}

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 0
- scene.concealed {"ids":["pc"]}
- check.recorded {"label":"Stealth","automatic":true,"success":true,"note":"nobody present to notice (automatic, no roll)","what":"arrival stealth","at":"loc.old_crown_catacombs"}