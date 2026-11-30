// Probe 2: what the next narrated turn is told about a system action that happened since the last reply.
import { content, SC, U20, system, planned, events, fold, clone } from './lib.mjs';
import { itemTraits } from '../src/v4/items.js';
const MARKET = SC.s07_kampf.chat;
const SWORD = 'obj.t20.rusted_old_sword', RATION = 'obj.t23.trail_ration';

function grepCtx(text, re) { return text.split('\n').filter((l) => re.test(l)).map((l) => '   | ' + l.slice(0, 260)); }

// A: take, then a story turn
{
    const a = clone(U20.slice(0, 25)), b = clone(U20.slice(0, 25));
    console.log('last reply before (tail):', JSON.stringify(a.findLast((m) => !m.is_user && !m.is_system)?.mes.slice(-400)));
    await system(a, `#take ${SWORD}`);
    a.push({ mes: '```\n[SYSTEM // TAKE]\n1. TAKES — rusted old sword along.\n```', is_user: false, is_system: true, name: 'Avereth System', extra: { type: 'comment', avereth_panel: true } });
    a.at(-2).is_system = true; // as index.js does for a command line
    const ra = await planned(a, { type: 'other', what: 'looks around' }, 'I look around the chamber.');
    const rb = await planned(b, { type: 'other', what: 'looks around' }, 'I look around the chamber.');
    console.log('\nA native take, then story turn: action', ra.action);
    console.log(' context lines naming the sword (after #take):\n' + grepCtx(ra.context.text, /sword/i).join('\n'));
    console.log(' context lines naming the sword (no take):\n' + grepCtx(rb.context.text, /sword/i).join('\n'));
    console.log(' any line about a system action / since last reply:', grepCtx(ra.context.text, /since the last reply|system action|#take|TAKES|took/i).join('\n') || '   (none)');
}
// B: potion, then a story turn
{
    const chat = clone(MARKET.slice(0, 25)), s = fold(chat).state;
    const potion = { id: 'obj.test.healing_potion', name: 'healing potion', kind: 'item', stack: true, qty: 2, unit: null, ...itemTraits(content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } };
    chat.at(-1).extra.avereth.events.splice(-1, 0, { t: 'object.created', d: { object: potion } }, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: 30 } });
    await system(chat, '#use obj.test.healing_potion');
    chat.at(-1).is_system = true;
    chat.push({ mes: '```\n[SYSTEM // USE]\n...\n```', is_user: false, is_system: true, name: 'Avereth System', extra: { type: 'comment', avereth_panel: true } });
    await system(chat, `#drop ${RATION}`);
    chat.at(-1).is_system = true;
    chat.push({ mes: '```\n[SYSTEM // DROP]\n...\n```', is_user: false, is_system: true, name: 'Avereth System', extra: { type: 'comment', avereth_panel: true } });
    const r = await planned(chat, { type: 'other', what: 'talks' }, 'I greet the people here.');
    console.log('\nB potion + drop, then story turn: action', r.action);
    console.log(' lines naming potion/ration/HP:\n' + grepCtx(r.context.text, /potion|ration|\bHP\b/i).join('\n'));
    console.log(' any line about what happened since the last reply:', grepCtx(r.context.text, /since the last reply|system action|#use|#drop|DROPS|USES|drank|dropped/i).join('\n') || '   (none)');
}
