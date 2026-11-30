// Probe 1: the whole record of each system action next to the planned command (not only the handler events).
import { content, SC, U20, system, planned, events, types, fold, clone, normEvent, outcomeOf, lastUser, diffStates } from './lib.mjs';
import { itemTraits } from '../src/v4/items.js';

const MARKET = SC.s07_kampf.chat;
const SWORD = 'obj.t20.rusted_old_sword', RATION = 'obj.t23.trail_ration';

function withPotions(hp = 30) {
    const chat = clone(MARKET.slice(0, 25)), s = fold(chat).state;
    const potion = { id: 'obj.test.healing_potion', name: 'healing potion', kind: 'item', stack: true, qty: 2, unit: null, ...itemTraits(content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } };
    chat.at(-1).extra.avereth.events.splice(-1, 0, { t: 'object.created', d: { object: potion } }, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: hp } });
    return chat;
}

async function pair(name, base, sysText, cmd, quote) {
    const a = clone(base), b = clone(base);
    const ra = await system(a, sysText);
    const rb = await planned(b, cmd, quote);
    const ua = lastUser(a), ub = lastUser(b);
    const ea = events(a, ua), eb = events(b, ub);
    const ta = ea.map((e) => e.t), tb = eb.map((e) => e.t);
    console.log(`\n=== ${name}`);
    console.log(' native :', ra.action, 'calls', JSON.stringify(ra.calls), '|', ta.join(' '));
    console.log(' planned:', rb.action, 'calls', JSON.stringify(rb.calls), '|', tb.join(' '));
    const onlyA = ta.filter((t) => !tb.includes(t)), onlyB = tb.filter((t) => !ta.includes(t));
    console.log(' only native:', onlyA.join(',') || '-', '| only planned:', onlyB.join(',') || '-');
    // compare each event type that both have
    const SKIP = new Set(['turn.begun', 'cmd.interpreted', 'outcome.recorded', 'pulse.rolled']);
    const fa = ea.filter((e) => !SKIP.has(e.t)).map(normEvent), fb = eb.filter((e) => !SKIP.has(e.t)).map(normEvent);
    console.log(' non-frame events equal:', JSON.stringify(fa) === JSON.stringify(fb));
    if (JSON.stringify(fa) !== JSON.stringify(fb)) { console.log('  native :', JSON.stringify(fa).slice(0, 700)); console.log('  planned:', JSON.stringify(fb).slice(0, 700)); }
    const sa = fold(a).state, sb = fold(b).state, s0 = fold(base).state;
    console.log(' turn before/native/planned:', s0.turn, sa.turn, sb.turn, '| clock:', s0.clock.minute, sa.clock.minute, sb.clock.minute);
    const d = diffStates(sa, sb).filter((x) => !/^(inputs|last|rng|log|history)/.test(x));
    console.log(' state diff native vs planned (without inputs/last):', d.length ? '\n   ' + d.slice(0, 25).join('\n   ') : 'none');
    const oa = outcomeOf(a), ob = outcomeOf(b);
    console.log(' outcome.auth native:', JSON.stringify(oa?.auth), '\n outcome.auth planned:', JSON.stringify(ob?.auth));
    console.log(' panel:', JSON.stringify(ra.panels || null)?.slice(0, 300));
    return { a, b };
}

const u20 = clone(U20.slice(0, 25));
await pair('#take free sword (U20@25, dungeon)', u20, `#take ${SWORD}`, { type: 'take', object: SWORD }, 'I pick up the old sword.');
const market = clone(MARKET.slice(0, 25));
await pair('#use ration (market@25)', market, `#use ${RATION}`, { type: 'use', object: RATION, qty: 1 }, 'I eat the trail ration.');
await pair('#drop ration (market@25)', market, `#drop ${RATION}`, { type: 'drop', object: RATION }, 'I put the trail ration down.');
const s = fold(market).state, worn = s.entities.pc.sheet.equipment.weapon, ref = typeof worn === 'string' ? worn : worn.object || worn.id;
await pair('#unequip weapon (market@25)', market, '#unequip weapon', { type: 'unequip', object: `item.${ref}` }, 'I take my weapon off.');
await pair('#use potion hp30 (market@25)', withPotions(30), '#use obj.test.healing_potion', { type: 'use', object: 'obj.test.healing_potion', qty: 1 }, 'I drink a healing potion.');
await pair('#rest 60 (market@25)', market, '#rest 60', { type: 'activity', kind: 'rest', minutes: 60 }, 'I rest for an hour.');
await pair('#rest until morning (market@25)', market, '#rest until morning', { type: 'activity', kind: 'rest', until: 'morning' }, 'I rest until morning.');
await pair('#rest until dawn (market@25)', market, '#rest until dawn', { type: 'activity', kind: 'rest', until: 'dawn' }, 'I rest until dawn.');
