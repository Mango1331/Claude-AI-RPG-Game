// .282 GPT-282-R1/R2 (abschließende gezielte Restkorrektur nach dem GPT-Diffreview .282).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, offeringRecover } from '../helpers.js';
import { campaign, say, hero, inject, GO } from './patch8_lib.js';
import { rec } from '../../src/host.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { applyEvent } from '../../src/state.js';
import { sideOf } from '../../src/v4/scene_handles.js';
import { mayOpenFight } from '../../src/v4/envelope.js';
import { boardListings } from './quest_fixture.js';

// N9-04: recover is paused on new boards; this file tests its mechanics (tests/helpers.js offeringRecover)
const content = offeringRecover(await loadProductContent());
const base = (await campaign(content)).state();
function after(state, input = 'x') {
    const s = structuredClone(state);
    s.last = { ...s.last, input, outcome: { kind: 'v4', c: true, actions: [], extra: [], resolutions: [], expected_keys: {}, conditionals: [], booked: { registration: false, grants: [], turnIns: [], accepted: [], sellers: [] }, search_checks: [], check_die: null,
        auth: { c: true, go: null, gos: [], roam: false, take: [], gather: false, rest: false, timeCap: 120 } } };
    return s;
}
const npc = (id, name) => ({ id, kind: 'npc', name, descriptors: ['drover'], traits: '', status: 'alive', location: base.scene.location, at: base.scene.at, card: {}, template: 'commoner', created: { turn: 1, minute: 0 } });
function scene(actors) {
    const s = structuredClone(base);
    for (const a of actors) {
        s.entities[a.id] = structuredClone(a); s.scene.present.push(a.id); s.scene.positions[a.id] = { band: 'SHORT', cover: 'none' }; s.scene.awareness[a.id] = 'aware';
        applyEvent(s, { t: 'knowledge.gained', d: { who: a.id, about: 'f.pc.appearance', stance: 'knows', source: 'witnessed', turn: 0, minute: 0 } });
    }
    return s;
}
const world = (s, deltas, prose) => applyWorld(after(s), content, { expected: {}, deltas }, { msg: 9, prose });
const stance = (s, id) => s.relations?.[`rel.${id}.attitude.pc`]?.value;
const ATT = (kind, evidence) => ({ seq: 1, type: 'attitude', who: 'npc.maren', kind, why: 'x', evidence });

test('GPT-282-R1: a neutral deed or word reported as hostile or ally sets no fight stance and opens no violence', () => {
    const s = scene([npc('npc.maren', 'Maren')]);
    const smile = world(s, [ATT('hostile', 'Maren smiled at Alaric')], 'Maren smiled at Alaric.');
    const r = { stance: stance(smile.state, 'npc.maren'), opens: mayOpenFight(smile.state, content, 'npc.maren', { c: true }).ok };
    const hello = world(s, [ATT('ally', 'Good morning, Alaric')], '"Good morning, Alaric," Maren said.');
    r.side = sideOf(hello.state, 'npc.maren');
    assert.deepEqual(r, { stance: undefined, opens: false, side: 'neutral' });
});

test('GPT-282-R1 protection: an attack of hers is enmity; a raised weapon or an attack on someone else is none; her pledge or her attack on his foe is a side', () => {
    const s = scene([npc('npc.maren', 'Maren'), npc('npc.dole', 'Dole')]);
    const one = (kind, evidence, prose) => world(s, [ATT(kind, evidence)], prose).state;
    const out = {
        lunge: stance(one('hostile', 'Maren drew her knife and lunged at Alaric', 'Maren drew her knife and lunged at Alaric.'), 'npc.maren'),
        nextSentence: stance(one('hostile', 'Maren came over the bar with her cudgel raised', 'Maren came over the bar with her cudgel raised. Maren attacks Alaric.'), 'npc.maren'),
        raised: stance(one('hostile', 'Maren drew her knife, glaring at Alaric', 'Maren drew her knife, glaring at Alaric.'), 'npc.maren'),
        atDole: stance(one('hostile', 'Maren lunged at Dole', 'Maren lunged at Dole.'), 'npc.maren'),
        pledge: sideOf(one('ally', 'I won\'t let them take you', '"I won\'t let them take you," Maren said.'), 'npc.maren'),
        forHim: sideOf(one('ally', 'Maren lunged at the bandit beside Alaric', 'Maren lunged at the bandit beside Alaric.'), 'npc.maren'),
    };
    assert.deepEqual(out, { lunge: -20, nextSentence: -20, raised: undefined, atDole: undefined, pledge: 'ally', forHim: 'ally' });
});

// ------------------------------------------------------------------------------------------------ R2
const TAKE = (name) => ({ type: 'take', object: { new: name }, qty: null, quote: `I take the ${name}` });
const USE = (name) => ({ type: 'use', object: { new: name }, qty: null, quote: 'and use it' });
const OBJ = (name, holder, more = {}) => ({ seq: 1, type: 'object.new', name, kind: 'item', qty: 1, unit: null, holder, for_quest: null, in: null, effect: null, equipment: null, teaches: null, ...more });
const named = (g, name) => Object.values(g.state().objects).filter((o) => o.name === name);
const replyEvents = (g) => rec(g.chat.at(-1)).events;
const HALL = 'loc.alderwatch.guild_hall';
const hunt = (i) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 } });
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const SEAL = { family: 'recover', title: 'The Lost Survey Seal', client: 'The Miller of Alderwatch', rank: 'Novice', level: 3, qtype: 'standard', payout_gold: 90,
    task: 'Recover brass survey seal from the collapsed tally hut.', desired_end_state: 'brass survey seal is back with its owner.',
    anchors: [{ key: 'a1', kind: 'site', name: 'the collapsed tally hut', parent: null, desc: null, scope: null }, { key: 'a2', kind: 'object', name: 'brass survey seal', desc: 'an heirloom of the family', parent: null, scope: ['a1'] }],
    objectives: [{ id: 'o1', block: 'RECOVER', anchor: 'a2' }], partial: null };
async function sealThere() {
    const g = await campaign(content);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
    hero(g);
    const ask = g.llm;
    g.listings = boardListings({ listings: [hunt(1), hunt(2), hunt(3), CLEAR], variable: SEAL, fallback_hunt: hunt(4) });
    await say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
    await g.reply('He reads the board.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
    const q = Object.values(g.state().quests).find((x) => x.terms_v === 2 && !!x.anchors?.site);
    await say(g, '*I take that contract*', { type: 'quest.accept', quest: q.id, quote: 'I take that contract' });
    await g.reply('The clerk logs it.');
    const at = g.state().anchors[q.anchors.site].place;
    await say(g, '*I go there*', GO(at, 'I go there'));
    await g.reply('He reaches it.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [] });
    return { g, at, a2: q.anchors.thing, ref: g.state().anchors[q.anchors.thing].reserved };
}

test('GPT-282-R2: a TAKE of a brass buckle never puts the contract\'s brass survey seal in his hands; the TAKE of the seal does', async () => {
    const was = content.rules.pulse.force;
    content.rules.pulse.force = { open: false };
    try {
        const out = {};
        for (const [taken, words] of [['buckle', 'brass buckle'], ['seal', 'brass seal']]) {
            const { g, at, a2, ref } = await sealThere();
            await say(g, `*I take the ${words}*`, TAKE(words));
            await g.reply(`He picks up the ${words}; beside it lies the brass survey seal, and he pockets that too.`, { expected: { 1: { taken: true } }, deltas: [OBJ('brass survey seal', 'pc', { anchor: ref })] });
            const st = g.state();
            out[taken] = { bound: st.anchors[a2].bound?.self?.ref === ref, holder: st.objects[ref]?.holder };
            if (taken === 'buckle') out.at = at;
        }
        assert.deepEqual(out.buckle, { bound: true, holder: { loc: out.at } }, 'found and bound, never his by the buckle\'s TAKE');
        assert.deepEqual(out.seal, { bound: true, holder: { entity: 'pc' } }, 'protection: "the brass seal" is that seal by its own name');
    } finally { content.rules.pulse.force = was; }
});

test('GPT-282-R2: a potion Wren hands him while he takes another one is her gift, not what his TAKE got him nor its USE', async () => {
    const g = await campaign(content);
    inject(g, [
        { t: 'entity.created', d: { entity: { ...npc('npc.wren', 'Wren'), at: g.state().scene.at, location: g.state().scene.location, source: { kind: 'narration', msg: 1 } } } },
        { t: 'knowledge.gained', d: { who: 'npc.wren', about: 'f.pc.appearance', stance: 'knows', source: 'witnessed', turn: 0, minute: 0 } },
        { t: 'scene.entered', d: { id: 'npc.wren', band: 'SHORT' } },
        { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: 20, why: 'test: spent' } },
    ]);
    await say(g, '*I take the healing potion from the shelf and drink it*', TAKE('healing potion'), USE('healing potion'));
    await g.reply('He takes the healing potion from the shelf and drinks it. Wren presses a stamina potion into his other hand.', { expected: { 1: { taken: true } },
        deltas: [OBJ('stamina potion', 'npc.wren', { effect: 'restore_sta' }), { seq: 2, type: 'object.move', object: { new: 'stamina potion' }, qty: null, to: 'pc' }] });
    const ev = replyEvents(g);
    const used = ev.filter((e) => e.t === 'object.consumed').map((e) => g.state().objects[e.d.id]?.name || e.d.id);
    assert.deepEqual({ gift: named(g, 'stamina potion').map((o) => o.holder.entity), took: named(g, 'healing potion').length + used.filter((n) => /healing/i.test(n)).length > 0, usedGift: used.some((n) => /stamina/i.test(n)) },
        { gift: ['pc'], took: true, usedGift: false });
});
