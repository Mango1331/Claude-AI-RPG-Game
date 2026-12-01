// Shared probe helpers: load product modules by absolute path, product-created states from the product's own fixtures.
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import zlib from 'node:zlib';
const ENGINE = process.env.AVERETH_ENGINE;
if (!ENGINE) { console.error('AVERETH_ENGINE muss auf das Verzeichnis avereth-engine eines Checkouts von eddeb001 zeigen.'); process.exit(2); }
export const ROOT = ENGINE;
export const imp = (rel) => import(pathToFileURL(`${ROOT}/${rel}`).href);
export const gz = (name) => JSON.parse(zlib.gunzipSync(fs.readFileSync(`${ROOT}/tests/v4/fixtures/${name}`)));
export const clone = structuredClone;
const helpers = await imp('tests/helpers.js');
export const content = await helpers.loadProductContent();
export const { applyEvent, fold } = await imp('src/state.js');
export const { applyWorld } = await imp('src/v4/world.js');
export const { resolveCommands } = await imp('src/v4/commands.js');
export const { guardCommands } = await imp('src/v4/agency.js');
export const { guardContext, buildCatalog } = await imp('src/v4/catalog.js');
export const { nativePay } = await imp('src/v4/native_pay.js');
export const trade = await imp('src/v4/trade.js');
export const economy = await imp('src/economy.js');
export const fin = await imp('src/v4/finance_evidence.js');
export const R = gz('batch20_finance138.json.gz').records;
export const T50 = R[99];
export const TAM = T50.commands[0].to;
export const PLATES = R[116];
export const ENC37 = 'obj.loot.crystal_beetle.chitin.f.enc_t37';
export const ENC40 = 'obj.loot.crystal_beetle.chitin.f.enc_t40';
/** The Guild hall state of the product fixture (batch20 #99), purse set. */
export function hall(coin = 200) { const s = clone(T50.state); s.entities.pc.sheet.coin_cp = coin; return s; }
/** One player message through guard -> resolveCommands (as tests/v4/fix142_finance.test.js does). */
export function turn(s, message, commands, msg = 600) {
    const g = guardCommands(message, commands, guardContext(s, content, buildCatalog(s, content, { known: true, c: true })));
    const events = [];
    const ctx = resolveCommands(s, content, g.kept, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg, text: message });
    s.last = { ...(s.last || {}), input: message, outcome: { auth: ctx.auth, conditionals: ctx.conditionals, expected_keys: ctx.expectedKeys, resolutions: ctx.resolutions, booked: ctx.booked, c: true } };
    return { events, ctx, dropped: g.dropped, state: s };
}
export const next = (s) => { s.turn += 1; return s; };
export const coinEv = (events) => events.filter((e) => e.t === 'coin.changed').map((e) => `${e.d.id}:${e.d.delta}->${e.d.value}`);
export const brief = (events, kinds = ['coin.changed', 'transaction.completed', 'offer.created', 'offer.closed', 'object.created', 'object.moved', 'service.granted', 'decision.opened', 'decision.closed', 'delta.rejected', 'note']) =>
    events.filter((e) => kinds.includes(e.t)).map((e) => {
        const d = e.d;
        if (e.t === 'coin.changed') return `coin.changed ${d.id} ${d.delta} -> ${d.value} (${d.why})`;
        if (e.t === 'transaction.completed') return `transaction.completed ${JSON.stringify(d)}`;
        if (e.t === 'offer.created') return `offer.created ${d.offer.id} seller=${d.offer.seller} bid=${!!d.offer.bid} price=${d.offer.price_cp ?? '-'} terms=${d.offer.terms ?? '-'} lines=${d.offer.lines.map((l) => `${l.id}:${l.what}x${l.qty}@${l.price_cp}[${l.terms ?? 'firm'}]`).join('|')}`;
        if (e.t === 'offer.closed') return `offer.closed ${d.id} ${d.status}`;
        if (e.t === 'object.created') return `object.created ${d.object.id} "${d.object.name}" qty=${d.object.qty} holder=${JSON.stringify(d.object.holder)}`;
        if (e.t === 'object.moved') return `object.moved ${d.id} -> ${JSON.stringify(d.to)}${d.qty ? ` qty=${d.qty}` : ''}`;
        if (e.t === 'service.granted') return `service.granted ${d.service} "${d.what}"`;
        if (e.t === 'decision.opened') return `decision.opened ${d.decision.id} ${d.decision.kind} what=${d.decision.what} max=${d.decision.max_cp ?? '-'} min=${d.decision.min_cp ?? '-'} amount=${d.decision.amount_cp ?? '-'}`;
        if (e.t === 'decision.closed') return `decision.closed ${d.id} ${d.status}`;
        if (e.t === 'delta.rejected') return `delta.rejected [${d.rule}] ${d.reason}`;
        if (e.t === 'note') return `note ${JSON.stringify(d)}`;
        return e.t;
    });
export const world = (s, deltas, prose, msg = 700) => applyWorld(clone(s), content, { scene: 'here', expected: {}, deltas }, { msg, prose });
