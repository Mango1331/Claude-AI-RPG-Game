## Situation linn:7

### Zustand vor dem Zug (gekürzt)
Ort: Broken Leaves (loc.slatefold.broken_leaves), Uhr: Tag 1 11:00
Anwesend: Alaric (pc); kite-sized, grey-black like the rock, hooked beaks like broken slate, rainwater-coloured eyes, one hammering a snail, one sentry (mon.crslate_crow_pair_1); kite-sized, grey-black like the rock, hooked beaks like broken slate, rainwater-coloured eyes, one hammering a snail, one sentry (mon.crslate_crow_pair_2)
Spielfigur: Alaric, Stufe 2 rogue, HP 80 MP 60 STA 92, Gold 30
Inventar: small_pouch×1, obj.guild_plate×1, obj.slip.a_slate_crow_in_slatefold×1, obj.loot.slate_crow.feather.f×3, obj.loot.slate_crow.talon.f×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_dagger_r2, armor=starter_light_armor
Offene Aufträge: A slate crow in Slatefold [active]; Clear Glimmerdeep Grotto, level 1 [listed]; 3 hedge kobolds in Seal Heath [listed]; A glass fox in Seal Heath [listed]; 2 ice rams in Last Snows [listed]

### Eingabe des Spielers
I head for Adventurers' Guild hall, Glassmere.

### Antwort des Erzählers
He backs away the way he came, inside the wind's pushes, slab by slab, and the sentry never turns. The last heap takes him below the skyline and then the quarry is behind him, its ringing rock fading into the ordinary noise of a slope with wind in it.

The road down from Slatefold runs along a stream bed and then out into open country, and he walks it with the light coming off his shoulders instead of into his eyes. Twice a hare breaks from the heather and goes bounding off at an angle, all ears and fright, and once far off on a ridge a shepherd's dog stands up, watches him pass, and lies down again. His ribs pull where the morning's stone took its toll, a bruise more than a wound, and he finds himself walking a touch easier to spare it. An hour of road goes by under the midday sun, and the smell of the country changes from dry slate and heather to cut grass, fish, and woodsmoke.

Glassmere spreads below the last rise like spilled light. The lake fills the bowl of the land, flat and bright, and around its near shore the town climbs in slate roofs and whitewashed walls, window glass catching the sun in a hundred small flashes — this is a town that makes the glass it catches. Above it all the observatory dome sits on its hill, pale as an egg. Down on the water the first lantern poles are being gathered into heaps by boys with handcarts, the night after the full moon still two days off, but the work already begun.

The Adventurers' Guild hall stands on the market square's north side, a stone building with a porch of black oak beams and, over the door, a carved board hung with the crossed-sword-and-quill mark. Inside, the air is cool and smells of ink, lamp oil, and old rushes on the floor. A long counter runs along the left wall. Behind it a woman with ink-stained cuffs is copying something into a ledger, her lips moving faintly with the figures. A notice board fills the right-hand wall, papers pinned in rows behind wire. Two other adventurers, a heavyset man and a woman with a crossbow slung across her back, sit on a bench by the cold hearth sharing a loaf and ignoring the room.

The clerk looks up as the door swings. "Afternoon," she says. "What's it to be?"

### In allen Varianten gleich gebucht
- entity.updated {"id":"mon.crslate_crow_pair_2","set":{"left":{"at":"loc.slatefold.broken_leaves","leg":false,"standing":true}}}
- scene.moved {"at":"loc.glassmere.guild_hall","location":"loc.glassmere","place":"Adventurers' Guild hall, Glassmere","reset_present":true,"track_history":true}
- intent.set {"intent":{"id":"intent.2","goal":"reach Adventurers' Guild hall, Glassmere","place":"loc.glassmere.guild_hall","status":"done","updated":{},"quote":"I go to Adventurers' Guild hall, Glassmere","why":"he arrived at Adventurers' Guild hall, Glassmere"}}
- time.advanced {"minutes":60,"why":"travel","travellers":["pc"]}
- resource.changed {"id":"pc","resource":"sta","value":100,"why":"travel","fraction":0}

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 0
- scene.entered {"id":"npc.glassmere_clerk","band":null}

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 0
- scene.entered {"id":"npc.glassmere_clerk","band":null}

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 1
- entity.updated {"id":"npc.glassmere_clerk","set":{"name":"clerk","known_name":null,"descriptors":["clerk","ink-stained cuffs, sorts slips into a le"]}}
- scene.entered {"id":"npc.glassmere_clerk","band":null}
- fact.asserted {"fact":{"s":"npc.glassmere_clerk","p":"armed","o":"pen","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.heavyset_man","kind":"npc","name":"heavyset man","source_ref":"npc.glassmere_adventurer_m","descriptors":["adventurer","heavyset"],"traits":"heavyset","status":"alive","location":"loc.glassmere","card":{},"template":"adventurer"}}
- scene.entered {"id":"npc.heavyset_man","band":null}
- scene.tactical {"id":"npc.heavyset_man","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.heavyset_man","p":"occupation","o":"adventurer","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.updated {"id":"npc.heavyset_man","set":{"home":"loc.glassmere.guild_hall"}}
- entity.created {"entity":{"id":"npc.woman_with_a_crossbow","kind":"npc","name":"woman with a crossbow","source_ref":"npc.glassmere_adventurer_w","descriptors":["adventurer","woman with a crossbow slung across her b"],"traits":"woman with a crossbow slung across her back","status":"alive","location":"loc.glassmere","created":{"turn":12,"minute":720},"source":{"kind":"narration","msg":26},"card":{},"template":"adv …(gekürzt)
- scene.entered {"id":"npc.woman_with_a_crossbow","band":null}
- scene.tactical {"id":"npc.woman_with_a_crossbow","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.woman_with_a_crossbow","p":"occupation","o":"adventurer","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.updated {"id":"npc.woman_with_a_crossbow","set":{"home":"loc.glassmere.guild_hall"}}
- feature.set {"feature":{"id":"feat.1","at":"loc.glassmere.guild_hall","name":"long counter","kind":"obstacle","hidden":false,"status":"active","trigger":"enter","stat":null,"difficulty":"moderate","harm":null,"on":null,"found":{"how":"seen"},"history":[{"what":"established"}]}}
- feature.set {"feature":{"id":"feat.2","at":"loc.glassmere.guild_hall","name":"notice board","kind":"obstacle","hidden":false,"status":"active","trigger":"enter","stat":null,"difficulty":"moderate","harm":null,"on":null,"found":{"how":"seen"},"history":[{"what":"established"}]}}
- feature.set {"feature":{"id":"feat.3","at":"loc.glassmere.guild_hall","name":"cold hearth","kind":"obstacle","hidden":false,"status":"active","trigger":"enter","stat":null,"difficulty":"moderate","harm":null,"on":null,"found":{"how":"seen"},"history":[{"what":"established"}]}}
- fact.asserted {"fact":{"s":"npc.glassmere_clerk","p":"says","o":"Afternoon. What's it to be?","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"smells_of","o":"ink, lamp oil, and old rushes on the floor","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"has","o":"a carved board hung with the crossed-sword-and-quill mark over the door","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"has","o":"a porch of black oak beams","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"has","o":"a stone building","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"has","o":"a long counter along the left wall","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"has","o":"a notice board filled with papers pinned in rows behind wire","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"has","o":"a bench by the cold hearth","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"has","o":"a door that swings","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"has","o":"a porch","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"has","o":"a dome on its hill","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"has","o":"a market square's north side location","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"has","o":"a black oak porch","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"has","o":"a stone building with a porch","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"has","o":"a carved board over the door","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"has","o":"a notice board behind wire","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere.guild_hall","p":"has","o":"a cold hearth","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.heavyset_man","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.woman_with_a_crossbow","about":"f.pc.appearance","stance":"knows"}

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 6
- scene.entered {"id":"npc.glassmere_clerk","band":null}
- entity.updated {"id":"npc.glassmere_clerk","set":{"name":"npc.glassmere_clerk","known_name":"","descriptors":["npc.glassmere_clerk","clerk","ink-stained cuffs, sorts slips into a le"]}}
- place.created {"place":{"id":"loc.glassmere.seven_colours","name":"Seven Colours","kind":"site","parent":"loc.glassmere","realm":"realm.caelreth","tags":[],"atlas":"town.glassmere.at6"}}
- scene.moved {"at":"loc.glassmere.seven_colours","location":"loc.glassmere","place":"Seven Colours","reset_present":true,"track_history":true}
- place.updated {"id":"loc.glassmere.seven_colours","set":{"known":"visited","visited":{}}}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc"]}
- fact.asserted {"fact":{"s":"loc.glassmere","p":"function","o":"makes the glass it catches","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere","p":"function","o":"observatory dome sits on its hill, pale as an egg","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"loc.glassmere","p":"function","o":"Down on the water the first lantern poles are being gathered into heaps by boys with handcarts, the night after the full moon still two days off, but the work already begun.","since":{"turn":12,"minute":735},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg":26,"because":null} …(gekürzt)
- fact.asserted {"fact":{"s":"loc.glassmere","p":"function","o":"The lake fills the bowl of the land, flat and bright, and around its near shore the town climbs in slate roofs and whitewashed walls, window glass catching the sun in a hundred small flashes","since":{"turn":12,"minute":735},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg":2 …(gekürzt)
- fact.asserted {"fact":{"s":"loc.glassmere","p":"function","o":"spreads below the last rise like spilled light","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"glassmere_market_square","p":"function","o":"The Adventurers' Guild hall stands on the market square's north side, a stone building with a porch of black oak beams and, over the door, a carved board hung with the crossed-sword-and-quill mark.","since":{"turn":12,"minute":735},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"n …(gekürzt)
- fact.asserted {"fact":{"s":"glassmere_market_square","p":"function","o":"Inside, the air is cool and smells of ink, lamp oil, and old rushes on the floor. A long counter runs along the left wall. Behind it a woman with ink-stained cuffs is copying something into a ledger, ","since":{"turn":12,"minute":735},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind" …(gekürzt)
- fact.asserted {"fact":{"s":"glassmere_market_square","p":"function","o":"The clerk looks up as the door swings. \"Afternoon,\" she says. \"What's it to be?\"","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"glassmere_market_square","p":"function","o":"A long counter runs along the left wall. Behind it a woman with ink-stained cuffs is copying something into a ledger, her lips moving faintly with the figures. A notice board fills the right-hand wall","since":{"turn":12,"minute":735},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind …(gekürzt)

#### Variante E — Extraktion FEHLGESCHLAGEN – nur die Grundbuchungen der Engine, Zug als unvollständig markiert; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 3
- entity.updated {"id":"npc.glassmere_clerk","set":{"name":"clerk","known_name":null,"descriptors":["clerk","ink-stained cuffs, sorts slips into a le"]}}
- scene.entered {"id":"npc.glassmere_clerk","band":null}
- entity.created {"entity":{"id":"npc.heavyset_man","kind":"npc","name":"heavyset man","source_ref":"npc.glassmere_adventurer_1","descriptors":["adventurer"],"traits":"","status":"alive","location":"loc.glassmere","card":{},"template":"adventurer"}}
- scene.entered {"id":"npc.heavyset_man","band":null}
- fact.asserted {"fact":{"s":"npc.heavyset_man","p":"occupation","o":"adventurer","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.woman_with_a_crossbow","kind":"npc","name":"woman with a crossbow","source_ref":"npc.glassmere_adventurer_2","descriptors":["adventurer"],"traits":"","status":"alive","location":"loc.glassmere","card":{},"template":"adventurer"}}
- scene.entered {"id":"npc.woman_with_a_crossbow","band":null}
- fact.asserted {"fact":{"s":"npc.woman_with_a_crossbow","p":"occupation","o":"adventurer","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.heavyset_man","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.woman_with_a_crossbow","about":"f.pc.appearance","stance":"knows"}

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 3
- scene.entered {"id":"npc.glassmere_clerk","band":null}
- scene.moved {"at":"loc.glassmere","location":"loc.glassmere","place":"Glassmere","reset_present":true,"track_history":true}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc"]}
- scene.moved {"at":"loc.glassmere.guild_hall","location":"loc.glassmere","place":"Adventurers' Guild hall, Glassmere","reset_present":true,"track_history":true}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc"]}
- scene.entered {"id":"npc.glassmere_clerk","band":null}