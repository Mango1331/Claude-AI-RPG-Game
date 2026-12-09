// .281 Etappe 11 Teil A – Fachplan C stage C-1 (§4.1, §4.3, §4.4, §9.2, §10, §11; ENT-88, ENT-89, ENT-95, ENT-136,
// ENT-143, ENT-145, ENT-147): the engine's fight stance moves only with a kind and the person's own shown conduct or
// words, apart from how someone regards Alaric; that regard is a dated qualitative note on the memory of its moment,
// projected without a sum; a lasting trait waits for a real social separation, not a room change.
// Red on 502b4c76 (.280) for the violence boundary (a social attitude booking released violence / made an ally there).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadContent, loadProductContent, ROOT } from '../helpers.js';
import { Chat4 } from './harness.js';
import { campaign, say, GO } from './patch8_lib.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { mayOpenFight, envelopeLines } from '../../src/v4/envelope.js';
import { sideOf } from '../../src/v4/scene_handles.js';
import { applyEvent } from '../../src/state.js';
import { foldChat } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { regardOf, regardText, salience, regardTurn } from '../../src/knowledge.js';
import { buildContext } from '../../src/context.js';
import { peopleModel } from '../../src/ui/model/people.js';
import { runCommands } from '../../src/commands.js';
import { parseExtraction, extractorSystem, worldVocab } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { extractorCatalog } from '../../src/v4/catalog.js';
import { estimateTokens } from '../../src/util.js';

const content = await loadContent();
const gold = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/testrun_v12/gold_v4.json'), 'utf8'));

async function created(cls = 'Warrior') {
    const g = new Chat4(content, { listings: gold.board_generator.listings });
    await g.player(cls);
    const c = content.classes.get(cls.toLowerCase());
    await g.player(c.skill_pool.slice(0, 2).map((id) => content.skills.get(id).name).join(' and '));
    return g;
}
const base = (await created()).state();
const product = await loadProductContent();
const planned = (await campaign(product)).state();
function after(state, input = 'x') {
    const s = structuredClone(state);
    s.last = { ...s.last, input, outcome: { kind: 'v4', c: true, actions: [], extra: [], resolutions: [], expected_keys: {}, conditionals: [], booked: { registration: false, grants: [], turnIns: [], accepted: [], sellers: [] }, search_checks: [], check_die: null,
        auth: { c: true, go: null, gos: [], roam: false, take: [], gather: false, rest: false, timeCap: 120 } } };
    return s;
}
const npc = (id, name, descriptors, template = 'commoner') => ({ id, kind: 'npc', name, descriptors, traits: '', status: 'alive', location: base.scene.location, at: base.scene.at, card: {}, template, created: { turn: 1, minute: 0 } });
function scene(actors) {
    const s = structuredClone(base);
    for (const a of actors) { s.entities[a.id] = structuredClone(a); s.scene.present.push(a.id); s.scene.positions[a.id] = { band: 'SHORT', cover: 'none' }; s.scene.awareness[a.id] = 'aware'; }
    return s;
}
const world = (s, deltas, prose, input = 'x') => applyWorld(after(s, input), content, { expected: {}, deltas }, { msg: 9, prose });
const rules = (r) => r.events.filter((e) => e.t === 'delta.rejected').map((e) => e.d.rule);
const committed = (r) => r.events.some((e) => e.t === 'combat.pending' || e.t === 'encounter.started');
const stance = (s, id) => s.relations?.[`rel.${id}.attitude.pc`]?.value;
const BREN = npc('npc.bren', 'Bren', ['barkeep']);
const HARL = npc('npc.harl', 'Harl', ['drover']);
const RASK = npc('npc.rask', 'Rask', ['bandit'], 'bandit');

// ------------------------------------------------------------------------------------------- the violence boundary
test('C-1 Gewaltgrenze (ENT-143; M-01, M-03, M-04, M-05): a social attitude booking neither releases violence nor makes an ally', () => {
    const s = scene([BREN]);
    assert.deepEqual(mayOpenFight(s, content, 'npc.bren', { c: true }).rule, 'provoked_only');
    // a grudge reported in the old form (a number, no kind): at .280 it lowered his stance to -30, and the attack the
    // same reply tells was let through (the envelope read the grudge as a cause)
    const prose = 'Bren slammed the mug down and glared. "You cheated me at dice," he said. Then Bren lunged at Alaric with the cudgel.';
    const grudge = world(s, [
        { seq: 1, type: 'attitude', who: 'npc.bren', delta: -30, why: 'thinks Alaric cheated him at dice' },
        { seq: 2, type: 'hostile', by: ['npc.bren'], scope: null, evidence: 'Bren lunged at Alaric with the cudgel' },
    ], prose);
    assert.equal(stance(grudge.state, 'npc.bren'), undefined, 'the stance is untouched');
    assert.equal(committed(grudge), false, 'no violence released by a grudge');
    assert.deepEqual(rules(grudge), ['attitude_social', 'envelope']);
    assert.deepEqual(mayOpenFight(grudge.state, content, 'npc.bren', { c: true }).rule, 'provoked_only');
    assert.ok(envelopeLines(grudge.state, content, { c: true }).some((l) => /^Violent only once the story gives them cause first.*Bren/.test(l)));
    // gratitude (M-01) and a quarrel without a threat (M-04) in the old form: no stance either way, no ally in a fight
    const warm = world(s, [{ seq: 1, type: 'attitude', who: 'npc.bren', delta: 25, why: 'grateful for the help with the cask' }], '"Thanks, friend," Bren said, and poured him another.');
    assert.equal(stance(warm.state, 'npc.bren'), undefined);
    assert.equal(sideOf(warm.state, 'npc.bren'), 'neutral', 'a thank-you makes no one his side in a fight');
    const quarrel = world(s, [{ seq: 1, type: 'attitude', who: 'npc.bren', delta: -15, why: 'they argued about the tab' }], 'Bren and Alaric argued about the tab until Bren threw up his hands.');
    assert.equal(stance(quarrel.state, 'npc.bren'), undefined);
    assert.deepEqual(rules(quarrel), ['attitude_social']);
});

// ------------------------------------------------------------------------------------------- the fight stance (§4.1)
test('C-1 Kampfhaltung (M-02, ENT-143): kind and the person\'s own shown conduct; words alone are no enmity; the threshold, never beyond; a legitimate case stays', () => {
    const s = scene([HARL, BREN, RASK]);
    // a vow of revenge in words (M-02): no stance, no violence released
    const threat = world(s, [{ seq: 1, type: 'attitude', who: 'npc.harl', kind: 'hostile', why: 'swore revenge for the robbery', evidence: "Next time I see you, I'll gut you" }],
        '"Next time I see you, I\'ll gut you," Harl said, and walked off toward the stables.');
    assert.deepEqual(rules(threat), ['attitude_social']);
    assert.match(threat.rejected[0].why, /words alone/);
    assert.equal(stance(threat.state, 'npc.harl'), undefined);
    assert.equal(mayOpenFight(threat.state, content, 'npc.harl', { c: true }).rule, 'provoked_only');
    // his enmity the reply shows him act on: the stance at the engine's threshold (-20, never the plan's proposed -40),
    // with kind and evidence in its history; the stance alone begins no fight (the fight is the hostile report's)
    // .282 GPT-282-R1: the deed is an attack of his (envelope.js attackCommitted); until R1 "kicked the table over and drew
    // his knife, glaring at Alaric" – a raised weapon, a threat – was the enmity that released violence
    const ENMITY = 'Harl kicked the table over and lunged at Alaric with his knife.';
    const DEED = 'Harl kicked the table over and lunged at Alaric with his knife';
    const shown = world(s, [{ seq: 1, type: 'attitude', who: 'npc.harl', kind: 'hostile', why: 'blames him for the robbery', evidence: DEED }], ENMITY);
    assert.equal(stance(shown.state, 'npc.harl'), -20);
    assert.deepEqual(shown.state.relations['rel.npc.harl.attitude.pc'].history.at(-1), { turn: shown.state.turn, minute: shown.state.clock.minute, delta: -20, why: 'blames him for the robbery', kind: 'hostile', evidence: DEED });
    assert.equal(mayOpenFight(shown.state, content, 'npc.harl', { c: true }).ok, true);
    assert.deepEqual(rules(shown), [], 'a stance is no begun fight');
    assert.equal(committed(shown), false);
    // again hostile: stays at the threshold (no event); someone else's deed or Alaric's words are no evidence of his
    assert.equal(world(shown.state, [{ seq: 1, type: 'attitude', who: 'npc.harl', kind: 'hostile', why: 'still angry', evidence: DEED }], ENMITY).events.filter((e) => /^relation/.test(e.t)).length, 0);
    const other = world(s, [{ seq: 1, type: 'attitude', who: 'npc.harl', kind: 'hostile', why: 'x', evidence: 'Bren kicked the table over and drew his knife' }], 'Bren kicked the table over and drew his knife.');
    assert.deepEqual([rules(other), stance(other.state, 'npc.harl')], [['attitude_social'], undefined]);
    // a pledge in his own words: on his side (+20); Alaric's own pledge is not Harl's; stand_down ends it
    const PLEDGE = 'Harl looked at the bandits on the ridge. "I will stand with you against them," Harl said, and drew his knife.';
    const ally = world(s, [{ seq: 1, type: 'attitude', who: 'npc.harl', kind: 'ally', why: 'pledged to fight the bandits with him', evidence: 'I will stand with you against them' }], PLEDGE);
    assert.deepEqual([stance(ally.state, 'npc.harl'), sideOf(ally.state, 'npc.harl')], [20, 'ally']);
    const his = world(s, [{ seq: 1, type: 'attitude', who: 'npc.harl', kind: 'ally', why: 'x', evidence: 'I will stand with you against them' }], 'Alaric turned to Harl. "I will stand with you against them," he said.');
    assert.deepEqual([rules(his), sideOf(his.state, 'npc.harl')], [['attitude_social'], 'neutral']);
    const done = world(ally.state, [{ seq: 1, type: 'attitude', who: 'npc.harl', kind: 'stand_down', why: 'the feud is over', evidence: 'I have no quarrel left with anyone here' }], '"I have no quarrel left with anyone here," Harl said, and sheathed the knife.');
    assert.deepEqual([stance(done.state, 'npc.harl'), sideOf(done.state, 'npc.harl')], [0, 'neutral']);
    // the legitimate cases are unchanged (GPT-C-02): one hurt or attacked by him, an outlaw by trade
    assert.equal(mayOpenFight(s, content, 'npc.rask', { c: true }).ok, true, 'an outlaw');
    const hurt = structuredClone(s);
    hurt.entities['npc.bren'].profile = { hp: 4, max_hp: 10 };
    assert.equal(mayOpenFight(hurt, content, 'npc.bren', { c: true }).ok, true, 'hurt by him');
});

// ------------------------------------------------------------------------------------------- regard notes (§4.3)
const BRENNA = npc('npc.brenna', 'Brenna', ['swordswoman']);
const DORAN = npc('npc.doran', 'Doran', ['archer']);
const RESPECT = 'Brenna wiped the blood from her blade. "You kept your head down there. That\'s rarer than talent," she said.';
const note = (facet, text, evidence, holder = 'npc.brenna') => ({ holder, facet, note: text, evidence });
const mem = (seq, regard, text = 'Brenna spoke with Alaric after the fight', who = ['npc.brenna', 'pc']) => ({ seq, type: 'memory', text, who, imp: 7, regard });
const recorded = (r) => r.events.filter((e) => e.t === 'memory.recorded' && e.d.memory.kind === 'narrated').map((e) => e.d.memory);

test('C-1 Haltungsnotizen (H-01–H-06, S-01, M-03; ENT-88, ENT-95): a dated note on the memory of its moment, from the holder\'s own words or conduct; no number, no stance', () => {
    const s = scene([BRENNA, DORAN]);
    // H-01: her own words
    const h1 = world(s, [mem(1, note('respect', 'thinks he keeps his head in a fight', "You kept your head down there. That's rarer than talent"))], RESPECT);
    assert.deepEqual(rules(h1), []);
    const [m] = recorded(h1);
    assert.deepEqual(m.regard, { holder: 'npc.brenna', toward: 'pc', facet: 'respect', note: 'thinks he keeps his head in a fight', evidence: "You kept your head down there. That's rarer than talent" });
    assert.ok(!h1.events.some((e) => /^relation|^thread|^party/.test(e.t)), 'S-01: a note changes no stance, claim, agreement or thread');
    // H-02: the player's words; H-03: a mood; H-06: Alaric's flirt is not her reaction; another holder than the memory's
    const input = 'I grin. She clearly likes me.';
    const h2 = world(s, [mem(1, note('warmth', 'likes him', 'She clearly likes me'))], `${RESPECT} She clearly likes me, Alaric thought.`, input);
    assert.deepEqual(rules(h2), ['regard_player']);
    assert.equal(recorded(h2).length, 1, 'the memory stays, its note falls');
    assert.equal(recorded(h2)[0].regard, undefined);
    assert.deepEqual(rules(world(s, [mem(1, note('resentment', 'furious with him right now', "You kept your head down there. That's rarer than talent"))], RESPECT)), ['regard_mood']);
    const FLIRT = '"You have lovely eyes," Alaric said to Brenna. Brenna went on cleaning her blade without a word.';
    assert.deepEqual(rules(world(s, [mem(1, note('attraction', 'drawn to him', 'You have lovely eyes'))], FLIRT)), ['regard_evidence']);
    assert.deepEqual(rules(world(s, [mem(1, note('respect', 'thinks he keeps his head', "You kept your head down there. That's rarer than talent"), 'Doran watched the fight', ['npc.doran', 'pc'])], RESPECT)), ['regard_holder']);
    assert.deepEqual(rules(world(s, [mem(1, note('respect', 'thinks he is worth 3 men', "You kept your head down there. That's rarer than talent"))], RESPECT)), ['regard_value']);
    // Arch-P3/4 (§13.7.1, §13.7.3): a facet out of the list, refused regard_value → the line parser reads a regard out of
    // its form as none (no refusal): the memory stays, without a note
    const awe = world(s, [mem(1, note('awe', 'thinks he keeps his head', "You kept your head down there. That's rarer than talent"))], RESPECT);
    assert.deepEqual([rules(awe), recorded(awe).length, recorded(awe)[0].regard ?? null], [[], 1, null]);
    // H-05: one note per holder and reply
    const h5 = world(s, [mem(1, note('respect', 'thinks he keeps his head in a fight', "You kept your head down there. That's rarer than talent")),
        mem(2, note('gratitude', 'grateful he covered her', "You kept your head down there. That's rarer than talent"))], RESPECT);
    assert.deepEqual([rules(h5), recorded(h5).filter((x) => x.regard).length], [['regard_scope'], 1]);
    // M-03: ten warm notes outside the party: no stance, no ally in a fight
    let w = s;
    for (let i = 0; i < 10; i++) w = world(w, [mem(1, note('warmth', 'glad of his company again', "You kept your head down there. That's rarer than talent"))], RESPECT).state;
    assert.equal(w.memories.filter((x) => x.regard?.facet === 'warmth').length, 10);
    assert.deepEqual([stance(w, 'npc.brenna'), sideOf(w, 'npc.brenna')], [undefined, 'neutral']);
});

// ------------------------------------------------------------------------------------------- projection and card (§4.3, §4.5, §6)
test('C-1 Projektion (H-04, S-02, S-03; ENT-145, ENT-147): at most two current facets, an overcome one as earlier, never a sum; only the holder\'s own card; nothing for the player', () => {
    let s = scene([BRENNA, DORAN]);
    const at = (minutes) => applyEvent(s, { t: 'time.advanced', d: { minutes, why: 'wait' } });
    const add = (deltas, prose) => { s = world(s, deltas, prose).state; };
    add([mem(1, note('respect', 'thinks he keeps his head in a fight', "You kept your head down there. That's rarer than talent"))], RESPECT);
    at(1440);
    add([mem(1, note('resentment', 'thinks he cheated her of a fair share', 'You kept the larger cut, as I knew you would'), 'Brenna argued with Alaric about the shares')],
        'Brenna counted the coins twice. "You kept the larger cut, as I knew you would," she said.');
    // H-04: both stand, ambivalence and no sum
    const r = regardOf(s, 'npc.brenna');
    assert.deepEqual([r.now.map((n) => n.facet), r.earlier], [['resentment', 'respect'], null]);
    assert.equal(regardText(s, 'npc.brenna'), 'resentment – thinks he cheated her of a fair share (D2); respect – thinks he keeps his head in a fight (D1)');
    // a later note of the opposite facet in the same matter makes the older one history (GPT-C-04; .282 K4, S9: the same
    // matter – here her fair share); time alone changes nothing
    at(1440);
    add([mem(1, note('gratitude', 'grateful he paid her fair share after all', 'Fair is fair. I owe you for that'), 'Brenna thanked Alaric for the difference')],
        'Brenna weighed the coins he gave her. "Fair is fair. I owe you for that," she said.');
    const later = regardOf(s, 'npc.brenna');
    assert.deepEqual([later.now.map((n) => n.facet), later.earlier?.facet], [['gratitude', 'respect'], 'resentment']);
    assert.match(regardText(s, 'npc.brenna'), /; earlier: resentment – /);
    // Doran's own note; salience 3 for a person with a note (§4.5), nothing else derived from it
    add([mem(1, note('distrust', 'doubts the mage is worth a share', 'A mage who hides at the back', 'npc.doran'), 'Doran watched Alaric at the back of the fight', ['npc.doran', 'pc'])],
        'Doran spat into the dust. "A mage who hides at the back," Doran said.');
    assert.equal(salience(s, 'npc.doran'), 3);
    // the narrator's card: each person carries only the notes of their own (S-03), the regard row first of the recall
    const ctx = buildContext(s, content, { input: 'I talk to Brenna and Doran', outcome: s.last?.outcome, budget: 2600 });
    const card = (id) => { const lines = ctx.text.split('\n'); const i = lines.findIndex((l) => l.startsWith('• ') && l.includes(`[${id}]`)); return lines.slice(i, i + 6).filter((l, k) => k === 0 || l.startsWith('  ')).join('\n'); };
    assert.match(card('npc.brenna'), /\n {2}regard: gratitude – grateful he paid her fair share after all \(D3\); respect – thinks he keeps his head in a fight \(D1\); earlier: resentment/);
    assert.ok(!card('npc.brenna').includes('doubts the mage'));
    assert.match(card('npc.doran'), /\n {2}regard: distrust – doubts the mage is worth a share \(D3\)/);
    assert.ok(!card('npc.doran').includes('grateful'));
    assert.ok(card('npc.brenna').split('\n').length <= 5, 'at most five lines');
    // T-04: the diagnosis names the regard as a field delivered on each card
    assert.ok(['npc.brenna', 'npc.doran'].every((id) => ctx.diagnostics.social.cards[id]?.includes('regard')), JSON.stringify(ctx.diagnostics.social.cards));
    // the player's views (S-02, ENT-147): no hidden note, no facet, no stance number
    const shown = JSON.stringify(peopleModel(s, content)) + runCommands(structuredClone(s), content, '#npc Brenna').panels.join('\n') + runCommands(structuredClone(s), content, '#npc Doran').panels.join('\n');
    for (const hidden of ['thinks he keeps his head', 'grateful he paid', 'doubts the mage', 'resentment', 'distrust', 'regard']) assert.ok(!shown.includes(hidden), hidden);
    // .282 K4 (S9, GPT-281-E11-07/C.3): an opposite note of another matter stands beside the old one, no change of mind
    const herbs = structuredClone(s);
    const doubt = world(herbs, [mem(1, note('distrust', 'doubts his honesty about payment', 'You count coin too quickly', 'npc.doran'), 'Doran watched Alaric count the coins', ['npc.doran', 'pc'])], 'Doran frowned. "You count coin too quickly," Doran said.').state;
    applyEvent(doubt, { t: 'time.advanced', d: { minutes: 60, why: 'wait' } });
    const trust = world(doubt, [mem(1, note('trust', 'trusts his knowledge of healing herbs', 'You know your herbs, I give you that', 'npc.doran'), 'Doran watched Alaric bind the wound', ['npc.doran', 'pc'])], 'Doran nodded. "You know your herbs, I give you that," Doran said.').state;
    assert.deepEqual(regardOf(trust, 'npc.doran').now.map((n) => n.facet).sort(), ['distrust', 'trust'], 'until .281: the trust in his herbs made his doubts about payment history');
    assert.equal(regardTurn(trust, 'npc.doran'), null, 'until .281: a change of mind');
});

// ------------------------------------------------------------------------------------------- the social span (§4.4)
test('C-1 soziale Spanne (A-01–A-05; ENT-89, ENT-136; Kanon §3 E3 D3/D13): a room change or a short absence is no later encounter; a real separation is; one who stays long gets a later shared stretch', () => {
    // a planner campaign of the current rules (ruleset 2, path C): the one the E3 anchors are checked in
    const s = structuredClone(planned);
    s.entities['npc.bren'] = { ...structuredClone(BREN), location: s.scene.location, at: s.scene.at };
    let turn = s.turn;
    const next = () => applyEvent(s, { t: 'turn.begun', d: { turn: ++turn, input: 'x' } });
    const enter = () => applyEvent(s, { t: 'scene.entered', d: { id: 'npc.bren', band: 'SHORT' } });
    const time = (minutes, why = 'wait') => applyEvent(s, { t: 'time.advanced', d: { minutes, why } });
    const trait = (o) => applyWorld(after(s), product, { expected: {}, deltas: [{ seq: 1, type: 'fact', s: 'npc.bren', p: 'manner', o }] }, { msg: 9, prose: 'Bren waved two drunks off the bar.' });
    const anchor = (o) => rules(trait(o));
    const keep = (o) => { const r = trait(o); assert.deepEqual(rules(r), []); assert.ok(r.events.some((e) => e.t === 'fact.asserted')); for (const e of r.events) if (/^fact\./.test(e.t)) applyEvent(s, e); };
    next(); enter();
    const met = turn;
    applyEvent(s, { t: 'memory.recorded', d: { memory: { id: 'm.test.1', turn, minute: s.clock.minute, text: 'Bren poured {pc} his first ale', who: ['npc.bren', 'pc'], witnesses: ['pc', 'npc.bren'], seen: ['npc.bren'], location: s.scene.location, place: s.scene.place, importance: 6, kind: 'narrated' } } });
    assert.deepEqual(anchor('always short with drunks'), ['anchor_first_contact'], 'A-03: the first encounter');
    // A-01: he and Bren go on into the next room together: a new presence, the same social encounter (red at .280)
    next();
    applyEvent(s, { t: 'scene.moved', d: { at: s.scene.at, location: s.scene.location, place: s.scene.place, reset_present: true } });
    enter();
    assert.deepEqual([s.scene.since['npc.bren'], s.social.since['npc.bren']], [turn, met]);
    assert.deepEqual(anchor('always short with drunks'), ['anchor_first_contact'], 'A-01: a room change is no later encounter');
    // A-04 against: a short absence (30 minutes) begins nothing
    applyEvent(s, { t: 'scene.left', d: { id: 'npc.bren' } });
    time(30); next(); enter();
    assert.equal(s.social.since['npc.bren'], met);
    assert.deepEqual(anchor('always short with drunks'), ['anchor_first_contact']);
    // A-04: apart for two and a half hours, then back: a later encounter; a trait shown now is kept
    applyEvent(s, { t: 'scene.left', d: { id: 'npc.bren' } });
    time(150); next(); enter();
    assert.equal(s.social.since['npc.bren'], turn);
    keep('always short with drunks');
    // A-05: a second change of the same anchor in the same span is refused (D13)
    assert.deepEqual(anchor('patient even with drunks'), ['anchor_scope']);
    // a rest apart counts by its weight. .281 Gegenreview 2 (Fachplan C §4.4 "kurze Abwesenheit setzt nichts neu";
    // ENT-136; Nr. 14): until here a rest apart, however short (30 minutes), was a separation too; now a short rest
    // apart is a short absence, and a rest or night apart that makes the time apart weighty begins a span
    applyEvent(s, { t: 'scene.left', d: { id: 'npc.bren' } });
    time(30, 'rest'); next(); enter();
    assert.equal(s.social.since['npc.bren'], turn - 1, 'a short rest apart begins nothing');
    assert.deepEqual(anchor('patient even with drunks'), ['anchor_scope']);
    applyEvent(s, { t: 'scene.left', d: { id: 'npc.bren' } });
    time(150, 'rest'); next(); enter();
    assert.equal(s.social.since['npc.bren'], turn);
    keep('patient even with drunks');
    // A-02: one who stays with him: time alone is no proof, a rest after a short while neither; six hours together and a
    // rest shared begin a later stretch, and an anchor may change once in it
    const stretch = turn;
    next(); time(100); time(30, 'rest');
    assert.equal(s.social.since['npc.bren'], stretch, 'a rest after a short time together (the six hours are counted before the rest)');
    next(); time(400, 'travel');
    assert.equal(s.social.since['npc.bren'], stretch, 'time alone');
    assert.deepEqual(anchor('always short with drunks'), ['anchor_scope']);
    time(60, 'sleep');
    assert.equal(s.social.since['npc.bren'], turn, 'six hours together and a night shared');
    keep('always short with drunks');
    assert.deepEqual(anchor('patient even with drunks'), ['anchor_scope']);
    // a fold index of the events alone: the same chain folded again gives the same spans
    assert.ok(s.social.from['npc.bren'] >= 0 && !s.social.apart['npc.bren']);
});

// ------------------------------------------------------------------------------------------- the host path and revision
test('C-1 Revision (H-07, R-01): the note goes through the parser to the card; regenerate, swipe and reload keep it once; the reply taken back takes it along', async () => {
    const HALL = 'loc.alderwatch.guild_hall';
    const g = await campaign(product);
    await say(g, '*I walk to the Guild hall*', GO(HALL, 'I walk to the Guild hall'));
    await g.reply('He walked into the Guild hall. Hessa, a grey-haired clerk, looked up from her ledger.', { scene: HALL, expected: { 1: { arrived: true, at: HALL, with: null, met: null } },
        deltas: [{ seq: 1, type: 'arrive', at: HALL, forced_by: null, with: null }, { seq: 2, type: 'person.new', ref: 'hall_clerk', name: 'Hessa', role: 'clerk', desc: ['grey-haired clerk'], armed: null, present: true, relevant: true, threat: false, at: HALL, band: 'SHORT', distinct_from: null }] });
    const id = Object.values(g.state().entities).find((e) => e.name === 'Hessa').id;
    await say(g, '*I help Hessa carry the ledgers to the back room*');
    const PROSE = 'He carried the heavy ledgers to the back room and set them down in order. "You are the first who did not drop one," Hessa said.';
    const answer = { scene: HALL, expected: {}, deltas: [{ seq: 1, type: 'memory', text: 'Alaric carried the ledgers for Hessa without dropping one', who: [id, 'pc'], imp: 6,
        regard: { holder: id, facet: 'respect', note: 'thinks he is careful with her ledgers', evidence: 'You are the first who did not drop one' } }] };
    await g.reply(PROSE, answer);
    const notes = (st) => (st.memories || []).filter((m) => m.regard?.holder === id).map((m) => [m.regard.facet, m.regard.note]);
    assert.deepEqual(notes(g.state()), [['respect', 'thinks he is careful with her ledgers']]);
    const s1 = structuredClone(g.state());
    for (const type of ['regenerate', 'swipe']) {
        g.chat.pop();
        await prepareGenerationAsync(g.chat, g.content, { type, settings: { planner: true }, llm: g.llm });
        await g.reply(PROSE, answer);
        assert.equal(notes(g.state()).length, 1, type);
    }
    assert.deepEqual(g.state(), s1);
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state, s1, 'saved and loaded');
    // the next turn's narrator card carries it (the holder's own view)
    const next = await say(g, '*I ask Hessa where the map room is*');
    assert.ok(next.context.text.split('\n').some((l) => l.startsWith('  regard: respect – thinks he is careful with her ledgers')), 'on her card');
    // the reply taken back (deleted, or replaced by one without it): the note goes with its memory
    const back = structuredClone(g.chat);
    back.splice(back.findLastIndex((m) => !m.is_user && m.mes === PROSE));
    assert.deepEqual(notes(foldChat(back).state), []);
});

// ------------------------------------------------------------------------------------------- the extractor's side
test('C-1 Extractor (extract-5.31/delta-1.20 notes; §4.3 hint): the vocabulary carries kind/evidence and regard; an old-form attitude is no stance; a note out of form is none, its memory stays; PEOPLE WITH HISTORY only when such people are here', () => {
    const vocab = worldVocab(product.deltaVocab, planned);
    const system = extractorSystem(vocab);
    // Arch-P3/4 (§13.7.1): "kind:…|null, evidence:string|null", "regard:regard|null" and the own line "- regard is … else
    // null." → the line contract's optional fields (kind?, evidence?, regard?) and "regard is {…} as PEOPLE WITH HISTORY
    // says." in the shared shapes line; kind/evidence, regard and no number unchanged
    assert.match(system, /- attitude \{who:person-ref, kind\?:"hostile"\|"ally"\|"stand_down", why:string, evidence\?:string\}: only a FIGHT stance/);
    assert.match(system, /- memory \{text:string, who:string\[\], imp:integer\(>=6,<=10\), regard\?:regard\}/);
    assert.match(system, /regard is \{"holder","facet","note","evidence"\} as PEOPLE WITH HISTORY says\./);
    assert.ok(!/delta:integer\(>=-50,<=50\)/.test(system), 'no number of a stance in the contract');
    // the parser: the number of the old vocabulary is dropped (no repair), a regard out of its form is null
    const s = structuredClone(planned);
    for (const a of [BRENNA, DORAN]) { s.entities[a.id] = { ...structuredClone(a), location: s.scene.location, at: s.scene.at }; applyEvent(s, { t: 'scene.entered', d: { id: a.id, band: 'SHORT' } }); }
    const ids = { places: [s.scene.at], quests: [], objects: [] };
    const raw = { expected: {}, deltas: [
        { seq: 1, type: 'attitude', who: 'npc.brenna', delta: -30, why: 'thinks he cheated her' },
        { seq: 2, type: 'memory', text: 'Brenna argued with Alaric', who: ['npc.brenna', 'pc'], imp: 6, regard: { holder: 'npc.brenna', toward: 'npc.doran', facet: 'trust', note: 'trusts Doran', evidence: 'I trust Doran with my life' } },
        { seq: 3, type: 'memory', text: 'Doran watched them argue', who: ['npc.doran', 'pc'], imp: 6, regard: { holder: 'npc.doran', facet: 'awe', note: 'in awe of him', evidence: 'Doran stared at him' } },
    ] };
    const p = parseExtraction(JSON.stringify(raw), product.deltaVocab, ids, {}, { state: s, content: product });
    assert.equal(p.valid, true, p.errors.join('; '));
    assert.deepEqual(p.value.deltas.map((d) => [d.type, d.delta, d.kind, d.regard]), [['attitude', undefined, null, undefined], ['memory', undefined, undefined, null], ['memory', undefined, undefined, null]]);
    const r = applyWorld(after(s), product, p.value, { msg: 9, prose: 'Brenna argued with Alaric while Doran watched.' });
    assert.deepEqual(rules(r), ['attitude_social']);
    assert.equal(r.events.filter((e) => e.t === 'memory.recorded' && e.d.memory.kind === 'narrated' && !e.d.memory.regard).length, 2, 'the memories stay');
    // the catalog's hint: only with someone here who lived through a moment with him
    const line = (st) => extractorCatalog(st, product, { c: true, known: true }).text.split('\n').find((l) => l.startsWith('PEOPLE WITH HISTORY')) || null;
    assert.equal(line(s), null, 'nobody here shares a moment with him yet');
    applyEvent(s, { t: 'memory.recorded', d: { memory: { id: 'm.test.2', turn: s.turn, minute: s.clock.minute, text: 'Brenna fought beside {pc}', who: ['npc.brenna', 'pc'], witnesses: ['pc', 'npc.brenna'], seen: ['npc.brenna'], location: s.scene.location, place: s.scene.place, importance: 7, kind: 'narrated' } } });
    const hint = line(s);
    assert.match(hint, /^PEOPLE WITH HISTORY \(present\): npc\.brenna \[[^\]]+\]\. If the reply SHOWS one regarding Alaric anew in own words or deeds: memory regard \{holder, facet \(/);
    assert.match(hint, /trust\|distrust\|respect\|contempt\|gratitude\|resentment\|warmth\|coolness\|attraction\|rivalry\|fear\|obligation/);
    // plan §4.3 estimates about 60 tokens; its own example line is about 100 by the engine's estimate (4.3 characters a
    // token), this one is shorter than that, and only in a turn with such people
    // .281 Etappe 11 Teil C (C-3, Fachplan C §4.8 step 3.3): the confirmed plan adds its agenda clause to this same hint
    // ("a goal they now pursue or give up: fact p agenda"); 85 tokens for C-1 alone, 101 with it for one person (until
    // Teil C the bound was 90 for C-1 alone). Still only in a turn with such people
    assert.ok(estimateTokens(hint) <= 105, `${estimateTokens(hint)} tokens`);
    assert.match(hint, /A goal one now pursues or gives up: fact p agenda \(o none ends it\)\.$/);
    assert.ok(!hint.includes('npc.doran'));
});

// ------------------------------------------------------------------------------------------- the linear Prüfer (F4a)
test('C-1 Invariante (ENT-143): the linear checker refuses a stance beyond its threshold and a note of someone not in its moment; the engine\'s own bookings pass', async () => {
    const { engineAt } = await import('../../tools/replay/replay.mjs');
    const Pruefer = await import('../../tools/replay/mechanical_invariants.mjs');
    const E = await engineAt();
    const s = scene([HARL, BRENNA]);
    const shown = world(s, [{ seq: 1, type: 'attitude', who: 'npc.harl', kind: 'hostile', why: 'blames him', evidence: 'Harl kicked the table over and lunged at Alaric with his knife' },
        mem(2, note('respect', 'thinks he keeps his head in a fight', "You kept your head down there. That's rarer than talent"))],
        // .282 Gegenreview (area 2, no. 2) and GPT-282-R1: an attack of his aimed at him (a raised weapon is a threat)
        `Harl kicked the table over and lunged at Alaric with his knife. ${RESPECT}`);
    assert.deepEqual(rules(shown), []);
    const own = shown.events.filter((e) => /^relation|^memory/.test(e.t));
    Pruefer.checkRecord(E, structuredClone(s), own, 'c1#1');
    const beyond = own.map((e) => (e.t === 'relation.set' ? { ...e, d: { rel: { ...e.d.rel, value: -40, history: [{ ...e.d.rel.history[0], delta: -40 }] } } } : e));
    assert.throws(() => Pruefer.checkRecord(E, structuredClone(s), beyond, 'c1#2'), /fight stance beyond its threshold/);
    const foreign = own.map((e) => (e.t === 'memory.recorded' && e.d.memory.regard ? { ...e, d: { memory: { ...e.d.memory, regard: { ...e.d.memory.regard, holder: 'npc.harl' } } } } : e));
    assert.throws(() => Pruefer.checkRecord(E, structuredClone(s), foreign, 'c1#3'), /regard note of someone not in its moment/);
});
