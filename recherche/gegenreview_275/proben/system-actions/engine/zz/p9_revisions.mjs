// Probe 9: the record of a system action under regenerate, swipe, continue, delete, reload (JSON round trip) and edit;
// and the fold of such a chat by build .270 (R/p270).
import { content, SC, U20, system, planned, events, fold, clone, rec, lastUser, diffStates, prepareGenerationAsync, scripted } from './lib.mjs';
import { itemTraits } from '../src/v4/items.js';
import { onEditedV4 } from '../src/v4/runtime.js';
const P270 = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/p270/avereth-engine';
const host270 = await import(`${P270}/src/host.js`);
const MARKET = SC.s07_kampf.chat;
const SWORD = 'obj.t20.rusted_old_sword', RATION = 'obj.t23.trail_ration';
function withPotions(hp = 30) {
    const chat = clone(MARKET.slice(0, 25)), s = fold(chat).state;
    const potion = { id: 'obj.test.healing_potion', name: 'healing potion', kind: 'item', stack: true, qty: 2, unit: null, ...itemTraits(content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } };
    chat.at(-1).extra.avereth.events.splice(-1, 0, { t: 'object.created', d: { object: potion } }, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: hp } });
    return chat;
}
/** As index.js does after a panels result: the command line hidden from prompts, the panel posted. */
function post(chat, r) {
    chat[r.index].is_system = true;
    chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: '```\n' + r.panels.join('\n\n') + '\n```', extra: { type: 'comment', isSmallSys: false, avereth_panel: true } });
}
const again = async (chat, type) => { const calls = []; const r = await prepareGenerationAsync(chat, content, { type, llm: scripted([], calls) }); return { action: r.action, notice: r.notice || null, calls }; };

// 1. a chat with every system action, as the host leaves it
const chat = withPotions(30);
for (const cmd of ['#use obj.test.healing_potion', `#drop ${RATION}`, `#take ${RATION}`, '#unequip weapon', '#equip item.starter_arcane_staff_r2', `#use ${RATION}`]) {
    const r = await system(chat, cmd);
    if (r.action !== 'panels') throw new Error(`${cmd}: ${r.action}`);
    post(chat, r);
}
const sEnd = fold(chat).state;
console.log('1. six system actions booked; turn', sEnd.turn, '| HP', sEnd.entities.pc.sheet.hp, '| weapon', JSON.stringify(sEnd.entities.pc.sheet.equipment.weapon), '| ration', JSON.stringify(sEnd.objects[RATION]?.holder), 'qty', sEnd.objects[RATION]?.qty);
// 2. regenerate / swipe / continue after the last system action: nothing new
for (const type of ['regenerate', 'swipe', 'continue', 'normal']) {
    const c = clone(chat); const before = JSON.stringify(fold(c).state);
    const r = await again(c, type);
    console.log(`2. ${type.padEnd(10)} → ${r.action}${r.notice ? ' ' + r.notice : ''} | calls ${JSON.stringify(r.calls)} | state unchanged ${JSON.stringify(fold(c).state) === before} | messages ${c.length - chat.length >= 0 ? '+' : ''}${c.length - chat.length}`);
}
// 2b. ST's regenerate deletes the trailing panel first
{ const c = clone(chat); c.pop(); const before = JSON.stringify(fold(c).state); const r = await again(c, 'regenerate'); console.log(`2b. regenerate after ST removed the panel → ${r.action} | state unchanged ${JSON.stringify(fold(c).state) === before && before === JSON.stringify(sEnd)}`); }
// 3. reload: a JSON round trip folds to the same state
{ const c = JSON.parse(JSON.stringify(chat)); console.log('3. reload (JSON round trip): same state', JSON.stringify(fold(c).state) === JSON.stringify(sEnd), '| failures', fold(c).failures.length); }
// 4. delete: the panel alone (state stays), the last command and its panel (state goes back one action)
{
    const c = clone(chat); c.pop();
    console.log('4. panel deleted: same state', JSON.stringify(fold(c).state) === JSON.stringify(sEnd));
    c.pop(); const s = fold(c).state;
    console.log('   command deleted too: ration back', JSON.stringify(s.objects[RATION]?.holder), 'qty', s.objects[RATION]?.qty, '| failures', fold(c).failures.length, '| turn', s.turn);
    // delete a command in the middle (the #drop) but keep the later #take of the same thing
    const d = clone(chat); const i = d.findIndex((m) => m.mes === `#drop ${RATION}`);
    d.splice(i, 2); const f = fold(d);
    console.log('   #drop deleted in the middle, later #take kept: failures', JSON.stringify(f.failures).slice(0, 200), '| errors', JSON.stringify(f.errors).slice(0, 240));
    const r = await again(d, 'normal');
    console.log('   next generation on that chat →', r.action, r.notice ? r.notice.slice(0, 160) : '');
}
// 5. edit of a booked command line
{
    const c = clone(chat); const i = c.findIndex((m) => m.mes === '#unequip weapon');
    c[i].mes = '#unequip armor';
    const e = onEditedV4(c, i, content);
    const f = fold(c);
    console.log('5. edit "#unequip weapon" → "#unequip armor":', JSON.stringify({ changed: e.changed, refused: e.refused || null, unplayed: !!c[i].avereth_unplayed }), '| fold failures', JSON.stringify(f.failures).slice(0, 200), '| weapon now', JSON.stringify(f.state.entities.pc.sheet.equipment.weapon), 'armor', JSON.stringify(f.state.entities.pc.sheet.equipment.armor));
}
// 6. build .270 folds the same chat to the same state
{
    const a = fold(chat), b = host270.foldChat(JSON.parse(JSON.stringify(chat)));
    const d = diffStates(a.state, b.state);
    console.log('6. .270 fold of the .275 chat: failures', b.failures.length, '| identical state', JSON.stringify(a.state) === JSON.stringify(b.state), d.length ? '| diff ' + d.slice(0, 6).join(' ; ') : '');
}
// 6b. the same with rest until and a take in the Dungeon (User20)
{
    const c = clone(U20.slice(0, 25));
    const r1 = await system(c, `#take ${SWORD}`); post(c, r1);
    const old = content.rules.pulse.force; content.rules.pulse.force = { open: false };
    const r2 = await system(c, '#rest until dawn'); content.rules.pulse.force = old;
    if (r2.action === 'panels') post(c, r2);
    const a = fold(c), b = host270.foldChat(JSON.parse(JSON.stringify(c)));
    console.log('6b. U20 + #take + #rest until dawn (' + r2.action + '): .270 failures', b.failures.length, '| identical state', JSON.stringify(a.state) === JSON.stringify(b.state), '| clock', a.state.clock.minute, b.state.clock.minute);
    // and .270 resolving the next player message on top of it: no error
    const rt270 = await import(`${P270}/src/v4/runtime.js`);
    const c270 = JSON.parse(JSON.stringify(c));
    c270.push({ mes: '#status', is_user: true, is_system: false, extra: {} });
    const r = await rt270.prepareGenerationAsync(c270, content, { type: 'normal', llm: scripted([]) });
    console.log('    .270 runtime continues the chat (#status):', r.action);
    const c270b = JSON.parse(JSON.stringify(c));
    const rr = await rt270.prepareGenerationAsync(c270b, content, { type: 'regenerate', llm: scripted([]) });
    console.log('    .270 regenerate on the last system action:', rr.action);
    const c270c = JSON.parse(JSON.stringify(c)); c270c.push({ mes: `#take ${SWORD}`, is_user: true, is_system: false, extra: {} });
    const r3 = await rt270.prepareGenerationAsync(c270c, content, { type: 'normal', llm: scripted([]) });
    console.log('    .270 itself on "#take …":', r3.action, JSON.stringify(r3.panels));
}
