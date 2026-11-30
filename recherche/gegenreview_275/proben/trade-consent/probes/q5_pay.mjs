// Q5: the payment card (#pay <id>): this turn and place, its amount, never twice, not after leaving or the next turn,
// and what the status bar shows without enough coin. Usage: node q5_pay.mjs <root>
import { load, scenarios, root } from './lib.mjs';
import { makeTurns, inject } from './turn.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName);
const T = makeTurns(E);
const { processReplyAny, runExtraction } = E.runtime;
const SC = scenarios();
const ui = rootName === 'p270' ? null : { panes: await import(`${root(rootName)}/src/ui/model/panes.js`), hub: await import(`${root(rootName)}/src/ui/view/hub.js`), status: await import(`${root(rootName)}/src/ui/model/status.js`) };
const display = await import(`${root(rootName)}/src/display.js`);
const cards = (s) => (s.decisions || []).filter((d) => d.kind === 'payment').map((d) => `${d.id}:${d.state}:${d.amount_cp}cp→${d.seller}@t${d.turn}`);
const coin = (chat) => T.state(chat).entities.pc.sheet.coin_cp;
async function reply(chat, text, report = { scene: 'here', expected: {}, deltas: [], memory: null }) {
    chat.push({ mes: text, is_user: false, is_system: false, extra: {} });
    const i = chat.length - 1;
    const p = processReplyAny(chat, i, E.content, {});
    if (p?.extract) await runExtraction(chat, i, E.content, T.scripted([{ purpose: 'extract', content: JSON.stringify(report) }]));
    return E.rec(chat[i])?.extraction?.status;
}
async function card(amount = 5, words = 'five copper', coins = null) {
    const chat = structuredClone(SC.s07_kampf.chat.slice(0, 25)), s = T.state(chat);
    if (coins !== null) inject(chat, [{ t: 'coin.changed', d: { id: 'pc', value: coins, delta: coins - s.entities.pc.sheet.coin_cp, why: 'probe' } }]);
    const seller = 'npc.npcstallholder', name = 'the merchant';
    const m = `I leave ${words} on the counter for ${name}.`;
    const { r } = await T.planned(chat, [{ seq: 1, type: 'pay', to: seller, amount_cp: amount, for: null, money: { quote: words, currency_quote: null }, recipient_quote: name, quote: m }], m);
    const st = await reply(chat, `${name} looks at the coins.`);
    return { chat, seller, name, r, st };
}
const sysLine = (chat) => (T.record(chat)?.command?.panels || []).join(' / ').replace(/\n/g, ' ⏎ ');
function bar(s) {
    if (!ui) return '(no status bar in .270)';
    const list = ui.panes.paymentsModel(s, E.content);
    return { model: list, html: ui.hub.paymentsHtml(list), confirm: list[0] ? ui.hub.paymentsHtml(list, { confirm: list[0].id }) : null };
}
// 1. the card and its single payment
{
    const { chat, seller } = await card();
    const s = T.state(chat), id = s.decisions.find((d) => d.kind === 'payment')?.id;
    console.log('1. card opened:', cards(s), 'coin', coin(chat), 'turn', s.turn);
    console.log('   status bar:', JSON.stringify(bar(s).model), '\n   html:', bar(s).html, '\n   confirm:', bar(s).confirm);
    const before = T.ledger(s);
    const a = await T.system(chat, `#pay ${id}`);
    console.log('   #pay ->', a.action, '|', sysLine(chat));
    console.log('   events:', T.brief(chat, T.MONEY).join(' | '));
    console.log('   coin', before.coin.pc, '->', coin(chat), 'cards', cards(T.state(chat)), 'bar', JSON.stringify(bar(T.state(chat)).model));
    // regenerate of the very #pay message: nothing new
    const ev1 = JSON.stringify(T.events(chat));
    const g = await T.run(chat, T.forbid, 'regenerate');
    console.log('   regenerate ->', g.action, 'events unchanged:', JSON.stringify(T.events(chat)) === ev1, 'coin', coin(chat));
    const sw = await T.run(chat, T.forbid, 'swipe');
    console.log('   swipe ->', sw.action, 'events unchanged:', JSON.stringify(T.events(chat)) === ev1, 'coin', coin(chat));
    // the second click: the same command again as a new message
    chat.push({ mes: sysLine(chat), is_user: false, is_system: true, extra: {} });
    const b = await T.system(chat, `#pay ${id}`);
    console.log('   second #pay ->', b.action, '|', sysLine(chat), '| events', T.brief(chat, T.MONEY).length, 'coin', coin(chat));
}
// 2. another id, a wrong amount in the text, extra words
{
    const { chat } = await card();
    const id = T.state(chat).decisions.find((d) => d.kind === 'payment').id;
    for (const text of [`#pay ${id} 1`, `#pay ${id}x`, `#pay dec.pay.t99.1`, `#pay`, `#pay ${id} and thanks`, `I say thanks. #pay ${id}`, `#PAY ${id}`]) {
        const c = structuredClone(chat), c0 = coin(c);
        let r, calls = [];
        // free text beside the command would be planned: answer the planner with nothing to do
        c.push({ mes: text, is_user: true, is_system: false, extra: {} });
        r = await T.run(c, async (req) => { calls.push(req.purpose); return JSON.stringify({ commands: [] }); });
        console.log(`2. "${text}" -> ${r.action || r.thrown} calls=${calls} | ${sysLine(c).slice(0, 150)} | coin ${c0}->${coin(c)}`);
    }
}
// 3. after the next acting message (the turn passed) and after leaving the place
{
    const { chat } = await card();
    const id = T.state(chat).decisions.find((d) => d.kind === 'payment').id;
    const c = structuredClone(chat);
    await T.planned(c, [{ seq: 1, type: 'other', what: 'look around', quote: 'I look around the stall.' }], 'I look around the stall.');
    console.log('3a. after another acting message: cards', cards(T.state(c)), 'bar', JSON.stringify(bar(T.state(c)).model));
    await reply(c, 'Nothing much.');
    const r = await T.system(c, `#pay ${id}`);
    console.log('    #pay ->', r.action, '|', sysLine(c), '| coin', coin(c));
    // a status panel keeps it
    const d = structuredClone(chat);
    await T.system(d, '#status');
    d.push({ mes: 'panel', is_user: false, is_system: true, extra: {} });
    console.log('3b. after #status: cards', cards(T.state(d)), 'bar', JSON.stringify((bar(T.state(d)).model || []).map(x => x.id)));
    const r2 = await T.system(d, `#pay ${id}`);
    console.log('    #pay ->', r2.action, '|', sysLine(d), '| coin', coin(d));
}
// 4. not enough coin
{
    const { chat } = await card(50, 'five silver', 12);
    const s = T.state(chat), id = s.decisions.find((d) => d.kind === 'payment')?.id;
    console.log('4. card with too little coin:', cards(s), 'coin', coin(chat));
    console.log('   status bar model:', JSON.stringify(bar(s).model));
    console.log('   html:', bar(s).html);
    console.log('   confirm html (if reached):', bar(s).confirm);
    const r = await T.system(chat, `#pay ${id}`);
    console.log('   #pay ->', r.action, '|', sysLine(chat), '| coin', coin(chat), 'events', T.brief(chat, T.MONEY).length);
}
// 5. the payee gone from the scene in the same turn and place (the reply has her leave)
{
    const chat = structuredClone(SC.s07_kampf.chat.slice(0, 25));
    const seller = 'npc.npcstallholder', name = 'the merchant', m = `I leave five copper on the counter for ${name}.`;
    await T.planned(chat, [{ seq: 1, type: 'pay', to: seller, amount_cp: 5, for: null, money: { quote: 'five copper', currency_quote: null }, recipient_quote: name, quote: m }], m);
    const st = await reply(chat, 'The merchant shrugs, pulls the shutter down and walks off toward the well.', { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'leave', who: seller }], memory: null });
    const s = T.state(chat), id = (s.decisions.find((d) => d.kind === 'payment') || {}).id;
    console.log('5. payee left: extraction', st, 'present', JSON.stringify(s.scene.present), 'cards', cards(s), 'bar', JSON.stringify(bar(s).model));
    if (id) { const r = await T.system(chat, `#pay ${id}`); console.log('   #pay ->', r.action, '|', sysLine(chat), '| coin', coin(chat)); }
}
// 6. he left the place in the reply (arrival elsewhere): the card is gone
{
    const chat = structuredClone(SC.s07_kampf.chat.slice(0, 25));
    const seller = 'npc.npcstallholder', name = 'the merchant', m = `I leave five copper on the counter for ${name} and walk to the Guild hall.`;
    await T.planned(chat, [{ seq: 1, type: 'pay', to: seller, amount_cp: 5, for: null, money: { quote: 'five copper', currency_quote: null }, recipient_quote: name, quote: 'I leave five copper on the counter for the merchant' }, { seq: 2, type: 'go', to: 'loc.alderwatch.guild_hall', quote: 'walk to the Guild hall' }], m);
    console.log('6. pay + go in one message: resolutions', JSON.stringify((T.outcome(chat)?.resolutions || []).map(x => [x.type, x.status, x.reason])), 'cards', cards(T.state(chat)));
    const id = (T.state(chat).decisions.find((d) => d.kind === 'payment') || {}).id;
    const st = await reply(chat, 'He crosses the square and steps into the Guild hall.', { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'arrive', at: 'loc.alderwatch.guild_hall', evidence: null, after: null, forced_by: null, with: ['npc.ossen'] }], memory: null });
    const s = T.state(chat);
    console.log('   after arrival: extraction', st, 'at', s.scene.at, 'cards', cards(s), 'bar', JSON.stringify(bar(s).model));
    if (id) { const r = await T.system(chat, `#pay ${id}`); console.log('   #pay ->', r.action, '|', sysLine(chat), '| coin', coin(chat)); }
}
