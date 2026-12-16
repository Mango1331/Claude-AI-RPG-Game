## Situation pilot:5

### Zustand vor dem Zug (gekürzt)
Ort: Adventurers' Guild hall, Alderwatch (loc.alderwatch.guild_hall), Uhr: Tag 1 11:15
Anwesend: Alaric (pc); Guild clerk behind the counter, sorting slips into a ledger (npc.clerkalderwatch)
Spielfigur: Alaric, Stufe 3 mage, HP 80 MP 50 STA 100, Gold 60
Inventar: small_pouch×1, obj.guild_plate×1, obj.loot.river_slime.gel.f×3
Ausrüstung: clothing=simple_travelers_clothes, weapon=starter_arcane_staff_r2, armor=starter_light_robes
Offene Aufträge: The Gallery Warden [listed]; A splitwater pike in Crownmeet [listed]; 2 grain imps in Crownmeet [listed]; A bough spirit in Crownmeet [listed]

### Eingabe des Spielers
"Thanks. I'm Alaric, by the way. What should I call you? I used to tend ferry lamps. Is anyone here teaching magic after dark?"

### Antwort des Erzählers
"Alaric, then." The clerk's pen finished a line before she looked up properly, and there was a small crease of amusement at the corner of her mouth. "You'd be the one who handed me a pouch of slime gel an hour ago and walked off with thirty gold. I'm Serra. Serra at this desk, mornings and most market days."

She turned the ledger around, blotting a fresh entry. "Ferry lamps, is it? Well, that's honest work. The river keeps the lamps in it, this stretch — the ferrymen's guild pays a stipend to whoever will keep them trimmed." She said it the way someone repeats a thing to place it, filing the fact with the name.

At the far end of the counter the greybeard's low talk broke off. He'd turned his head at the word magic, or at the staff leaning against the young man's shoulder, hard to say which. Serra didn't glance at them.

"Teaching, after dark." She set the pen down across the ledger. "The Guild doesn't run lessons, if that's what you're asking. We certify, we post work, we pay. What you learn is your own road." A pause, then, more plainly: "That said — the temple of the Two Candlemarks runs an evening school for lettering and some hedge-craft, down by the cooper's quay, for a copper a seat. And there's Master Volker, a retired battle-caster who drinks at the Mitre and Key and will tutor for coin if he likes you. Ask for him there, not here."

She picked the pen back up. "Beyond that, I couldn't say. The board's got fresh slips if you're looking for work instead."

### In allen Varianten gleich gebucht
- (nichts)

### Varianten (zusätzlich gebuchte Ereignisse)

#### Variante A — übernommen; von der Engine abgewiesene Vorschläge: 1
- entity.updated {"id":"npc.clerkalderwatch","set":{"name":"Serra","known_name":null,"descriptors":["serra","clerk","guild clerk behind the counter, sorting ","clerk.alderwatch"]}}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"says","o":"the Guild does not run lessons; it certifies, posts work and pays","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"says","o":"the ferrymen's guild pays a stipend to whoever keeps the river lamps trimmed on this stretch","until":null,"visibility":"public","importance":0.5,"hard":false}}
- place.created {"place":{"id":"loc.alderwatch.temple_of_the_two_candlemarks_evening_school","name":"temple of the Two Candlemarks evening school","kind":"site","parent":"loc.alderwatch","realm":"realm.valedorn_crown","tags":[],"known":"reported","reports":[]}}
- place.updated {"id":"loc.alderwatch.temple_of_the_two_candlemarks_evening_school","set":{},"report":{"how":"told","where":"down by the cooper's quay, evening school for lettering and some hedge-craft"}}
- place.created {"place":{"id":"loc.alderwatch.mitre_and_key","name":"Mitre and Key","kind":"site","parent":"loc.alderwatch","realm":"realm.valedorn_crown","tags":[],"known":"reported","reports":[]}}
- place.updated {"id":"loc.alderwatch.mitre_and_key","set":{},"report":{"how":"told","where":"tavern where Master Volker drinks"}}
- entity.created {"entity":{"id":"npc.tutor","kind":"npc","name":null,"descriptors":["tutor","retired battle-caster who drinks at the ","npc.master_volker"],"traits":"retired battle-caster who drinks at the Mitre and Key and tutors for coin if he likes you","status":"alive","location":"loc.alderwatch","template":"commoner","met":false}}
- fact.asserted {"fact":{"s":"npc.tutor","p":"occupation","o":"tutor","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"says","o":"the temple school charges a copper a seat","until":null,"visibility":"public","importance":0.5,"hard":false}}
- thread.set {"thread":{"id":"thread.t11.1","text":"Lead for magic tutoring: Master Volker at the Mitre and Key, ask for him there","kind":"rumor","status":"open","since":{"turn":11,"minute":675},"updated":{"turn":11,"minute":675},"source":{"kind":"narration","msg":24},"at":"loc.alderwatch.guild_hall","recall_at":"loc.alderwatch.mitre_and_key","who":["npc.tutor"],"report":{"text":"Lead for magic tutoring: Mast …(gekürzt)

#### Variante B — übernommen; von der Engine abgewiesene Vorschläge: 2
- entity.updated {"id":"npc.clerkalderwatch","set":{"name":"Serra","known_name":null,"descriptors":["serra","clerk","guild clerk behind the counter, sorting ","clerk.alderwatch"]}}
- fact.ended {"id":"f.npc_clerkalderwatch.occupation.8421255f.t3","until":{},"reason":"superseded by npc.clerkalderwatch occupation Guild clerk at the Alderwatch desk, mornings and most market days"}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"occupation","o":"Guild clerk at the Alderwatch desk, mornings and most market days","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"told","o":"the ferrymen's guild pays a stipend to whoever keeps the river lamps trimmed","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.master_volker","kind":"npc","name":"Master Volker","descriptors":["retired battle-caster","tutors for coin if he likes you, drinks ","npc.volker"],"traits":"tutors for coin if he likes you, drinks at the Mitre and Key","status":"alive","location":"loc.alderwatch","template":"commoner","met":false}}
- fact.asserted {"fact":{"s":"npc.master_volker","p":"occupation","o":"retired battle-caster","until":null,"visibility":"public","importance":0.5,"hard":false}}
- place.created {"place":{"id":"loc.alderwatch.mitre_and_key","name":"Mitre and Key","kind":"site","parent":"loc.alderwatch","realm":"realm.valedorn_crown","tags":[],"known":"reported","reports":[]}}
- place.updated {"id":"loc.alderwatch.mitre_and_key","set":{},"report":{"how":"told","where":"where Master Volker drinks; ask for him there"}}
- place.created {"place":{"id":"loc.alderwatch.temple_of_the_two_candlemarks","name":"temple of the Two Candlemarks","kind":"site","parent":"loc.alderwatch","realm":"realm.valedorn_crown","tags":[],"known":"reported","reports":[]}}
- place.updated {"id":"loc.alderwatch.temple_of_the_two_candlemarks","set":{},"report":{"how":"told","where":"down by the cooper's quay, runs an evening school for lettering and some hedge-craft"}}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"told","o":"the Guild does not run lessons; it certifies, posts work and pays","until":null,"visibility":"public","importance":0.5,"hard":false}}

#### Variante C — übernommen; von der Engine abgewiesene Vorschläge: 10
- fact.ended {"id":"f.npc_clerkalderwatch.occupation.8421255f.t3","until":{},"reason":"superseded by npc.clerkalderwatch occupation Guild clerk"}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"occupation","o":"Guild clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"agenda","o":"none","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"teaches","o":"pc","until":null,"visibility":"public","importance":0.5,"hard":false}}

#### Variante D — übernommen; von der Engine abgewiesene Vorschläge: 0
- (keine zusätzliche Buchung)

#### Variante E — Extraktion FEHLGESCHLAGEN – nur die Grundbuchungen der Engine, Zug als unvollständig markiert; von der Engine abgewiesene Vorschläge: 1
- (keine zusätzliche Buchung)

#### Variante F — übernommen; von der Engine abgewiesene Vorschläge: 8
- entity.updated {"id":"npc.clerkalderwatch","set":{"name":"Serra","known_name":null,"descriptors":["serra","clerk","guild clerk behind the counter, sorting ","clerk.alderwatch"]}}
- fact.ended {"id":"f.npc_clerkalderwatch.occupation.8421255f.t3","until":{},"reason":"superseded by npc.clerkalderwatch occupation Guild clerk"}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"occupation","o":"Guild clerk","until":null,"visibility":"public","importance":0.5,"hard":false}}
- entity.created {"entity":{"id":"npc.greybeard","kind":"npc","name":null,"descriptors":["greybeard"],"traits":"","status":"alive","location":"loc.alderwatch","card":{},"template":"commoner"}}
- scene.entered {"id":"npc.greybeard","band":null}
- fact.asserted {"fact":{"s":"npc.greybeard","p":"occupation","o":"greybeard","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.greybeard","p":"experience","o":"retired battle-caster","until":null,"visibility":"public","importance":0.5,"hard":false}}
- fact.asserted {"fact":{"s":"npc.greybeard","p":"habit","o":"drinks at the Mitre and Key","until":null,"visibility":"public","importance":0.5,"hard":false}}
- knowledge.gained {"who":"npc.greybeard","about":"f.pc.appearance","stance":"knows"}

#### Variante G — übernommen; von der Engine abgewiesene Vorschläge: 3
- entity.updated {"id":"npc.clerkalderwatch","set":{"name":"Serra","known_name":null,"descriptors":["serra","clerk","guild clerk behind the counter, sorting ","clerk.alderwatch"]}}
- fact.asserted {"fact":{"s":"npc.clerkalderwatch","p":"agenda","o":"ferry lamps","until":null,"visibility":"public","importance":0.5,"hard":false}}