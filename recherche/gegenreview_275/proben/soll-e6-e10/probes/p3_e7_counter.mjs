// Probe 3 (E7 point 8, F2 exclusions): counter-probes the stage sheet names and the e7 test does not pin.
import { content, SC, U20, rec, foldChat, system, planned, typed, events, types, booked, outcome, out } from './lib.mjs';
import { itemTraits, useOf, restoreOf, profileOf } from '../engine/src/v4/items.js';
import { inventoryModel, presentModel } from '../engine/src/ui/model/panes.js';
import { inventoryHtml, presentHtml } from '../engine/src/ui/view/hub.js';
import { systemPreview } from '../engine/src/ui/model/system_actions.js';
import { validateActionSelection } from '../engine/src/action_input.js';
import { groundAccess } from '../engine/src/v4/features.js';

const MARKET = SC.s07_kampf.chat, RATION = 'obj.t23.trail_ration', SWORD = 'obj.t20.rusted_old_sword';
const s25 = foldChat(MARKET, 25).state;
// is there a kept object in the state the e7 test uses for its conditional keeper probe?
const kept = Object.values(s25.objects).find((o) => o.holder?.entity && o.holder.entity !== 'pc');
out('e7 keeper probe: a kept object exists in MARKET@25', kept ? [kept.id, kept.holder.entity, s25.scene.present.includes(kept.holder.entity)] : null);

// over-quantity through the native parser
for (const cmd of [`#drop ${RATION} 9`, `#take ${SWORD} 9`, `#use ${RATION} 3`, `#drop ${RATION} 0`]) {
    const chat = cmd.includes(SWORD) ? structuredClone(U20.slice(0, 25)) : structuredClone(MARKET.slice(0, 25));
    const { r, calls } = await system(chat, cmd);
    out(`${cmd} ->`, [(r.panels || []).join(' | ').slice(0, 170), 'events', types(chat).length, 'calls', calls.length]);
}
// a shut container: an object in a feature that is still an active obstacle
{
    const chat = structuredClone(U20.slice(0, 25)), s = foldChat(chat).state;
    const o = s.objects[SWORD];
    out('sword holder/in', [o.holder, o.in ?? null, groundAccess(s, o)]);
    // put the sword into a shut chest by an engine event: feature created, object moved in
    const feats = Object.values(s.features || {}).filter((f) => f.at === s.scene.at);
    out('features here', feats.map((f) => [f.id, f.kind, f.status, !!f.hidden]));
}
// stones through #use (F2: never a system action)
{
    const chat = structuredClone(SC.s10_charakter.chat.slice(0, 43)), s = foldChat(chat).state;
    const stones = Object.values(s.objects).filter((o) => /stone/i.test(o.name));
    out('stones in s10_charakter@43', stones.map((o) => [o.id, o.holder, useOf(content, o), profileOf(content, o)?.kind ?? null]));
    const inv = inventoryModel(s, content).groups.flatMap((g) => g.items);
    out('inventory useAs', inv.map((i) => [i.name.slice(0, 30), i.use, i.useAs, i.equippable]));
}
// which catalogue items are "consumable" without a restorative profile (the pane offers no Benutzen for them)
{
    const rows = [];
    for (const [id, it] of content.items) {
        const o = { id: `item.${id}`, name: it.name, template: id, kind: 'item', qty: 1, holder: { entity: 'pc' } };
        let use = null, restore = null; try { use = useOf(content, o); restore = !!restoreOf(content, o); } catch {}
        rows.push([id, use, restore]);
    }
    const by = {}; for (const [, use, restore] of rows) { const k = `${use}|${restore ? 'restore' : '-'}`; by[k] = (by[k] || 0) + 1; }
    out('catalogue items by use|restore', by);
    out('consumables without restore (first 12)', rows.filter(([, use, r]) => use === 'consumable' && !r).slice(0, 12).map((x) => x[0]));
}
