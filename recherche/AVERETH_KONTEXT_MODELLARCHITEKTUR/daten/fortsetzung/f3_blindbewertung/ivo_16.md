## Situation ivo:16

### Zustand vor dem Zug (gekürzt)
Ort: the west strips (loc.crownmeet.three_banners.the_west_strips), Uhr: Tag 1 13:00
Anwesend: Alaric (pc); unseen, chittering off to the left among the strips — a short burst, then quiet, then a burst again (mon.creaturegrainimpsign)
Spielfigur: Alaric, Stufe 4 mage, HP 70 MP 47 STA 100, Gold 63
Inventar: small_pouch×1, obj.guild_plate×1, obj.loot.river_slime.gel.f×3, obj.slip.2_grain_imps_in_crownmeet×1, obj.loot.enc_t21.mon_creaturegrainimpsign.1×1
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_arcane_staff_r2, armor=starter_light_robes
Offene Aufträge: The Gallery Warden [listed]; A splitwater pike in Crownmeet [listed]; 2 grain imps in Crownmeet [active]; A bough spirit in Crownmeet [listed]

### Eingabe des Spielers
I follow the lane deeper into the grain in search of the second imp.

### Antwort des Erzählers
The lane narrowed and the strips deepened around it, stalks taller here where the ground held its water, the light going from open gold to a filtered green. His side pulled at each long step, the shallow line raw under the cloth, and the dust of the wave still hung faintly in the air behind him.

The signs came soon enough. A track through the dirt where something small had dragged a load — a furrow of spilled wheat heads, husks chewed and spat along the edge. Then more: a torn stalk, stripped bare halfway up, and the creak of the grain itself moving against the wind's rhythm, off to the right, where a stook of cut sheaves stood propped against a fence post of rough oak.

The sound wasn't the kettle-chitter anymore. It was a low, muttered crooning, working and steady, the sound of something busy.

He came around the stook with the staff level and saw it.

The second imp crouched on the fence post itself, a hand's length taller than the first had been, leaner, with a scar across its scalp and a grass rope belt hung with tiny stolen things — a bent nail, a button, a wedge of candle. It had a wheat head in one hand and a crude spear across its knees, and it was wrapping grain into a leaf-pouch with the quick nimble fingers of something that had done this a hundred times.

Then its head snapped up.

Black eyes found him. The wheat head dropped. The imp came up off the post in a single bound, landed in the dirt of the lane, and snatched its spear to itself, point toward him — not charging, not yet, but standing its ground with the fence post at its back and the stook's shadow across its feet. Its breath came quick and high through its teeth, and its eyes flicked once, fast, to the flattened stalks where the lane ran back the way he'd come — where the first imp's dust still hung — and back to him.

Then it hissed, low and long, spear leveled.

### In allen Varianten gleich gebucht
- (nichts)

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 2
- scene.position {"id":"mon.creaturegrainimpsign","band":"ENGAGED","cover":"none"}
- scene.awareness {"id":"mon.creaturegrainimpsign","level":"aware"}
- combat.intent {"who":"mon.creaturegrainimpsign","intent":"attack"}
- fact.asserted {"fact":{"s":"mon.creaturegrainimpsign","p":"has_a_grass_rope_belt","o":"hung with tiny stolen things","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.creaturegrainimpsign","p":"is_crouched_on_a_fence_post","o":"with the stook's shadow across its feet","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.creaturegrainimpsign","p":"has_a_wheat_head_in_one_hand","o":"and a crude spear across its knees","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.creaturegrainimpsign","p":"is_wrapping_grain_into_a_leaf_pouch","o":"with quick nimble fingers","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.creaturegrainimpsign","p":"is_standing_its_ground","o":"with the fence post at its back","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.creaturegrainimpsign","p":"has_a_scar_across_its_scalp","o":"and black eyes","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.creaturegrainimpsign","p":"is_breathing_quick_and_high","o":"through its teeth","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.creaturegrainimpsign","p":"has_hissed","o":"low and long, spear leveled","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"mon.creaturegrainimpsign","p":"is_not_charging","o":"yet","until":null,"visibility":"public","importance":0.5,"hard":false}}
- thread.set {"thread":{"id":"thread.t14.1","text":"Master Volker offers ward lessons paid in copper and a day's labour, not gold: a first test lesson of one copper and one afternoon at his cellar door, and only if he is not bored will they discuss the second lesson's price","kind":"request","status":"open","since":{"turn":14,"minute":690},"updated":{"turn":23,"minute":780},"source":{"kind":"narration","msg":3 …(gekürzt)
- time.advanced {"minutes":12,"why":"activity"}

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 2
- scene.position {"id":"mon.creaturegrainimpsign","band":"SHORT","cover":"none"}
- scene.awareness {"id":"mon.creaturegrainimpsign","level":"aware"}
- combat.intent {"who":"mon.creaturegrainimpsign","intent":"attack"}
- quest.progressed {"id":"quest.2_grain_imps_in_crownmeet","objective":"DEFEAT 2 grain imps (seen at Three Banners)","status":"open"}
- time.advanced {"minutes":15,"why":"search"}

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"mon.creaturegrainimp2","kind":"creature","name":null,"descriptors":["a hand's length taller than the first","leaner","scar across its scalp","grass rope belt hung with stolen trinket","creature.grainimp2"],"traits":"a hand's length taller than the first, leaner, scar across its scalp, grass rope belt hung with stolen trinkets","status":"alive","location":"realm.valedorn_crown","cr …(gekürzt)
- scene.entered {"id":"mon.creaturegrainimp2","band":"MEDIUM"}
- entity.updated {"id":"mon.creaturegrainimp2","set":{"habitat":"loc.crownmeet.three_banners","life_stage":"adult"}}
- entity.updated {"id":"mon.creaturegrainimp2","set":{"armed":"crude spear"}}
- entity.updated {"id":"mon.creaturegrainimp2","set":{"anchor":"goblin","profile":{"model":"creature","anchor":"goblin","body_plan":"Goblin-like","level":1,"rank":"F","type":"normal","max_hp":45,"atk":11,"def":1,"mdef":1,"init":8,"attack":{"name":"Crude spear","damage_type":"physical","range":"ENGAGED","weapon":true},"temperament":"cautious","gear":{"weapon":{"name":"Crude spear","item":"Grain Imp Crude Spear","at …(gekürzt)
- scene.position {"id":"mon.creaturegrainimp2","band":"SHORT","cover":"none"}
- scene.awareness {"id":"mon.creaturegrainimp2","level":"aware"}
- combat.pending {"target":"pc"}
- combat.intent {"who":"mon.creaturegrainimp2","intent":"hold"}
- object.created {"object":{"id":"obj.t50.crude_imp_spear","name":"crude imp spear","kind":"item","stack":false,"qty":1,"unit":null,"use":"equipment","profile":{"kind":"gear","base":"martial_weapon","title":null,"rank":"F","quality":"crude","balance":114,"slot":"weapon","family":"melee","atk":6,"matk":0,"def":0,"mdef":0,"value_gold":48},"holder":{"entity":"mon.creaturegrainimp2"},"marks":[],"for_quests":[],"source …(gekürzt)
- time.advanced {"minutes":10,"why":"activity"}
- combat.pending_cleared {}
- encounter.started {"encounter":{"id":"enc.t23r","phase":"ACTIVE","round":1,"order":["pc","mon.creaturegrainimp2"],"turn_index":0,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":4,"rank":"F","class":"mage","stats":{"STR":5,"VIT":7,"AGI":8,"INT":13,"PER":5,"WIL":9},"max_hp":105,"max_mp":140,"max_sta":100,"atk":0,"matk":10,"def":3,"mdef":5,"init":10,"type": …(gekürzt)

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"mon.creaturegrainimpsecond","kind":"creature","name":null,"descriptors":["lean, scarred scalp, grass rope belt hun","creature.grainimp.second"],"traits":"lean, scarred scalp, grass rope belt hung with stolen trinkets","status":"alive","location":"realm.valedorn_crown","created":{"turn":23,"minute":780},"source":{"kind":"narration","msg":50},"card":{},"species":"grain imp","anchor" …(gekürzt)
- scene.entered {"id":"mon.creaturegrainimpsecond","band":"MEDIUM"}
- entity.updated {"id":"mon.creaturegrainimpsecond","set":{"habitat":"loc.crownmeet.three_banners","life_stage":"adult"}}
- entity.updated {"id":"mon.creaturegrainimpsecond","set":{"armed":"crude spear"}}
- entity.updated {"id":"mon.creaturegrainimpsecond","set":{"anchor":"goblin","profile":{"model":"creature","anchor":"goblin","body_plan":"Goblin-like","level":1,"rank":"F","type":"normal","max_hp":45,"atk":11,"def":1,"mdef":1,"init":8,"attack":{"name":"Crude spear","damage_type":"physical","range":"ENGAGED","weapon":true},"temperament":"cautious","gear":{"weapon":{"name":"Crude spear","item":"Grain Imp Crude Spear …(gekürzt)
- object.created {"object":{"id":"obj.t50.crude_spear","name":"crude spear","kind":"item","stack":false,"qty":1,"unit":null,"use":"equipment","profile":{"kind":"gear","base":"martial_weapon","title":null,"rank":"F","quality":"crude","balance":114,"slot":"weapon","family":"melee","atk":6,"matk":0,"def":0,"mdef":0,"value_gold":48},"holder":{"entity":"mon.creaturegrainimpsecond"},"marks":[],"for_quests":[],"source":{ …(gekürzt)
- scene.position {"id":"mon.creaturegrainimpsecond","band":"SHORT","cover":"none"}
- scene.awareness {"id":"mon.creaturegrainimpsecond","level":"aware"}
- time.advanced {"minutes":15,"why":"activity"}

#### Variante E — übernommen; von der Engine abgewiesene Vorschläge: 0
- entity.created {"entity":{"id":"mon.creatureimp2","kind":"creature","name":null,"descriptors":["second grain imp, crouched on fence post","creature.imp2"],"traits":"second grain imp, crouched on fence post, scarred, grass rope belt","status":"alive","location":"realm.valedorn_crown","card":{},"species":"grain imp","anchor":"goblin"}}
- scene.entered {"id":"mon.creatureimp2","band":"MEDIUM"}
- entity.updated {"id":"mon.creatureimp2","set":{"habitat":"loc.crownmeet.three_banners","life_stage":"adult"}}
- entity.updated {"id":"mon.creatureimp2","set":{"armed":"crude spear"}}
- entity.updated {"id":"mon.creatureimp2","set":{"anchor":"goblin","profile":{"model":"creature","anchor":"goblin","body_plan":"Goblin-like","level":1,"rank":"F","type":"normal","max_hp":45,"atk":11,"def":1,"mdef":1,"init":8,"attack":{"name":"Crude spear","damage_type":"physical","range":"ENGAGED","weapon":true},"temperament":"cautious","gear":{"weapon":{"name":"Crude spear","item":"Grain Imp Crude Spear","attack" …(gekürzt)
- time.advanced {"minutes":15,"why":"search"}

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 0
- time.advanced {"minutes":15,"why":"search"}

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 2
- entity.created {"entity":{"id":"mon.grain_imp_2","kind":"creature","name":null,"descriptors":["taller than the first, leaner, scar acro","crouched on fence post","wrapping grain into leaf-pouch","snatched crude spear, standing its groun","grain_imp_2"],"traits":"taller than the first, leaner, scar across scalp, grass rope belt with stolen things, crouched on fence post, wrapping grain into leaf-pouch, snatched c …(gekürzt)
- scene.entered {"id":"mon.grain_imp_2","band":"MEDIUM"}
- entity.updated {"id":"mon.grain_imp_2","set":{"habitat":"loc.crownmeet.three_banners","life_stage":"adult"}}
- entity.updated {"id":"mon.grain_imp_2","set":{"armed":"crude spear"}}
- entity.updated {"id":"mon.grain_imp_2","set":{"anchor":"goblin","profile":{"model":"creature","anchor":"goblin","body_plan":"Goblin-like","level":1,"rank":"F","type":"normal","max_hp":45,"atk":11,"def":1,"mdef":1,"init":8,"attack":{"name":"Crude spear","damage_type":"physical","range":"ENGAGED","weapon":true},"temperament":"cautious","gear":{"weapon":{"name":"Crude spear","item":"Grain Imp Crude Spear","attack": …(gekürzt)
- quest.progressed {"id":"quest.2_grain_imps_in_crownmeet","objective":"DEFEAT 2 grain imps (seen at Three Banners)","status":"open"}
- time.advanced {"minutes":15,"why":"activity"}