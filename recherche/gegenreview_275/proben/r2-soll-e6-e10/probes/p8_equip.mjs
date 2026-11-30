// Probe 8 (GPR5, #equip): the pane offers "Ausrüsten" for gear the handler refuses; the composer sends it without the
// handler's preview (action_composer.js:273), so the refusal costs a system turn.
import { content, SC, foldChat, rec, system, events, types, out } from './lib.mjs';
import { inventoryModel, paymentsModel } from '../engine/src/ui/model/panes.js';
import { systemPreview } from '../engine/src/ui/model/system_actions.js';
import { turnChanges } from '../engine/src/ui/model/turn_changes.js';
import { deriveCharacter } from '../engine/src/derived.js';
for (const [id, n] of [['s07_kampf', 33], ['s10_charakter', 33]]) {
    const chat = structuredClone(SC[id].chat.slice(0, n)), s = foldChat(chat).state;
    const items = inventoryModel(s, content).groups.flatMap((g) => g.items).filter((i) => i.equippable);
    out(`\n${id}@${n} PC level/rank`, [s.entities.pc.sheet.level, deriveCharacter(s.entities.pc.sheet, content).rank]);
    for (const i of items) {
        const pre = systemPreview(s, content, { type: 'equip', object: i.id });
        out('  equippable in the pane', [i.name, 'preview of the handler:', pre]);
        const c = structuredClone(chat), turn0 = s.turn;
        const { r } = await system(c, `#equip ${i.id}`);
        out('  #equip sent: panel', (r.panels || []).join(' | ').slice(0, 220));
        out('  events / turn', [types(c), turn0, foldChat(c).state.turn]);
        const card = turnChanges(foldChat(c, c.length - 1).state, foldChat(c).state, rec(c.at(-1)), null, content);
        out('  turn card', card.items.map((x) => x.text));
    }
}
