// Q1: the same trade selections on .270 and .275: booked events, prices, refusals. Usage: node q1_regress.mjs <root> > out.json
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { load, scenarios, ROOTS } from './lib.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName);
const { content, foldChat, rec } = E;
const { prepareGenerationAsync } = E.runtime;
const { actionPrefix, hudCommands, validateActionSelection } = E.ai;
const { tradeDraft, tradePartners, localOffers, saleStock } = E.ti;
const SC = scenarios();
const U8 = JSON.parse(gunzipSync(fs.readFileSync(`${ROOTS.p275}/tests/v4/fixtures/user08_205_trade.json.gz`)));
const out = {};
const state = (chat) => foldChat(chat).state;
const strip = (r) => r && ({ route: r.route, action_error: r.action_error || null, events: r.events, panels: r.command?.panels || null, plan_dropped: r.plan?.dropped || null });
function append(chat, spec, text, mode = 'hud_roleplay') {
    const s = state(chat), draft = tradeDraft(s, content, spec);
    if (!draft.ok) return { refused: draft.reason };
    const selection = { id: 'probe-choice', ...draft.selection };
    const input = { v: 1, id: 'input', revision: 1, base_revision: actionPrefix(chat), mode, selection, text: text ?? draft.label, label: draft.label };
    chat.push({ is_user: true, mes: text ?? draft.label, extra: { avereth_action_input: input } });
    return { input, draft };
}
const noLlm = async ({ purpose }) => { throw new Error('unexpected model request: ' + purpose); };
async function flow(name, chat, spec, { text, mode = 'hud_roleplay', llm = noLlm } = {}) {
    const before = state(chat);
    const a = append(chat, spec, text, mode);
    if (a.refused) { out[name] = { draft_refused: a.refused }; return; }
    let result, err = null;
    try { result = await prepareGenerationAsync(chat, content, { type: 'normal', llm: typeof llm === 'function' && llm.length === 2 ? (req) => llm(req, a.input) : llm }); } catch (e) { err = String(e.message); }
    const after = state(chat);
    out[name] = { label: a.draft.label, selection: a.draft.selection, action: result?.action, notice: result?.notice || null, err, record: strip(rec(chat.at(-1))),
        coin: [before.entities.pc.sheet.coin_cp, after.entities.pc.sheet.coin_cp] };
}
// --- partner lists
for (const [n, i] of [['s08_handel', 23], ['s08_handel', 55], ['s07_kampf', 25], ['s07_kampf', 31], ['s07_kampf', 43], ['s09_party', 20], ['s09_party', 37]]) {
    const s = foldChat(SC[n].chat, i).state;
    out[`partners ${n}@${i}`] = { partners: tradePartners(s).slice().sort(), first_shown: (E.ti.tradePartnerOrder ? E.ti.tradePartnerOrder(s) : tradePartners(s))[0] ?? null };
}
const H = SC.s08_handel.chat, K = SC.s07_kampf.chat;
const stall = 'npc.npcstallholder';
// A buy the ration (1)
await flow('A buy ration x1', structuredClone(H.slice(0, 23)), { kind: 'trade.accept', party: stall, offer: 'offer.t22.3', rows: [{ id: 'l1', units: 1 }] });
// A2 buy ration with companion roleplay text
await flow('A2 buy ration x1 + roleplay text', structuredClone(H.slice(0, 23)), { kind: 'trade.accept', party: stall, offer: 'offer.t22.3', rows: [{ id: 'l1', units: 1 }] }, { text: 'I buy 1 × trail ration from the stallholder for 2 cp in total.\n"Thanks, keep the wrapping."' });
// A3 over-quantity 2 (lot is 1, no physical object)
await flow('A3 buy ration x2', structuredClone(H.slice(0, 23)), { kind: 'trade.accept', party: stall, offer: 'offer.t22.3', rows: [{ id: 'l1', units: 2 }] });
// B catalogue enquiry
await flow('B ask catalogue', structuredClone(H.slice(0, 23)), { kind: 'trade.ask', party: stall, offer: null, rows: [] });
// C bid request for the pouch
await flow('C ask bid pouch', structuredClone(H.slice(0, 23)), { kind: 'trade.ask', party: stall, rows: [{ id: 'item.small_pouch', units: 1 }] });
// D haggle on the open offer
await flow('D haggle offer', structuredClone(H.slice(0, 23)), { kind: 'trade.ask', party: stall, offer: 'offer.t22.3' });
// E hud_free enquiry with the planner binding exactly
await flow('E hud_free ask bid pouch', structuredClone(H.slice(0, 23)), { kind: 'trade.ask', party: stall, rows: [{ id: 'item.small_pouch', units: 1 }] },
    { mode: 'hud_free', text: 'What would you give me for this pouch?', llm: async (req, input) => { const cmds = hudCommands(input.selection); return JSON.stringify({ commands: cmds.map(c => ({ ...c, quote: 'What would you give me for this pouch?' })), hud_binding: { id: input.selection.id, decision: 'use', seqs: cmds.map(c => c.seq) } }); } });
// E2 trade.accept in hud_free is refused
await flow('E2 accept in hud_free', structuredClone(H.slice(0, 23)), { kind: 'trade.accept', party: stall, offer: 'offer.t22.3', rows: [{ id: 'l1', units: 1 }] }, { mode: 'hud_free', text: 'I buy it and also two more for free.' });
// F user08 bid sale (sell lot)
{
    const chat = structuredClone(U8.chat), s = state(chat), offer = 'offer.t60.3', party = 'npc.npchide_buyer';
    const rows = s.offers[offer].lines.map(l => ({ id: l.id, units: l.qty }));
    await flow('F sell lot (bid)', chat, { kind: 'trade.accept', party, offer, rows });
    const chat2 = structuredClone(U8.chat);
    await flow('F2 sell part of lot', chat2, { kind: 'trade.accept', party, offer, rows: rows.slice(0, 1) });
    const chat3 = structuredClone(U8.chat);
    await flow('F3 sell lot units-1', chat3, { kind: 'trade.accept', party, offer, rows: rows.map((r, i) => i ? r : { ...r, units: Math.max(1, r.units - 1) }) });
}
// G outfitter staff 350 cp
await flow('G buy staff 350', structuredClone(K.slice(0, 31)), { kind: 'trade.accept', party: 'npc.npcoutfitter', offer: 'offer.t30.4', rows: [{ id: 'l1', units: 1 }] });
// H manuals: two primers of one line, and two lines
await flow('H buy primer x2', structuredClone(K.slice(0, 31)), { kind: 'trade.accept', party: 'npc.npcguild_clerk_a', offer: 'offer.manuals.localderwatchguild_hall', rows: [{ id: 'strike', units: 2 }] });
await flow('H2 buy two primers', structuredClone(K.slice(0, 31)), { kind: 'trade.accept', party: 'npc.npcguild_clerk_a', offer: 'offer.manuals.localderwatchguild_hall', rows: [{ id: 'strike', units: 1 }, { id: 'ward', units: 1 }] });
// I offer of another partner (wrong party)
await flow('I wrong party for offer', structuredClone(K.slice(0, 31)), { kind: 'trade.accept', party: 'npc.garrick', offer: 'offer.t30.4', rows: [{ id: 'l1', units: 1 }] });
// J deylmere at 43: two offers
{
    const s = foldChat(K, 43).state;
    for (const o of localOffers(s, 'npc.deylmere')) {
        await flow(`J deylmere ${o.id} whole`, structuredClone(K.slice(0, 43)), { kind: 'trade.accept', party: 'npc.deylmere', offer: o.id, rows: o.lines.map(l => ({ id: l.id, units: l.qty ?? 1 })) });
    }
}
console.log(JSON.stringify(out, null, 1));
