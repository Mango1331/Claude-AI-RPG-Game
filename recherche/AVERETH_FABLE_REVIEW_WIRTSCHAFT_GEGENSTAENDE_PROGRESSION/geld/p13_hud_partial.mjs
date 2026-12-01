// HUD purchase of ONE position of a three-line offer, through the host's own mapping (action_input.validateActionSelection
// -> tradeCommands/boundTradeCommand) and resolveCommands (the HUD commands are bound by the host, not by the agency guard).
import { hall, TAM, content, world, brief, next, imp, applyEvent, resolveCommands } from './lib.mjs';
const { tradeDraft, localOffers } = await imp('src/trade_input.js');
const { validateActionSelection } = await imp('src/action_input.js');
const TOTAL = (quote) => ({ basis: 'total', quote, currency_quote: null });
const L = (what, cp, said, quote) => ({ what, kind: 'goods', service: null, qty: 1, price_cp: cp, said, phase: 'firm', condition: null, pricing: TOTAL(quote), equipment: false });
const p1 = 'Tam nods at his shelf. "Two copper for the loaf of bread. Three copper for the wedge of cheese. Four copper for the jar of honey."';
const s = next(world(hall(), [{ seq: 1, type: 'offer', seller: TAM, lines: [L('loaf of bread', 2, 'Two copper for the loaf of bread', 'Two copper'), L('wedge of cheese', 3, 'Three copper for the wedge of cheese', 'Three copper'), L('jar of honey', 4, 'Four copper for the jar of honey', 'Four copper')] }], p1).state);
const list = (st) => localOffers(st, TAM).map(o => `${o.id}: ${o.lines.map(l => `${l.what}@${l.price_cp}`).join(', ')}`);
const id = localOffers(s, TAM)[0].id;
const d = tradeDraft(s, content, { kind: 'trade.accept', party: TAM, offer: id, rows: [{ id: 'l1', units: 1 }] });
const v = validateActionSelection({ id: 'probe', ...d.selection }, s, content);
console.log('host validation:', v.ok, v.reason || '', '| commands:', JSON.stringify(v.mapped?.commands).slice(0, 160));
const events = [];
const ctx = resolveCommands(s, content, v.mapped.commands, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg: 600, text: d.label });
console.log(ctx.actions.join(' | ')); console.log(brief(events, ['coin.changed', 'object.created', 'offer.closed']).join('\n'));
console.log('trade panel offers of Tam afterwards:', list(s));
