// Trade on the shared state (Etappe 4, Wirtschaft W1): every purchase and sale goes the product's HUD trade path
//   counterOffers (the counter's quotes: specialist stock, shelf, buy-back bid) → tradeDraft (the HUD selection with
//   its checks: price, coin, quantity) → boundTradeCommand → the engine's offer.accept handler (bookOffer: bookPurchase,
//   acceptBid: bookSale) on a copy (previewOnCopy) → its events booked into the journal.
// Equipping goes previewOutfit (the HUD outfit plan). The lab adds only what the story would bring in the product, each
// marked as a lab assumption:
//   lab-market    a market place of the settlement (its atlas market, else a stall) with one merchant per trade
//                 (person.new with the typed trade, as the extractor reports a new person); the trades are the
//                 product's: smith, armor, arcane, herbs, loot; plus an innkeeper. Variant master: the three
//                 specialists are masters ("master blacksmith" …): in a city the product's counter then adds its one
//                 better piece of the next rank (counterQuotes special line)
//   lab-lodging   the innkeeper's offer of a room and a meal at the engine price (priceOf service:lodging/meal), as a
//                 narrated offer would be; accepted through the same HUD path
//   town-walk     walking to the market and back inside the settlement: a fixed number of minutes
// Nothing here computes a price, a coin movement or an object: those are the engine's.
import { applyWorld } from '../../../src/v4/world.js';
import { arrivalEvents } from '../../../src/v4/arrival.js';
import { atlasPlaces } from '../../../src/v4/geography.js';
import { settlementOf } from '../../../src/v4/domain.js';
import { counterOffers, tradeDraft, tradeCommands, boundTradeCommand } from '../../../src/trade_input.js';
import { previewOnCopy } from '../../../src/v4/commands.js';
import { previewOutfit } from '../../../src/v4/native_actions.js';
import { priceOf } from '../../../src/v4/items.js';
import { marketOf } from '../../../src/v4/counter.js';
import { following } from '../../../src/party.js';

export const MERCHANTS = Object.freeze([
  { trade: 'smith', role: 'blacksmith', name: 'Hadrik' },
  { trade: 'armor', role: 'armorer', name: 'Oswin' },
  { trade: 'arcane', role: 'staffmaker', name: 'Lysa' },
  { trade: 'herbs', role: 'alchemist', name: 'Mirel' },
  { trade: 'loot', role: 'monster parts buyer', name: 'Garr' },
  { trade: 'inn', role: 'innkeeper', name: 'Bera' },
]);
export const TOWN_WALK_MINUTES = 15;

const company = (adv) => following(adv.s).map((m) => m.who);
const book = (adv, events, cause) => adv.journal.book(events, { module: 'econ', cause });
const townOf = (adv, at = adv.s.scene.at) => settlementOf(adv.s, at) || at;
const slug = (x) => String(x).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

/** The lab market of the settlement he is in (created once, as setup); {place, town, merchants: {trade: id}}. */
export function marketOfTown(adv) {
  const town = townOf(adv);
  const id = `${town}.lab_market`;
  if (!adv.s.places[id]) {
    const t = adv.s.places[town];
    const atlas = t?.atlas ? [...atlasPlaces.values()].find((r) => r.type === 'service' && r.detail === 'market' && r.id.startsWith(`${t.atlas}.`)) : null;
    book(adv, [{ t: 'place.created', d: { place: { id, name: atlas ? `${atlas.name} market` : `${t?.name || 'town'} market stalls`, kind: 'site', parent: town, realm: t?.realm ?? null,
      tags: [], by: 'lab', ...(atlas ? { atlas: atlas.id } : {}), created: { turn: adv.s.turn, minute: adv.minute } } } }], 'setup');
  }
  return { place: id, town };
}

/** Go to the market (town walk), creating its merchants on the first visit. Returns {merchants: {trade: id}}. */
export function enterMarket(adv, { master = false } = {}) {
  const { place, town } = marketOfTown(adv);
  if (adv.s.scene.at !== place) {
    book(adv, arrivalEvents(adv.s, adv.c, { to: place, party: company(adv) }), 'town');
    book(adv, [{ t: 'time.advanced', d: { minutes: TOWN_WALK_MINUTES, why: 'town walk' } }], 'town');
  }
  const merchants = {};
  for (const m of MERCHANTS) {
    const name = `${m.name} of ${adv.s.places[town]?.name || 'the town'}`;
    const role = master && ['smith', 'armor', 'arcane'].includes(m.trade) ? `master ${m.role}` : m.role;
    let id = Object.keys(adv.s.entities).find((k) => adv.s.entities[k].name === name);
    if (!id) {
      const w = applyWorld(adv.s, adv.c, { deltas: [{ type: 'person.new', ref: `per.${slug(name)}`, name, role, ...(m.trade !== 'inn' ? { trade: m.trade } : {}), desc: [`a ${role}`], present: true }] },
        { msg: 0, prose: `${name}, a ${role}, keeps a stall at the market.` });
      if (w.rejected?.length) throw Error(`lab merchant ${name}: ${JSON.stringify(w.rejected).slice(0, 200)}`);
      if (w.state) adv.journal.adopt(w.state, w.events || [], { module: 'econ', cause: 'setup' });
      else book(adv, w.events || [], 'setup');
      id = Object.keys(adv.s.entities).find((k) => adv.s.entities[k].name === name);
    } else if (!adv.s.scene.present.includes(id)) book(adv, [{ t: 'scene.entered', d: { id } }], 'town');
    merchants[m.trade] = id;
  }
  return { place, town, merchants };
}

/** Back to the settlement itself (the start of every journey). */
export function leaveMarket(adv) {
  const town = townOf(adv);
  if (adv.s.scene.at === town) return;
  book(adv, arrivalEvents(adv.s, adv.c, { to: town, party: company(adv) }), 'town');
  book(adv, [{ t: 'time.advanced', d: { minutes: TOWN_WALK_MINUTES, why: 'town walk' } }], 'town');
}

/** The counter's offers of one merchant (product: counterOffers). */
export const offersOf = (adv, party) => counterOffers(adv.s, adv.c, party);

/**
 * One trade through the HUD path: rows [{id: line, units}] of an offer (a counter quote or an open offer). Books the
 * events of the engine's offer.accept handler under `cause`. Returns {ok, gold, direction, created: [object ids], reason}.
 */
export function hudTrade(adv, party, offer, rows, cause) {
  const d = tradeDraft(adv.s, adv.c, { kind: 'trade.accept', party, offer, rows });
  if (!d.ok) return { ok: false, reason: d.reason };
  const cmd = boundTradeCommand(d.selection, tradeCommands(d.selection)[0], d.label);
  const r = previewOnCopy(structuredClone(adv.s), adv.c, cmd);
  if (r.status !== 'resolved' || !r.events.some((e) => e.t === 'transaction.completed')) return { ok: false, reason: r.line || r.status };
  book(adv, r.events, cause);
  adv.count('inputs.trade');
  return { ok: true, gold: d.selection.total_gold, direction: d.selection.direction, created: r.events.filter((e) => e.t === 'object.created').map((e) => e.d.object.id), line: r.line };
}

/** The engine's unit price of the shelf line `resource` at this merchant (null where it has none). */
export function shelfPrice(adv, party, resource) {
  const l = offersOf(adv, party).filter((x) => !x.bid).flatMap((x) => x.lines).find((x) => x.id === resource && x.profile?.kind === 'restore');
  return l ? l.price_gold / (l.qty || 1) : null;
}

/** Buy `units` of the shelf line `resource` ('hp'|'mp'|'sta') at the merchant who has it. */
export function buyRestore(adv, party, resource, units, cause = 'consumable') {
  const o = offersOf(adv, party).find((x) => !x.bid && x.lines.some((l) => l.id === resource && l.profile?.kind === 'restore'));
  if (!o) return { ok: false, reason: `no ${resource} on the shelf` };
  return hudTrade(adv, party, o.id, [{ id: resource, units }], cause);
}

/** The equipment lines on offer at these merchants: [{party, offer, line, profile, price}]. */
export function gearOnOffer(adv, parties) {
  const out = [];
  for (const party of parties) for (const o of offersOf(adv, party)) {
    if (o.bid) continue;
    for (const l of o.lines) if (l.equipment && l.profile?.kind === 'gear' && Number.isSafeInteger(l.price_gold)) out.push({ party, offer: o.id, line: l.id, what: l.what, profile: l.profile, price: l.price_gold / (l.qty || 1) });
  }
  return out;
}

/** Equip an object he carries (product: previewOutfit, the HUD outfit plan). */
export function equipObject(adv, slot, objectId) {
  const r = previewOutfit(adv.s, adv.c, [[slot, objectId]]);
  if (!r.ok) return { ok: false, reason: r.reason };
  book(adv, r.events, 'equip');
  adv.count('inputs.equip');
  return { ok: true };
}

/**
 * Sell to `party` what it bids for and `pick(object)` accepts, up to `share` of the units of each (floor). Product:
 * the counter's bid (counterQuotes) accepted through the HUD path (acceptBid → bookSale).
 */
export function sellTo(adv, party, pick = () => true, share = 1, cause = 'sale') {
  const bid = offersOf(adv, party).find((o) => o.bid);
  if (!bid) return { ok: false, reason: 'no bid', gold: 0 };
  const rows = bid.lines.filter((l) => pick(adv.s.objects[l.object])).map((l) => ({ id: l.id, units: Math.floor((l.qty || 1) * share) })).filter((r) => r.units > 0);
  if (!rows.length) return { ok: false, reason: 'nothing to sell', gold: 0 };
  return hudTrade(adv, party, bid.id, rows, cause);
}

/**
 * A room and a meal for the night from the innkeeper (lab-lodging: the offer a story would make, at the engine price),
 * accepted through the HUD path. Returns the trade's result.
 */
export function lodge(adv, inn) {
  const market = marketOf(adv.s, adv.c, inn);
  const lines = [['room', 'a room for the night', 'lodging'], ['meal', 'a hot meal', 'meal']].map(([id, what, service]) => ({ id, what, kind: 'service', service, qty: 1, price_gold: priceOf(adv.c, `service:${service}`, market), terms: 'firm' }));
  if (lines.some((l) => !Number.isSafeInteger(l.price_gold) || l.price_gold <= 0)) return { ok: false, reason: 'no engine price for lodging' };
  const id = `offer.lab.lodging.${adv.minute}`;
  if (!adv.s.offers?.[id]) book(adv, [{ t: 'offer.created', d: { offer: { id, seller: inn, at: adv.s.scene.at, status: 'open', canon: false, terms: 'firm', turn: adv.s.turn, lines, by: 'lab' } } }], 'lab-offer');
  return hudTrade(adv, inn, id, lines.map((l) => ({ id: l.id, units: 1 })), 'lodging');
}
