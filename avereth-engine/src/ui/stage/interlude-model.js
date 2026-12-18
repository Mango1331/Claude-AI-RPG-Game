// Only project confirmed trades at the present counter. Selections are useful
// for matching a receipt, never for quoting a price, a name or an item count.
import { visibleHere, knownHandle } from '../model/visibility.js';
import { heldUnits } from '../../v4/trade.js';
import { portrait } from './portraits.js';

export function counterReceipts(events,at){
    return events.filter(({t,d})=>t==='transaction.completed'&&
        (d.offer&&d.seller&&d.seller!=='guild'||d.to==='pc'&&d.from&&d.from!=='guild'&&!d.quest&&
            (d.offer||d.at===at&&events.some(e=>e.t==='item.changed'&&e.d.id==='pc'&&e.d.why==='sold'||
                e.t==='object.moved'&&e.d.to?.entity===d.from))));
}

export function tradeScene({ state, before, content, events, selection, chat = [] }) {
    if (!before?.entities?.pc?.sheet || !state?.entities?.pc?.sheet || !events?.length ||
        state.entities.pc.status === 'dead' || before.scene?.at !== state.scene?.at) return null;
    const receipts = counterReceipts(events,state.scene.at);
    if (receipts.length !== 1) return null;
    const { seller, from, gold, offer } = receipts[0].d;
    const shop = seller || from, sale = !seller;
    if (!shop || shop === 'guild' || (selection?.party && shop !== selection.party) ||
        (selection?.offer && offer !== selection.offer) ||
        !visibleHere(state, shop) || !visibleHere(before, shop) || state.entities[shop].kind !== 'npc' ||
        !Number.isSafeInteger(gold) || gold < 0) return null;
    const change = sale ? gold : -gold;
    if (gold && !events.some(e => e.t === 'coin.changed' && e.d.id === 'pc' && e.d.delta === change)) return null;
    const goods = [];
    for (const { t, d } of events) {
        let o, units;
        if (t === 'object.moved') {
            const prior = before.objects?.[d.id], moved = state.objects?.[d.split || d.id];
            if (!prior || !moved || prior.hidden || moved.hidden || moved.holder?.entity !== d.to?.entity) continue;
            if (sale ? prior.holder?.entity !== 'pc' || d.to?.entity !== shop :
                d.to?.entity !== 'pc' || prior.holder?.entity && prior.holder.entity !== shop) continue;
            o = moved;
            units = sale ? heldUnits(before, d.id) - heldUnits(state, d.id) : heldUnits(state, o.id) - heldUnits(before, o.id);
            if (d.qty && units !== d.qty) continue;
        } else if (t === 'object.created' && !sale) {
            o = state.objects?.[d.object?.id];
            if (!o || o.source?.how !== 'bought' || o.source.from !== shop || o.holder?.entity !== 'pc') continue;
            units = heldUnits(state, o.id);
        } else if (t === 'item.changed' && d.id === 'pc' && d.why === (sale ? 'sold' : 'bought')) {
            o = content?.items?.get(d.item);
            units = sale ? -d.qty : d.qty;
        }
        if (!o?.name || o.hidden || !Number.isSafeInteger(units) || units < 1) continue;
        goods.push({ name:o.name, units });
    }
    // A lodging, training or healing service is not an object changing hands.
    if (!goods.length || events.some(e => e.t === 'service.granted' && e.d.offer === offer)) return null;
    const person = portrait(before,chat,{ id:shop, kind:'npc', label:knownHandle(before,content,shop) },content);
    return { sale, change, goods, shop:person };
}
