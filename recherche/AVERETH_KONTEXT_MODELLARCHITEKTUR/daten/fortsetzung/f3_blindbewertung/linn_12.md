## Situation linn:12

### Zustand vor dem Zug (gekürzt)
Ort: Adventurers' Guild hall, Glassmere (loc.glassmere.guild_hall), Uhr: Tag 1 15:00
Anwesend: Alaric (pc); ink-stained cuffs, sorts slips into a ledger at the Guild counter (npc.glassmere_clerk)
Spielfigur: Alaric, Stufe 2 rogue, HP 80 MP 60 STA 100, Gold 67
Inventar: small_pouch×1, obj.guild_plate×1, obj.loot.slate_crow.feather.f×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_dagger_r2, armor=starter_light_armor
Offene Aufträge: Clear Glimmerdeep Grotto, level 1 [listed]; 3 hedge kobolds in Seal Heath [listed]; A glass fox in Seal Heath [listed]; 2 ice rams in Last Snows [listed]

### Eingabe des Spielers
I head to a busy inn for supper and see who's swapping stories by the fire.

### Antwort des Erzählers
The inn he finds is the Lens and Ladle, three streets from the Guild hall, marked by a hanging sign of a ground glass disc crossed with a spoon. It fills early because the lens works keeps early hours: the grinders eat when the lake light fails, and the lake light is failing now. Smoke and frying onions come through the door before he does.

Inside, the fire is the largest thing in the room — a stone hearth wide enough to roast a sheep — and every bench near it is taken. Tables of grinder's apprentices, still in their leather aprons, elbows among the dishes. A carter telling a story to three listeners at once, arms wide, a lamp swinging with his gesturing. A pair of older men by the fire itself, doing nothing but warming their shins and passing judgment on the carter's story in half-heard fragments — "third cart this month, I said, and where's the toll gone—" — and going back to their beer.

He finds a place at the end of the long trestle near the fire, close enough to feel the heat through his boots. A serving girl with flour to the wrists takes his order for whatever the stew is and a mug of the small beer, and he pays what she names — two gold for the pair, fair for a city supper — and it comes steaming and good, barley and root and a knob of mutton.

The talk around him runs to the lake and the roads: the carter is telling of a holdup on the east shore road, toll-men or the look of them, and half the table believes him. "Guild sent nobody," he says, twice, the second time louder. "Two wagons of glass, and nobody sent."

The old men by the fire have stopped arguing. One of them turns and looks Alaric's clothes over — plain traveler's stuff, but a Guild plate is a Guild plate — and says nothing, and turns back to the fire, and the other one says, quiet, not to anyone, "Somebody'll be sent now, I shouldn't wonder."

### In allen Varianten gleich gebucht
- (nichts)

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen (nach Notfall-Wiederholung); von der Engine abgewiesene Vorschläge: 6
- place.created {"place":{"id":"loc.glassmere.lens_and_ladle","name":"Lens and Ladle","kind":"site","parent":"loc.glassmere","realm":"realm.caelreth","tags":[]}}
- scene.moved {"at":"loc.glassmere.lens_and_ladle","location":"loc.glassmere","place":"Lens and Ladle","reset_present":true,"track_history":true}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc"]}

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 6
- entity.created {"entity":{"id":"npc.serving_girl","kind":"npc","name":"serving girl","descriptors":["waitress","flour to the wrists","serving_girl"],"traits":"flour to the wrists","status":"alive","location":"loc.glassmere","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.serving_girl","band":null}
- fact.asserted {"fact":{"s":"npc.serving_girl","p":"occupation","o":"waitress","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.carter","kind":"npc","name":"carter","descriptors":["traveler","arms wide","telling a story","carter"],"traits":"arms wide, telling a story","status":"alive","location":"loc.glassmere","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.carter","band":null}
- fact.asserted {"fact":{"s":"npc.carter","p":"occupation","o":"traveler","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.old_man","kind":"npc","name":"old man","descriptors":["patron","warming shins","passing judgment","old_man_1"],"traits":"warming shins, passing judgment","status":"alive","location":"loc.glassmere","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.old_man","band":null}
- fact.asserted {"fact":{"s":"npc.old_man","p":"occupation","o":"patron","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.serving_girl","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.carter","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.old_man","about":"f.pc.appearance","stance":"knows"}

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 2
- place.created {"place":{"id":"loc.glassmere.a_busy_inn","name":"a busy inn","kind":"site","parent":"loc.glassmere","realm":"realm.caelreth","tags":[]}}
- scene.moved {"at":"loc.glassmere.a_busy_inn","location":"loc.glassmere","place":"a busy inn","reset_present":true,"track_history":true}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc"]}
- entity.created {"entity":{"id":"npc.serving_girl","kind":"npc","name":null,"descriptors":["serving girl","flour to the wrists","serving_girl"],"traits":"flour to the wrists","status":"alive","location":"loc.glassmere","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.serving_girl","band":null}
- scene.tactical {"id":"npc.serving_girl","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.serving_girl","p":"occupation","o":"serving girl","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.carter","kind":"npc","name":null,"descriptors":["carter","telling a story to three listeners at on"],"traits":"telling a story to three listeners at once, arms wide, a lamp swinging with his gesturing","status":"alive","location":"loc.glassmere","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.carter","band":null}
- scene.tactical {"id":"npc.carter","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.carter","p":"occupation","o":"carter","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.old_man_1","kind":"npc","name":null,"descriptors":["old man","by the fire itself, doing nothing but wa","old_man_1"],"traits":"by the fire itself, doing nothing but warming their shins and passing judgment on the carter's story","status":"alive","location":"loc.glassmere","created":{"turn":19,"minute":915},"source":{"kind":"narration","msg":40},"card":{},"template":"commoner"} …(gekürzt)
- scene.entered {"id":"npc.old_man_1","band":null}
- scene.tactical {"id":"npc.old_man_1","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.old_man_1","p":"occupation","o":"old man","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.old_man_2","kind":"npc","name":null,"descriptors":["old man","by the fire itself, doing nothing but wa","old_man_2"],"traits":"by the fire itself, doing nothing but warming their shins and passing judgment on the carter's story","status":"alive","location":"loc.glassmere","created":{"turn":19,"minute":915},"source":{"kind":"narration","msg":40},"card":{},"template":"commoner"} …(gekürzt)
- scene.entered {"id":"npc.old_man_2","band":null}
- scene.tactical {"id":"npc.old_man_2","relevant":true,"threat":false}
- fact.asserted {"fact":{"s":"npc.old_man_2","p":"occupation","o":"old man","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.glassmere_clerk","p":"voice","o":"ink-stained cuffs","until":null,"visibility":"public","importance":0.5,"hard":false}}
- coin.changed {"id":"pc","value":69,"delta":2,"why":"the serving girl: supper and a mug of the small beer"}
- transaction.completed {"to":"pc","from":"npc.serving_girl","gold":2,"at":"loc.glassmere.a_busy_inn","gift":{"id":"gift.40.1af72d41","said":"two gold for the pair","why":"supper and a mug of the small beer"}}
- thread.set {"thread":{"id":"thread.t19.1","text":"A holdup on the east shore road, toll-men or the look of them, and half the table believes it.","kind":"threat","status":"open","since":{"turn":19,"minute":915},"updated":{"turn":19,"minute":915},"source":{"kind":"narration","msg":40},"at":"loc.glassmere.a_busy_inn","report":{"text":"A holdup on the east shore road, toll-men or the look of them, and half the  …(gekürzt)
- thread.set {"thread":{"id":"thread.t19.2","text":"The Guild will send someone to deal with the holdup on the east shore road.","kind":"promise","status":"open","since":{"turn":19,"minute":915},"updated":{"turn":19,"minute":915},"source":{"kind":"narration","msg":40},"at":"loc.glassmere.a_busy_inn","report":{"text":"The Guild will send someone to deal with the holdup on the east shore road.","by":"npc.old_man …(gekürzt)
- knowledge.gained {"who":"npc.serving_girl","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.carter","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.old_man_1","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.old_man_2","about":"f.pc.appearance","stance":"knows"}

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 2
- place.created {"place":{"id":"loc.glassmere.lens_and_ladle","name":"Lens and Ladle","kind":"site","parent":"loc.glassmere","realm":"realm.caelreth","tags":[]}}
- scene.moved {"at":"loc.glassmere.lens_and_ladle","location":"loc.glassmere","place":"Lens and Ladle","reset_present":true,"track_history":true}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc"]}
- overreach.noted {"kind":"payment","what":"two gold for stew and small beer at the Lens and Ladle"}
- entity.created {"entity":{"id":"npc.lens_ladle_carter","kind":"npc","name":null,"source_ref":"npc.lens_ladle_carter","descriptors":["carter","tells a story to three listeners at once"],"traits":"tells a story to three listeners at once, arms wide","status":"alive","location":"loc.glassmere","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.lens_ladle_carter","band":null}
- fact.asserted {"fact":{"s":"npc.lens_ladle_carter","p":"occupation","o":"carter","until":null,"visibility":"public","importance":0.5,"hard":false}}
- time.advanced {"minutes":15,"why":"narration"}
- knowledge.gained {"who":"npc.lens_ladle_carter","about":"f.pc.appearance","stance":"knows"}

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 2
- place.created {"place":{"id":"loc.glassmere.lens_and_ladle","name":"Lens and Ladle","kind":"site","parent":"loc.glassmere","realm":"realm.caelreth","tags":[]}}
- scene.moved {"at":"loc.glassmere.lens_and_ladle","location":"loc.glassmere","place":"Lens and Ladle","reset_present":true,"track_history":true}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc"]}
- entity.created {"entity":{"id":"npc.carter","kind":"npc","name":"Carter","source_ref":"npc.carter","descriptors":["carter"],"traits":"","status":"alive","location":"loc.glassmere","card":{},"known_name":"","template":"commoner"}}
- scene.entered {"id":"npc.carter","band":null}
- fact.asserted {"fact":{"s":"npc.carter","p":"occupation","o":"carter","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.serving_girl","kind":"npc","name":"Serving Girl","source_ref":"npc.serving_girl","descriptors":["serving girl"],"traits":"","status":"alive","location":"loc.glassmere","card":{},"known_name":"","template":"commoner"}}
- scene.entered {"id":"npc.serving_girl","band":null}
- fact.asserted {"fact":{"s":"npc.serving_girl","p":"occupation","o":"serving girl","until":null,"visibility":"public","importance":0.5,"hard":false}}
- overreach.noted {"kind":"payment","what":"Alaric paid two gold to the serving girl for supper"}
- knowledge.gained {"who":"npc.carter","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.serving_girl","about":"f.pc.appearance","stance":"knows"}

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 18
- place.created {"place":{"id":"loc.glassmere.lens_and_ladle","name":"Lens and Ladle","kind":"site","parent":"loc.glassmere","realm":"realm.caelreth","tags":[]}}
- scene.moved {"at":"loc.glassmere.lens_and_ladle","location":"loc.glassmere","place":"Lens and Ladle","reset_present":true,"track_history":true}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc"]}
- entity.created {"entity":{"id":"npc.carter","kind":"npc","name":null,"source_ref":"npc.carter","descriptors":[],"traits":"","status":"alive","location":"loc.glassmere","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.carter","band":null}
- entity.created {"entity":{"id":"npc.old_man_1","kind":"npc","name":null,"source_ref":"npc.old_man_1","descriptors":[],"traits":"","status":"alive","location":"loc.glassmere","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.old_man_1","band":null}
- entity.created {"entity":{"id":"npc.old_man_2","kind":"npc","name":null,"source_ref":"npc.old_man_2","descriptors":[],"traits":"","status":"alive","location":"loc.glassmere","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.old_man_2","band":null}
- knowledge.gained {"who":"npc.carter","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.old_man_1","about":"f.pc.appearance","stance":"knows"}
- knowledge.gained {"who":"npc.old_man_2","about":"f.pc.appearance","stance":"knows"}

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 3
- place.created {"place":{"id":"loc.glassmere.lens_and_ladle","name":"Lens and Ladle","kind":"site","parent":"loc.glassmere","realm":"realm.caelreth","tags":[]}}
- scene.moved {"at":"loc.glassmere.lens_and_ladle","location":"loc.glassmere","place":"Lens and Ladle","reset_present":true,"track_history":true}
- time.advanced {"minutes":15,"why":"travel","travellers":["pc"]}
- entity.created {"entity":{"id":"npc.lens_ladle_carter","kind":"npc","name":null,"source_ref":"npc.lens_ladle_carter","descriptors":["carter","tells a story to three listeners at once"],"traits":"tells a story to three listeners at once, arms wide","status":"alive","location":"loc.glassmere","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.lens_ladle_carter","band":null}
- fact.asserted {"fact":{"s":"npc.lens_ladle_carter","p":"occupation","o":"carter","until":null,"visibility":"public","importance":0.5,"hard":false}}
- overreach.noted {"kind":"purchase","what":"a stew and a mug of small beer for two gold at the Lens and Ladle"}
- thread.set {"thread":{"id":"thread.t19.1","text":"A holdup on the east shore road by toll-men or the look of them; two wagons of glass taken and the Guild sent nobody","kind":"rumor","status":"open","since":{"turn":19,"minute":915},"updated":{"turn":19,"minute":915},"source":{"kind":"narration","msg":40},"at":"loc.glassmere.lens_and_ladle","report":{"text":"A holdup on the east shore road by toll-men or the  …(gekürzt)
- time.advanced {"minutes":15,"why":"narration"}
- knowledge.gained {"who":"npc.lens_ladle_carter","about":"f.pc.appearance","stance":"knows"}