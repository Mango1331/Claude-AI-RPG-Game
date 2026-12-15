// Experiment 291. Only project a quote. There is no state to save before acceptance.
// Stock, sales and later changes of price use the existing offer ledger.
import { hash32 } from '../util.js';
import { rulesetOf } from '../content.js';
import { knownRole } from '../ui/model/visibility.js';
import { itemProfile, openEquipmentStock } from './items.js';

export function shopKind(s, party) {
    const role = knownRole(s, party) || '';
    if (/\b(former|retired|ex|not|apprentice|assistant|guard)\b/i.test(role)) return null;
    const matches = [
        ['smith', /\b(blacksmith|smith|weaponsmith|weapon merchant|fletcher|schmied|waffenhändler)\b/i],
        ['armor', /\b(armou?rer|armou?r merchant|rüstungsmacher|rüstungshändler)\b/i],
        ['arcane', /\b(staffmaker|wandmaker|magic merchant|arcanist|arkanist)\b/i],
        ['herbs', /\b(alchemist|apothecary|potion merchant|trankhändler)\b/i],
        ['loot', /\b(monster (?:loot|parts?|material|trophy)|trophy|hide|loot|material|pelt|monsterbeute)[ -]?(?:buyer|merchant|trader|dealer|aufkäufer)\b|\baufkäufer\b/i],
        ['goods', /\b(general (?:goods )?(?:merchant|trader|storekeeper)|provisioner|outfitter|gemischtwarenhändler)\b/i],
    ].filter(([, pattern]) => pattern.test(role));
    return matches.length === 1 ? matches[0][0] : null;
}

function available(s, party) {
    return rulesetOf(s) >= 2 && s.mode === 'story' && (!s.entities[party]?.at || s.entities[party].at === s.scene.at)
        && !s.party?.members?.[party] && !s.scene.threats?.includes(party)
        && !['unaware','suspicious'].includes(s.scene.awareness?.[party])
        && !s.decisions?.some(d => d.kind === 'purchase' || d.kind === 'sale' || d.party === party);
}

// A special offer, an indivisible lot or a service still belongs to the conversation.
export function ordinaryOffer(s, o) {
    if (!available(s, o.seller) || o.gate || o.canon || o.condition || o.status !== 'open'
        || (o.terms ?? 'firm') !== 'firm' || !o.lines?.length) return false;
    return o.lines.every(l => {
        if (l.kind !== 'goods' || l.condition || l.creative || (l.terms ?? 'firm') !== 'firm'
            || !Number.isSafeInteger(l.price_gold) || l.price_gold <= 0 || !Number.isSafeInteger(l.qty)
            || l.qty < 1 || l.price_gold % l.qty) return false;
        const obj = s.objects?.[l.object];
        if (o.bid) return obj?.holder?.entity === 'pc' && !obj.source?.proceeds && !obj.for_quests?.length && !obj.marks?.length
            && ((obj.kind === 'resource' && obj.source?.how === 'loot' && obj.rank === 'F')
                || (obj.profile?.rank === 'F' && ['restore', 'gear'].includes(obj.profile.kind)));
        const p = l.profile;
        return !l.object && p?.rank === 'F' && ['gear', 'restore'].includes(p.kind);
    }) && (!o.bid || o.price_gold === o.lines.reduce((n, l) => n + l.price_gold, 0));
}

function resaleGuide(s, party, kind, obj) {
    if (kind === 'loot') return obj.source?.how === 'loot' && obj.kind === 'resource' && obj.rank === 'F'
        ? obj.value_gold : null;
    const source = obj.source, origin = s.offers[source?.offer];
    if (source?.how !== 'bought' || source.from !== party || origin?.seller !== party || origin.at !== s.scene.at
        || !['f_gear','counter'].includes(origin.stock) || origin.bid || obj.profile?.rank !== 'F') return null;
    const p = obj.profile;
    if (p.kind === 'restore' && types[kind]?.includes(obj.name)) return source.paid_each;
    if (p.kind !== 'gear') return null;
    if (kind === 'armor' && p.slot === 'armor') return source.paid_each;
    if (p.slot === 'weapon' && kind === (p.family === 'focus' ? 'arcane' : 'smith')) return source.paid_each;
    return null;
}

const types = { herbs: ['Healing Potion', 'Mana Potion', 'Stamina Tonic'], goods: ['Stamina Tonic'], arcane: ['Mana Potion'] };

export function counterQuotes(s, content, party, offers, stock) {
    const kind = shopKind(s, party), at = s.scene.at;
    if (!kind || !available(s, party) || !/\b(shop|workshop|forge|smithy|armou?ry|apothecary|alchemy|store|market|marketplace|stall|bazaar|emporium|outfitter|trading post|laden|markt|stand|apotheke|kontor|schmiede)\b/i.test(s.places[at]?.name || '')) return [];
    const key = 'offer.counter.' + hash32(JSON.stringify([at, party])) + '.';
    const common = { seller: party, at, status: 'open', canon: false, stock: 'counter' };
    const quotes = [];
    // One finite lot per counter. The open remainder survives via transaction.completed.
    // No second catalogue alongside an actual offer or a settled negotiation.
    const noTerms = !offers.some(o => !o.bid)
        && !Object.values(s.offers).some(o => o.seller === party && o.at === at && !o.bid && !o.stock);
    if (noTerms && ['smith','armor','arcane'].includes(kind)) {
        // Some present actors have no explicit .at yet. Reuse the specialist's
        // actual dated stock keys with just the disclosed occupation.
        const visible = {...s, scene:{...s.scene,present:[party]}, entities:{[party]:{kind:'npc',at}},
            facts:{role:{s:party,p:'occupation',o:knownRole(s,party)}}};
        openEquipmentStock(visible,content,e=>quotes.push(e.d.offer));
    }
    if (noTerms && !quotes.length && types[kind] && !s.offers[key + 'shelf']) {
        const lines = types[kind].flatMap(what => {
            const profile = itemProfile(content, { name: what });
            if (profile?.kind !== 'restore' || profile.rank !== 'F' || !(profile.value_gold > 0)) return [];
            const qty = kind === 'herbs' ? 5 : 2;
            return [{ id: profile.resource, what, kind: 'goods', qty, profile, price_gold: qty * profile.value_gold }];
        });
        if (lines.length) quotes.push({ ...common, id: key + 'shelf', lines });
    }
    if (!offers.some(o => o.bid)) {
        const taken = new Set(Object.values(s.offers).filter(o => o.status === 'open')
            .flatMap(o => o.lines.map(l => l.object)));
        const lines = stock.flatMap(obj => {
            const guide = resaleGuide(s,party,kind,obj);
            if (taken.has(obj.id) || !Number.isSafeInteger(guide) || guide < 1 || obj.source.proceeds
                || obj.marks?.length || obj.holder?.entity !== 'pc') return [];
            // Trial only: half the per-unit guide, rounded down, one gold minimum.
            const price_gold = Math.max(1, Math.floor(guide / 2)) * obj.qty;
            return [{ id: obj.id, what: obj.name, object: obj.id, kind: 'goods', qty: obj.qty, price_gold }];
        });
        const price_gold = lines.reduce((n, l) => n + l.price_gold, 0);
        const id = key + 'bid.' + Object.keys(s.offers).length;
        if (lines.length && Number.isSafeInteger(price_gold) && !s.offers[id])
            quotes.push({ ...common, id, bid: true, price_gold, lines });
    }
    return quotes.filter(o => ordinaryOffer(s, o));
}

export function localTradePanel(order, turn, growth) {
    const { state, outcome } = turn, pulse = outcome?.auth?.pulse;
    if (turn.command || !state || growth.forge || !pulse || !(pulse.rolled || pulse.reason === 'repeat') || pulse.open || state.encounter
        || state.pending_combat?.length || outcome.resolutions.length !== 1 || outcome.resolutions[0].status !== 'resolved'
        || outcome.conditionals.length || Object.keys(outcome.expected_keys).length) return null;
    const receipts = growth.events.filter(e => e.t === 'transaction.completed');
    const receipt = receipts[0]?.d;
    if (receipts.length !== 1 || receipt.offer !== order.offer || receipt.gold !== order.total_gold) return null;
    const sold = receipt.to === 'pc';
    const items = order.terms.map(l => l.units + ' × ' + l.name).join(' · ');
    const line = (sold ? 'Verkauft' : 'Gekauft') + ' · ' + items + '\n' +
        (sold ? '+' : '−') + receipt.gold + ' Gold · Beutel ' + state.entities.pc.sheet.gold + ' Gold';
    return { panels: ['[SYSTEM // HANDEL]\n' + line], llm:null };
}
