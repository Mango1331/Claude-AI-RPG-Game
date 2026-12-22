import { workshopQuotes } from './fe_market.js';
import { ammoStock } from './ammo.js';
import { mintGear } from '../gear.js';
// Quotes are projections of the folded offer ledger, never a saved shop inventory.
import { hash32 } from '../util.js';
import { deriveCharacter, rankIndex } from '../derived.js';
import { visibleToPc } from '../party_line.js';
import { knownRole, knownSeller, visiblePeople } from '../ui/model/visibility.js';
import { gearOf, gearOfferName, gearOfferProfile, gearProfile, gearRetailPrice, itemProfile,
    openEquipmentStock, priceOf, spoiled, tableKey, useOf, valueOf, wareKey } from './items.js';
import { settlementSize, shopClosed } from './settlement.js';
import { atlasPlaces } from './geography.js';
import { settlementOf } from './domain.js';
import { trueDungeonOf } from './dungeon.js';
import { carriedObjects, heldUnits, offerLocationWhy, deferredTreatment, paidWorkLine, purchaseLines, sameWords, tradeObject, treatmentPatient } from './trade.js';
import { trainingOfferWhy } from './growth.js';
import { deskStaff, PLATE_ID } from './guild.js';
import { hallOf } from './domain.js';
import { activeMessage } from './revisions.js';

const trades = { monster_parts:'loot', smith:'smith', general:'goods', apothecary:'herbs', arcane:'arcane', leather:'armor' };
const types = { herbs: ['Healing Potion', 'Mana Potion', 'Stamina Tonic'], goods: ['Stamina Tonic'], arcane: ['Mana Potion'] };
// MV-16 (E5, .317): everyday supplies on the shelf at their released guide price (prices.json goods), lot, never a told
// amount: rations at a general trader; arrows where weapons are sold, as soon as a guide price for them is released (no
// price: no line, nothing invented)
const SUPPLIES = { goods: [['rations', 'Travel Rations', 3]], smith: [['arrows', 'Standard Arrow', 10]] };
const tagged = place => (Array.isArray(place?.tags) ? place.tags : []).filter(t => typeof t === 'string' && t.startsWith('trade:')).map(t => t.slice(6));

const ROLE_TRADES = [
    ['smith', /\b(blacksmith|smith|weaponsmith|weapon merchant|fletcher|schmied|waffenhändler)\b/i],
    ['armor', /\b(armou?rer|armou?r merchant|rüstungsmacher|rüstungshändler)\b/i],
    ['arcane', /\b(staffmaker|wandmaker|magic merchant|arcanist|arkanist)\b/i],
    ['herbs', /\b(alchemist|apothecary|herbalist|potion merchant|trankhändler)\b/i],
    ['loot', /\b(monster (?:loot|parts?|material|trophy)|trophy|hide|loot|material|pelt|monsterbeute)[ -]?(?:buyer|merchant|trader|dealer|aufkäufer)\b|\b(aufkäufer|furrier|tanner)\b/i],
    ['goods', /\b(general (?:goods )?(?:merchant|trader|storekeeper)|provisioner|outfitter|gemischtwarenhändler)\b/i],
];
const tradeRole = (role) => (!role || /\b(former|retired|ex|not|apprentice|assistant|guard)\b/i.test(role) ? null : role);
/**
 * AP-10: the one specialist trade his role alone names (a smith, a monster-parts buyer): shopKind's own reading with the
 * place's name, tags and sub left out; null for none, several or a general trader.
 */
function roleTrade(s, party, content) {
    const at = s.scene.at;
    const bare = { ...s, places: { ...s.places, [at]: { ...(s.places[at] || {}), name: '', tags: [], sub: null } } };
    const kind = shopKind(bare, party, content);
    return kind && kind !== 'goods' ? kind : null;
}

/**
 * Handel Stufe 1.1 (Fachplan Handel 11 §7.2; L61, T88): das Gewerbe einer Person aus Weltdaten, eine Stelle für Tresen,
 * Ankauf und Regal. Zuerst das typisierte Feld trade (Extractor, einmal je neuer Person), dann der Clerk am Schalter
 * einer Gildenhalle (kauft Monsterressourcen: 'guild'), zuletzt Rolle, Ort und Atlas (shopKind: die Muster aus A0,
 * Rückfall bis Stufe 3; neue Muster kommen nicht hinzu). null: kein Gewerbe.
 */
export const TRADES = ['smith', 'armor', 'arcane', 'herbs', 'loot', 'goods', 'inn'];
export function tradeOf(s, party, content) {
    const e = s.entities?.[party];
    if (e?.kind !== 'npc' || e.status === 'dead') return null;
    if (TRADES.includes(e.trade)) return e.trade;
    if (hallOf(s, s.scene.at) && deskStaff(s).includes(party)) return 'guild';
    return shopKind(s, party, content);
}

/** GPT-HU-04: the seller's trade and region for priceOf, one reading for the shelf, the counter and a captured line. */
export const marketOf = (s, content, party) => ({ trade: tradeOf(s, party, content), region: settlementSize(s, content) });

export function shopKind(s, party, content) {
    const role = tradeRole(knownRole(s, party) || '');
    if (!role) return null;
    const matches = ROLE_TRADES.filter(([, pattern]) => pattern.test(role));
    if (matches.length && matches[0][0] !== 'goods') return matches.length === 1 ? matches[0][0] : null;
    // A public job plus an existing trade descriptor. Never infer the proprietor from presence alone.
    if (!matches.length && !/\b(merchant|vendor|buyer|dealer|shopkeeper|trader|owner|proprietor|storekeeper|händler|inhaber)\b/i.test(role)) return null;
    const place = s.places[s.scene.at];
    const unique = kinds => [...new Set(kinds.filter(Boolean))];
    const keys = unique([...tagged(place),place?.sub].map(k=>trades[k]));
    if (keys.length) return keys.length === 1 ? keys[0] : null;
    // A general trader can name a specialty in the premises. A sign alone is
    // ambiguous. Require a stated trade in materials, or several concrete wares.
    const material = content?.rules.settlements?.trades?.find(t=>t.key === 'monster_parts');
    if (material) {
        const words = new RegExp('\\b(?:' + material.words + '|furs?)\\b','gi');
        for (const text of [role, place?.name || '']) {
            const parts = new Set((text.toLowerCase().match(words) || []).filter(w=>!/^(?:parts?|monster)$/.test(w)));
            if (parts.size >= 2 || (parts.size && /\b(?:dealing in|trades? in|buys?|buyer of)\b/i.test(text))) return 'loot';
        }
    }
    if (matches.length) return 'goods';
    for (const text of [role, place?.name]) {
        const found = unique((content?.rules.settlements?.trades || [])
            .filter(t=>new RegExp('\\b(?:' + t.words + ')\\b','i').test(text)).map(t=>trades[t.key]));
        if (found.length) return found.length === 1 ? found[0] : null;
    }
    return null;
}

// Handel Stufe 1.6 (Fachplan Handel 11 §7.2): eine offene Kauf- oder Verkaufsentscheidung sperrt nicht mehr den ganzen
// Tresen, nur die Zeile, auf die sie sich bezieht (lineLocked)
function available(s, party, projected = true, content = null) {
    return s.mode === 'story' && !shopClosed(s, party, projected, content) && (!s.entities[party]?.at || s.entities[party].at === s.scene.at)
        && !s.party?.members?.[party] && !s.scene.threats?.includes(party)
        && !['unaware','suspicious'].includes(s.scene.awareness?.[party]);
}

/**
 * Handel Stufe 1.6: die Zeile wartet auf eine offene Entscheidung – eine Kaufkarte mit genau dieser Zeile, ein bedingter
 * Kauf (E-1) dieser Ware bei diesem Händler oder ein bedingter Verkauf dieses Objekts. Nur sie ist am Tresen gesperrt;
 * Doppelbuchungsschutz über die konkrete Zeile und Objekt-ID statt über den ganzen Händler.
 */
export function lineLocked(s, o, l) {
    return (s.decisions || []).some((d) => (d.kind === 'payment' && d.route !== 'sale' && d.picks?.some((p) => p.offer === o.id && p.line === l.id))
        || (d.kind === 'purchase' && !o.bid && (!d.seller || d.seller === o.seller) && typeof d.what === 'string' && purchaseLines(d.what, [l]).length > 0)
        || (d.kind === 'sale' && !!l.object && l.object === d.object));
}

/** Der Warenschlüssel einer Zeile: gespeichert oder, bei Regalzeilen älterer Stände, aus ihrem Profil. */
const keyOf = (content, o, l) => l.key ?? (o.stock && l.profile ? wareKey(content, l.profile) : null);

const supply = (content, name) => gearOf(content, name)?.slot === 'ammo'
    || /^(?:(?:travel|trail|dried|iron) )?rations?$|^(?:rope|torches?|lamp oil|bedroll|waterskin|lantern|torch)$/i.test(name);
const clean = obj => obj?.holder?.entity === 'pc' && !obj.fieldCargo && !obj.source?.proceeds && !obj.for_quests?.length && !obj.marks?.length;
const positive = n => Number.isSafeInteger(n) && n > 0;
const firm = l => !l.condition && !l.creative && (l.terms ?? 'firm') === 'firm'
    && positive(l.price_gold) && positive(l.qty) && !(l.price_gold % l.qty);
const standard = (content,p) => p && rankIndex(p.rank,content) >= 0
    && (['gear','restore','attack','ammo'].includes(p.kind) || (p.kind === 'skill_source' && !!(p.fn || p.skill)));

function routineService(s, content, seller, l) {
    if (l.qty !== 1 || paidWorkLine(l) === 'work' || l.object) return false;
    if (l.service === 'training') return !trainingOfferWhy(s, content, seller, l);
    if (l.service === 'healing') return treatmentPatient(s,l) === 'pc' && !deferredTreatment(l)
        && s.scene.present.includes('pc') && s.entities.pc.sheet.hp < deriveCharacter(s.entities.pc.sheet,content).maxHp;
    return ['meal','lodging'].includes(l.service);
}

export function ordinaryOffer(s, content, o) {
    if (!available(s, o.seller, o.stock === 'counter') || o.gate || o.canon || o.condition || o.status !== 'open'
        || (o.terms ?? 'firm') !== 'firm' || !o.lines?.length) return false;
    // An indivisible named bid is accepted only as a whole in the original
    // offer view. It must not be assigned invented unit prices at the counter.
    const lot = o.bid && o.terms === 'firm' && positive(o.price_gold) && !o.settled?.length
        && o.lines.every(l=>l.price_gold == null);
    return o.lines.every(l => {
        if (lot ? (!positive(l.qty) || l.condition || l.creative || (l.terms ?? 'firm') !== 'firm') : !firm(l)) return false;
        if (l.kind === 'service') return !o.bid && routineService(s,content,o.seller,l);
        if (l.kind !== 'goods') return false;
        if (o.bid) {
            const obj = tradeObject(s, content, l.object);
            return clean(obj) && !spoiled(s,obj) && (obj.kind === 'resource' || standard(content,obj.profile || gearProfile(content,obj))
                || supply(content,obj.name) || obj.use === 'food' || positive(obj.value_gold));
        }
        if (l.object) return false;
        return l.profile ? standard(content,l.profile) : supply(content,l.what) || useOf(content,{name:l.what,kind:'item'}) === 'food';
    }) && (!o.bid || lot || o.price_gold === o.lines.reduce((n, l) => n + l.price_gold, 0));
}

function resale(s, content, kind, obj) {
    if (!clean(obj) || spoiled(s,obj) || obj.creative || obj.source?.creative) return null;
    const p = obj.profile || gearProfile(content,obj);
    const material = obj.kind === 'resource' && (obj.material || obj.source?.how === 'loot');
    if ((obj.rank && rankIndex(obj.rank,content) < 0) || (p && !standard(content,p))) return null;
    // Handel Stufe 1.5 (L61, T88): der Gildenclerk kauft Monsterressourcen wie ein Aufkäufer (75 %), sonst nichts
    // GV-06 (.317): a gathered crystal (its node's typed material) is the arcane trade's material too
    const buys = kind === 'guild' ? !!material : material ? kind === 'loot' || (kind === 'herbs' && ['venom','herb'].includes(obj.material))
            || (kind === 'arcane' && obj.material === 'crystal')
        // .318: arrows and quivers are the smith's (a conjured arrow is no ware: nobody buys it)
        : p?.kind === 'ammo' ? kind === 'smith' && !p.conjured
        : p?.kind === 'gear' ? kind === (p.slot === 'quiver' ? 'smith' : p.slot !== 'weapon' ? 'armor' : p.family === 'focus' ? 'arcane' : 'smith')
        : p?.kind === 'skill_source' ? kind === 'arcane'
        : p ? kind === 'herbs' || (kind === 'arcane' && p.resource === 'mp') || (kind === 'goods' && p.resource === 'sta')
        : (kind === 'smith' && gearOf(content,obj.name)?.slot === 'ammo')
            || (kind === 'goods' && (supply(content,obj.name) || obj.use === 'food' || obj.kind === 'resource'));
    if (!buys) return null;
    const paid = obj.source?.paid_each;
    if ((obj.source?.how === 'bought' || paid != null) && !positive(paid)) return null;
    const guide = obj.value_gold ?? (p?.kind === 'gear' ? gearRetailPrice(content,p)
        : p?.value_gold ?? (p ? valueOf(content,p) : paid));
    if (!positive(guide)) return null;
    const basis = Math.min(guide,paid ?? guide);
    return Math.max(1, material ? Math.round(basis * 0.75) : Math.floor(basis / 2));
}

/**
 * Handel Stufe 1.5 (Fachplan Handel 11 §7.2, R3; L61, T88): was dieser Käufer für so viele Einheiten dieses Objekts zahlt,
 * die Ankaufszeile der Engine (75 % für Material, 50 % sonst), für jeden Käufer gleich in HUD und Freitext; null, wo er
 * es nicht kauft oder das Objekt keinen Engine-Wert hat (dann bleibt ein erzähltes Gebot erfasst).
 */
export function ankaufGold(s, content, buyer, objectId, units, { firmBid = false } = {}) {
    const obj = tradeObject(s, content, objectId);
    if (!obj || !positive(units) || !available(s, buyer)) return null;
    // A firm bid establishes demand for this lot, even outside the buyer's
    // normal stock. Encounter trophies still use their regular material rate.
    // No extra counter offers or profession change for the bidder.
    const each = resale(s, content, firmBid && trophy(obj) ? 'loot' : tradeOf(s, buyer, content), obj);
    return positive(each * units) ? each * units : null;
}

const trophy = obj => obj.kind === 'resource' && obj.source?.how === 'loot' &&
    obj.source.encounter && obj.material && positive(obj.value_gold);

// Price the exact selected lot IF the buyer agrees. This grants no demand or
// consent. A mixed lot without a tariff for every item has no computed total.
export function bidTariff(s, content, buyer, lines) {
    if (!lines?.length || !s.scene.present.includes(buyer)) return null;
    let total = 0;
    const seen = new Set();
    for (const { object, qty } of lines) {
        const price = ankaufGold(s, content, buyer, object, qty, { firmBid: true });
        if (!price || seen.has(object) || qty > (tradeObject(s, content, object)?.qty ?? 1)) return null;
        seen.add(object);
        total += price;
    }
    return positive(total) ? total : null;
}

// On a journey the buyer may not exist yet. Project only the carried, priced
// encounter materials. This must not create an offer, a shop or an NPC.
export function trophyRates(s, content) {
    return Object.values(s.objects || {}).flatMap(obj => {
        if (!trophy(obj)) return [];
        const each = resale(s, content, 'loot', obj), qty = obj.qty ?? 1;
        return positive(each * qty) ? [{ what: obj.name, qty, price_gold: each * qty }] : [];
    });
}

// A buyer may appraise a lot before the report gives us unambiguous ids.
// The appraisal is information only. Never infer a bid from similar names.
export function appraisal(s, content, offer, stock = null) {
    if (offer.bid || !offer.lines.length || !offer.lines.every(l => l.terms === 'conditional' && !l.object && l.kind === 'goods')
        || tradeOf(s, offer.seller, content) !== 'loot') return false;
    return (stock || saleStock(s, content)).some(obj => trophy(obj) &&
        offer.lines.some(l => (obj.qty ?? 1) === l.qty && sameWords(l.what, obj.name)));
}

// Handel Stufe 1.2 (Fachplan Handel 11 §7.2; ENT-438, HF1 d): der 24-h-Nachschub (replenish) entfällt. Alltagsware am
// Regal hat Bestand ample: ein ausverkauftes Regallos steht sofort wieder da, zum Engine-Preis, nie zum alten
// Erzählerpreis; erfasste Zeilen liefern nicht nach.

// AP-10 (N-01; User30 .288 T88 "Hart & Hide — Buyer of Beast Parts", a monster-parts buyer at a site without a shop word):
// premises of a trade are known by their function: a trade tag or kind of the place (as before), an atlas service of a
// trade (a forge, a market), or the seller's own specialist trade by role where he stands in a building of his
// settlement (a site or room there; never the road, the wild or a Dungeon). The shop words of the name stay the fallback.
const ATLAS_TRADE = { forge: true, market: true };
const SHOP_NAME = /\b(shop|workshop|forge|smithy|armou?ry|apothecary|alchemy|store|market|marketplace|stall|bazaar|emporium|outfitter|trading post|exchange|trader|merchant|vendor|laden|markt|stand|apotheke|kontor|schmiede)\b/i;
export function shopVenue(place) {
    if (tagged(place).length || trades[place?.sub] || ['shop','market','workshop','store','stall'].includes(place?.kind)) return true;
    const row = place?.atlas ? atlasPlaces.get(place.atlas) : null;
    return !!(row?.type === 'service' && ATLAS_TRADE[row.detail]) || SHOP_NAME.test(place?.name || '');
}
function venueOf(s, place, party, content) {
    return shopVenue(place) || (['site','interior'].includes(place?.kind) && settlementOf(s, place.id)
        && !trueDungeonOf(s, place.id) && !!roleTrade(s, party, content));
}

export function counterQuotes(s, content, party, offers, stock) {
    const kind = tradeOf(s, party, content), at = s.scene.at, place = s.places[at];
    if (!available(s, party, true, content)) return [];
    const key = 'offer.counter.' + hash32(JSON.stringify([at, party])) + '.';
    const common = { seller: party, at, status: 'open', canon: false, stock: 'counter' };
    const quotes = [];
    const venue = kind === 'guild' || venueOf(s, place, party, content);
    if (!kind || !venue) return [];
    // Handel Stufe 2 (Fachplan Handel 11 §2.2): ein Preis je Schlüssel über priceOf (Gewerbe- und Regionalfaktor, anfangs 1)
    const market = marketOf(s, content, party);
    // Handel Stufe 1.2 (§3.1 Regel 2–4): je Händler und Schlüssel eine offene Zeile. Eine erzählte oder erfasste Zeile
    // verdrängt das Regal nicht mehr; das Regal zeigt nur Schlüssel, die noch keine offene Zeile hat
    if (kind === 'inn' && !offers.some(o => o.lines.some(l => l.service === 'lodging'))) {
        const nightly = priceOf(content,'service:lodging',market);
        const id = key+'room.'+Object.keys(s.offers).filter(id=>id.startsWith(key+'room.')).length;
        if (positive(nightly)) quotes.push({...common,id,lines:[{id:'room',what:'Room for the travelling party (24 hours)',kind:'service',
            service:'lodging',qty:1,price_gold:nightly,key:'service:lodging',src:'engine'}]});
    }
    const keepE = content.rules.fe?.economy?.keepE;
    const held = new Set();
    for (const o of Object.values(s.offers)) {
        if (o.bid || o.seller !== party || o.at !== at) continue;
        // A master's single E piece can also appear under the workshop's regular key.
        // Once sold, the same shop cannot reissue it through the other listing.
        const sold = keepE && o.stock === 'counter' && o.status === 'accepted';
        if (!sold && o.status !== 'open') continue;
        for (const l of o.lines) {
            if (sold && !(l.profile?.kind === 'gear' && l.profile.rank === 'E')) continue;
            const ware = keyOf(content,o,l);
            if (ware) held.add(ware);
        }
    }
    const specialist = ['smith','armor','arcane'].includes(kind);
    // Keep the existing daily specialist keys (openEquipmentStock skips a key already held).
    if (specialist) {
        const role = knownRole(s,party);
        const base = kind === 'armor' ? 'chainmail' : kind === 'arcane' ? 'staff' : /fletcher/i.test(role) ? 'bow' : 'sword';
        const job = {chainmail:'armorer', staff:'staffmaker', bow:'fletcher', sword:'smith'}[base];
        const visible = {...s, scene:{...s.scene,present:[party]}, entities:{[party]:{kind:'npc',at}},
            places:{[at]:{...place,name:'shop'}},facts:{role:{s:party,p:'occupation',o:job}}};
        openEquipmentStock(visible,content,e=>quotes.push(e.d.offer),()=>market);
        // One better piece at an established city master. Other ranks require
        // actual world evidence (a shop tag or an explicit offer).
        const ranks = content.rules.ranks.order;
        const master = settlementSize(s,content) === 'city' && /\b(master|meister)\b/i.test(role);
        const rank = ranks.find(r=>place.tags?.includes('trade-rank:' + r))
            ?? (master ? ranks[1] : null);
        const id = key + 'special.' + rank;
        if (rank && rank !== ranks[0] && !s.offers[id]) {
            const quality = 'fine', profile = mintGear(content,s,gearOfferProfile(content,{base,quality,rank}),{kind:'stock',key:id,base,label:s.entities[party]?.name || 'Master stock'});
            const price_gold = priceOf(content, profile, market);
            // Handel Stufe 2 (Fachplan Handel 11 §6, Sonderzeile special): ein Einzelstück mit festem Profil schon vor dem
            // Kauf, zum Profilpreis, Bestand 1 (verkauft, steht es nicht wieder da: die Kennung bleibt im Buch)
            const ware = wareKey(content,profile);
            if (positive(price_gold) && !(keepE && rank === 'E' && held.has(ware))) quotes.push({...common,id,lines:[{id:'piece',what:gearOfferName(profile),
                base,quality,profile,equipment:true,kind:'goods',qty:1,price_gold,key:ware,src:'engine',stock:1}]});
        }
        if (content.rules.fe?.economy) workshopQuotes(s, content, common, market, key, held, quotes, master);
    }
    // MV-16 (E5, .317): the everyday supplies of this trade, each a lot at its released guide price
    // U38-05 (.321): a larger lot of the same supply in a town or a city (rules.settlements.supply_lots), chosen in one go
    const lots = content.rules.settlements?.supply_lots, size = settlementSize(s, content, at) || 'village';
    const supplies = (SUPPLIES[kind] || []).flatMap(([id, what, small]) => {
        const ware = tableKey(content, { what, kind: 'goods' }), each = ware ? priceOf(content, ware, market) : null;
        if (!positive(each) || held.has(ware)) return [];
        const qty = Number.isSafeInteger(lots?.[id]?.[size]) && lots[id][size] > 0 ? lots[id][size] : small;
        return [{ id, what, kind: 'goods', qty, price_gold: qty * each, key: ware, src: 'engine', stock: 'ample' }];
    });
    // .318 Munition und Köcher (src/v4/ammo.js ammoStock): a smith's plain quiver; a fletcher's arrows and quivers of
    // quality, at F and at the Rank his shop is open for (its trade-rank tag; a city master one Rank above)
    if (kind === 'smith') {
        const role = knownRole(s, party) || '';
        const ranks = content.rules.ranks.order;
        const master = settlementSize(s, content) === 'city' && /\b(master|meister)\b/i.test(role);
        const above = ranks.find(r => place?.tags?.includes('trade-rank:' + r)) ?? (master ? ranks[1] : null);
        for (const l of ammoStock(content, s, { key, fletcher: /\b(?:fletcher|bowyer)\b/i.test(role), ranks: [ranks[0], ...(above && above !== ranks[0] ? [above] : [])] })) {
            const ware = wareKey(content, l.profile), each = priceOf(content, l.profile, market);
            if (!positive(each) || held.has(ware)) continue;
            supplies.push({ id: l.id, what: l.what, kind: 'goods', qty: l.qty, profile: l.profile, ...(l.profile.kind === 'gear' ? { equipment: true, base: l.profile.base, quality: l.profile.quality } : {}),
                price_gold: l.qty * each, key: ware, src: 'engine', stock: 'ample' });
        }
    }
    let shelved = false;
    // the shelf of a trade without specialist stock (an arcane shop with its staves shows no potion shelf, as before);
    // MV-16: the supplies stand on the same shelf (one lot, one book)
    if (types[kind] && !quotes.length && !Object.values(s.offers).some(o=>o.seller === party && o.at === at && o.stock === 'f_gear')) {
        shelved = true;
        const lines = [...types[kind].flatMap(what => {
            const profile = itemProfile(content, { name: what });
            if (profile?.kind !== 'restore' || !positive(profile.value_gold)) return [];
            const ware = wareKey(content, profile);
            if (held.has(ware)) return [];
            const qty = kind === 'herbs' ? 5 : 2;
            return [{ id: profile.resource, what, kind: 'goods', qty, profile, price_gold: qty * priceOf(content, profile, market), key: ware, src: 'engine', stock: 'ample' }];
        }), ...supplies];
        // ample: ein neues Regallos, sobald das alte im Buch steht (gekauft oder angebrochen); die Nummer bleibt stabil,
        // bis das nächste Los ausgegeben ist, damit Auswahl und Prüfung dieselbe Kennung sehen
        const issued = Object.keys(s.offers).filter(id=>id === key + 'shelf' || id.startsWith(key + 'shelf.')).length;
        if (lines.length) quotes.push({ ...common, id: issued ? key + 'shelf.' + issued : key + 'shelf', lines });
    }
    // a trade with specialist stock and no shelf (a smith): its supplies as a lot of their own
    if (supplies.length && !shelved) {
        const issued = Object.keys(s.offers).filter(id=>id === key + 'supply' || id.startsWith(key + 'supply.')).length;
        quotes.push({ ...common, id: issued ? key + 'supply.' + issued : key + 'supply', lines: supplies });
    }
    // A nonbinding appraisal can arrive as an offer with no object ids.
    // Do not infer a sale from names. Until a real bid identifies the lot,
    // the same buyer cannot bypass the condition via their automatic tariff.
    if (!offers.some(o => o.bid || appraisal(s, content, o, stock))) {
        const taken = new Set([...Object.values(s.offers).filter(o => o.status === 'open').flatMap(o => o.lines.map(l => l.object)),
            ...(s.decisions || []).filter(d => d.kind === 'sale').map(d => d.object)]);
        const lines = stock.flatMap(obj => {
            const price = resale(s,content,kind,obj), qty = obj.qty ?? 1;
            if (taken.has(obj.id) || !positive(price) || !positive(price * qty)) return [];
            return [{ id: obj.id, what: obj.name, object: obj.id, kind: 'goods', qty, price_gold:price * qty }];
        });
        const price_gold = lines.reduce((n, l) => n + l.price_gold, 0);
        const id = key + 'bid.' + Object.keys(s.offers).filter(id=>id.startsWith(key + 'bid.')).length;
        if (lines.length && positive(price_gold) && !s.offers[id]) quotes.push({...common,id,bid:true,price_gold,lines});
    }
    return quotes.filter(o => ordinaryOffer(s,content,o));
}

// Shared by actions, the narrator and confirmation of a pending payment.
export function tradePartners(s) {
    if (!s.scene || s.mode === 'creation' || s.entities.pc?.status === 'dead' || s.encounter || s.pending_combat?.length) return [];
    return visiblePeople(s).filter(id => {
        const e = s.entities[id];
        return e?.kind === 'npc' && e.status !== 'dead' && (!e.at || e.at === s.scene.at);
    });
}

export function localOffers(s, party, content = null) {
    return Object.values(s.offers || {}).filter(o => o.status === 'open' && !o.gate && o.seller === party && visibleToPc(s, party) && !offerLocationWhy(s, o, content));
}

export function saleStock(s, content) {
    const sheet = s.entities.pc.sheet;
    const worn = new Set(Object.values(sheet.equipment || {}).map(v => typeof v === 'string' ? v : v?.object ?? v?.id));
    return carriedObjects(s, content).filter(o => o && !o.fieldCargo && heldUnits(s, o.id) > 0
        && !worn.has(o.id) && !(o.template && worn.has(o.template)) && o.id !== PLATE_ID && !o.for_quests?.length);
}

export function counterOffers(s, content, party) {
    if (!tradePartners(s).includes(party)) return [];
    const offers = localOffers(s, party, content);
    // Handel Stufe 1.6: eine Zeile mit offener Entscheidung fehlt am Tresen, der Rest des Händlers bleibt; ein Gebot ist
    // ein Ganzes und fehlt mit seiner gesperrten Zeile
    const unlocked = (o) => {
        const lines = o.lines.filter((l) => !lineLocked(s, o, l));
        return lines.length === o.lines.length ? o : o.bid || !lines.length ? null : { ...o, lines };
    };
    return [...offers.filter(o => ordinaryOffer(s, content, o)), ...counterQuotes(s, content, party, offers, saleStock(s, content))].map(unlocked).filter(Boolean);
}

export function localTradePanel(order, turn, growth) {
    const { state, outcome } = turn, pulse = outcome?.auth?.pulse;
    if (turn.command || !state || growth.forge || !pulse || !(pulse.rolled || pulse.reason === 'narrator' || pulse.reason === 'repeat') || pulse.open || state.encounter
        || state.pending_combat?.length || outcome.resolutions.length !== 1 || outcome.resolutions[0].status !== 'resolved'
        || outcome.conditionals.length || Object.keys(outcome.expected_keys).length) return null;
    const receipts = growth.events.filter(e => e.t === 'transaction.completed');
    const receipt = receipts[0]?.d;
    const parts = order.basket || [order];
    if (receipts.length !== parts.length || parts.some((p,i)=>receipts[i].d.offer !== p.offer
        || receipts[i].d.gold !== p.total_gold || (receipts[i].d.to === 'pc') !== (order.direction === 'sell'))) return null;
    const sold = receipt.to === 'pc';
    const items = order.terms.map(l => l.units + ' × ' + l.name).join(' · ');
    const party = sold ? receipt.from : receipt.seller;
    if (party !== order.party || receipts.some(e => (sold ? e.d.from : e.d.seller) !== party)) return null;
    const total = receipts.reduce((sum,e) => sum + e.d.gold, 0);
    if (order.total_gold !== total) return null;
    const line = (sold ? 'Sold' : 'Purchased') + ' · ' + items + '\n' +
        (sold ? '+' : '−') + total + ' Gold · Pouch ' + state.entities.pc.sheet.gold + ' Gold · ' +
        (sold ? 'To ' : 'From ') + knownSeller(state, null, party);
    const notes = [];
    for (const e of growth.events) {
        if (e.t === 'service.granted') notes.push(({training:'Lessons paid · study separately',lodging:'Lodging paid · rest separately',
            meal:'Meal paid',healing:'Treatment paid'})[e.d.service]);
        if (e.t === 'resource.changed' && e.d.resource === 'hp' && e.d.id === 'pc') notes.push('HP now ' + e.d.value);
    }
    return { panels: [['[SYSTEM // TRADE]',line,...notes].join('\n')], llm:null };
}

/**
 * Handel Stufe 1.7 (Fachplan Handel 11 §5.1, Vertrag V1 der Kampfintegration): what a local trade booked (a click at the
 * counter or in the HUD, a System receipt, no reply), kept with its input's record like combat_local: the objects that
 * came to Alaric (grants), the objects that left him (gone, by the id the moved part has after a split) and the coin
 * posts {id, delta, why, with}. The next told reply's extractor, firewall and narrator read it (untoldTrade).
 */
export function tradeLocalOf(s, events, party) {
    const moved = (d) => (d.split && s.objects?.[d.split] ? d.split : d.id);
    // Kampfregie .303 (Vertrag V5): a grant as combat_director.js grantSnapshot keeps it (name, units, kind, use, holder),
    // so the one reader (untoldGrants) and loot.js engineGrants treat a bought thing like a fight end's grant
    const snap = (id, qty) => { const x = s.objects?.[id]; return { id, name: x?.name ?? id, qty: qty ?? x?.qty ?? 1, kind: x?.kind || 'item', use: x?.use || null, holder: { entity: 'pc' } }; };
    const grants = [], gone = [], coin = [];
    for (const e of events) {
        if (e.t === 'object.created' && e.d.object?.holder?.entity === 'pc') grants.push(snap(e.d.object.id, e.d.object.qty));
        else if (e.t === 'object.moved' && e.d.to?.entity === 'pc') grants.push(snap(moved(e.d), e.d.split ? e.d.qty : undefined));
        else if (e.t === 'object.moved' && e.d.sold_to) gone.push(moved(e.d));
        else if (e.t === 'coin.changed' && e.d.id === 'pc' && e.d.delta) coin.push({ id: 'pc', delta: e.d.delta, why: e.d.why, with: party });
    }
    return grants.length || gone.length || coin.length ? { grants, gone, coin } : null;
}

/**
 * Handel Stufe 1.7 (Vertrag V2, V5): the local trades between the last told reply p (host.js lastToldIndex) and input u,
 * read from their records the way untoldRounds reads the local rounds; one list each, oldest first.
 */
export function untoldTrade(chat, p, u, recOf) {
    const out = { grants: [], gone: [], coin: [], inputs: [] };
    for (let i = Math.max(p, -1) + 1; i < u; i++) {
        const m = chat[i];
        const r = m?.is_user && activeMessage(m) ? recOf(m) : null;
        if (!r?.trade_local) continue;
        out.grants.push(...(r.trade_local.grants || []));
        out.gone.push(...(r.trade_local.gone || []));
        out.coin.push(...(r.trade_local.coin || []));
        out.inputs.push(i);
    }
    return out;
}
