## Situation mara:1

### Zustand vor dem Zug (gekürzt)
Ort: Adventurers' Guild hall, Ashbridge (loc.ashbridge.guild_hall), Uhr: Tag 1 09:15
Anwesend: Alaric (pc); young woman, ink-stained fingers, guild ledger at the front desk (npc.clerkashbridgeguild)
Spielfigur: Alaric, Stufe 1 warrior, HP 85 MP 60 STA 100, Gold 30
Inventar: small_pouch×1, obj.guild_plate×1, obj.slip.2_grain_imps_in_gate_vale×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_longsword_r2, armor=starter_heavy_armor
Offene Aufträge: A river slime in Ashbridge March [listed]; Clear Mossback Warrens, level 1 [listed]; 2 thorn runners in Copper Sedge [listed]; 2 grain imps in Gate Vale [active]; An iron adder in Copper Sedge [listed]

### Eingabe des Spielers
I head for The Long Musters.

### Antwort des Erzählers
"Safe hunting," the clerk said, and the door was already swinging shut behind him.

The road out of the east quarter ran between fieldstone walls cropped with lichen, past a rope-maker's yard where a man walked backward paying out hemp, and then the walls gave out and the Vale opened up. Late-summer warmth lay on the fields. A woman driving geese flattened herself against a wall to let him pass, nodded once, went on with her own thoughts.

The Long Musters showed itself before he reached it: a stand of grain grown tall as a man's chest, stalks thicker than any wheat he'd seen, crowding a shallow fold of land where a stream fed the field's edge. The heads hung heavy, gold going pale, and the air over it smelled of cut straw and warm dust. A low fence ringed the whole field, patched in places with woven hurdles, and near the near corner a stile crossed it.

From the stile, the field lay quiet in the sun. The stream chuckled. Somewhere deeper in the grain, a stem swayed where no wind reached — once, then again, a little further off. Tiny notches showed on a few of the nearer stalks, ladders cut into the pith, thin as knife work.

A scarecrow stood out mid-field, arms spread, one sleeve unravelling. Something small and dark perched on its shoulder, still as the straw it sat on.

### In allen Varianten gleich gebucht
- entity.updated {"id":"npc.clerkashbridgeguild","set":{"at":"loc.ashbridge.guild_hall"}}
- scene.moved {"at":"loc.gate_vale.the_long_musters","location":"realm.duskreach","place":"The Long Musters","reset_present":true,"track_history":true}
- place.updated {"id":"loc.gate_vale.the_long_musters","set":{"known":"visited","visited":{}}}
- place.updated {"id":"loc.gate_vale","set":{"known":"visited","visited":{}}}
- intent.set {"intent":{"id":"intent.1","goal":"reach The Long Musters","place":"loc.gate_vale.the_long_musters","status":"done","updated":{},"quote":"I go to The Long Musters","why":"he arrived at The Long Musters"}}
- time.advanced {"minutes":60,"why":"travel","travellers":["pc"]}

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 0
- thread.set {"thread":{"id":"thread.t6.1","text":"In the quiet field a stem sways where no wind reaches, twice and further off, and nearer stalks show tiny notches cut thin as knife work — something small is moving in the grain","kind":"sign","status":"open","since":{"turn":6,"minute":615},"updated":{"turn":6,"minute":615},"source":{"kind":"narration","msg":12},"at":"loc.gate_vale.the_long_musters","recall_at …(gekürzt)

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 4
- fact.asserted {"fact":{"s":"the road","p":"uneventful","o":"no ambush, attack or obstacle meets him on it","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the field","p":"quiet_in_the_sun","o":"no movement except a stem swaying where no wind reached","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the grain","p":"thick_and_tall","o":"stalks thicker than any wheat he'd seen","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the stream","p":"chuckling","o":"a low sound over the field's edge","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the fence","p":"patched","o":"with woven hurdles","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the stile","p":"crosses_the_fence","o":"near the near corner","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the scarecrow","p":"stands_out_mid_field","o":"arms spread, one sleeve unravelling","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the perch","p":"on_the_scarecrow","o":"something small and dark, still as the straw it sat on","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"the notches","p":"on_the_stalks","o":"ladders cut into the pith, thin as knife work","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"mon.creagrain_imp","kind":"creature","name":null,"descriptors":["small","dark","perched on a scarecrow","still as straw","crea.grain_imp"],"traits":"small, dark, perched on a scarecrow, still as straw","status":"alive","location":"realm.duskreach","card":{},"species":"grain imp","anchor":"goblin"}}
- scene.entered {"id":"mon.creagrain_imp","band":"MEDIUM"}
- entity.updated {"id":"mon.creagrain_imp","set":{"level":29}}
- entity.updated {"id":"mon.creagrain_imp","set":{"habitat":"loc.gate_vale.the_long_musters","life_stage":"adult"}}
- entity.updated {"id":"mon.creagrain_imp","set":{"anchor":"goblin","profile":{"model":"creature","anchor":"goblin","body_plan":"Goblin-like","level":29,"rank":"E","type":"normal","max_hp":297,"atk":79,"def":12,"mdef":12,"init":19,"attack":{"name":"Crude knife","damage_type":"physical","range":"ENGAGED","weapon":true},"temperament":"cautious","gear":{"weapon":{"name":"Crude knife","item":"Crude Grain Imp Knife","a …(gekürzt)

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 2
- scene.entered {"id":"npc.clerkashbridgeguild","band":null}
- entity.updated {"id":"npc.clerkashbridgeguild","set":{"at":"loc.gate_vale.the_long_musters"}}

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 0
- quest.detailed {"id":"quest.2_grain_imps_in_gate_vale","note":"At The Long Musters: stalks notched with tiny ladder-cuts, stems swaying where no wind reaches, and something small and dark perched on the scarecrow's shoulder mid-field","schedule":null}