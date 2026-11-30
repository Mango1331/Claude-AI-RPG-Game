// Q2: who a typed give can reach: hostile, unaware, creature, dead, absent, waiting companion, pc. Usage: node q2_give_to.mjs <root>
import { load, scenarios, root } from './lib.mjs';
import { makeTurns, inject } from './turn.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName);
const T = makeTurns(E);
const SC = scenarios();
const items = await import(`${root(rootName)}/src/v4/items.js`);
const handles = await import(`${root(rootName)}/src/v4/scene_handles.js`);
const people = rootName === 'p270' ? null : await import(`${root(rootName)}/src/ui/model/people.js`);
const panes = rootName === 'p270' ? null : await import(`${root(rootName)}/src/ui/model/panes.js`);
const POTION = 'obj.test.healing_potion';
function withPotion(chat) {
    const s = T.state(chat);
    const potion = { id: POTION, name: 'healing potion', kind: 'item', stack: true, qty: 3, unit: null, ...items.itemTraits(E.content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } };
    return inject(chat, [{ t: 'object.created', d: { object: potion } }]);
}
async function scene(label, chat, targets) {
    const s = T.state(chat);
    console.log(`\n=== ${label}: at=${s.scene.at} present=${JSON.stringify(s.scene.present)} enc=${!!s.encounter} pending=${(s.pending_combat || []).length}`);
    if (people) {
        const pm = people.peopleModel(s, E.content);
        for (const p of pm) console.log(`   card ${p.id} "${p.label}" kind=${p.kind} hostile=${p.hostile} awareness=${p.awareness} party=${p.party} actions=${JSON.stringify(p.actions)}`);
        console.log('   inventory give-recipients:', JSON.stringify(panes.inventoryModel(s, E.content).people.map(p => p.id)));
    }
    for (const to of targets) {
        const c = structuredClone(chat);
        const e = s.entities[to];
        const info = e ? `kind=${e.kind} status=${e.status} side=${handles.sideOf(s, to)} aware=${s.scene.awareness?.[to]} present=${s.scene.present.includes(to)}` : 'no entity';
        if (E.ai.SELECTION_TYPES?.give) {
            const v = T.validateActionSelection({ id: 'x', kind: 'give', object: POTION, to, qty: 1 }, s, E.content);
            const { r } = await T.typed(c, { kind: 'give', object: POTION, to, qty: 1 }, { label: 'Geben: healing potion' });
            console.log(` [typed] to=${to} (${info}): check=${v.ok ? 'ok' : 'REFUSED ' + v.reason} -> ${r.action || r.thrown}${r.notice ? ' / ' + r.notice : ''} :: ${T.brief(c, ['object.moved', 'object.created', 'item.changed']).join(' | ') || 'no transfer'}`);
        }
        const p = structuredClone(chat), text = 'I hand one healing potion over as a gift.';
        const { r } = await T.planned(p, [{ seq: 1, type: 'give', object: POTION, to, qty: 1, quote: text }], text);
        console.log(` [planned] to=${to}: ${r.action || r.thrown}${r.notice ? ' / ' + String(r.notice).slice(0, 80) : ''} :: ${T.brief(p, ['object.moved', 'object.created', 'item.changed']).join(' | ') || 'no transfer'} :: ${JSON.stringify((T.outcome(p)?.resolutions || []).map(x => [x.type, x.status, x.reason]))}`);
    }
}
// 1. market: companion + merchant
await scene('market s07@25', withPotion(structuredClone(SC.s07_kampf.chat.slice(0, 25))), ['npc.ossen', 'npc.npcstallholder', 'pc', 'npc.garrick', 'npc.nobody', 'guild']);
// 2. ambush: hostile people, no fight yet
await scene('ambush s09@37', withPotion(structuredClone(SC.s09_party.chat.slice(0, 37))), ['npc.npcambush_leader', 'npc.sera']);
// 3. a creature present, no fight yet
await scene('dock bear s08@39', withPotion(structuredClone(SC.s08_handel.chat.slice(0, 39))), ['mon.creaturedock_bear', 'npc.npcfisher_woman']);
// 4. creatures in a dungeon room (s07@53), not yet fighting
await scene('catacomb s07@53', withPotion(structuredClone(SC.s07_kampf.chat.slice(0, 53))), ['mon.old_crown_catacombs_c1_l1_e1_1', 'npc.ossen']);
