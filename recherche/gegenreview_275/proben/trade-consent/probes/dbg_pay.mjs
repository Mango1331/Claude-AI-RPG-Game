import { load, scenarios, root } from './lib.mjs';
import { makeTurns } from './turn.mjs';
const E = await load('p275'); const T = makeTurns(E); const SC = scenarios();
const k = await import(`${root('p275')}/src/knowledge.js`);
const chat = structuredClone(SC.s07_kampf.chat.slice(0, 25)), s = T.state(chat);
for (const id of s.scene.present) console.log(id, JSON.stringify({ name: s.entities[id].name, known: s.entities[id].known_name, label: k.entityLabel(s, id), desc: s.entities[id].descriptors, role: s.entities[id].role }));
for (const [seller, name] of [['npc.npcstallholder', k.entityLabel(s, 'npc.npcstallholder')], ['npc.npcstallholder', 'the merchant'], ['npc.ossen', 'Ossen']]) {
    const c = structuredClone(chat), m = `I leave five copper on the counter for ${name}.`;
    const { r } = await T.planned(c, [{ seq: 1, type: 'pay', to: seller, amount_cp: 5, for: null, money: { quote: 'five copper', currency_quote: null }, recipient_quote: name, quote: m }], m);
    console.log(seller, name, '->', r.action, JSON.stringify((T.outcome(c)?.resolutions || []).map(x => [x.type, x.status, x.reason])), T.brief(c, ['decision.opened']).join('|').slice(0, 300));
    console.log('   actions:', JSON.stringify(T.outcome(c)?.actions));
}
