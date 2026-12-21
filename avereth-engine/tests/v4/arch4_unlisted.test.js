// Arch-Paket 4 (Fachplan §13.6, P4-R): the restoration of a missing action possibility. A target without a catalog id
// comes with the planner's reading unlisted {kind, name, here}; the engine checks state and identity before the command's
// handler (src/v4/unlisted.js) and books presence or a creation as events of the player turn: swipe-, edit- and
// reload-safe. Every row of the decision table, positive and negative; a known id not present; a contract's thing never
// created; a true Dungeon's creature only as one he left standing there. Real path: the planner campaign of patch8_lib
// (Chat4, scripted planner). Every planner and extractor answer is SYNTHETIC.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, outcomeOf, lastUser, GO, CATA, walk, delve, hero, inject } from './patch8_lib.js';
import { foldChat } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { validateState } from '../../src/validate.js';
import { unlistedOf, unlistedField, unlistedDecision, headNoun, namedIn, NOT_IN_SCENE } from '../../src/v4/unlisted.js';
import { witnessedOccupants } from '../../src/v4/living.js';
import { trueDungeonOf } from '../../src/v4/dungeon.js';
import { UNLISTED_RULE } from '../../src/v4/planner.js';
import { actionPrefix } from '../../src/action_input.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';
import { hintCardItems } from '../../src/v4/reply_hints.js';
import { rejectionLevel } from '../../src/v4/rejection_visibility.js';

const content = await loadProductContent();
const HALL = 'loc.alderwatch.guild_hall';
const arrive = (at, seq = 1) => ({ seq, type: 'arrive', at, forced_by: null, with: null });
const person = (seq, ref, name, role, desc, at) => ({ seq, type: 'person.new', ref, name, role, desc: [desc], armed: null, present: true, relevant: true, threat: false, at, band: 'SHORT', distinct_from: null });
const byName = (s, name) => Object.values(s.entities).find((e) => e.name === name);
const lines = (g) => (outcomeOf(g)?.actions || []).join('\n');
/** What the System told him: the outcome's lines, or the panel of a question (the message then is not played). */
const told = (r, g) => (r?.action === 'panels' ? r.panels.join('\n') : lines(g));
const types = (g) => lastUser(g).events.map((e) => e.t);
const created = (g) => lastUser(g).events.filter((e) => e.t === 'entity.created' || e.t === 'object.created');
const pay = (to, quote, unlisted) => ({ type: 'pay', to, amount_gold: 2, for: null, money: null, recipient_quote: null, quote, ...(unlisted ? { unlisted } : {}) });
const take = (object, quote, unlisted) => ({ type: 'take', object, qty: null, quote, ...(unlisted ? { unlisted } : {}) });

/**
 * Alaric meets Hessa and Orla (two Guild clerks) and Brakk (a mercenary) at the Guild hall; Hessa walks off; he goes out
 * to the verge and back. Nobody is present by it; `prose` is the reply to the GO back (the extractor reads only his arrival).
 */
async function backAtTheHall(prose = 'He came back into the Guild hall.') {
    const g = await campaign(content);
    const verge = g.state().scene.at;
    await say(g, '*I walk to the Guild hall*', GO(HALL, 'I walk to the Guild hall'));
    await g.reply('He walked into the Guild hall. Hessa and Orla, two clerks, worked the counter; Brakk, a scarred mercenary, sat by the board.', { scene: HALL, expected: { 1: { arrived: true, at: HALL, with: null } },
        deltas: [arrive(HALL), person(2, 'hessa', 'Hessa', 'Guild clerk', 'grey-haired clerk with a ledger', HALL), person(3, 'orla', 'Orla', 'Guild clerk', 'young clerk with ink-stained cuffs', HALL),
            person(4, 'brakk', 'Brakk', 'mercenary', 'scarred mercenary by the board', HALL)] });
    await say(g, '*I watch the counter*');
    await g.reply('Hessa gathered her ledgers and left through the back door.', { scene: HALL, expected: {}, deltas: [{ seq: 1, type: 'leave', who: byName(g.state(), 'Hessa').id }] });
    await say(g, '*I walk back out to the verge*', GO(verge, 'I walk back out to the verge'));
    await g.reply('He walked out of town to the verge.', { scene: verge, expected: { 1: { arrived: true, at: verge, with: null } }, deltas: [arrive(verge)] });
    await say(g, '*I go back to the Guild hall*', GO(HALL, 'I go back to the Guild hall'));
    await g.reply(prose, { scene: HALL, expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [arrive(HALL)] });
    const s = g.state();
    assert.deepEqual(s.scene.present, ['pc'], 'nobody is present by the GO back');
    return { g, verge, id: (name) => byName(g.state(), name).id };
}

/** He stands on the verge outside Alderwatch; the last reply is `prose` (the extractor reads nothing from it). */
async function onTheVerge(prose) {
    const g = await campaign(content);
    await say(g, '*I look down the road*');
    await g.reply(prose, { expected: {}, deltas: [] });
    return g;
}

test('P4-R contract: the planner field, its fields and the words it is checked by; the experimental contract names it', () => {
    assert.deepEqual(unlistedOf({ kind: 'person', name: ' the porter ', here: true }), { kind: 'person', name: 'the porter', here: true });
    for (const bad of [null, [], { kind: 'npc', name: 'x', here: true }, { kind: 'person', name: '', here: true }, { kind: 'person', name: 'x', here: 'yes' }]) assert.equal(unlistedOf(bad), null);
    assert.deepEqual(['give', 'pay', 'buy', 'sell', 'party', 'activity', 'use_skill', 'take', 'go'].map((t) => unlistedField(t, t === 'take' ? 'object' : 'person')),
        ['to', 'to', 'from', 'to', 'who', 'teacher', 'target', 'object', null]);
    assert.equal(unlistedField('go', 'place'), null, 'a place is the GO\'s own destination handling');
    assert.deepEqual(['the man in the grey cloak', 'Hal', 'two grey wolves', "the smith's apprentice"].map(headNoun), ['man', 'hal', 'wolves', 'apprentice']);
    assert.ok(namedIn('a grey wolf', 'Two wolves slunk out of the ditch.'), 'plural and singular are one word');
    assert.ok(!namedIn('a grey wolf', 'A dog barked somewhere.'));
    assert.match(UNLISTED_RULE, /"here": true\|false/);
});

test('P4-R row 1/4: a person reported away whom the last reply shows again (here:true) is present now, the absence over; his action runs in the same turn', async () => {
    const { g, id } = await backAtTheHall('He came back into the Guild hall. Hessa stood at the counter again, sorting her ledgers.');
    const hessa = id('Hessa');
    assert.ok(g.state().entities[hessa].away, 'reported away');
    await say(g, '*I pay Hessa 2 gold*', pay(hessa, 'I pay Hessa 2 gold', { kind: 'person', name: 'Hessa', here: true }));
    const t = types(g);
    assert.ok(t.indexOf('scene.entered') > t.indexOf('cmd.interpreted') && t.indexOf('scene.entered') < t.indexOf('cmd.resolved'), 'an event of the command phase, before its handler');
    assert.match(lines(g), /^1\. PRESENT — Hessa \(npc\.hessa\) is here, as the last reply shows; the reported absence is over\. /);
    assert.doesNotMatch(lines(g), /not (?:here|present)/i, 'the pay\'s own presence check passes');
    const s = g.state();
    assert.ok(s.scene.present.includes(hessa));
    assert.equal(s.entities[hessa].away, undefined);
    assert.deepEqual(validateState(s, content), []);
});

test('P4-R row 3: a person absent (reported away) and here:false is "not here (last: …)"; nothing is booked', async () => {
    const { g, id } = await backAtTheHall('He came back into the Guild hall. The counter stood empty.');
    const hessa = id('Hessa');
    await say(g, '*I pay Hessa 2 gold*', pay(hessa, 'I pay Hessa 2 gold', { kind: 'person', name: 'Hessa', here: false }));
    assert.match(lines(g), /NOT DONE — "I pay Hessa 2 gold": Hessa is not here \(last seen at Adventurers' Guild hall, Alderwatch\)\./);
    assert.ok(!types(g).includes('scene.entered') && !created(g).length);
    assert.ok(!g.state().scene.present.includes(hessa) && g.state().entities[hessa].away, 'her absence stands');
});

test('P4-R row 1 by role: the one known mercenary of this place is the one he means; home alone never made him present', async () => {
    const { g, id } = await backAtTheHall('He came back into the Guild hall. The scarred mercenary still sat by the board.');
    const brakk = id('Brakk');
    assert.ok(!g.state().scene.present.includes(brakk), 'where he belongs is no presence');
    await say(g, '*I pay the mercenary 2 gold*', pay({ new: 'the mercenary' }, 'I pay the mercenary 2 gold', { kind: 'person', name: 'the scarred mercenary', here: true }));
    assert.match(lines(g), /PRESENT — Brakk \(npc\.brakk\) is here, as the last reply shows\./);
    assert.ok(g.state().scene.present.includes(brakk));
    assert.ok(!created(g).length, 'no second mercenary');
});

test('P4-R row 5: several known people of the role are a question with their names; nothing is chosen or booked', async () => {
    const { g } = await backAtTheHall('He came back into the Guild hall. A clerk looked up from the counter.');
    const r = await say(g, '*I pay the clerk 2 gold*', pay({ new: 'the clerk' }, 'I pay the clerk 2 gold', { kind: 'person', name: 'the clerk', here: true }));
    assert.match(told(r, g), /\[SYSTEM \/\/ CLARIFY\]\n"I pay the clerk 2 gold": which one does he mean, (?:Hessa or Orla|Orla or Hessa)\? Nothing is chosen for him\./);
    assert.ok(!types(g).includes('scene.entered') && !created(g).length);
});

test('P4-R row 2: a known person who is dead is "X is dead"; no one new takes their place', async () => {
    const { g, id } = await backAtTheHall('He came back into the Guild hall. Brakk sat by the board.');
    inject(g, [{ t: 'entity.status', d: { id: id('Brakk'), status: 'dead' } }]); // a test's precondition, not play
    await say(g, '*I pay Brakk 2 gold*', pay(id('Brakk'), 'I pay Brakk 2 gold', { kind: 'person', name: 'Brakk', here: true }));
    assert.match(lines(g), /NOT DONE — "I pay Brakk 2 gold": Brakk is dead; no one else takes their place\./);
    assert.ok(!types(g).includes('scene.entered') && !created(g).length);
});

test('P4-R row 6: no candidate, here:true and his words in the last reply: a person is created, of a place-bound role with its home, present at once', async () => {
    const { g } = await backAtTheHall('He came back into the Guild hall. A quartermaster was counting crates by the stairs.');
    await say(g, '*I pay the quartermaster 2 gold*', pay({ new: 'the quartermaster' }, 'I pay the quartermaster 2 gold', { kind: 'person', name: 'the quartermaster', here: true }));
    const made = created(g);
    assert.equal(made.length, 1);
    const e = made[0].d.entity;
    assert.deepEqual([e.id, e.kind, e.name, e.descriptors, e.home, e.at, e.source], ['npc.quartermaster', 'npc', null, ['quartermaster'], HALL, HALL, { kind: 'engine', why: 'unlisted' }]);
    assert.match(lines(g), /^1\. PRESENT — quartermaster \(npc\.quartermaster\), shown in the last reply, is here now\. /);
    assert.ok(g.state().scene.present.includes('npc.quartermaster'));
    assert.deepEqual(validateState(g.state(), content), []);
});

test('P4-R row 6 named: a person his words name gets that name; an ordinary role gets no home', async () => {
    const { g } = await backAtTheHall('He came back into the Guild hall. Tomas, a young porter, dragged a crate past the board.');
    await say(g, '*I pay Tomas 2 gold*', pay({ new: 'Tomas' }, 'I pay Tomas 2 gold', { kind: 'person', name: 'Tomas', here: true }));
    const e = created(g)[0]?.d.entity;
    assert.deepEqual([e?.id, e?.name, e?.known_name, e?.home], ['npc.tomas', 'Tomas', 'Tomas', undefined]);
});

test('P4-R row 7: here:false, or his words not in the last reply: "Not in the scene"; nothing is created', async () => {
    const { g } = await backAtTheHall('He came back into the Guild hall. The counter stood empty.');
    const r = await say(g, '*I pay the quartermaster 2 gold*', pay({ new: 'the quartermaster' }, 'I pay the quartermaster 2 gold', { kind: 'person', name: 'the quartermaster', here: true }));
    assert.ok(told(r, g).includes(`"I pay the quartermaster 2 gold": "the quartermaster" — ${NOT_IN_SCENE}`), told(r, g));
    assert.ok(!created(g).length);
    const g2 = (await backAtTheHall('He came back into the Guild hall. A quartermaster was counting crates by the stairs.')).g;
    const r2 = await say(g2, '*I pay the quartermaster 2 gold*', pay({ new: 'the quartermaster' }, 'I pay the quartermaster 2 gold', { kind: 'person', name: 'the quartermaster', here: false }));
    assert.ok(told(r2, g2).includes(NOT_IN_SCENE) && !created(g2).length);
    assert.ok(!Object.keys(g2.state().entities).includes('npc.quartermaster'));
});

test('P4-R known id not present: without unlisted the handler\'s and the planner\'s checks stand unchanged (no presence, no repair by the engine)', async () => {
    const { g, id } = await backAtTheHall('He came back into the Guild hall. Orla stood at the counter.');
    const orla = id('Orla');
    await say(g, '*I pay Orla 2 gold*', pay(orla, 'I pay Orla 2 gold'));
    assert.ok(!g.state().scene.present.includes(orla), 'home alone never sets presence');
    assert.ok(!(lastUser(g).events || []).some((e) => e.t === 'scene.entered'));
    // the pure decision: no field, nothing to restore
    assert.equal(unlistedDecision(g.state(), content, pay(orla, 'I pay Orla 2 gold'), { recent: 'Orla stood at the counter.' }), null);
});

// ADAPTED (Arch-P5, GPT-P34-07): old (P4): here:true moved the waiting member here (party.member at his place, present)
// → new: a party member told to wait elsewhere is never moved by a reading of the reply (§13.6, §14 Leitplanken; as
// world.js admitPresence keeps them, GPT-P2-06); here:true is "not here (waits at …)" too and nothing changes
test('P4-R/Arch-P5 party member waiting elsewhere: here:false and here:true are "not here (waits at …)"; the waiting member is not moved', async () => {
    const { g, id, verge } = await backAtTheHall('He came back into the Guild hall. Brakk sat by the board.');
    const s = structuredClone(g.state());
    const brakk = id('Brakk');
    s.party = { ...(s.party || {}), members: { ...(s.party?.members || {}), [brakk]: { mode: 'wait', at: verge } } };
    const away = unlistedDecision(s, content, pay(brakk, 'I pay Brakk 2 gold', { kind: 'person', name: 'Brakk', here: false }), { recent: 'Brakk sat by the board.' });
    assert.match(away.result.line, /Brakk is not here \(waits at [^)]+\)/);
    const here = unlistedDecision(s, content, pay(brakk, 'I pay Brakk 2 gold', { kind: 'person', name: 'Brakk', here: true }), { recent: 'Brakk sat by the board.' });
    assert.equal(here.events, undefined, 'nothing is booked');
    assert.match(here.result.line, /Brakk is not here \(waits at [^)]+\)/);
    assert.deepEqual([s.party.members[brakk].mode, s.party.members[brakk].at, s.scene.present.includes(brakk)], ['wait', verge, false], 'his order stands; he waits where he was told');
    assert.deepEqual(validateState(s, content), []);
});

test('P4-R creature (V3 route): no candidate, here:true, the wolf in the last reply: created with its area, fought in the same turn', async () => {
    const g = await onTheVerge('A grey wolf slunk out of the ditch by the road, hackles raised.');
    await say(g, '*I cast Flame Lance at the wolf*', { type: 'use_skill', skill: 'mage.flame_lance', target: { new: 'the grey wolf' }, quote: 'I cast Flame Lance at the wolf', unlisted: { kind: 'creature', name: 'grey wolf', here: true } });
    const made = created(g).filter((x) => x.t === 'entity.created');
    assert.equal(made.length, 1);
    const e = made[0].d.entity;
    assert.deepEqual([e.id, e.kind, e.species, e.anchor, e.habitat, e.source], ['mon.grey_wolf', 'creature', 'grey wolf', 'wolf', 'loc.alderwatch.umland', { kind: 'engine', why: 'unlisted' }],
        'its body plan and the area its values come from (here the Umland of Alderwatch)');
    const t = types(g);
    assert.ok(t.indexOf('entity.created') < t.indexOf('scene.entered') && t.indexOf('scene.entered') < t.indexOf('encounter.started'), t.join(','));
    const started = lastUser(g).events.find((x) => x.t === 'encounter.started').d.encounter;
    assert.ok(started.combatants[e.id], 'the fight is with the one he means, in the same turn');
});

test('P4-R creature negatives: not in the last reply, here:false, or no creature the engine knows: the System asks; nothing spent or created', async () => {
    for (const [prose, u] of [['A cart rattled past.', { kind: 'creature', name: 'grey wolf', here: true }],
        ['A grey wolf howled somewhere far off in the hills.', { kind: 'creature', name: 'grey wolf', here: false }],
        ['A shimmering glassmoth hovered over the ditch.', { kind: 'creature', name: 'shimmering glassmoth', here: true }]]) {
        const g = await onTheVerge(prose);
        const r = await say(g, '*I cast Flame Lance at it*', { type: 'use_skill', skill: 'mage.flame_lance', target: { new: u.name }, quote: 'I cast Flame Lance at it', unlisted: u });
        assert.equal(r.action, 'panels', prose);
        assert.match(r.panels.join('\n'), /\[SYSTEM \/\/ ATTACK — TARGET NEEDED\][\s\S]*Nothing was spent or rolled\./);
        assert.ok(!created(g).length && !g.state().encounter);
    }
});

// Two separate sightings of the same kind. The second may or may not have a
// confirmed identity.
async function twoSightings(more = null, withGuard = false, options = {}) {
    const g = await campaign(content, options);
    for (const [ref, desc, stronger] of [['old', 'ivory ears', null], ['new', 'white blaze', true]]) {
        await say(g, 'I look across the verge.');
        const guard = withGuard && !stronger;
        await g.reply(`The grey wolf by the tree has ${desc}.${guard ? ' Milo, a guard, stands nearby.' : ''}`, { expected: {}, deltas: [{
            seq: 1, type: 'creature.new', life: 'alive', ref, species: 'grey wolf', anchor: 'wolf', desc: [desc],
            count: 1, present: true, band: 'SHORT', stronger, more: stronger && more, threat: !!stronger || guard,
        }, ...(guard ? [person(2, 'milo', 'Milo', 'guard', 'a guard', g.state().scene.at)] : [])] });
    }
    return g;
}
const lance = target => ({ type: 'use_skill', skill: 'mage.flame_lance', target, quote: 'cast Flame Lance at the wolf with the white blaze' });
const stepAndFire = (g, target) => say(g, 'I spare the first. I creep to the tree and cast Flame Lance at the wolf with the white blaze.',
    { ...GO({ scene: 'the tree' }, 'I creep to the tree'), manner: { kind: 'stealth', scope: 'action' } }, lance(target));

test('Unresolved sighting reaches the planner and turn card. A valid quote and an existing ID do not authorize a substitute or its approach', async () => {
    const g = await twoSightings();
    const s = structuredClone(g.state()), answer = g.record(g.chat.length - 1);
    assert.deepEqual(s.scene.present, ['pc', 'mon.old']);
    const refusal = s.last.rejected.find(r => r.rule === 'group_unclear');
    assert.equal(rejectionLevel(refusal), 'player');
    const { items } = turnChanges(g.state(g.chat.length - 2), s, lastUser(g), answer, content);
    assert.ok(items.some(i => i.tone === 'warn' && /No separate target/.test(i.text)));
    assert.match(answer.panel, /No separate target/);
    const llm = g.llm, calls = [];
    g.llm = async req => { calls.push(req); return llm(req); };
    const r = await stepAndFire(g, 'mon.old');
    assert.deepEqual(calls.map(c => c.purpose), ['plan']);
    assert.match(calls[0].messages.at(-1).content, /Identity unresolved for "grey wolf white blaze"/);
    assert.equal(r.action, 'panels');
    assert.match(r.panels[0], /CLARIFY[\s\S]*HUD[\s\S]*Nothing was spent/);
    assert.deepEqual(lastUser(g).events, []);
    assert.deepEqual(g.state(), s);
    const saved = foldChat(JSON.parse(JSON.stringify(g.chat)));
    assert.deepEqual(saved.state, s);
    assert.deepEqual(validateState(saved.state, content), []);

    // Neither the fallback by head noun nor an implicit attack may bypass the question.
    const u = { ...lance({ new: 'the grey wolf' }), unlisted: { kind: 'creature', name: 'grey wolf', here: true } };
    assert.equal(unlistedDecision(s, content, u).result.status, 'clarify');
    for (const command of [u, lance(null)]) {
        const again = await say(g, command.quote, command);
        assert.equal(again.action, 'panels');
        assert.deepEqual(g.state(), s);
    }
});

test('Two actual IDs stay separate. A conflicting description asks, the matching target gets the attack', async () => {
    const g = await twoSightings(true), s = structuredClone(g.state());
    assert.deepEqual(s.scene.present, ['pc', 'mon.old', 'mon.new']);
    assert.equal(s.entities['mon.new'].variation, 'strong');
    assert.equal((await stepAndFire(g, 'mon.old')).action, 'panels');
    assert.deepEqual(g.state(), s);
    await stepAndFire(g, 'mon.new');
    assert.equal(outcomeOf(g)?.records.find(r => r.actor === 'pc' && r.kind === 'attack')?.target, 'mon.new');
    assert.deepEqual(validateState(g.state(), content), []);
});

test('A single attack naming two peers asks before any step or roll. Only the action quote determines the choice', async () => {
    const g = await twoSightings(true), s = structuredClone(g.state());
    const conflict = 'I spare Grey Wolf A and cast Flame Lance at Grey Wolf B.';
    for (const [quote, target] of [[conflict, 'mon.old'], [conflict, null],
        ['I cast Flame Lance at Grey Wolf B, leaving Grey Wolf A alone.', 'mon.new'],
        ['I spare A and cast Flame Lance at B.', 'mon.old']]) {
        const r = await say(g, quote, { ...lance(target), quote });
        assert.equal(r.action, 'panels');
        assert.match(r.panels[0], /CLARIFY[\s\S]*HUD[\s\S]*Nothing was spent/);
        assert.deepEqual(lastUser(g).events, []);
        assert.deepEqual(g.state(), s);
    }
    const step = { ...GO({ scene: 'the tree' }, 'I creep to the tree'), manner: { kind: 'stealth', scope: 'action' } };
    const r = await say(g, 'I creep to the tree. ' + conflict, step, { ...lance('mon.old'), quote: conflict });
    assert.equal(r.action, 'panels');
    assert.deepEqual(lastUser(g).events, []);
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state, s);

    await say(g, conflict, { ...lance('mon.old'), quote: 'cast Flame Lance at Grey Wolf B.' });
    assert.equal(outcomeOf(g)?.records.find(r => r.actor === 'pc' && r.kind === 'attack')?.target, 'mon.new');
    assert.deepEqual(validateState(g.state(), content), []);
});

test('A numbered handle after Z also competes with a lettered one', async () => {
    const g = await twoSightings(true);
    const wolf = g.state().entities['mon.new'];
    const ids = Array.from({ length: 25 }, (_, n) => 'mon.pack' + n);
    inject(g, ids.flatMap(id => [{ t: 'entity.created', d: { entity: { ...wolf, id } } },
        { t: 'scene.entered', d: { id, band: 'SHORT' } }]));
    const quote = 'I leave Grey Wolf A and cast Flame Lance at Grey Wolf 27.';
    const r = await say(g, quote, { ...lance('mon.old'), quote });
    assert.equal(r.action, 'panels');
    assert.match(r.panels[0], /CLARIFY/);
    assert.deepEqual(lastUser(g).events, []);
});

test('A dead peer still here cannot turn a conflicting quote into an attack on the survivor', async () => {
    const g = await twoSightings(true);
    inject(g, [{ t: 'entity.status', d: { id: 'mon.new', status: 'dead' } }]);
    const before = structuredClone(g.state());
    const quote = 'I leave Grey Wolf A and cast Flame Lance at Grey Wolf B.';
    const r = await say(g, quote, { ...lance('mon.old'), quote });
    assert.equal(r.action, 'panels');
    assert.match(r.panels[0], /CLARIFY/);
    assert.deepEqual(g.state(), before);
});

test('A complete handle from another group cannot donate a short letter to the planned target', async () => {
    const g = await twoSightings(true);
    for (const id of ['mon.dog1', 'mon.dog2']) {
        inject(g, [{ t: 'entity.created', d: { entity: { ...g.state().entities['mon.old'], id, species: 'wild dog' } } },
            { t: 'scene.entered', d: { id, band: 'SHORT' } }]);
    }
    const before = structuredClone(g.state());
    const quote = 'I cast Flame Lance at Wild Dog B.';
    for (const id of ['mon.old', 'mon.new']) {
        const r = await say(g, quote, { ...lance(id), quote });
        assert.equal(r.action, 'panels', 'the planner chose a wolf, not the named dog');
        assert.match(r.panels[0], /CLARIFY/);
        assert.deepEqual(lastUser(g).events, []);
        assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state, before);
    }
    await say(g, quote, { ...lance('mon.dog2'), quote });
    assert.equal(outcomeOf(g)?.records.find(r => r.actor === 'pc' && r.kind === 'attack')?.target, 'mon.dog2');
});

test('Repeating a handle and mentioning a different kind with its own letter do not add another wolf', async () => {
    const g = await twoSightings(true);
    for (const id of ['mon.dog1', 'mon.dog2']) {
        inject(g, [{ t: 'entity.created', d: { entity: { ...g.state().entities['mon.old'], id, species: 'wild dog' } } },
            { t: 'scene.entered', d: { id, band: 'SHORT' } }]);
    }
    const quote = 'I pass Wild Dog B and cast Flame Lance at Grey Wolf A. Grey Wolf A alone.';
    await say(g, quote, { ...lance('mon.old'), quote });
    assert.equal(outcomeOf(g)?.records.find(r => r.actor === 'pc' && r.kind === 'attack')?.target, 'mon.old');
});

test('Two peers can both be named in an explicit area attack', async () => {
    const g = await twoSightings(true, false, { skills: 'Flame Lance + Arcane Wave' });
    const quote = 'I hit Grey Wolf A and Grey Wolf B with Arcane Wave.';
    await say(g, quote, { type: 'use_skill', skill: 'mage.arcane_wave', target: 'mon.old', targets: ['mon.old', 'mon.new'], quote });
    // Both targets are authorized. Initiative can still move a wolf out of the spell's band.
    assert.deepEqual(lastUser(g).plan.mapped.field, ['mon.old', 'mon.new']);
    assert.ok(outcomeOf(g)?.records?.some(r => r.actor === 'pc' && r.skill === 'mage.arcane_wave'));
});

test('A combined request for help cannot book an agreement ahead of a target question', async () => {
    const g = await twoSightings(null, true), s = structuredClone(g.state());
    const ask = { type: 'party', act: 'help', who: byName(s, 'Milo').id, quote: 'Milo, help me!' };
    const before = g.calls.length;
    const r = await say(g, 'Milo, help me! I cast Flame Lance at the wolf with the white blaze.', ask, lance('mon.old'));
    assert.equal(r.action, 'panels');
    assert.deepEqual(g.calls.slice(before).filter(c => c.purpose === 'party_decision'), []);
    assert.deepEqual(lastUser(g).events, []);
    assert.deepEqual(g.state(), s);
});

test('A deliberate HUD choice after clarification stays executable without another model decision', async () => {
    const g = await twoSightings();
    assert.equal((await stepAndFire(g, 'mon.old')).action, 'panels');
    const selection = { id: 'my-choice', kind: 'attack', skill: 'mage.flame_lance', target: 'mon.old' };
    const input = { v: 1, id: 'test', revision: 1, origin: { avatar: 'test', file: 'test' }, base_revision: actionPrefix(g.chat),
        encounter: null, mode: 'hud_roleplay', selection, text: 'Flame Lance on Grey Wolf A' };
    g.chat.push({ mes: input.text, is_user: true, extra: { avereth_action_input: input } });
    let calls = 0;
    await prepareGenerationAsync(g.chat, content, { settings: { planner: true }, llm: async () => { calls++; } });
    assert.equal(calls, 0);
    assert.equal(outcomeOf(g)?.records.find(r => r.actor === 'pc' && r.kind === 'attack')?.target, 'mon.old');
});

test('A refused group action or hidden sighting does not disclose an alternative. An unrelated target is still attackable', async () => {
    for (const item of [{ type: 'position' }, { type: 'creature.new', unseen: true }, { type: 'person', here: false }]) {
        const d = { rule: 'group_unclear', item };
        assert.equal(rejectionLevel(d), 'detail');
        assert.deepEqual(hintCardItems({ events: [{ t: 'delta.rejected', d }] }), []);
    }
    const g = await twoSightings();
    inject(g, [{ t: 'entity.created', d: { entity: { ...g.state().entities['mon.old'], id: 'mon.other', species: 'wild dog' } } },
        { t: 'scene.entered', d: { id: 'mon.other', band: 'SHORT' } }]);
    await say(g, 'I cast Flame Lance at the wild dog.', lance('mon.other'));
    assert.equal(outcomeOf(g)?.records.find(r => r.actor === 'pc' && r.kind === 'attack')?.target, 'mon.other');
});

test('P4-R object: a thing the last reply shows here is made on the ground and taken in the same turn; here:false asks', async () => {
    const g = await onTheVerge('By the milestone lay a dented tin lantern, half sunk in the mud.');
    await say(g, '*I pick up the lantern*', take({ new: 'the dented tin lantern' }, 'I pick up the lantern', { kind: 'object', name: 'dented tin lantern', here: true }));
    const made = created(g);
    assert.equal(made.length, 1);
    const o = made[0].d.object;
    assert.deepEqual([o.name, o.holder, o.source.why], ['dented tin lantern', { loc: 'loc.alderwatch.verge' }, 'unlisted']);
    assert.match(lines(g), /^1\. HERE — dented tin lantern \(obj\.[^)]+\) lies where he stands, as the last reply shows\. /);
    assert.notDeepEqual(g.state().objects[o.id].holder, { loc: 'loc.alderwatch.verge' }, 'the take moved it');
    const g2 = await onTheVerge('By the milestone lay a dented tin lantern, half sunk in the mud.');
    const r2 = await say(g2, '*I pick up the lantern*', take({ new: 'the dented tin lantern' }, 'I pick up the lantern', { kind: 'object', name: 'dented tin lantern', here: false }));
    assert.ok(told(r2, g2).includes(NOT_IN_SCENE) && !created(g2).length, told(r2, g2));
});

test('P4-R object: one thing of that name on the ground is that thing; a contract\'s thing is never created (found: its reserved id; not found: nothing)', async () => {
    const g = await onTheVerge('By the milestone lay a sealed parcel and a dented tin lantern.');
    const s = structuredClone(g.state());
    const at = s.scene.at;
    s.objects['obj.lantern'] = { id: 'obj.lantern', name: 'tin lantern', kind: 'item', stack: false, qty: 1, unit: null, holder: { loc: at }, marks: [], for_quests: [] };
    const c = take({ new: 'the lantern' }, 'I pick up the lantern', { kind: 'object', name: 'lantern', here: true });
    assert.deepEqual(unlistedDecision(s, content, c, { recent: g.chat.at(-1).mes }), { command: { ...c, object: 'obj.lantern' } });
    s.anchors = { 'anc.parcel': { id: 'anc.parcel', kind: 'object', spec: { name: 'sealed medicine parcel' }, bound: {} } };
    const p = take({ new: 'the sealed parcel' }, 'I take the parcel', { kind: 'object', name: 'sealed parcel', here: true });
    const none = unlistedDecision(s, content, p, { recent: g.chat.at(-1).mes });
    assert.deepEqual([none.result.status, none.result.reason, none.events], ['refused', 'not found', undefined]);
    s.objects['obj.parcel'] = { id: 'obj.parcel', name: 'sealed medicine parcel', kind: 'item', stack: false, qty: 1, unit: null, holder: { loc: 'loc.elsewhere' }, marks: [], for_quests: [] };
    s.anchors['anc.parcel'].bound = { self: { ref: 'obj.parcel' } };
    assert.equal(unlistedDecision(s, content, p, { recent: g.chat.at(-1).mes }).result.reason, 'not found', 'its reserved thing lies elsewhere');
    s.objects['obj.parcel'].holder = { loc: at };
    assert.deepEqual(unlistedDecision(s, content, p, { recent: g.chat.at(-1).mes }), { command: { ...p, object: 'obj.parcel' } });
});

test('P4-R Dungeon: a known creature is set present only as one he left standing in this room; nothing is created there', async () => {
    const g = await campaign(content);
    hero(g);
    await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The ruined chapel; a stair goes down.' });
    const { slot } = await delve(g, 'First Burial Gallery');
    const s = structuredClone(g.state());
    const root = trueDungeonOf(s, s.scene.at);
    assert.ok(root, 'a true Dungeon');
    const recent = `Shapes moved in the gallery: ${slot?.species || 'skeletons'}, and a giant rat.`;
    // nothing here he knows: no foe is made from the story's words
    const rat = unlistedDecision(s, content, { type: 'use_skill', target: { new: 'giant rat' }, unlisted: { kind: 'creature', name: 'giant rat', here: true } }, { recent });
    assert.deepEqual([rat.result.status, rat.result.reason, rat.events], ['refused', 'dungeon', undefined]);
    assert.ok(slot, 'the engine placed its encounter in the gallery');
    const foe = slot.entities?.[0] || s.scene.present.find((x) => s.entities[x]?.kind === 'creature');
    assert.ok(foe, 'the slot\'s creature');
    // he left it standing here (a test's precondition: the state a flight leaves, K3 living.js witnessedOccupants)
    s.scene.present = s.scene.present.filter((x) => x !== foe);
    s.entities[foe].left = { at: s.scene.at, minute: s.clock.minute, turn: s.turn, leg: false, standing: true };
    const c = { type: 'use_skill', target: foe, unlisted: { kind: 'creature', name: slot.species, here: true } };
    assert.ok(witnessedOccupants(s, root, s.scene.at).includes(foe));
    const back = unlistedDecision(s, content, c, { recent });
    assert.deepEqual(back.events, [{ t: 'scene.entered', d: { id: foe, band: 'MEDIUM' } }]);
    s.entities[foe].left.standing = false; // not left standing here: not here, whatever the story says
    const gone = unlistedDecision(s, content, c, { recent });
    assert.ok(gone.result && !gone.events, JSON.stringify(gone));
});

test('P4-R swipe, edit and reload: the created person is an event of the player turn; a swipe keeps it, an edit planned without unlisted drops it, the fold gives the same state', async () => {
    const { g } = await backAtTheHall('He came back into the Guild hall. A quartermaster was counting crates by the stairs.');
    await say(g, '*I pay the quartermaster 2 gold*', pay({ new: 'the quartermaster' }, 'I pay the quartermaster 2 gold', { kind: 'person', name: 'the quartermaster', here: true }));
    const u = g.chat.findLastIndex((m) => m.is_user);
    const events = structuredClone(lastUser(g).events);
    await g.reply('The quartermaster took the coins with a nod.', { expected: {}, deltas: [] });
    const asked = [];
    const llm = g.llm;
    g.llm = async (req) => { if (req.purpose.startsWith('plan')) asked.push(req); return llm(req); };
    // a swipe of the reply: the record of his message is read again, nothing planned or decided anew
    g.chat.pop();
    await prepareGenerationAsync(g.chat, g.content, { type: 'swipe', settings: { planner: true }, llm: g.llm });
    assert.deepEqual([asked.length, lastUser(g).events], [0, events]);
    assert.equal(Object.values(g.state().entities).filter((e) => e.id.startsWith('npc.quartermaster')).length, 1);
    // reload: the fold of the saved chat gives the same state
    const saved = JSON.parse(JSON.stringify(g.chat));
    assert.deepEqual(foldChat(saved).state, g.state());
    assert.deepEqual(validateState(foldChat(saved).state, content), []);
    // an edit of his message, planned again without unlisted: nothing of the old reading stays
    g.chat[u].mes = '*I nod to the empty stairs*';
    g.plans = [JSON.stringify({ commands: [] })];
    await prepareGenerationAsync(g.chat, g.content, { type: 'normal', settings: { planner: true }, llm: g.llm });
    assert.equal(asked.length, 1, 'planned anew');
    assert.ok(!lastUser(g).events.some((e) => e.t === 'entity.created'));
    assert.ok(!g.state().entities['npc.quartermaster'] && !g.state().scene.present.includes('npc.quartermaster'));
});

test('A third party is the actor of its quoted attack. Only the player can commit a player attack', async () => {
    const g = await twoSightings(true, true);
    const quote = 'Milo strikes Grey Wolf A.';
    const before = structuredClone(g.state());
    await say(g, quote, { ...lance('mon.old'), quote });
    assert.ok(lastUser(g).plan.dropped.some(d => d.rule === 'npc_actor'));
    assert.equal(g.state().encounter, null);
    assert.equal(g.state().entities.pc.sheet.mp, before.entities.pc.sheet.mp);
    const attack = 'I cast Flame Lance at Grey Wolf A.';
    await say(g, attack, { ...lance('mon.old'), quote:attack });
    assert.equal(outcomeOf(g)?.records.find(r => r.actor === 'pc' && r.kind === 'attack')?.target, 'mon.old');
});
