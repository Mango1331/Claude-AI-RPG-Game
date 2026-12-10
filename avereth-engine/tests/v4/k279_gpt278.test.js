// .279 K6 – the GPT diff review of .278 (GPT-278-01, -02) and K7 (the watch check and `unseen` keep to their window).
// GPT-278-01: a halt on a journey he already walks (he stands on the realm road, roadWindow === startAt) refused no
// arrival: the halt now belongs to the step PULSE interrupted (go.halt). Several steps: the later ones and every arrival
// beyond are refused, a place an earlier step reached before it stands; a move the story forces on him stands.
// GPT-278-02: a newcomer of the reply without a place of its own was evidence of the passing event by itself: a clerk he
// meets at the hall before he sets out was moved onto the road. Now the reply's own order says where: told before the
// reply has him on the way, at the start; on the way, there; told after his arrival or at his target, there.
// Red on .278 (d3887115) where marked; the rest protects .278's behaviour.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, outcomeOf } from './patch8_lib.js';

const content = await loadProductContent();
const ASH = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`';
const DUSK = 'realm.duskreach', AHALL = 'loc.ashbridge.guild_hall', WARRENS = 'loc.mossback_warrens', BG = 'loc.blackgate';
// Mechanikrunde T5 (ENT-424): the stop on the way lies in the open area he set out in (the town's Umland), no longer on
// the realm's road; the realm stays the stop only where no area is around the way
const DUSK_LAND = 'loc.ashbridge.umland';
const OPEN = (kind, more = {}) => ({ open: true, kind, ...more });
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const rules = (r) => r.record.events.filter((e) => e.t === 'delta.rejected').map((e) => e.d.rule);
const ARRIVE = (at) => ({ type: 'arrive', at, with: null, forced_by: null });
const whereIs = (g, id) => g.state().entities[id]?.at ?? (g.state().scene.present.includes(id) ? g.state().scene.at : null);
const newNpc = (r) => r.record.events.filter((e) => e.t === 'entity.created' && e.d.entity.kind === 'npc').map((e) => e.d.entity.id);

/** On the Duskreach road towards Blackgate (a trace on the way, no arrival reported). */
async function onTheRoad() {
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    await withForce(OPEN('trace'), () => say(g, '*I set out for Blackgate*', { type: 'go', to: BG, quote: 'I set out for Blackgate' }));
    await g.reply('Fresh boar tracks cross the road; he walks on into the afternoon.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 120 }] });
    assert.equal(g.state().scene.at, DUSK_LAND);
    return g;
}

// ------------------------------------------------------------------------------------------------ GPT-278-01
test('GPT-278-01: already on the road, his journey goes on, PULSE halts it, the reply has him arrive anyway: refused, he stays on the road where it met him', async () => {
    const g = await onTheRoad();
    await withForce(OPEN('danger'), () => say(g, '*I continue my journey*', { type: 'journey.continue', quote: 'I continue my journey' }));
    const o = outcomeOf(g);
    assert.deepEqual([o.auth.pulse.halt, o.auth.gos[0].halt], [true, 'road']);
    const r = await g.reply('Two riders block the road ahead; he slips past them and walks into Blackgate by dusk.', { expected: { 1: { arrived: true, at: BG, with: null } }, deltas: [{ seq: 1, ...ARRIVE(BG) }] });
    assert.equal(g.state().scene.at, DUSK_LAND, 'until .278: he arrived at Blackgate past the halt');
    // Arch-P3/4 (§13.4.1, §13.7.2, §13.7.3): road_halt refusal of the reply's arrive + its correction → the arrive is no line any
    // more; the PULSE halt decided at authorization alone keeps him on the road (no arrival booked beyond it)
    assert.ok(!r.record.events.some((e) => e.t === 'scene.moved' && e.d.at === BG));
    assert.equal(r.record.events.find((e) => e.t === 'pulse.outcome')?.d.stop, DUSK_LAND, 'the stop is where he stood');
});

test('GPT-278-01: the halt is the interrupted step\'s: several steps, the later one refused and no arrival beyond; a forced move stands', async () => {
    const g = await onTheRoad();
    await withForce(OPEN('danger'), () => say(g, '*I continue to Blackgate and then go to its Guild hall*', { type: 'journey.continue', quote: 'I continue to Blackgate' }, { type: 'go', to: 'loc.blackgate.guild_hall', quote: 'go to its Guild hall' }));
    const o = outcomeOf(g);
    assert.deepEqual(o.resolutions.map((x) => x.reason || x.status), ['authorized', 'road halted']);
    const r = await g.reply('Riders bar the road; he gets past and walks into the Blackgate Guild hall.', { expected: { 1: { arrived: true, at: BG, with: null } }, deltas: [{ seq: 1, ...ARRIVE(BG) }, { seq: 2, ...ARRIVE('loc.blackgate.guild_hall') }] });
    assert.equal(g.state().scene.at, DUSK_LAND);
    // Arch-P3/4 (§13.4.1, §13.7.2): road_halt refusals of the arrives → no arrive lines; nothing beyond the halt is booked
    assert.ok(!r.record.events.some((e) => e.t === 'scene.moved' && [BG, 'loc.blackgate.guild_hall'].includes(e.d.at)));
    // a move the story forces on him (the riders drive him off the road) is no arrival of his own
    const f = await onTheRoad();
    await withForce(OPEN('danger'), () => say(f, '*I continue my journey*', { type: 'journey.continue', quote: 'I continue my journey' }));
    // .282 K8 (GPT-281-E2-02): a move the story forces on him is one by its evidence (the reply's own words of it)
    // Arch-P3/4 (§13.4.3, §13.8): a forced move that stood by its evidence → forced_by relocation is removed: a change to another
    // settlement without a step of his own is never booked; he stays on the road where the PULSE halt met him
    const rf = await f.reply('The riders march him at spearpoint down the road and into Blackgate\'s lock-up yard.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: BG, with: null, forced_by: "The riders march him at spearpoint down the road and into Blackgate's lock-up yard" }] });
    assert.equal(f.state().scene.at, DUSK_LAND);
    assert.ok(!rf.record.events.some((e) => e.t === 'scene.moved' && e.d.at === BG));
    // an unproven claim of force is no way past the halt (until .281 any forced_by text let the arrival through)
    const u = await onTheRoad();
    await withForce(OPEN('danger'), () => say(u, '*I continue my journey*', { type: 'journey.continue', quote: 'I continue my journey' }));
    const rg = await u.reply('He walks on to Blackgate.', { expected: { 1: { arrived: true, at: BG, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: BG, with: null, forced_by: 'the riders drive him at spearpoint into Blackgate' }] });
    assert.equal(u.state().scene.at, DUSK_LAND, 'until .281: an unproven forced_by passed the halt'); // Arch-P3/4 (§13.4.1): road_halt refusal → he stays on the road
});

test('GPT-278-01: a place an earlier step of the message reached before the halted one stands; nothing beyond the halt', async () => {
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    await withForce(OPEN('danger'), () => say(g, '*I step out to the verge and then set out for Blackgate*', { type: 'go', to: 'loc.ashbridge.verge', quote: 'I step out to the verge' }, { type: 'go', to: BG, quote: 'set out for Blackgate' }));
    const o = outcomeOf(g);
    assert.deepEqual(o.auth.gos.map((x) => [x.to, x.halt || null]), [['loc.ashbridge.verge', null], [BG, 'road']], 'the halt is the second step\'s');
    const r = await g.reply('He steps out onto the verge; on the road beyond, riders bar the way, and yet he reaches Blackgate.', { expected: { 1: { arrived: true, at: 'loc.ashbridge.verge', with: null }, 2: { arrived: true, at: BG, with: null } }, deltas: [{ seq: 1, ...ARRIVE('loc.ashbridge.verge') }, { seq: 2, ...ARRIVE(BG) }] });
    assert.ok(r.record.events.some((e) => e.t === 'scene.moved' && e.d.at === 'loc.ashbridge.verge'), 'the verge, reached before the halt, stands');
    assert.notEqual(g.state().scene.at, BG);
    // Arch-P3/4 (§13.4.1, §13.7.2): road_halt refusal of the arrive → no arrive line; the PULSE halt leaves him on the road
    assert.equal(g.state().scene.at, DUSK_LAND);
    assert.equal(r.record.events.find((e) => e.t === 'pulse.outcome')?.d.stop, DUSK_LAND);
});

test('GPT-278-01 (User20 M49 played today): a halt on the leg out of a Dungeon to the Guild hall refuses the reply\'s arrival at the hall (until .278 booked: the leg began inside the Dungeon)', async () => {
    const U20 = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/user20_270.json.gz', import.meta.url))));
    const chat = structuredClone(U20.chat.slice(0, 51));
    delete chat[49].extra.avereth; delete chat[50].extra.avereth;
    const queue = (answers) => { const q = structuredClone(answers); return async ({ purpose }) => { const next = q.shift(); assert.equal(next?.purpose, purpose); return next.content; }; };
    await withForce(OPEN('danger'), () => prepareGenerationAsync(chat, content, { type: 'normal', llm: queue(U20.answers['49']) }));
    const o = rec(chat[49]).events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
    assert.deepEqual(o.auth.gos.map((g) => g.halt || null), [null, 'road']);
    const { processReplyAny, runExtraction } = await import('../../src/v4/runtime.js');
    processReplyAny(chat, 50, content, {});
    await runExtraction(chat, 50, content, queue(U20.answers['50']));
    const r = rec(chat[50]);
    // Arch-P3/4 (§13.4.1, §13.7.2): road_halt refusal of the reply's arrive at the hall → no arrive line; the leg out of the Dungeon
    // stands, the PULSE halt leaves him on the realm road, and the turn-in that needed the hall stays undone (road halted)
    assert.ok(r.events.some((e) => e.t === 'scene.moved' && e.d.at === 'loc.old_crown_catacombs.l1_s3'));
    assert.equal(foldChat(chat).state.scene.at, 'realm.valedorn_crown');
    assert.deepEqual(o.resolutions.map((x) => [x.type, x.status, x.reason ?? null]).at(-1), ['quest.turn_in', 'refused', 'road halted']);
    assert.notEqual(foldChat(chat).state.scene.at, 'loc.alderwatch.guild_hall');
});

test('GPT-278-01 protection: the first halt out of the hall still stops him on the road; a quiet window lets him arrive', async () => {
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    await withForce(OPEN('danger'), () => say(g, '*I set out for Blackgate*', { type: 'go', to: BG, quote: 'I set out for Blackgate' }));
    await g.reply('Riders bar the road; he walks into Blackgate.', { expected: { 1: { arrived: true, at: BG, with: null } }, deltas: [{ seq: 1, ...ARRIVE(BG) }] });
    assert.equal(g.state().scene.at, DUSK_LAND);
    const q = await onTheRoad();
    await withForce({ open: false }, () => say(q, '*I continue my journey*', { type: 'journey.continue', quote: 'I continue my journey' }));
    await q.reply('He walks on and reaches Blackgate by dusk.', { expected: { 1: { arrived: true, at: BG, with: null } }, deltas: [{ seq: 1, ...ARRIVE(BG) }] });
    assert.equal(q.state().scene.at, BG);
});

// ------------------------------------------------------------------------------------------------ GPT-278-02
const CLERK = { type: 'person.new', ref: 'young clerk', name: null, role: 'junior clerk', desc: ['young clerk with ink-stained fingers'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
const PEDDLER = { type: 'person.new', ref: 'peddler', name: null, role: 'peddler', desc: ['peddler with a handcart'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
const SCOUT = { type: 'person.new', ref: 'goblin-wary trapper', name: null, role: 'trapper', desc: ['trapper in a moss-green hood'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
async function fromHall(kind = 'meeting') {
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    await withForce(OPEN(kind), () => say(g, '*I set out for the Mossback Warrens*', { type: 'go', to: WARRENS, quote: 'I set out for the Mossback Warrens' }));
    return g;
}

// .280 (Fable F5, ENT-309): where a newcomer was met is the report's place (person.new at, creature.new scene; extractor
// rule 44), no longer the reply's words of the way; a newcomer with no place is the window's own, met on the way while
// he has not arrived
test('GPT-278-02: a new clerk who speaks to him at the hall before he sets out stays at the hall; the peddler met on the road is on the road; the arrival is his', async () => {
    const g = await fromHall();
    const r = await g.reply('At the counter a young clerk with ink-stained fingers calls him over and asks him to bring back word of the Warrens. Then Alaric sets out. On the road a peddler with a handcart falls in beside him for a mile; later he reaches the Warrens.', { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, ...CLERK, at: AHALL }, { seq: 2, ...PEDDLER }, { seq: 3, ...ARRIVE(WARRENS) }] });
    const [clerk, peddler] = newNpc(r);
    // Arch-P3/4 (§13.7.1, §13.7.3, §13.8 "Ortsreihenfolge innerhalb einer Antwort" entfällt): placement by the reply's order
    // (clerk at the hall, peddler on the road) → the lines apply after the default arrival: a person reported present is with
    // him where he is (the hall the old answer named for a present clerk is no field of a person line); never on the road
    assert.equal(whereIs(g, clerk), WARRENS, 'until .278: moved onto the road (a newcomer was evidence by itself)');
    assert.equal(whereIs(g, peddler), WARRENS);
    assert.equal(g.state().scene.at, WARRENS);
    // ADAPTED MOCK (Arch-P3/4): the same reply as the line contract reports it – the clerk he left at the hall is away there
    const h = await fromHall();
    const rh = await h.reply('At the counter a young clerk with ink-stained fingers calls him over and asks him to bring back word of the Warrens. Then Alaric sets out. On the road a peddler with a handcart falls in beside him for a mile; later he reaches the Warrens.',
        [{ type: 'person', ref: 'young clerk', role: 'junior clerk', desc: ['young clerk with ink-stained fingers'], here: false, away: { where: AHALL } }, { type: 'answer', step: 1, with: null, met: null }].map((x) => JSON.stringify(x)).join('\n'));
    const [left] = newNpc(rh);
    assert.equal(whereIs(h, left), AHALL, 'the clerk stays at the hall');
    assert.ok(!h.state().scene.present.includes(left));
    assert.equal(h.state().scene.at, WARRENS, 'the arrival is his');
});

test('GPT-278-02: a newcomer told on the way is on the road; one at his target is at the target; one reported at the start stays there, one with no place is the window\'s', async () => {
    // on the way (only the newcomer, no explicit place): the point on the way is his
    const a = await fromHall();
    const ra = await a.reply('On the road a peddler with a handcart falls in beside him for a mile; later he reaches the Warrens.', { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, ...PEDDLER }, { seq: 2, ...ARRIVE(WARRENS) }] });
    // Arch-P3/4 (§13.7.1, §13.8): on the road by the reply's order → no order: reported present, he is with him at the Warrens
    assert.equal(whereIs(a, newNpc(ra)[0]), WARRENS);
    // at his target, reported before the arrival: there, not on the road
    const b = await fromHall('trace');
    const rb = await b.reply('Fresh tracks cross the road; he walks on and reaches the Warrens, where a trapper in a moss-green hood waits by the mouth.', { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, ...SCOUT, scene: WARRENS }, { seq: 2, ...ARRIVE(WARRENS) }] });
    assert.equal(b.state().scene.at, WARRENS);
    assert.equal(whereIs(b, newNpc(rb)[0]), WARRENS);
    // reported after the arrival, with no place: at the target
    const c = await fromHall('trace');
    const rc = await c.reply('Fresh tracks cross the road; he walks on and reaches the Warrens, where a trapper in a moss-green hood waits by the mouth.', { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, ...ARRIVE(WARRENS) }, { seq: 2, ...SCOUT }] });
    assert.equal(whereIs(c, newNpc(rc)[0]), WARRENS);
    // reported at the place he set out from: there (that he himself is on the way at the end of a reply with no arrival
    // is .278's rule, GPT-B-01, unchanged)
    const d = await fromHall();
    const rd = await d.reply('A young clerk with ink-stained fingers calls his name from the stairs as the door swings shut.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, ...CLERK, at: AHALL }] });
    // Arch-P3/4 (§13.7.3, §13.8): the hall the old answer named for a present clerk → a person line reported present is where he
    // is (the halt leaves him on the road); the line contract says "left at the hall" by away (ADAPTED MOCK below)
    assert.equal(whereIs(d, newNpc(rd)[0]), DUSK_LAND, 'until .278: on the road');
    assert.equal(d.state().scene.at, DUSK_LAND);
    const d2 = await fromHall();
    const rd2 = await d2.reply('A young clerk with ink-stained fingers calls his name from the stairs as the door swings shut.',
        [{ type: 'person', ref: 'young clerk', role: 'junior clerk', desc: ['young clerk with ink-stained fingers'], here: false, away: { where: AHALL } }, { type: 'halt', step: 1 }, { type: 'answer', step: 1, with: null, met: null }].map((x) => JSON.stringify(x)).join('\n'));
    assert.equal(whereIs(d2, newNpc(rd2)[0]), AHALL);
    assert.equal(d2.state().scene.at, DUSK_LAND);
    // .280 (Fable F5): with no place in a passing window, before any arrival: the window's own, on the way (no word of the
    // way is read: "Halfway there, a peddler hails him" was at the hall in .279)
    const e = await fromHall();
    const re = await e.reply('The morning is cold and bright. Halfway there, a peddler with a handcart hails him.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, ...PEDDLER }] });
    assert.equal(whereIs(e, newNpc(re)[0]), DUSK_LAND, 'in .279: at the hall');
});

// ------------------------------------------------------------------------------------------------ GPT-278-03
// The shared fight history may count a person's real part in a fight whatever their XP share, but it gives them nothing
// that happened after their part ended (fled, died) or before it began (joined a fight under way). Alaric's view is his
// own part. The share shown to the player is only what Alaric himself paid them, in person (payClaim).
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { actionPrefix } from '../../src/action_input.js';
import { sharedHistory, historyText } from '../../src/knowledge.js';
const u22 = gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const DOLE = 'npc.dole', CHIEF = 'mon.mossback_warrens_c1_l1_e3';

/** User22 M47 (Alaric's Basic Attack ends the Chief), played by this build on the fight before it, changed by edit. */
async function lastBlow(edit) {
    const copy = u22.slice(0, 48).map((m) => structuredClone(m));
    delete copy[47].extra.avereth;
    const e = copy[45].extra.avereth.events.findLast((x) => x.t === 'encounter.updated');
    edit(e.d.encounter || e.d);
    copy[47].extra.avereth_action_input.base_revision = actionPrefix(copy, 47);
    await prepareGenerationAsync(copy, content, { type: 'normal', settings: {}, llm: async ({ purpose }) => { throw new Error(`no model call (${purpose})`); } });
    return foldChat(copy).state;
}

test('GPT-278-03: Dole fled before the Chief fell: his own record of the fight does not know the boss went down; Alaric\'s does', async () => {
    // the Chief as the level's guardian (the record counts a boss or guardian by its profile)
    const guardian = (enc) => { enc.combatants[CHIEF].fixed.type = 'guardian'; };
    const s = await lastBlow((enc) => {
        guardian(enc);
        const d = enc.combatants[DOLE];
        d.current.escaped = true; enc.escaped.push(DOLE);
        enc.log.push({ round: enc.round, actor: DOLE, kind: 'flee', escaped: true, why: 'clear route' });
        if (enc.participation[DOLE]) enc.participation[DOLE].to = enc.pending_xp;
    });
    const m = s.memories.findLast((x) => x.kind === 'combat');
    assert.equal(m.fight.fates[CHIEF], 'died');
    assert.equal(m.fight.fates[DOLE], 'fled');
    assert.ok(m.fight.when[DOLE][1] < m.fight.fate_at[CHIEF], 'he left before the Chief fell');
    const his = sharedHistory(s, DOLE), alaric = sharedHistory(s, DOLE, { viewer: 'pc' });
    assert.equal(his.fights.boss, false, 'until .278: the boss among them, though he had fled');
    assert.equal(his.fights.ownFled, true, 'his own flight he knows');
    assert.equal(alaric.fights.boss, true);
    assert.doesNotMatch(historyText(s, DOLE, his), /the boss among them/);
    // stayed to the end: he saw it
    const stayed = await lastBlow(guardian);
    assert.equal(sharedHistory(stayed, DOLE).fights.boss, true);
});

test('GPT-278-03: a fight joined under way: what fell before the joining is not known to the late one; a record from before .279 reads as before', () => {
    const s = structuredClone(foldChat(u22, 54).state);
    const m = structuredClone(s.memories.findLast((x) => x.kind === 'combat'));
    m.id = 'm.k279.late'; m.who = ['pc', DOLE, 'npc.maren', CHIEF];
    m.fight = { allies: [DOLE, 'npc.maren'], foes: [CHIEF], bosses: [], fates: { 'npc.maren': 'died', [DOLE]: 'survived', [CHIEF]: 'died' }, pc_dead: false, fate_at: { 'npc.maren': 2, [CHIEF]: 9 }, when: { [DOLE]: [5, null] } };
    s.memories = [m];
    assert.deepEqual(sharedHistory(s, DOLE).fights.fell, [], 'Maren fell before he came into it');
    assert.deepEqual(sharedHistory(s, DOLE, { viewer: 'pc' }).fights.fell, ['npc.maren']);
    const old = structuredClone(m); delete old.fight.fate_at; delete old.fight.when;
    s.memories = [old];
    assert.deepEqual(sharedHistory(s, DOLE).fights.fell, ['npc.maren'], 'no spans recorded: the whole fight, as before');
});

test('GPT-278-03 protection: the share in the player\'s view is what Alaric paid Dole in person at the turn-in; an unpaid share is not shown as paid', () => {
    const s = structuredClone(foldChat(u22, 54).state);
    const paid = u22.slice(0, 54).flatMap((m) => m.extra?.avereth?.events || []).filter((e) => e.t === 'transaction.completed' && e.d.to === DOLE);
    assert.deepEqual(paid.map((e) => [e.d.from, e.d.gold]), [['pc', 80]], 'paid by Alaric himself');
    const c = sharedHistory(s, DOLE, { viewer: 'pc' }).contracts.at(-1);
    assert.equal(c.ownShare, 80);
    assert.match(historyText(s, DOLE, sharedHistory(s, DOLE, { viewer: 'pc' }), { form: 'player' }), /own share 80 gold/);
    for (const row of Object.values(s.party.claims)) if (row.who === DOLE) row.paid = 0;
    assert.equal(sharedHistory(s, DOLE, { viewer: 'pc' }).contracts.at(-1).ownShare, null);
});
