## Situation ivo:64

### Zustand vor dem Zug (gekürzt)
Ort: Adventurers' Guild hall, Alderwatch (loc.alderwatch.guild_hall), Uhr: Tag 2 19:05
Anwesend: Alaric (pc); Serra (npc.clerkalderwatch); Lisbet Keeling (npc.lisbet_keeling); tall armoured sentry figure standing at a plinth in the long bone-strewn room, facing the far dark (mon.old_crown_catacombs_c1_l1_e3); Hendrik (npc.hendrik); woman with rolled sleeves wiping the bar, talks to customers as she works (npc.mitreandkeybarmaid)
Spielfigur: Alaric, Stufe 8 mage, HP 121 MP 180 STA 100, Gold 120
Inventar: small_pouch×1, obj.guild_plate×1, obj.loot.river_slime.gel.f×3, obj.loot.enc_t21.mon_creaturegrainimpsign.1×1, obj.t59.primer_of_ward×1, obj.loot.splitwater_pike.scale.f×5, obj.loot.splitwater_pike.tooth.f×2, obj.slip.the_gallery_warden×1, obj.loot.risen_bones.bone.f×3, obj.loot.risen_bones.dust.f×1, obj.loot.armoured_sentry.bone.f×2, obj.loot.armoured_sentry.dust.f×1, obj.loot.restless_skeleton.bone.f×3, obj.loot.restless_skeleton.dust.f×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_arcane_staff_r2, armor=starter_light_robes
Offene Aufträge: The Gallery Warden [active]; A bough spirit in Crownmeet [listed]; 2 reed serpents in Reedmere [listed]; A mud spirit in Reedmere [listed]

### Eingabe des Spielers
"Alaric, Guild. I used to work a ferry. Is anyone still stranded at the crossing?" I help the barmaid steady the injured man.

### Antwort des Erzählers
"Alaric, Guild," he said, crossing the room. "I used to work a ferry. Is anyone still stranded at the crossing?" He got a shoulder under the wounded man's free side as he said it, taking the weight off the barmaid's arms.

The man was young, river-slim, with mud dried grey to the thigh and the sleeve soaked through where the red was coming from. He bit down on a sound as the weight shifted. The barmaid — sleeves rolled to the elbow, hands quick — got the good cloth folded and pressed to the forearm while the steady one kicked a stool over and they sat him down by the fire.

"Ferryman's boy, they said," the barmaid murmured, working the cloth under his fingers. "This is a boy, is it? He's a man grown."

"He's the ferryman's son, that's all that means." The steady one wiped his palms on his thighs. He was older, wind-burnt, with a rope-coil burn across one shoulder of his coat. To Alaric he said: "Padrig's the name. We got him out over the water on the punt before it turned. The spirit's still in the crossing pool — it pulled the punt pole down with him in it, that's how he got this, the pole came back up broken." He nodded at the arm. "Two others were on the near bank when we left. Not stranded as such, but they'll not cross tonight, and there's a carter on the far side with a load of late barley who's cursing the dark, if he's still there."

The wounded man found his voice. "It wasn't the pole that did it," he said, thick-voiced, eyes on the fire. "It was in the water under the punt. Felt it — pulling. Like hands in the mud."

"Aye, well." Padrig didn't argue it. He looked back at Alaric, and there was a plain, tired question in the look. "Guild's a hall full of papers and this is a crossing with no ferry. You used to work one, you said. Reedmere's an hour up the towpath, and it's moon enough to walk it."

By the corner table Hendrik had not moved, but the flask sat where Lisbet had put it, and he was looking at it, and then at the boy's arm. Lisbet had her elbows on the bar and was already weighing something in her own mind, saying nothing.

The barmaid tied the cloth off. "He stays by my fire till it's seen to properly," she said, to the room in general, and the wounded man didn't argue.

### In allen Varianten gleich gebucht
- scene.entered {"id":"npc.padrig","band":null}
- knowledge.gained {"who":"npc.padrig","about":"f.pc.appearance","stance":"knows"}

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"npc.wounded_man","kind":"npc","name":"Wounded Man","descriptors":["injured","young","river-slim","mud-dried grey to the thigh","sleeve soaked","p.wounded_man"],"traits":"young, river-slim, mud-dried grey to the thigh, sleeve soaked","status":"alive","location":"loc.alderwatch","created":{"turn":69,"minute":2585},"source":{"kind":"narration","msg":168},"card":{},"known_name":"","te …(gekürzt)
- scene.entered {"id":"npc.wounded_man","band":null}
- fact.asserted {"fact":{"s":"npc.wounded_man","p":"occupation","o":"injured","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.padrig","kind":"npc","name":"Padrig","descriptors":["ferryman's son","older","wind-burnt","rope-coil burn across one shoulder of hi","p.padrig"],"traits":"older, wind-burnt, rope-coil burn across one shoulder of his coat","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- entity.updated {"id":"npc.padrig","set":{"home":"loc.alderwatch.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.padrig","p":"occupation","o":"ferryman's son","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.wounded_man","about":"f.pc.appearance","stance":"knows"}

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 5
- entity.created {"entity":{"id":"npc.padrig","kind":"npc","name":"Padrig","source_ref":"npc.padrig","descriptors":["boatman","older, wind-burnt, rope-coil burn across"],"traits":"older, wind-burnt, rope-coil burn across one shoulder of his coat; got the wounded man out over the water on the punt","status":"alive","location":"loc.alderwatch","created":{"turn":69,"minute":2585},"source":{"kind":"narration","msg":16 …(gekürzt)
- scene.tactical {"id":"npc.padrig","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.padrig","p":"occupation","o":"boatman","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.ferrymans_son","kind":"npc","name":null,"source_ref":"npc.ferrymans_son","descriptors":["wounded ferryman's son","young, river-slim, mud dried grey to the"],"traits":"young, river-slim, mud dried grey to the thigh, forearm soaked with blood where the punt pole came back up broken","status":"alive","location":"loc.alderwatch","created":{"turn":69,"minute":2585},"source":{"kind" …(gekürzt)
- scene.entered {"id":"npc.ferrymans_son","band":null}
- entity.updated {"id":"npc.ferrymans_son","set":{"home":"loc.alderwatch.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.ferrymans_son","p":"occupation","o":"wounded ferryman's son","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.ferrymans_son","p":"agenda","o":"none ends it","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.ended {"id":"f.npc_padrig.occupation.dd63ff78.t69","until":{},"reason":"superseded by npc.padrig occupation boatman on the Reedmere crossing"}
- fact.asserted {"fact":{"s":"npc.padrig","p":"occupation","o":"boatman on the Reedmere crossing","until":null,"visibility":"public","importance":0.5,"hard":false}}
- thread.set {"thread":{"id":"thread.t68.1","text":"A mud spirit up at Reedmere crossing got the ferryman's boy — his blood-soaked companion asks the room 'Anyone here Guild?'","kind":"request","status":"open","since":{"turn":68,"minute":2585},"updated":{"turn":69,"minute":2585},"source":{"kind":"narration","msg":166},"at":"loc.alderwatch.guild_hall","report":{"text":"The mud spirit is still in the Reedmere cr …(gekürzt)
- fact.asserted {"fact":{"s":"npc.padrig","p":"agenda","o":"wants the Reedmere crossing made passable again","until":null,"visibility":"public","importance":0.5,"hard":false}}
- time.advanced {"minutes":5,"why":"narration"}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2590}
- knowledge.gained {"who":"npc.ferrymans_son","about":"f.pc.appearance","stance":"knows"}

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 3
- entity.created {"entity":{"id":"npc.padrig","kind":"npc","name":"Padrig","source_ref":"npc.padrig","descriptors":["boatman","older, wind-burnt, rope-coil burn across"],"traits":"older, wind-burnt, rope-coil burn across one shoulder of his coat","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.tactical {"id":"npc.padrig","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.padrig","p":"occupation","o":"boatman","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.ferrymans_son","kind":"npc","name":null,"source_ref":"npc.ferrymans_son","descriptors":["wounded man","young, river-slim, mud dried grey to the"],"traits":"young, river-slim, mud dried grey to the thigh, forearm soaked with blood","status":"alive","location":"loc.alderwatch","created":{"turn":69,"minute":2585},"source":{"kind":"narration","msg":168},"card":{},"template":"commo …(gekürzt)
- scene.entered {"id":"npc.ferrymans_son","band":null}
- fact.asserted {"fact":{"s":"npc.ferrymans_son","p":"occupation","o":"wounded man","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.ended {"id":"f.npc_padrig.occupation.dd63ff78.t69","until":{},"reason":"superseded by npc.padrig occupation boatman on the Reedmere crossing"}
- fact.asserted {"fact":{"s":"npc.padrig","p":"occupation","o":"boatman on the Reedmere crossing","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.padrig","p":"says","o":"the mud spirit is still in the crossing pool at Reedmere; it pulled the punt pole down with the ferryman's son and broke it","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.ferrymans_son","p":"says","o":"something was in the water under the punt, pulling like hands in the mud","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.padrig","p":"says","o":"two others are on the near bank who will not cross tonight, and a carter with a load of late barley is stuck on the far side","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.padrig","p":"says","o":"Reedmere is an hour up the towpath and there is moon enough to walk it","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.ferrymans_son","about":"f.pc.appearance","stance":"knows"}

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 4
- entity.created {"entity":{"id":"npc.padrig","kind":"npc","name":"Padrig","descriptors":["ferryman","older, wind-burnt, with a rope-coil burn","padrig"],"traits":"older, wind-burnt, with a rope-coil burn across one shoulder of his coat","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- entity.updated {"id":"npc.padrig","set":{"home":"loc.alderwatch.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.padrig","p":"occupation","o":"ferryman","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.ferrymans_boy","kind":"npc","name":"Ferryman's boy","descriptors":["injured","young, river-slim, with mud dried grey t","wounded_boy"],"traits":"young, river-slim, with mud dried grey to the thigh and the sleeve soaked through where the red was coming from","status":"alive","location":"loc.alderwatch","created":{"turn":69,"minute":2585},"source":{"kind":"narration","msg":168}, …(gekürzt)
- scene.entered {"id":"npc.ferrymans_boy","band":null}
- fact.asserted {"fact":{"s":"npc.ferrymans_boy","p":"occupation","o":"injured","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.padrig","p":"agenda","o":"help the crossing","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.ferrymans_boy","p":"agenda","o":"get medical aid","until":null,"visibility":"public","importance":0.5,"hard":false}}
- thread.set {"thread":{"id":"thread.t68.1","text":"A mud spirit up at Reedmere crossing got the ferryman's boy — his blood-soaked companion asks the room 'Anyone here Guild?'","kind":"request","status":"open","since":{"turn":68,"minute":2585},"updated":{"turn":69,"minute":2585},"source":{"kind":"narration","msg":166},"at":"loc.alderwatch.guild_hall","report":{"text":"A mud spirit up at Reedmere crossing got t …(gekürzt)
- knowledge.gained {"who":"npc.ferrymans_boy","about":"f.pc.appearance","stance":"knows"}

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 18
- entity.created {"entity":{"id":"npc.padrig","kind":"npc","name":null,"descriptors":["padrig"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- entity.created {"entity":{"id":"npc.barmaid","kind":"npc","name":null,"descriptors":["barmaid"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.barmaid","band":null}
- entity.created {"entity":{"id":"mon.mud_spirit","kind":"creature","name":null,"descriptors":["river-slim","mud dried grey to the thigh","sleeve soaked through where the red was ","mud_spirit"],"traits":"river-slim, mud dried grey to the thigh, sleeve soaked through where the red was coming from","status":"alive","location":"loc.alderwatch","created":{"turn":69,"minute":2585},"source":{"kind":"narration","msg":16 …(gekürzt)
- scene.entered {"id":"mon.mud_spirit","band":"MEDIUM"}
- entity.updated {"id":"mon.mud_spirit","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}}
- entity.updated {"id":"mon.mud_spirit","set":{"profile":{"model":"creature","anchor":"spirit","body_plan":"Spirit","level":1,"rank":"F","type":"normal","max_hp":40,"atk":14,"def":0,"mdef":5,"init":10,"attack":{"name":"Magical discharge","damage_type":"magical","range":"MEDIUM"},"temperament":"aggressive"}}}
- place.updated {"id":"loc.reedmere.raft_mirror","set":{"dungeon":{"real":false,"theme":null,"rank":null,"levels":{},"control":null,"hidden":[],"heard":[{"theme":"mud spirit","rank":{"min":"F","max":"E"},"level":1,"control":"none"}]}}}
- scene.position {"id":"npc.padrig","band":"SHORT","cover":"none"}
- scene.position {"id":"npc.barmaid","band":"SHORT","cover":"none"}
- scene.position {"id":"mon.mud_spirit","band":"MEDIUM","cover":"none"}
- scene.awareness {"id":"npc.padrig","level":"aware"}
- scene.awareness {"id":"npc.barmaid","level":"aware"}
- scene.awareness {"id":"mon.mud_spirit","level":"unaware"}
- fact.asserted {"fact":{"s":"npc.padrig","p":"occupation","o":"ferryman","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.padrig","p":"name","o":"npc.padrig","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.mud_spirit","p":"location","o":"Raft Mirror","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.mud_spirit","p":"threat","o":"the ferryman's boy","until":null,"visibility":"public","importance":0.5,"hard":false}}
- thread.set {"thread":{"id":"thread.t68.1","text":"A mud spirit up at Reedmere crossing got the ferryman's boy — his blood-soaked companion asks the room 'Anyone here Guild?'","kind":"request","status":"open","since":{"turn":68,"minute":2585},"updated":{"turn":69,"minute":2585},"source":{"kind":"narration","msg":166},"at":"loc.alderwatch.guild_hall","recall_at":"loc.reedmere.raft_mirror","report":{"text":"A m …(gekürzt)
- thread.set {"thread":{"id":"thread.t65.1","text":"Lisbet says she will name her terms before anyone touches the door's ring-pull","kind":"request","status":"open","since":{"turn":65,"minute":2570},"updated":{"turn":69,"minute":2585},"source":{"kind":"narration","msg":150},"at":"loc.alderwatch.guild_hall","recall_at":"loc.old_crown_catacombs.l1_s3","who":["npc.lisbet_keeling","pc"],"report":{"text":"Lisbet sa …(gekürzt)
- thread.set {"thread":{"id":"thread.t66.1","text":"Hendrik's leather flask lies inside the low chamber past the ring-pull door, though Lisbet says it was not there when she and Hendrik ran","kind":"sign","status":"open","since":{"turn":66,"minute":2570},"updated":{"turn":69,"minute":2585},"source":{"kind":"narration","msg":152},"at":"loc.alderwatch.guild_hall","recall_at":"loc.old_crown_catacombs","who":["npc …(gekürzt)
- thread.set {"thread":{"id":"thread.t67.1","text":"A seal slab in the middle of the far wall sits ajar, its niche empty, with an old drag-line in the dust running from it across the chamber toward the passage to part 4 — something dragged itself out and went deeper.","kind":"sign","status":"open","since":{"turn":67,"minute":2570},"updated":{"turn":69,"minute":2585},"source":{"kind":"narration","msg":154},"at" …(gekürzt)
- thread.set {"thread":{"id":"thread.t48.1","text":"A niche partway along the descending passage, its seal slab open and leaning: a small crude crown scratched into the seal's face with three soft-edged tally strokes beneath, under a season old — someone has been counting here","kind":"sign","status":"open","since":{"turn":48,"minute":2300},"updated":{"turn":69,"minute":2585},"source":{"kind":"narration","msg" …(gekürzt)
- time.advanced {"minutes":3,"why":"narration"}
- quest.detailed {"id":"quest.a_mud_spirit_in_reedmere","note":"The mud spirit is active at Raft Mirror. The ferryman's boy was pulled under by it. Two others remain on the near bank. The spirit is in the crossing pool. The boy's arm was injured by the spirit's pull. The spirit is described as feeling like hands in the mud. The boy is staying by the fire until properly seen to. The spirit is still in the crossing  …(gekürzt)
- quest.progressed {"id":"quest.a_mud_spirit_in_reedmere","objective":"DEFEAT 1 mud spirit (seen at Whisper Canes)","status":"open"}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2588}
- knowledge.gained {"who":"npc.barmaid","about":"f.pc.appearance","stance":"knows"}

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 8
- entity.created {"entity":{"id":"npc.padrig","kind":"npc","name":"Padrig","descriptors":["ferryman","older","wind-burnt","rope-coil burn across one shoulder of hi","padrig"],"traits":"older, wind-burnt, rope-coil burn across one shoulder of his coat","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- entity.updated {"id":"npc.padrig","set":{"home":"loc.alderwatch.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.padrig","p":"occupation","o":"ferryman","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.ferrymans_son","kind":"npc","name":"ferryman's son","descriptors":["ferryman's son","young","river-slim","mud dried grey to the thigh","sleeve soaked through where the red was ","wounded"],"traits":"young, river-slim, mud dried grey to the thigh, sleeve soaked through where the red was coming from","status":"alive","location":"loc.alderwatch","created":{"turn":69,"minute":2585 …(gekürzt)
- scene.entered {"id":"npc.ferrymans_son","band":null}
- entity.updated {"id":"npc.ferrymans_son","set":{"home":"loc.alderwatch.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.ferrymans_son","p":"occupation","o":"ferryman's son","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"barmaid","p":"voice","o":"quick","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"barmaid","p":"interest","o":"the wounded man","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"barmaid","p":"occupation","o":"barmaid","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.ferrymans_son","p":"agenda","o":"stays by the barmaid's fire","until":null,"visibility":"public","importance":0.5,"hard":false}}
- thread.set {"thread":{"id":"thread.t68.1","text":"A mud spirit up at Reedmere crossing got the ferryman's boy — his blood-soaked companion asks the room 'Anyone here Guild?'","kind":"request","status":"open","since":{"turn":68,"minute":2585},"updated":{"turn":69,"minute":2585},"source":{"kind":"narration","msg":166},"at":"loc.alderwatch.guild_hall","recall_at":"loc.reedmere.raft_mirror","report":{"text":"A m …(gekürzt)
- thread.set {"thread":{"id":"thread.t68.1","text":"A mud spirit up at Reedmere crossing got the ferryman's boy — his blood-soaked companion asks the room 'Anyone here Guild?'","kind":"request","status":"open","since":{"turn":68,"minute":2585},"updated":{"turn":69,"minute":2585},"source":{"kind":"narration","msg":166},"at":"loc.alderwatch.guild_hall","recall_at":"loc.reedmere.raft_mirror","report":{"text":"The …(gekürzt)
- time.advanced {"minutes":5,"why":"narration"}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2590}
- knowledge.gained {"who":"npc.ferrymans_son","about":"f.pc.appearance","stance":"knows"}

#### Variante G — übernommen (nach Notfall-Wiederholung); von der Engine abgewiesene Vorschläge: 1
- entity.created {"entity":{"id":"npc.padrig","kind":"npc","name":"Padrig","descriptors":["ferryman's son","young","river-slim","mud dried grey to thigh","sleeve soaked","p.wounded"],"traits":"young, river-slim, mud dried grey to thigh, sleeve soaked","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- entity.updated {"id":"npc.padrig","set":{"home":"loc.alderwatch.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.padrig","p":"occupation","o":"ferryman's son","until":null,"visibility":"public","importance":0.5,"hard":false}}