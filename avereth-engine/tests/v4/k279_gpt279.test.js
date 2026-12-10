// .279 correction package after the independent GPT diff review of .279 (GPT-279-01..05). Each confirmed finding with a
// red/green case on fd1772a7 and its protection cases. Fixture: the User22 originals (tests/v4/fixtures).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const DOLE = 'npc.dole', Q = 'quest.clear_mossback_warrens_level_1';
const PARTY = { loot: null, goods: null, claim: null, due: null, priority: null, target: null, agreement: null, quest: null, combat: null, share: null, amount: null, money: null };

/** User22 M17 with his words replaced by `words` and the planner answering `command`; the partner always accepts. */
async function invite(words, command) {
    const copy = chat.slice(0, 18).map((m) => structuredClone(m));
    delete copy[17].extra.avereth;
    copy[17].mes = `*i step back with dole and look at him* ${words}`;
    const calls = [];
    const r = await prepareGenerationAsync(copy, content, { type: 'normal', settings: {}, llm: async ({ purpose, messages }) => {
        calls.push(purpose);
        if (purpose.startsWith('plan')) return JSON.stringify({ commands: [{ seq: 1, type: 'party', who: DOLE, ...PARTY, quote: words, ...command }] });
        const { invitation, who } = JSON.parse(messages.at(-1).content);
        return JSON.stringify({ invitation, who, decision: 'accept' });
    } });
    const s = foldChat(copy, 18).state;
    const member = s.party?.members?.[DOLE];
    const terms = member ? s.party.agreements[member.agreement]?.terms : null;
    const panel = (r.panels || []).join('\n') + JSON.stringify(copy[17].extra?.avereth?.command || '');
    return { calls, member, terms, panel, open: Object.values(s.party?.agreements || {}).filter((a) => a.who === DOLE && a.phase === 'open') };
}

// ------------------------------------------------------------------------------------------------ GPT-279-01
test('GPT-279-01: "Sixty-forty and we team up" planned as invite is no ordinary party: told as a share the engine cannot book, no partner decision, nothing booked', async () => {
    const r = await invite('Sixty-forty and we team up', { act: 'invite' });
    assert.ok(!r.member, 'until fd1772a7: Dole joined on the ordinary equal share');
    assert.ok(!r.calls.includes('party_decision'));
    assert.deepEqual(r.open, []);
    assert.match(r.panel, /PARTY DISCUSSION — \\?"Sixty-forty\\?" is a share the engine cannot book/);
    // planned as offer: the same
    const o = await invite('Sixty-forty and we team up', { act: 'offer', combat: true });
    assert.ok(!o.member && !o.calls.includes('party_decision'));
});

test('GPT-279-01 protection: the ordinary invitation, fifty-fifty, half the payout and a fixed fee stay as they were; his counter of the equal share is his', async () => {
    const plain = await invite('come with me to the Warrens', { act: 'invite' });
    assert.equal(plain.member?.mode, 'follow');
    assert.ok(!plain.terms.half && !plain.terms.gold);
    const fifty = await invite('split fifty-fifty and we can team up', { act: 'invite' });
    assert.equal(fifty.member?.mode, 'follow');
    const half = await invite('half the pay for clearing the Warrens if you fight with me', { act: 'offer', quest: Q, combat: true, share: 'half' });
    assert.equal(half.member?.mode, 'follow');
    assert.equal(half.terms.half, true);
    const fee = await invite('10 gold from the Warrens reward if you fight with me', { act: 'offer', quest: Q, combat: true, amount: 10, money: '10 gold' });
    assert.equal(fee.member?.mode, 'follow');
    assert.equal(fee.terms.gold, 10);
    // his counter to her sixty-forty: his own quote names the equal share; the message's other words do not decide
    // (until fd1772a7 refused too: the whole message was judged, so the rejected "Sixty-forty?" counted as his offer)
    const counter = await invite('Sixty-forty? No. Fifty-fifty and we team up', { act: 'invite', quote: 'Fifty-fifty and we team up' });
    assert.equal(counter.member?.mode, 'follow');
});

// ------------------------------------------------------------------------------------------------ GPT-279-02..04
// One reading of the reply's evidence (knowledge.js): who says which quote, whether a document carries what is learned
// and is really read, and whether the reported statement came before the leaving.
import { applyEvent } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { pcNameSourceCheck, spokeBeforeLeaving, pcNameEvents } from '../../src/knowledge.js';
const MAREN = 'npc.maren';
/** The Guild hall at User22 M54 with a listener who knows no name of Alaric's yet, and documents he holds. */
function hall() {
    const s = structuredClone(foldChat(chat, 54).state);
    s.entities['npc.k279_listener'] = { ...structuredClone(s.entities[MAREN]), id: 'npc.k279_listener', name: 'Tobin', known_name: undefined };
    s.scene.present.push('npc.k279_listener');
    for (const k of Object.keys(s.knowledge?.['npc.k279_listener'] || {})) delete s.knowledge['npc.k279_listener'][k];
    // Maren and Dole know his name (they heard and read it in the story; the .277 record keeps no name fact)
    for (const who of [MAREN, 'npc.dole']) for (const e of pcNameEvents(s, who, 'given', 'told:pc', { turn: s.turn, minute: s.clock.minute })) applyEvent(s, e);
    applyEvent(s, { t: 'object.created', d: { object: { id: 'obj.k279_manual', name: 'Flame Lance manual', kind: 'document', stack: false, qty: 1, unit: null, holder: { entity: 'pc' }, source: { turn: s.turn, how: 'found' } } } });
    applyEvent(s, { t: 'object.created', d: { object: { id: 'obj.k279_letter', name: 'letter addressed to Alaric', kind: 'document', stack: false, qty: 1, unit: null, holder: { entity: 'pc' }, source: { turn: s.turn, how: 'found' } } } });
    return s;
}
const L = 'npc.k279_listener';
const check = (s, from, prose) => pcNameSourceCheck(s, L, 'given', { from, prose, present: s.scene.present });

test('GPT-279-02: a document gives his name only when it carries it and the reply shows it read; "did not read" reads nothing', () => {
    const s = hall();
    assert.ok(check(s, 'obj.k279_manual', 'Tobin read the Flame Lance manual.').why, 'until fd1772a7: read:obj.k279_manual');
    assert.ok(check(s, 'obj.k279_manual', 'Tobin did not read the Flame Lance manual.').why);
    assert.ok(check(s, 'obj.guild_plate', 'Tobin did not read the Guild plate.').why, 'a denied reading');
    // protection: the Guild plate (registered to him) and a letter that bears his name, read
    assert.equal(check(s, 'obj.guild_plate', 'Tobin read the Guild plate.').source, 'read:obj.guild_plate');
    assert.equal(check(s, 'obj.k279_letter', 'Tobin read the letter addressed to Alaric.').source, 'read:obj.k279_letter');
});

test('GPT-279-02: the general learn path takes a document only for what it carries, really read', () => {
    const s = hall();
    const learn = (o, p, from, prose) => applyWorld(structuredClone(s), content, { scene: s.scene.at, expected: {}, deltas: [{ seq: 1, type: 'learn', who: L, s: 'pc', p, o, how: 'witnessed', from }] }, { msg: 99, prose });
    const manual = learn('mage', 'class', 'Flame Lance manual', 'Tobin read the Flame Lance manual.');
    assert.ok(manual.rejected.some((r) => r.rule === 'knowledge_source'), 'until fd1772a7: booked read:obj.k279_manual');
    const denied = learn('Novice', 'rank', 'Guild plate', 'Tobin did not read the Guild plate.');
    assert.ok(denied.rejected.some((r) => r.rule === 'knowledge_source'));
    const plate = learn('Novice', 'rank', 'Guild plate', 'Tobin read the Guild plate.');
    assert.ok(!plate.rejected.length, JSON.stringify(plate.rejected));
});

test('GPT-279-03: a name after a quote is its speaker only as its tag; "Maren whispered, "Alaric." Dole looked startled." is Maren\'s', () => {
    const s = hall();
    for (const after of ['Dole looked startled.', 'Dole said nothing.']) {
        const prose = `Maren whispered, "Alaric." ${after}`;
        assert.ok(check(s, 'npc.dole', prose).why, `until fd1772a7: told:npc.dole (${after})`);
        assert.equal(check(s, MAREN, prose).source, `told:${MAREN}`);
    }
    // protection: tags after the quote and the speaker going on
    assert.equal(check(s, 'npc.dole', '"Alaric," Dole said.').source, 'told:npc.dole');
    assert.equal(check(s, 'npc.dole', '"That is Alaric!" Dole whispered.').source, 'told:npc.dole');
    assert.equal(check(s, 'npc.dole', 'Dole grinned. "Alaric, they call him."').source, 'told:npc.dole');
    assert.ok(check(s, 'npc.dole', 'Dole looked at Maren. "Alaric."').why, 'two people before it: no speaker');
});

test('GPT-279-04: the reported statement itself must come before the leaving; another remark before it is no licence', () => {
    const s = hall();
    const prose = '"Good evening," Dole said. Dole walked out.\n\n"I will join tomorrow," Dole said.';
    assert.equal(spokeBeforeLeaving(s, 'npc.dole', prose, s.scene.present, 'Dole will join Alaric tomorrow'), false, 'until fd1772a7: true');
    assert.equal(spokeBeforeLeaving(s, 'npc.dole', '"I will join tomorrow," Dole said. Dole walked out.', s.scene.present, 'Dole will join Alaric tomorrow'), true);
    assert.equal(spokeBeforeLeaving(s, 'npc.dole', '"Good evening," Dole said. Dole walked out.', s.scene.present, 'Dole will join Alaric tomorrow'), false, 'never said');
});

// ------------------------------------------------------------------------------------------------ GPT-279-05
import { campaign, say, walk } from './patch8_lib.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs'; // ADAPTED MOCK (Arch-P3/4): GPT-279-05 (1)
const ASH = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`';
const DUSK = 'realm.duskreach', AHALL = 'loc.ashbridge.guild_hall', BG = 'loc.blackgate';
// Mechanikrunde T5 (ENT-424): the stop on the way lies in the open area he set out in (the town's Umland), no longer on
// the realm's road; the realm stays the stop only where no area is around the way
const DUSK_LAND = 'loc.ashbridge.umland';
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const whereIs = (g, id) => g.state().entities[id]?.at ?? (g.state().scene.present.includes(id) ? g.state().scene.at : null);
const newNpcs = (r) => r.record.events.filter((e) => e.t === 'entity.created' && e.d.entity.kind === 'npc').map((e) => e.d.entity.id);
async function toBlackgate(kind) {
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    await withForce({ open: true, kind }, () => say(g, '*I set out for Blackgate*', { type: 'go', to: BG, quote: 'I set out for Blackgate' }));
    return g;
}
const CLERK = { type: 'person.new', ref: 'young clerk', name: null, role: 'junior clerk', desc: ['young clerk with ink-stained fingers'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
const RIDER = { type: 'person.new', ref: 'rider', name: null, role: 'rider', desc: ['armed rider'], present: true, relevant: true, threat: true, at: null, band: 'SHORT' };
const GUARD = { type: 'person.new', ref: 'road guard', name: null, role: 'road guard', desc: ['road guard in a dented helm'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
const ARRIVE = { type: 'arrive', at: BG, with: null, forced_by: null };

test('GPT-279-05 (1): a new clerk who speaks at the hall before he sets out stays there, though PULSE halts him on the road; the riders who bar his way are on the road', async () => {
    const g = await toBlackgate('danger');
    // .280 (Fable F5): the clerk's place is the report's (extractor rule 44), not read from the reply's words
    const original = { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, ...CLERK, at: AHALL }, { seq: 2, ...RIDER }] };
    // ADAPTED MOCK (Arch-P3/4): the old answer put the newcomer at the hall by its own place on a GO reply (rule 44, present
    // with at); the adapter can only read present as here (with him now: on the road). In the line contract a person the
    // reply leaves behind is here false with away {where}: the adapted answer is the original's lines with the clerk so
    // (and without his band, a position is only of one present). The original answer stays above.
    // Arch-P3/4 (§13.7.2, §13.5): person.new present+at on the GO reply → person here:false, away {where: the hall}
    const adapted = toJsonLines(original).split('\n').map((l) => JSON.parse(l))
        .filter((x) => !(x.type === 'position' && x.who === CLERK.ref))
        .map((x) => JSON.stringify(x.type === 'person' && x.ref === CLERK.ref ? { ...x, here: false, away: { where: AHALL } } : x)).join('\n');
    const r = await g.reply('At the counter a young clerk with ink-stained fingers asks him to carry a letter. Then Alaric sets out. On the road two armed riders bar his way.', adapted);
    const [clerk, rider] = newNpcs(r);
    assert.equal(whereIs(g, clerk), AHALL, 'until fd1772a7: on the road (the halt took any newcomer as its own)');
    assert.equal(whereIs(g, rider), DUSK_LAND);
    assert.equal(g.state().scene.at, DUSK_LAND);
});

test('GPT-279-05 (2): "Alaric reaches Blackgate. A road guard greets him at the gate." is met at Blackgate in either order of the report', async () => {
    const prose = 'Fresh tracks cross the road; he walks on. Alaric reaches Blackgate. A road guard in a dented helm greets him at the gate.';
    // .280 (Fable F5): reported at Blackgate (extractor rule 44) in either order; with no place, after the arrival
    for (const deltas of [[{ seq: 1, ...GUARD, at: BG }, { seq: 2, ...ARRIVE }], [{ seq: 1, ...ARRIVE }, { seq: 2, ...GUARD, at: BG }], [{ seq: 1, ...ARRIVE }, { seq: 2, ...GUARD }]]) {
        const g = await toBlackgate('trace');
        const r = await g.reply(prose, { expected: { 1: { arrived: true, at: BG, with: null } }, deltas });
        assert.equal(g.state().scene.at, BG);
        assert.equal(whereIs(g, newNpcs(r)[0]), BG, `until fd1772a7 the guard reported first was put on the road (${deltas[0].type})`);
    }
});
