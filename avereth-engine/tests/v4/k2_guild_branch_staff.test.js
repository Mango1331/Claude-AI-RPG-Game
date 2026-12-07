// K2. Who staffs a Guild branch is the world's, not a word of a sentence. Original: K1-24049 M23/M24 – Alaric walks into
// the "Adventurers' Guild hall in Brenholt" (a place told of before, no branch yet); the reply shows "a woman behind a
// counter … sorting contract slips", the report introduces her as the clerk (role clerk, present) and gives a
// guild.branch whose evidence names her by that look. Until K1 the branch needed the word clerk/registrar/receptionist in
// the evidence, or a whole sentence with that word that also passed the narrated-event check: the first visit was refused,
// "The clerk watched the count without pretense that she wasn't" read as negated, a line of dialogue as spoken, and the
// branch came only from "older ones above in a clerk's cramped hand" four inputs later – meanwhile registration, the fee
// and a contract were refused as "not at a Guild hall".
// K2: the staff are the present people of the Guild desk (structured role), shown by the reply like any person here
// (narratedPresence on the clause that names them by a name, role or look of theirs, not on a whole sentence and not
// only by a job title); a guild.branch whose evidence names no staff waits for the reply's people. Nothing else is
// granted: no registration, fee or contract follows from a branch.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { content, playTurn, archivedReport, EXTRACT } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
import { persistView } from '../../src/v4/persist_view.js';
import { hallOf, membership, otherGuildPlace } from '../../src/v4/domain.js';
import { namingClauses, narratedPresence } from '../../src/v4/narration_evidence.js';

const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/k1_24049_branch_originals.json.gz', import.meta.url))));
const base = F.chat.slice(0, 23);
const HALL = 'loc.brenholt.adventurers_guild_hall_in_brenholt';
const CLERK = 'npc.guild_clerk_brenholt';
const state = (chat) => foldChat(chat).state;
const events = (t) => rec(t.chat[t.x]).events;
const branchRefused = (t) => events(t).some((e) => e.t === 'delta.rejected' && e.d.rule === 'guild_branch');
const outcome = (t) => rec(t.chat[t.u]).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
const answer = (edit) => { const a = archivedReport(F.chat[24]); edit?.(a); return [EXTRACT(a)]; };

test('K1-24049 M24 original: the clerk the report introduces behind the counter makes the Brenholt premises a branch', async () => {
    assert.equal(hallOf(state(base), HALL), null);
    const t = await playTurn(base, F.chat[23], F.chat[24]);
    const s = state(t.chat);
    assert.equal(s.scene.at, HALL);
    assert.ok(s.scene.present.includes(CLERK));
    assert.equal(hallOf(s, HALL), HALL);
    assert.equal(branchRefused(t), false, 'the guild.branch of the report stands once its premises is a branch');
    assert.equal(membership(s), null, 'a branch registers nobody');
    const reloaded = foldChat(JSON.parse(JSON.stringify(persistView(t.chat))));
    assert.deepEqual(reloaded.errors, []);
    assert.deepEqual(reloaded.state, s);
    // M25/M26 original: "I'd like to register — but let me see what coin I'm carrying first." – no longer refused as
    // "not at a Guild hall"; the fee is asked, not taken (no payment of his own, nothing registered)
    const n = await playTurn(t.chat, F.chat[25], F.chat[26]);
    const after = state(n.chat);
    assert.doesNotMatch(outcome(n).actions.join('\n'), /only at a Guild hall/);
    assert.equal(membership(after), null);
    assert.equal(after.entities.pc.sheet.coin_cp, s.entities.pc.sheet.coin_cp);
});

test('K2 protection: no Guild desk person here, a remote premises, another guild, an unmanned desk – no branch', async () => {
    // the same reply without the clerk: nobody staffs the premises, its guild.branch stays refused
    const none = await playTurn(base, F.chat[23], F.chat[24], { extract: answer((a) => {
        a.deltas = a.deltas.filter((d) => d.type !== 'person.new' && d.type !== 'offer');
    }) });
    assert.equal(hallOf(state(none.chat), HALL), null);
    assert.ok(branchRefused(none));
    // a person of another role present is no Guild desk
    const porter = await playTurn(base, F.chat[23], F.chat[24], { extract: answer((a) => {
        a.deltas = a.deltas.filter((d) => d.type !== 'offer').map((d) => d.type === 'person.new' ? { ...d, role: 'porter' } : d);
    }) });
    assert.equal(hallOf(state(porter.chat), HALL), null);
    assert.ok(branchRefused(porter));
    // a desk the reply tells unmanned
    const prose = `${F.chat[24].mes}\n\nThere was no clerk at the counter after all; the woman was only waiting there.`;
    const unmanned = await playTurn(base, F.chat[23], { ...F.chat[24], mes: prose, swipes: [prose] }, { extract: answer() });
    assert.equal(hallOf(state(unmanned.chat), HALL), null);
    // a guild.branch for premises elsewhere, its evidence naming no staff, is refused as before (no people of it here)
    const remote = await playTurn(base, F.chat[23], F.chat[24], { extract: answer((a) => {
        a.deltas = a.deltas.filter((d) => !['arrive', 'person.new', 'offer'].includes(d.type));
        a.expected = { 1: { arrived: false } };
    }) });
    assert.equal(hallOf(state(remote.chat), HALL), null);
    assert.ok(branchRefused(remote));
});

test('K2 another guild by its name: a possessive before "guild" names its owner, except the Adventurers and the town', () => {
    const places = (name) => ({ places: {
        'loc.brenholt': { id: 'loc.brenholt', name: 'Brenholt', kind: 'settlement' },
        p: { id: 'p', name, kind: 'site', parent: 'loc.brenholt' } } });
    for (const name of ["the fullers' guild hall", "Fuller's Guild hall", 'Weavers’ Guild house', "the dyers' guild office"]) assert.equal(otherGuildPlace(places(name), 'p'), true, name);
    for (const name of ["Adventurers' Guild hall in Brenholt", "Brenholt's Guild hall", 'Guild hall', 'the Guild office', "Adventurer's Guild branch", 'Brenholt Guild hall']) assert.equal(otherGuildPlace(places(name), 'p'), false, name);
    assert.equal(content.rules.guild != null, true);
});

// Run19 M75 original (.286): his step goes to Asterhall's hall, the story writes him into a "Marrowbridge Guild hall" with a
// woman at the desk. That hall stands as a place of the story only. Until K1 this held only because the reply did not call
// her "clerk": with that word the same reply made Marrowbridge a branch. K2: a hall put in place of the one he set out for,
// in another settlement, is no branch, whatever the reply calls its people; nothing is paid there.
test('K2 Run19 M75: a hall the story substitutes for the one he set out for is no branch, called clerk or not', async () => {
    const { fold } = await import('../../src/state.js');
    const { applyWorld } = await import('../../src/v4/world.js');
    const f = JSON.parse(fs.readFileSync(new URL('./fixtures/run19.json', import.meta.url)));
    const x = f.cases[75], before = () => fold(f.records.filter((r) => r.i < x.i + 1).flatMap((r) => r.events));
    for (const prose of [x.prose, x.prose.replace('a broad woman with burn-scarred forearms', 'a broad clerk with burn-scarred forearms')]) {
        const r = applyWorld(before(), content, x.answer, { msg: x.i + 1, prose });
        assert.equal(r.state.places[r.state.scene.at].name, 'Marrowbridge Guild hall');
        assert.equal(hallOf(r.state, r.state.scene.at), null);
        assert.equal(r.events.some((e) => e.t === 'coin.changed' && e.d.delta === 90), false);
    }
});

test('K2 the staff shown by the clause that names them: look or role, not hearsay, a future, a denial or a memory', () => {
    const shown = (prose, labels) => namingClauses(prose, labels).some((c) => narratedPresence(prose, c, labels).ok);
    const brenholt = ['clerk', 'woman behind the counter at the guild ha', 'sorting contract slips'];
    assert.equal(shown('It opened into a front room where a woman behind a counter was sorting contract slips into a wooden rack, most of its slots empty.', brenholt), true);
    assert.equal(shown("The clerk watched the count without pretense that she wasn't.", ['clerk']), true);
    assert.equal(shown('The well sat there as promised, and past it a front desk where a broad-shouldered clerk with spectacles was sorting slips.', ['clerk']), true);
    for (const prose of ['A sign outside reads Guild hall. The villager said, "A Guild clerk works behind the counter."',
        'A Guild clerk will staff the counter tomorrow.', 'No clerk worked at the Guild counter.',
        'He remembered a clerk sorting contract slips there years ago.', 'The clerk.'])
        assert.equal(shown(prose, ['clerk', 'guild clerk', 'sorting contract slips']), false, prose);
});
