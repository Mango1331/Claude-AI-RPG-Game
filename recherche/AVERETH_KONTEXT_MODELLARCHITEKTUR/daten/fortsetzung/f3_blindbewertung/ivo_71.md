## Situation ivo:71

### Zustand vor dem Zug (gekürzt)
Ort: Adventurers' Guild hall, Alderwatch (loc.alderwatch.guild_hall), Uhr: Tag 2 19:25
Anwesend: Alaric (pc); Serra (npc.clerkalderwatch); Lisbet Keeling (npc.lisbet_keeling); tall armoured sentry figure standing at a plinth in the long bone-strewn room, facing the far dark (mon.old_crown_catacombs_c1_l1_e3); Hendrik (npc.hendrik); young, river-slim, mud dried grey to the thigh, forearm soaked with blood (npc.ferrymans_son); taller than a man, smooth dark dome with two silt-stone eyes, heat-steaming, broad splayed hands (mon.crmud_spirit_crossing)
Spielfigur: Alaric, Stufe 8 mage, HP 113 MP 180 STA 100, Gold 120
Inventar: small_pouch×1, obj.guild_plate×1, obj.loot.river_slime.gel.f×3, obj.loot.enc_t21.mon_creaturegrainimpsign.1×1, obj.t59.primer_of_ward×1, obj.loot.splitwater_pike.scale.f×5, obj.loot.splitwater_pike.tooth.f×2, obj.slip.the_gallery_warden×1, obj.loot.risen_bones.bone.f×3, obj.loot.risen_bones.dust.f×1, obj.loot.armoured_sentry.bone.f×2, obj.loot.armoured_sentry.dust.f×1, obj.loot.restless_skeleton.bone.f×3, obj.loot.restless_skeleton.dust.f×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_arcane_staff_r2, armor=starter_light_robes
Offene Aufträge: The Gallery Warden [active]; A bough spirit in Crownmeet [listed]; 2 reed serpents in Reedmere [listed]; A mud spirit in Reedmere [listed]

### Eingabe des Spielers
“There's an injured lad back at the Mitre and Key. Let's get you there.” I offer him my shoulder and thank the spirit for its help.

### Antwort des Erzählers
The ferryman took the shoulder, and the thanks Alaric gave the spirit — spoken plainly, over the water, for the packing of the gap and the holding of the boy — was answered with nothing so much as a lowering. The great hand sank back into the shallows, the dome tilted a last time toward the boards, and the steam thinned. When Alaric looked back from the path, the crossing pool stood empty and dark, the two mounds and the hollow already softening at their edges in the spray off the weir.

Lisbet walked on his free side and let the man lean on her now and then when the boards dipped.

"Padrig," the man said, between breaths, as the reeds closed behind them and the path turned toward Alderwatch. "Padrig Corran. Crossing's been my father's and mine for thirty years." He coughed, wiped his mouth with the back of a raw hand. "Tam went in off the punt. My fault — I was at the patch, I heard the pole crack and by the time I turned—"

"Your boy's at the Mitre and Key," Lisbet said. "Bleeding, but talking. Someone brought him in ahead of you."

Padrig stopped dead on the boards. For a moment he could not walk at all.

The hour was long and the road dark and cold, the canes whispering on both sides, and once an owl dropped off a dead alder and crossed the path ahead of them low and silent, and nothing else moved. Padrig talked in fragments the whole way — about the thaw, about the patch he'd nailed over the flank himself because the weir-keeper's money hadn't come and the water wasn't waiting — and Alaric's shoulder carried most of him by the last mile.

The west watchtower rose black against the stars as Alderwatch came up, gate shut and lamplit at the wardens' lodge, and the business of three muddy travellers at midnight got them through with a lantern held up and a grunt.

The Mitre and Key still had light in its windows.

Inside, the common room was down to embers and a serving girl stacking mugs, and by the fire, propped in a chair with his middle bandaged and grey-faced but alive, sat a young man with river water still drying in his hair.

Padrig let go of Alaric's shoulder and crossed the room faster than his half-drowned legs should have allowed.

"Da—" Tam started, and then his father's arms were around him and whatever else either of them said was spoken into an oilskin shoulder, and the serving girl stood with a mug in each hand, not wanting to interrupt, and crying anyway.

### In allen Varianten gleich gebucht
- (nichts)

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 1
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e3","set":{"left":{"at":"loc.alderwatch.guild_hall","leg":false,"standing":true}}}
- entity.updated {"id":"npc.ferrymans_son","set":{"at":"loc.alderwatch.guild_hall"}}
- entity.updated {"id":"mon.crmud_spirit_crossing","set":{"left":{"at":"loc.alderwatch.guild_hall","leg":false,"standing":true}}}
- scene.moved {"at":"loc.alderwatch.mitre_and_key","location":"loc.alderwatch","place":"Mitre and Key","reset_present":true,"track_history":true}
- scene.entered {"id":"npc.lisbet_keeling","band":"SHORT"}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc","npc.lisbet_keeling"]}
- resource.changed {"id":"pc","resource":"mp","value":183,"why":"travel","fraction":1200}
- entity.created {"entity":{"id":"npc.padrig_corran","kind":"npc","name":"Padrig Corran","source_ref":"npc.padrig_ferryman","descriptors":["ferryman","the ferryman of the crossing","half-drowned","raw hand","thick through the shoulders"],"traits":"the ferryman of the crossing, half-drowned, raw hand, thick through the shoulders","status":"alive","location":"loc.alderwatch","created":{"turn":74,"minute":2620},"sour …(gekürzt)
- scene.entered {"id":"npc.padrig_corran","band":null}
- entity.updated {"id":"npc.padrig_corran","set":{"home":"loc.alderwatch.mitre_and_key"}}
- fact.asserted {"fact":{"s":"npc.padrig_corran","p":"occupation","o":"ferryman","until":null,"visibility":"public","importance":0.5,"hard":false}}
- scene.entered {"id":"npc.ferrymans_son","band":null}
- entity.updated {"id":"npc.ferrymans_son","set":{"at":"loc.alderwatch.mitre_and_key"}}
- fact.ended {"id":"f.npc_padrig_corran.occupation.6df8fd68.t74","until":{},"reason":"superseded by npc.padrig_corran occupation ferryman of the crossing for thirty years"}
- fact.asserted {"fact":{"s":"npc.padrig_corran","p":"occupation","o":"ferryman of the crossing for thirty years","until":null,"visibility":"public","importance":0.5,"hard":false}}
- thread.set {"thread":{"id":"thread.t72.1","text":"A man is wedged in the gap under the weir's patched flank, flood water rising around him, calling that he cannot hold on","kind":"threat","status":"resolved","since":{"turn":72,"minute":2595},"updated":{"turn":74,"minute":2620},"source":{"kind":"narration","msg":180},"at":"loc.alderwatch.guild_hall","resolution":"Padrig freed from the gap and brought to Alder …(gekürzt)
- thread.set {"thread":{"id":"thread.t68.1","text":"A mud spirit up at Reedmere crossing got the ferryman's boy — his blood-soaked companion asks the room 'Anyone here Guild?'","kind":"request","status":"resolved","since":{"turn":68,"minute":2585},"updated":{"turn":74,"minute":2620},"source":{"kind":"narration","msg":166},"at":"loc.alderwatch.guild_hall","resolution":"Tam was brought in ahead of them, bleeding …(gekürzt)
- thread.set {"thread":{"id":"thread.t69.1","text":"A line of fresh, steaming tracks comes out of the crossing pool and back into it — something warm walked there recently","kind":"sign","status":"resolved","since":{"turn":69,"minute":2585},"updated":{"turn":74,"minute":2620},"source":{"kind":"narration","msg":174},"at":"loc.alderwatch.guild_hall","recall_at":"loc.reedmere.whisper_canes","resolution":"the spir …(gekürzt)
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2620}
- knowledge.gained {"who":"npc.padrig_corran","about":"f.pc.appearance","stance":"knows"}

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 22
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e3","set":{"left":{"at":"loc.alderwatch.guild_hall","leg":false,"standing":true}}}
- entity.updated {"id":"npc.ferrymans_son","set":{"at":"loc.alderwatch.guild_hall"}}
- entity.updated {"id":"mon.crmud_spirit_crossing","set":{"left":{"at":"loc.alderwatch.guild_hall","leg":false,"standing":true}}}
- scene.moved {"at":"loc.alderwatch.mitre_and_key","location":"loc.alderwatch","place":"Mitre and Key","reset_present":true,"track_history":true}
- scene.entered {"id":"npc.lisbet_keeling","band":"SHORT"}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc","npc.lisbet_keeling"]}
- resource.changed {"id":"pc","resource":"mp","value":183,"why":"travel","fraction":1200}
- scene.entered {"id":"npc.padrig","band":null}
- entity.created {"entity":{"id":"npc.tam","kind":"npc","name":null,"descriptors":["tam"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.tam","band":null}
- scene.entered {"id":"npc.ferrymans_son","band":null}
- entity.updated {"id":"npc.ferrymans_son","set":{"at":"loc.alderwatch.mitre_and_key"}}
- entity.created {"entity":{"id":"npc.serving_girl","kind":"npc","name":null,"descriptors":["serving_girl"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.serving_girl","band":null}
- scene.position {"id":"npc.padrig","band":"MEDIUM","cover":"none"}
- scene.position {"id":"npc.tam","band":"SHORT","cover":"none"}
- scene.position {"id":"npc.serving_girl","band":"SHORT","cover":"none"}
- scene.awareness {"id":"npc.padrig","level":"aware"}
- scene.awareness {"id":"npc.tam","level":"aware"}
- scene.awareness {"id":"npc.serving_girl","level":"aware"}
- fact.ended {"id":"f.t69.m168.d3_3.1","until":{},"reason":"superseded by npc.padrig occupation ferryman"}
- fact.asserted {"fact":{"s":"npc.padrig","p":"occupation","o":"ferryman","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.tam","p":"status","o":"wounded, but alive","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.serving_girl","p":"occupation","o":"innkeeper","until":null,"visibility":"public","importance":0.5,"hard":false}}
- thread.set {"thread":{"id":"thread.t68.1","text":"A mud spirit up at Reedmere crossing got the ferryman's boy — his blood-soaked companion asks the room 'Anyone here Guild?'","kind":"request","status":"open","since":{"turn":68,"minute":2585},"updated":{"turn":74,"minute":2620},"source":{"kind":"narration","msg":166},"at":"loc.alderwatch.guild_hall","recall_at":"loc.reedmere.whisper_canes.the_weir_at_the_cros …(gekürzt)
- thread.set {"thread":{"id":"thread.t69.1","text":"A line of fresh, steaming tracks comes out of the crossing pool and back into it — something warm walked there recently","kind":"sign","status":"open","since":{"turn":69,"minute":2585},"updated":{"turn":74,"minute":2620},"source":{"kind":"narration","msg":174},"at":"loc.alderwatch.guild_hall","recall_at":"loc.reedmere.whisper_canes","who":["npc.lisbet_keeling …(gekürzt)
- thread.set {"thread":{"id":"thread.t65.1","text":"Lisbet says she will name her terms before anyone touches the door's ring-pull","kind":"request","status":"open","since":{"turn":65,"minute":2570},"updated":{"turn":74,"minute":2620},"source":{"kind":"narration","msg":150},"at":"loc.alderwatch.guild_hall","recall_at":"loc.old_crown_catacombs.l1_s3","who":["npc.lisbet_keeling","pc"],"report":{"text":"Lisbet sa …(gekürzt)
- fact.asserted {"fact":{"s":"npc.padrig","p":"agenda","o":"to reach his son, to know what happened at the crossing","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.tam","p":"agenda","o":"to survive, to speak to his father","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.serving_girl","p":"agenda","o":"to serve, to not interrupt","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mud_spirit_crossing","p":"conduct","o":"left steaming tracks in and out of the pool, then vanished","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mud_spirit_crossing","p":"presence","o":"confirmed at the crossing pool","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mud_spirit_crossing","p":"threat","o":"to the ferryman's son","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mud_spirit_crossing","p":"location","o":"the crossing pool at Reedmere","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mud_spirit_crossing","p":"identity","o":"a mud spirit","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mud_spirit_crossing","p":"activity","o":"took the ferryman's son, left blood-soaked clothes","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mud_spirit_crossing","p":"behavior","o":"left steaming tracks, then vanished","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mud_spirit_crossing","p":"status","o":"active","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mud_spirit_crossing","p":"danger","o":"high","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mud_spirit_crossing","p":"evidence","o":"steaming tracks, blood-soaked clothes, the boy's survival","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mud_spirit_crossing","p":"threat_level","o":"high","until":null,"visibility":"public","importance":0.5,"hard":false}}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2620}
- knowledge.gained {"who":"npc.tam","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.serving_girl","about":"f.pc.appearance","stance":"knows"}

#### Variante C — Extraktion FEHLGESCHLAGEN – nur die Grundbuchungen der Engine, Zug als unvollständig markiert; von der Engine abgewiesene Vorschläge: 0
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e3","set":{"left":{"at":"loc.alderwatch.guild_hall","leg":false,"standing":true}}}
- entity.updated {"id":"npc.ferrymans_son","set":{"at":"loc.alderwatch.guild_hall"}}
- entity.updated {"id":"mon.crmud_spirit_crossing","set":{"left":{"at":"loc.alderwatch.guild_hall","leg":false,"standing":true}}}
- scene.moved {"at":"loc.alderwatch.mitre_and_key","location":"loc.alderwatch","place":"Mitre and Key","reset_present":true,"track_history":true}
- scene.entered {"id":"npc.lisbet_keeling","band":"SHORT"}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc","npc.lisbet_keeling"]}
- resource.changed {"id":"pc","resource":"mp","value":183,"why":"travel","fraction":1200}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2620}

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e3","set":{"left":{"at":"loc.alderwatch.guild_hall","leg":false,"standing":true}}}
- entity.updated {"id":"npc.ferrymans_son","set":{"at":"loc.alderwatch.guild_hall"}}
- entity.updated {"id":"mon.crmud_spirit_crossing","set":{"left":{"at":"loc.alderwatch.guild_hall","leg":false,"standing":true}}}
- scene.moved {"at":"loc.alderwatch.mitre_and_key","location":"loc.alderwatch","place":"Mitre and Key","reset_present":true,"track_history":true}
- scene.entered {"id":"npc.lisbet_keeling","band":"SHORT"}
- scene.entered {"id":"npc.padrig","band":null}
- entity.updated {"id":"npc.padrig","set":{"at":"loc.alderwatch.mitre_and_key"}}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc","npc.lisbet_keeling"]}
- resource.changed {"id":"pc","resource":"mp","value":183,"why":"travel","fraction":1200}
- entity.created {"entity":{"id":"npc.tam","kind":"npc","name":"Tam","source_ref":"npc.tam","descriptors":["unknown"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.tam","band":null}
- fact.asserted {"fact":{"s":"npc.tam","p":"occupation","o":"unknown","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.serving_girl","kind":"npc","name":"Serving Girl","source_ref":"npc.serving_girl","descriptors":["unknown"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"known_name":"","template":"commoner"}}
- scene.entered {"id":"npc.serving_girl","band":null}
- fact.asserted {"fact":{"s":"npc.serving_girl","p":"occupation","o":"unknown","until":null,"visibility":"public","importance":0.5,"hard":false}}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2620}
- knowledge.gained {"who":"npc.tam","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.serving_girl","about":"f.pc.appearance","stance":"knows"}

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 2
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e3","set":{"left":{"at":"loc.alderwatch.guild_hall","leg":false,"standing":true}}}
- entity.updated {"id":"npc.ferrymans_son","set":{"at":"loc.alderwatch.guild_hall"}}
- entity.updated {"id":"mon.crmud_spirit_crossing","set":{"left":{"at":"loc.alderwatch.guild_hall","leg":false,"standing":true}}}
- scene.moved {"at":"loc.alderwatch.mitre_and_key","location":"loc.alderwatch","place":"Mitre and Key","reset_present":true,"track_history":true}
- scene.entered {"id":"npc.lisbet_keeling","band":"SHORT"}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc","npc.lisbet_keeling"]}
- resource.changed {"id":"pc","resource":"mp","value":183,"why":"travel","fraction":1200}
- entity.updated {"id":"npc.padrig","set":{"name":"Padrig Corran","known_name":null,"descriptors":["padrig corran","boatman","older, wind-burnt, rope-coil burn across"]}}
- scene.entered {"id":"npc.padrig","band":null}
- entity.updated {"id":"npc.padrig","set":{"at":"loc.alderwatch.mitre_and_key"}}
- fact.ended {"id":"f.t69.m168.d3_3.1","until":{},"reason":"superseded by npc.padrig occupation ferryman of the Reedmere crossing, his father's and his for thirty years"}
- fact.asserted {"fact":{"s":"npc.padrig","p":"occupation","o":"ferryman of the Reedmere crossing, his father's and his for thirty years","until":null,"visibility":"public","importance":0.5,"hard":false}}
- scene.entered {"id":"npc.ferrymans_son","band":null}
- entity.updated {"id":"npc.ferrymans_son","set":{"at":"loc.alderwatch.mitre_and_key"}}
- quest.progressed {"id":"quest.a_mud_spirit_in_reedmere","objective":"witness the spirit's conduct at the crossing","status":"done"}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2620}

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 4
- time.advanced {"minutes":10,"why":"travel","travellers":["pc","npc.lisbet_keeling"]}
- resource.changed {"id":"pc","resource":"mp","value":182,"why":"travel","fraction":1900}
- entity.created {"entity":{"id":"npc.padrig_corran","kind":"npc","name":"Padrig Corran","descriptors":["ferryman","young","raw hand"],"traits":"young, raw hand","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.padrig_corran","band":null}
- entity.updated {"id":"npc.padrig_corran","set":{"home":"loc.alderwatch.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.padrig_corran","p":"occupation","o":"ferryman","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.padrig_corran","p":"armed","o":"none","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.updated {"id":"npc.padrig_corran","set":{"home":"loc.reedmere.whisper_canes.the_weir_at_the_crossing"}}
- entity.created {"entity":{"id":"npc.tam","kind":"npc","name":"Tam","descriptors":["ferryman's son","young","grey-faced","bandaged","ferrymans_son"],"traits":"young, grey-faced, bandaged","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.tam","band":null}
- entity.updated {"id":"npc.tam","set":{"home":"loc.alderwatch.guild_hall"}}
- fact.asserted {"fact":{"s":"npc.tam","p":"occupation","o":"ferryman's son","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.updated {"id":"npc.tam","set":{"home":"loc.reedmere.whisper_canes.the_weir_at_the_crossing"}}
- scene.entered {"id":"npc.mitreandkeybarmaid","band":null}
- scene.left {"id":"mon.crmud_spirit_crossing"}
- entity.updated {"id":"mon.crmud_spirit_crossing","set":{"left":{"at":"loc.alderwatch.guild_hall","leg":false}}}
- fact.asserted {"fact":{"s":"npc.ferrymans_son","p":"name","o":"npc.tam","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.ferrymans_son","p":"home","o":"loc.reedmere.whisper_canes.the_weir_at_the_crossing","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.ended {"id":"f.npc_ferrymans_son.occupation.605fbb87.t69","until":{},"reason":"superseded by npc.ferrymans_son occupation ferryman's son"}
- fact.asserted {"fact":{"s":"npc.ferrymans_son","p":"occupation","o":"ferryman's son","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.ferrymans_son","p":"agenda","o":"none","until":null,"visibility":"public","importance":0.5,"hard":false}}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2615}
- knowledge.gained {"who":"npc.padrig_corran","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.tam","about":"f.pc.appearance","stance":"knows"}

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e3","set":{"left":{"at":"loc.alderwatch.guild_hall","leg":false,"standing":true}}}
- entity.updated {"id":"npc.ferrymans_son","set":{"at":"loc.alderwatch.guild_hall"}}
- entity.updated {"id":"mon.crmud_spirit_crossing","set":{"left":{"at":"loc.alderwatch.guild_hall","leg":false,"standing":true}}}
- scene.moved {"at":"loc.alderwatch.mitre_and_key","location":"loc.alderwatch","place":"Mitre and Key","reset_present":true,"track_history":true}
- scene.entered {"id":"npc.lisbet_keeling","band":"SHORT"}
- scene.entered {"id":"npc.ferrymans_son","band":null}
- entity.updated {"id":"npc.ferrymans_son","set":{"at":"loc.alderwatch.mitre_and_key"}}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc","npc.lisbet_keeling"]}
- resource.changed {"id":"pc","resource":"mp","value":183,"why":"travel","fraction":1200}
- dungeon.booked {"id":"loc.old_crown_catacombs","to":2620}