// s09_party@37 (three ambushers, leader ENGAGED, no fight): what the inventory and Anwesende panes offer.
import { ROOT, content, SC, foldChat } from './h.mjs';
const { inventoryModel, presentModel } = await import(`${ROOT}/src/ui/model/panes.js`);
const s = foldChat(SC.s09_party.chat, 37).state, inv = inventoryModel(s, content);
console.log(JSON.stringify({ calm: inv.calm, worn: inv.worn.map((w) => w.slot + ':unequip=' + w.unequip), items: inv.groups.flatMap((g) => g.items).map((i) => `${i.id}: drop=${i.drop} useAs=${i.useAs}`) }));
const pm = presentModel(s, content);
console.log(JSON.stringify({ people: pm.people.map((p) => `${p.label} hostile=${p.hostile} band=${p.band} aware=${p.awareness}`), ground: pm.ground.map((g) => `${g.name} take=${g.take} why=${g.why}`) }));
