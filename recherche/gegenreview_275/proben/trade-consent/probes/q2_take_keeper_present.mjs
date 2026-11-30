// Q2 (take, the A3 guard): the shop's ware with its keeper standing there, once he has no open offer left.
// Usage: node q2_take_keeper_present.mjs <root>
import { load, scenarios, root } from './lib.mjs';
import { makeTurns } from './turn.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName); const T = makeTurns(E); const SC = scenarios();
const { processReplyAny, runExtraction } = E.runtime;
const planner = await import(`${root(rootName)}/src/v4/planner.js`);
const STONE = 'obj.t42.e_rank_frost_ward_skill_stone_grey_with_a_pale_blue_thread', KEEPER = 'npc.deylmere';
const K = SC.s07_kampf.chat;
async function reply(chat, text, report) {
    chat.push({ mes: text, is_user: false, is_system: false, extra: {} });
    const i = chat.length - 1; const p = processReplyAny(chat, i, E.content, {});
    if (p?.extract) await runExtraction(chat, i, E.content, T.scripted([{ purpose: 'extract', content: JSON.stringify(report) }]));
    return E.rec(chat[i])?.extraction?.status;
}
function show(label, s) {
    const offers = Object.values(s.offers).filter((o) => o.seller === KEEPER).map((o) => `${o.id}:${o.status}`);
    let line = `${label}: at=${s.scene.at.split('.').at(-1)} present=${JSON.stringify(s.scene.present)} offers=${JSON.stringify(offers)} stone=${JSON.stringify(s.objects[STONE]?.holder)} coin=${s.entities.pc.sheet.coin_cp}`;
    console.log(line);
}
for (const idx of [43, 45, 47]) { const s = E.foldChat(K, idx).state; show(`real state s07@${idx}`, s); }
const chat = structuredClone(K.slice(0, 47));
let s = T.state(chat);
const e = s.entities[KEEPER];
console.log('keeper:', JSON.stringify({ name: e.name, role: e.role, occupation: e.occupation, descriptors: e.descriptors, at: e.at }), 'occupation facts:', JSON.stringify(Object.values(s.facts || {}).filter((f) => f.s === KEEPER && f.p === 'occupation').map((f) => f.o)));
if (planner.traderHere) console.log('traderHere(keeper) now:', planner.traderHere(s, KEEPER), '(open offer:', Object.values(s.offers).some((o) => o.status === 'open' && o.seller === KEEPER), ')');
const ui = rootName === 'p270' ? null : { panes: await import(`${root(rootName)}/src/ui/model/panes.js`), na: await import(`${root(rootName)}/src/v4/native_actions.js`), hub: await import(`${root(rootName)}/src/ui/view/hub.js`) };
const ground = (st) => ui ? JSON.stringify(ui.panes.presentModel(st, E.content).ground.map((g) => ({ name: g.name, take: g.take, why: g.why, sale: g.sale }))) : '(n/a)';
console.log('ground while his manual offer is open:', ground(s));
// 1. he buys the last open offer of the keeper in the trade pane (130 cp); the reply hands it over
const d = E.ti.tradeDraft(s, E.content, { kind: 'trade.accept', party: KEEPER, offer: 'offer.t38.7', rows: [{ id: 'l1', units: 1 }] });
console.log('trade draft:', d.ok ? d.label : d.reason);
await T.typed(chat, d.selection, { text: d.label, label: d.label });
console.log('  bought:', T.brief(chat, ['transaction.completed', 'offer.closed']).join(' | ').slice(0, 240));
await reply(chat, 'Deylmere wraps the transcription in oilcloth and counts the coin into his box.', { scene: 'here', expected: {}, deltas: [], memory: null });
s = T.state(chat);
show('after the purchase', s);
if (planner.traderHere) console.log('traderHere(keeper) after:', planner.traderHere(s, KEEPER));
console.log('ground now:', ground(s));
if (ui) {
    console.log('takeBlocked(stone):', ui.na.takeBlocked(s, s.objects[STONE]));
    const html = ui.hub.presentHtml(ui.panes.presentModel(s, E.content));
    console.log('pane offers "Aufheben" for the stone:', new RegExp(`data-av-take="${STONE.replace(/\./g, '\\.')}"`).test(html));
}
// 2. the click: #take
const before = T.state(chat);
const r = await T.system(chat, `#take ${STONE}`, async ({ purpose }) => { console.log('  (model asked:', purpose + ')'); return JSON.stringify({ commands: [{ seq: 1, type: 'take', object: STONE, quote: `#take ${STONE}` }] }); });
const after = T.state(chat);
console.log('#take ->', r.action || r.thrown, '|', (T.record(chat)?.command?.panels || []).join(' ').replace(/\n/g, ' ⏎ ').slice(0, 200));
console.log('   stone holder', JSON.stringify(before.objects[STONE].holder), '->', JSON.stringify(after.objects[STONE].holder), '| coin', before.entities.pc.sheet.coin_cp, '->', after.entities.pc.sheet.coin_cp, '| minute', before.clock.minute, '->', after.clock.minute, '| events', T.events(chat).map((x) => x.t).join(','));
// 3. the same wish as free text (the planner path, as in .270): the same handler, but a narrated turn
{
    const c = structuredClone(chat.slice(0, -1)); const text = 'I take the grey skill stone from the case.';
    const p = await T.planned(c, [{ seq: 1, type: 'take', object: STONE, quote: text }], text);
    const st = T.state(c);
    console.log('free text take ->', p.r.action || p.r.thrown, '| resolutions', JSON.stringify((T.outcome(c)?.resolutions || []).map((x) => [x.type, x.status, x.reason])), '| stone holder', JSON.stringify(st.objects[STONE].holder), '| events', T.events(c).map((x) => x.t).join(','));
    console.log('   narrator line:', JSON.stringify((T.outcome(c)?.actions || [])[0]).slice(0, 200));
}
