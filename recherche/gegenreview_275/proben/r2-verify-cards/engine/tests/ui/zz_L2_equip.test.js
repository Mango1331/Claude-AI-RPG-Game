import test from 'node:test';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { rec, foldChat } from '../../src/host.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';
import { inventoryModel } from '../../src/ui/model/panes.js';
const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const MARKET = SC.s07_kampf.chat;
test('lead: turn card of #unequip then #equip', async () => {
    const chat = structuredClone(MARKET.slice(0, 25));
    const s0 = foldChat(chat).state;
    console.log('worn', JSON.stringify(s0.entities.pc.sheet.equipment));
    const inv = inventoryModel(s0, content);
    console.log('worn model', JSON.stringify(inv.worn));
    for (const text of ['#unequip weapon', null]) {
        const before = foldChat(chat).state;
        let cmd = text;
        if (!cmd) { const m = inventoryModel(before, content); const it = m.groups.flatMap((g) => g.items).find((i) => i.equippable); console.log('equippable', JSON.stringify(it)); cmd = '#equip ' + it.id; }
        chat.push({ mes: cmd, is_user: true, is_system: false, extra: {} });
        const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: async () => { throw new Error('no model'); } });
        const after = foldChat(chat).state;
        const tc = turnChanges(before, after, rec(chat.at(-1)), null, content);
        console.log(cmd, '=>', r.action, JSON.stringify(tc.items));
    }
});
