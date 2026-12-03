// Counter-review User24, Node only (no browser, no LLM): (a) what a "Verhandeln" click on the bath offer maps to,
// (b) that the right hint text exists in tradeDraft but is unreachable from the panel, (c) every selectableLine
// combination of the extractor's service vocabulary, (d) the free-text bath payment M59/M60 booked exactly once.
// Usage: node handel_node_checks.mjs <avereth-engine> <chat.jsonl> > handel_node_checks.json
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [product, chatfile] = process.argv.slice(2);
const load = name => import(pathToFileURL(path.resolve(product, name)));
const { foldChat } = await load('src/host.js');
const { tradeDraft, selectableLine, tradeCommands } = await load('src/trade_input.js');
const { validateActionSelection, hudCommands } = await load('src/action_input.js');
const { offerCard } = await load('src/v4/items.js');
const { loadProductContent } = await load('tests/helpers.js');
const content = await loadProductContent();
const chat = fs.readFileSync(chatfile, 'utf8').trim().split(/\r?\n/).slice(1).map(l => JSON.parse(l));
const state = i => { const f = foldChat(chat, i + 1); if (f.errors.length || f.failures.length) throw Error(JSON.stringify(f.errors)); return f.state; };

const s58 = state(58), bath = s58.offers['offer.t58.3'], party = bath.seller;
// (a) the Verhandeln selection exactly as ui_trade.js:49 builds it, validated as the host does on send
const ask = { kind: 'trade.ask', party, offer: bath.id };
const askDraft = tradeDraft(s58, content, ask);
// the host submits result.selection (with rows []), action_composer.js:221, not the raw UI choice
const askValidated = validateActionSelection({ id: 'probe', ...askDraft.selection }, s58, content);
// (b) the panel's own selection for a non-bid offer (ui_trade.js:51): only inputs, and there are none -> rows []
const panelAccept = tradeDraft(s58, content, { kind: 'trade.accept', party, offer: bath.id, rows: [] });
// what tradeDraft would say if a bath line WERE submitted (never produced by the panel for a non-bid offer)
const forcedAccept = tradeDraft(s58, content, { kind: 'trade.accept', party, offer: bath.id, rows: [{ id: 'l1', units: 1 }] });
// (c) selectableLine over the extractor's service vocabulary (src/v4/extract.js:76) and the registration fee
const SERVICES = ['lodging', 'bath', 'laundry', 'meal', 'healing', 'training', 'other', 'guild_registration'];
const matrix = {};
for (const service of SERVICES) for (const qty of [1, 2]) for (const condition of [null, 'if X']) for (const terms of ['firm', 'conditional', 'unconfirmed'])
    matrix[`${service}|qty${qty}|${condition ? 'cond' : 'nocond'}|${terms}`] = selectableLine({ bid: false }, { kind: 'service', service, qty, condition, terms });
const goods = { firm: selectableLine({ bid: false }, { kind: 'goods', qty: 1, terms: 'firm' }), conditional: selectableLine({ bid: false }, { kind: 'goods', qty: 1, terms: 'conditional' }) };
// (d) free-text payment
const coinEvents = [], bathEvents = [];
chat.forEach((m, i) => (m.extra?.avereth?.events || []).forEach(e => {
    if (e.t === 'coin.changed') coinEvents.push({ i, ...e.d });
    if (['transaction.completed', 'service.granted', 'offer.closed', 'offer.created'].includes(e.t) && JSON.stringify(e.d).includes('t58.3') || (e.t === 'service.granted'))
        bathEvents.push({ i, t: e.t, d: e.t === 'offer.created' ? { id: e.d.offer.id } : e.d });
}));
const snap = i => { const s = state(i); const o = s.offers['offer.t58.3']; return { i, coin_cp: s.entities.pc.sheet.coin_cp,
    offer: o && { status: o.status, open_lines: o.lines.map(l => l.id + ' ' + l.price_cp + 'cp'), settled: (o.settled || []).map(l => l.id + ' ' + l.status + ' turn ' + l.turn) },
    services: (s.services || []).map(x => ({ service: x.service, by: x.by, at: x.at, turn: x.turn, offer: x.offer ?? null, line: x.line ?? null })) }; };
const plan59 = chat[59].extra.avereth.plan;
console.log(JSON.stringify({
    verhandeln: { selection: ask, draft: askDraft, validated: askValidated, hud_commands: hudCommands(askDraft.selection), trade_commands: tradeCommands(askDraft.selection) },
    panel_accept_no_rows: panelAccept,
    accept_if_line_l1_were_submitted: forcedAccept,
    offer_cards_m58: offerCard(s58, content, bath),
    bath_seller_entity_name: s58.entities[party]?.name ?? null,
    selectable_matrix: matrix, goods,
    payment: { coin_changed_all_run: coinEvents, bath_related_events: bathEvents,
        snapshots: [57, 58, 59, 60, 61, 62].map(snap),
        m59_plan: { repaired: plan59.repaired, ms: plan59.ms, raw: plan59.raw, llm: plan59.llm } },
}, null, 1));
