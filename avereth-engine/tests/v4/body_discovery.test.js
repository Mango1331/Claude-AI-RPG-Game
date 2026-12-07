import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { PLAN, EXTRACT, content, playTurn } from '../helpers/movement_chain.js';
import { foldChat } from '../../src/host.js';
import { attackTargetHere } from '../../src/v4/scene_handles.js';
import { defeatTally } from '../../src/v4/guild.js';
import { combatTruth } from '../../src/v4/combat_truth.js';
import { peopleModel } from '../../src/ui/model/people.js';

// A real archived, already running campaign. The reports below are controlled alternatives.
const raw = gunzipSync(readFileSync(new URL('./fixtures/user24_originals.json.gz', import.meta.url)));
const prefix = JSON.parse(raw).chat.slice(1, 62);
const far = 'loc.alderwatch.guild_hall';
const courierQuote = 'A dead courier lay under the arch';
const stagQuote = 'A stag carcass lay in the reeds';
const courier = {
    type: 'person.new', ref: 'npc.courier', name: 'Fenn', role: 'courier', desc: ['a courier in a grey coat'],
    present: true, relevant: true, threat: false, found_dead: courierQuote,
};
const stag = {
    type: 'creature.new', ref: 'fen_stag', species: 'fen stag', anchor: 'deer', desc: ['forked antlers'],
    count: 1, present: true, population: 'independent', life_stage: 'adult', found_dead: stagQuote,
};
async function observe(chat, prose, deltas) {
    const numbered = deltas.map((d, index) => ({ ...d, seq: index + 1 }));
    const receipt = EXTRACT({ scene: null, expected: {}, deltas: numbered });
    const turn = await playTurn(chat, '*I look around*', prose, {
        plan: [PLAN([])], extract: [receipt, { ...receipt, purpose:'extract_repair' }],
    });
    const record = turn.chat[turn.x].extra.avereth;
    assert.equal(record.extraction.status, 'applied', JSON.stringify(record));
    const folded = foldChat(turn.chat);
    assert.deepEqual(folded.errors, []);
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(turn.chat))).state, folded.state);
    return { ...turn, record, state: folded.state };
}
const discoveries = state => Object.values(state.entities).filter(e => e.source?.found_dead);
const cardFor = (state, entity) => peopleModel(state, content).find(card => card.id === entity.id);

test('found NPC and creature are countable local remains, without a witness, interaction, combat or player kill credit', async () => {
    const turn = await observe(prefix, `${courierQuote}. ${stagQuote}.`, [courier, stag,
        { type: 'fact', s: stag.ref, p: 'status', o: 'dead' },
        { type: 'offer', seller: courier.ref, lines: [{ what: 'bandage', kind: 'goods', qty: 1, price_cp: 2 }] },
    ]);
    const remains = discoveries(turn.state);
    assert.equal(remains.length, 2, JSON.stringify(turn.record.rejected));
    for (const entity of remains) {
        assert.equal(entity.status, 'dead');
        assert.equal(entity.at, turn.state.scene.at);
        assert.ok(!turn.state.scene.present.includes(entity.id));
        assert.equal(attackTargetHere(turn.state, entity.id), false);
        assert.ok(!turn.state.social.since[entity.id]);
        const card = cardFor(turn.state, entity);
        assert.ok(card?.dead);
        assert.ok(Object.values(card.actions).every(enabled => !enabled));
        assert.ok(!turn.record.events.some(e => e.t === 'knowledge.gained' && e.d.who === entity.id));
    }
    assert.ok(!turn.state.encounter);
    assert.ok(!turn.record.events.some(event => event.t === 'offer.created'));
    assert.ok(turn.record.rejected.some(refusal => refusal.type === 'offer' && refusal.rule === 'offer'), JSON.stringify(turn.record.rejected));
    assert.ok(!turn.record.events.some(e => ['entity.status','combat.pending','encounter.started','xp.gained','xp.awarded','object.created','dungeon.slot','dungeon.cleared','quest.latched'].includes(e.t)));
    assert.ok(combatTruth(turn.state, content)('Alaric killed one fen stag'));
    const hunt = { objectives: [{ verb: 'DEFEAT', qty: 1, what: 'fen stag' }] };
    assert.equal(defeatTally(turn.state, content, hunt)[0].killed, 0);
    assert.equal(discoveries(foldChat(turn.chat.slice(0, turn.u)).state).length, 0);
});

test('living individuals cannot become a discovery, nor can a discovery be revived or counted twice', async () => {
    const living = { ...courier, found_dead: null };
    const localized = 'Fenn lay dead on the stones';
    const namedBody = await observe(prefix, localized, [{ ...courier, found_dead: localized }]);
    assert.equal(discoveries(namedBody.state).length, 1);
    const before = await observe(prefix, 'Fenn the courier walks over.', [living]);
    const witness = Object.values(before.state.entities).find(e => e.name === 'Fenn');
    assert.equal(witness.status, 'alive');
    const attempted = await observe(before.chat, `${courierQuote}.`, [{ ...courier, ref: witness.id }]);
    assert.equal(attempted.state.entities[witness.id].status, 'alive');
    assert.equal(discoveries(attempted.state).length, 0);
    assert.ok(attempted.record.rejected.some(r => r.rule === 'body_discovery'));
    const found = await observe(prefix, `${courierQuote}.`, [courier]);
    const body = discoveries(found.state)[0];
    const revisited = await observe(found.chat, `${courierQuote}.`, [{ ...courier, ref: body.id }]);
    assert.deepEqual(discoveries(revisited.state).map(e => e.id), [body.id]);
    const stillDead = await observe(revisited.chat, 'Fenn stands up again.', [living,
        { type:'fact', s:body.id, p:'status', o:'alive' }, { type:'enter', who:body.id, evidence:'Fenn stands up again' },
    ]);
    assert.ok(cardFor(stillDead.state,body).dead);
    assert.equal(attackTargetHere(stillDead.state, body.id), false);
});

test('an injury, unconsciousness, uncertain evidence or a remote report cannot establish a local death', async () => {
    for (const [words, receipt] of [
        ['The courier lay unconscious on the stones', 'The courier lay unconscious on the stones'],
        ['The courier stood among dead leaves', 'The courier stood among dead leaves'],
        ['The courier lifted a dead jackal', 'The courier lifted a dead jackal'],
        ['The injured courier tightened her bandage', 'The injured courier tightened her bandage'],
        ['The courier was not dead', 'The courier was not dead'],
        ['The courier was dead tired after running', 'The courier was dead'],
        ['“A dead courier lay under the arch,” the innkeeper said.', courierQuote],
        ['The courier worked in the yard.', courierQuote],
    ]) {
        const turn = await observe(prefix, words, [{ ...courier, found_dead: receipt }]);
        assert.equal(discoveries(turn.state).length, 0, words);
    }
    const remote = await observe(prefix, `${courierQuote}.`, [{ ...courier, at: far, present: false }]);
    assert.equal(discoveries(remote.state).length, 0);
    const concealed = await observe(prefix, `${courierQuote}.`, [{ ...courier, unseen: true }]);
    assert.equal(discoveries(concealed.state).length, 0);
    const ordinary = await observe(prefix, 'An injured courier asks for a clean bandage.', [{ ...courier, found_dead: null, desc: ['injured arm'] }]);
    assert.ok(cardFor(ordinary.state, Object.values(ordinary.state.entities).find(e => e.name === 'Fenn')).actions.talk);
});

test('legacy death descriptions require positive narration about the introduced individual', async () => {
    const introduction = { ...courier, found_dead: null, desc: ['a courier in a grey coat', 'lifeless beside the pier, a raw dark wound at the temple'] };
    const fact = { type: 'fact', s: introduction.ref, p: 'dead', o: 'her lifeless remains were discovered on the steps' };
    const accepted = await observe(prefix, 'A dead courier lay under the arch.', [introduction, fact]);
    assert.equal(discoveries(accepted.state).length, 1);
    for (const prose of [
        'A living courier stood among dead leaves.', 'The courier carried a dead jackal to the pier.',
        'The courier was not dead.', '“I found a dead courier,” a stranger said.',
        'The wounded courier slept on the steps. A stag carcass floated past.',
        'It was the courier. A raw dark wound showed at his temple. The wounded man held the hound against him — a body held to his chest by one hand.',
    ]) {
        const refused = await observe(prefix, prose, [introduction, fact]);
        assert.equal(discoveries(refused.state).length, 0, prose);
        assert.ok(!Object.values(refused.state.entities).some(e => e.name === 'Fenn'), prose);
        assert.ok(refused.record.rejected.some(r => r.rule === 'body_discovery'));
    }
});

test('a previously living animal keeps its HP, and a repeated found creature creates neither a second body nor a kill', async () => {
    const walking = await observe(prefix, 'A fen stag stood by the reeds.', [{ ...stag, found_dead: null }]);
    const alive = Object.values(walking.state.entities).find(e => e.species === stag.species);
    assert.equal(alive.status, 'alive');
    const blamed = await observe(walking.chat, `${stagQuote}.`, [{ ...stag, ref: alive.id }, { type: 'fact', s: alive.id, p: 'condition', o: 'dead' }]);
    assert.equal(blamed.state.entities[alive.id].status, 'alive');
    assert.deepEqual(blamed.state.entities[alive.id].profile, alive.profile);
    assert.equal(discoveries(blamed.state).length, 0);
    const found = await observe(prefix, `${stagQuote}.`, [stag]);
    const seenAgain = await observe(found.chat, `${stagQuote}.`, [stag]);
    assert.deepEqual(discoveries(seenAgain.state).map(e => e.id), discoveries(found.state).map(e => e.id));
    assert.ok(!seenAgain.record.events.some(e => e.t === 'entity.created' || e.t === 'entity.status'));
});

// Free noncombat condition facts describe the individual's condition. They do not
// write a combatant's HP/defeated ledger. The missing unconscious contact gate is
// deliberately measured in the separate study probe, rather than frozen as an API.
test('a genuinely unconscious newcomer retains its distinct condition and cannot be booked as a discovery', async () => {
    const introduction = { ...courier, found_dead: null, desc: ['unconscious at the foot of the stairs'] };
    const condition = { type: 'fact', s: introduction.ref, p: 'status', o: 'unconscious' };
    const observation = await observe(prefix, 'The courier lay unconscious at the foot of the stairs.', [introduction, condition]);
    const individual = Object.values(observation.state.entities).find(entity => entity.name === 'Fenn');
    assert.equal(individual.status, 'alive');
    assert.ok(Object.values(observation.state.facts).some(fact => fact.s === individual.id && fact.o === 'unconscious'));
    assert.equal(cardFor(observation.state, individual).dead, false);
    assert.equal(discoveries(observation.state).length, 0);
});
