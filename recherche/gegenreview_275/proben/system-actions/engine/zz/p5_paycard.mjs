// Probe 5: an open free payment card and a system action before "#pay" (archived state: guild-warrior @152 / @182).
import fs from 'node:fs'; import zlib from 'node:zlib';
import { content, foldChat, system, events, clone } from './lib.mjs';
import { paymentsModel, inventoryModel } from '../src/ui/model/panes.js';
import { turnChanges } from '../src/ui/model/turn_changes.js';
import { rec } from '../src/host.js';
const file = '/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz';
const chat = zlib.gunzipSync(fs.readFileSync(file)).toString('utf8').split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((o) => 'mes' in o);
for (const at of [152, 182]) {
    const base = clone(chat.slice(0, at + 1)), s = foldChat(base).state;
    const card = paymentsModel(s, content)[0];
    console.log(`\n=== @${at}: card ${card.id} ${card.amountText} → ${card.payee}; turn ${s.turn}; coin ${s.entities.pc.sheet.coin_cp}`);
    const inv = inventoryModel(s, content);
    const worn = inv.worn[0], item = inv.groups.flatMap((g) => g.items).find((i) => i.useAs === 'system') || inv.groups.flatMap((g) => g.items).find((i) => i.drop && !i.quest);
    console.log(' worn slot:', worn?.slot, worn?.name, '| item:', item?.id, item?.name, item?.useAs);
    // a: pay at once
    { const c = clone(base); const r = await system(c, `#pay ${card.id}`); console.log(' a) #pay at once →', JSON.stringify(r.panels).slice(0, 160), '| coin', foldChat(c).state.entities.pc.sheet.coin_cp); }
    // b: read-only command, then pay
    { const c = clone(base); await system(c, '#bag'); c.at(-1).is_system = true; const r = await system(c, `#pay ${card.id}`); console.log(' b) #bag, then #pay →', JSON.stringify(r.panels).slice(0, 160)); }
    // c: a system action of E7, then pay
    for (const cmd of [`#unequip ${worn.slot}`, item ? (item.useAs === 'system' ? `#use ${item.id}` : `#drop ${item.id}`) : null].filter(Boolean)) {
        const c = clone(base);
        const r1 = await system(c, cmd); c.at(-1).is_system = true;
        const u = c.length - 1;
        const s1 = foldChat(c).state;
        console.log(` c) ${cmd} →`, JSON.stringify(r1.panels).slice(0, 140));
        console.log('    events:', events(c, u).map((e) => e.t + (e.t === 'decision.closed' ? `(${e.d.id}:${e.d.status})` : '')).join(' '));
        console.log('    card listed after it:', paymentsModel(s1, content).length, '| decision:', JSON.stringify((s1.decisions || []).find((d) => d.id === card.id) || 'gone').slice(0, 160));
        const tc = turnChanges(foldChat(c, u).state, s1, rec(c[u]), null, content);
        console.log('    turn card items:', JSON.stringify(tc.items.map((i) => i.text)));
        const r2 = await system(c, `#pay ${card.id}`);
        console.log('    then #pay →', JSON.stringify(r2.panels).slice(0, 220), '| coin', foldChat(c).state.entities.pc.sheet.coin_cp);
    }
}
