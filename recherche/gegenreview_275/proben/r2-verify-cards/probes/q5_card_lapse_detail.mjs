// Q5: an open payment card and one of the E7 system actions (the hub's "Benutzen"): what is booked, what the player is told.
import { load, scenarios, root } from './lib.mjs';
import { makeTurns } from './turn.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName); const T = makeTurns(E); const SC = scenarios();
const { processReplyAny, runExtraction } = E.runtime;
const panes = await import(`${root(rootName)}/src/ui/model/panes.js`);
const hub = await import(`${root(rootName)}/src/ui/view/hub.js`);
const sa = await import(`${root(rootName)}/src/ui/model/system_actions.js`);
const tc = await import(`${root(rootName)}/src/ui/model/turn_changes.js`);
const c = structuredClone(SC.s07_kampf.chat.slice(0, 25)), m = 'I leave five copper on the counter for the merchant.';
await T.planned(c, [{ seq: 1, type: 'pay', to: 'npc.npcstallholder', amount_cp: 5, for: null, money: { quote: 'five copper', currency_quote: null }, recipient_quote: 'the merchant', quote: m }], m);
c.push({ mes: 'The merchant looks at the coins.', is_user: false, is_system: false, extra: {} });
const i = c.length - 1; if (processReplyAny(c, i, E.content, {})?.extract) await runExtraction(c, i, E.content, T.scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) }]));
let s = T.state(c);
console.log('status bar before:', hub.paymentsHtml(panes.paymentsModel(s, E.content)).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
// the hub's own pre-check of "Benutzen" (system_actions.js systemPreview): does it warn?
console.log('systemPreview(#use ration):', JSON.stringify(sa.systemPreview(s, E.content, { type: 'use', object: 'obj.t23.trail_ration', qty: 1 })));
const r = await T.system(c, '#use obj.t23.trail_ration');
console.log('#use ->', r.action, '| panel:', (T.record(c).command.panels || []).join(' ').replace(/\n/g, ' ⏎ '));
console.log('events:', T.events(c).map((e) => e.t + (e.t === 'decision.closed' ? JSON.stringify(e.d) : '')).join(', '));
s = T.state(c);
console.log('status bar after:', JSON.stringify(hub.paymentsHtml(panes.paymentsModel(s, E.content))), '| coin', s.entities.pc.sheet.coin_cp, '| minute unchanged:', s.clock.minute === E.foldChat(c, c.length - 1).state.clock.minute);
