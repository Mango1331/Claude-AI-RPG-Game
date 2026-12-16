// Kampfforschung III (experiment/combat-commentary): the short commentary of a local fight round and the adaptive voice.
// A local round of the modes 'commentary' and 'adaptive' may get one small model call with the round's booked facts only
// (combat_director.js commentRequest); it is kept in the round's record, shown above the receipt, never extracted and
// never an event. The adaptive mode decides per round from booked data: a moment with people in it is told (N + X),
// another turning point gets a commentary, a round without a beat stays on the stage alone.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync, commentRound, pendingExtraction, rereadableReply, LLM } from '../../src/v4/runtime.js';
import { actionPrefix, availableActions } from '../../src/action_input.js';
import { naturalText } from '../../src/action_text.js';
import { combatCue, commentText, commentRequest, proseTail, COMMENT_WORDS, COMBAT_NARRATION } from '../../src/v4/combat_director.js';
import { estimateTokens } from '../../src/util.js';

const content = await loadProductContent();
const scenarios = JSON.parse(gunzipSync(readFileSync(new URL('../ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const calls = [];
const noModel = async ({ purpose }) => { calls.push(purpose); return null; };
const SETTINGS = (mode) => ({ planner: true, combatNarration: mode, combatStage: true });
const events = (chat, i) => rec(chat[i]).events;

function hudRound(chat, skill = 'mage.arcane_wave') {
    const s = foldChat(chat).state;
    const target = availableActions(s, content).targets.find((t) => t.hostile).id;
    const selection = { id: `h${chat.length}`, kind: 'attack', skill, target, approach: true };
    const mes = naturalText(selection, s, content);
    chat.push({ is_user: true, mes, extra: { avereth_action_input: { v: 1, id: `i${chat.length}`, revision: 1, selection, mode: 'hud_roleplay', base_revision: actionPrefix(chat), text: mes, label: 'Angriff', generated: true } } });
    return chat.length - 1;
}
/** What the host does with a panel answer: the input becomes a System line, the panel a System message (the prose above). */
const settle = (chat, result, prose = null) => {
    chat[result.index].is_system = true;
    chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: (prose ? `*${prose}*\n\n` : '') + result.panels.join('\n\n'), extra: { type: 'comment', avereth_panel: true } });
};
/** A scripted commentary model: answers `text` to the purpose 'comment' and keeps what it was asked. */
const commentator = (text, seen = []) => async (req) => { seen.push(req); calls.push(req.purpose); return req.purpose === 'comment' ? { content: text, finish_reason: 'stop', usage: { prompt_tokens: 512, completion_tokens: 71 } } : null; };
const PARTY = () => structuredClone(scenarios.s09_party.chat.slice(0, 31));
const SAID = 'Arcane light rolled through the reeds. One gnasher thrashed and went still, then another, until a single lizard remained, hissing at the water\'s edge while Sera and Dann closed in beside Alaric.';

test('Kampfforschung III: the modes are registered; the commentary is a short call of its own', () => {
    assert.ok(COMBAT_NARRATION.includes('commentary') && COMBAT_NARRATION.includes('adaptive'));
    assert.deepEqual(LLM.comment, { temperature: 0.8, maxTokens: 220 });
    assert.deepEqual(COMMENT_WORDS, { min: 30, max: 80, cut: 120 });
});

test('Kampfforschung III commentary: a local round asks for a commentary of its facts alone: no card, no world, no history; a few hundred tokens', async () => {
    const chat = PARTY();
    const u = hudRound(chat);
    calls.length = 0;
    const r = await prepareGenerationAsync(chat, content, { settings: SETTINGS('commentary'), llm: noModel });
    assert.equal(r.action, 'panels');
    assert.equal(r.comment, true, 'the host asks for the commentary after posting nothing yet');
    assert.deepEqual(calls, [], 'no model call before the commentary');
    assert.equal(rec(chat[u]).combat_local.voice, 'comment');
    const seen = [];
    const kept = await commentRound(chat, u, content, commentator(SAID, seen));
    assert.equal(seen.length, 1);
    assert.equal(seen[0].purpose, 'comment');
    assert.equal(seen[0].maxTokens, 220);
    const [sys, user] = seen[0].messages;
    assert.match(sys.content, /^You write the short commentary of one fight round/);
    assert.match(sys.content, /No numbers, no game terms/);
    assert.match(user.content, /^PLACE: /);
    assert.match(user.content, /\nFIGHTERS:\n- Alaric \(the player's character\): a mage/);
    assert.match(user.content, /\nWHAT HAPPENED, IN ORDER:\n1\. Sera closed in\.\n/);
    assert.match(user.content, /\n[0-9]+\. Alaric closed in and used Arcane Wave \(magical, area\) — Gnasher Lizard B: a crushing hit;/);
    assert.match(user.content, /- Sera \(at his side\): woman with a bow/);
    assert.doesNotMatch(user.content.replace(/^\d+\. /gm, ''), /\d/, 'no number reaches the commentator (but the steps\' order)');
    // nothing of the world: no contract, no rule text, no memory, no catalog, no engine block
    assert.doesNotMatch(user.content, /Cull the Millpond|CONTRACT|MEMORY|RULES|ENGINE|\bXP\b|\bHP\b|\bMP\b/);
    assert.doesNotMatch(user.content, /guild|catalog|reward|quest/i);
    const tokens = estimateTokens(sys.content) + estimateTokens(user.content);
    assert.ok(tokens < 700, `${tokens} tokens`);
    assert.equal(kept.text, SAID);
    assert.deepEqual(rec(chat[u]).combat_local.comment, { text: SAID, words: SAID.split(' ').length, ms: kept.ms, call: { purpose: 'comment', ms: kept.ms, finish: 'stop', prompt: 512, completion: 71 } });
});

test('Kampfforschung III commentary: the prose binds nothing: the round books what the mechanical round books, nothing is extracted', async () => {
    const mech = PARTY(), comm = PARTY();
    const um = hudRound(mech), uc = hudRound(comm);
    const rm = await prepareGenerationAsync(mech, content, { settings: SETTINGS('mechanical'), llm: noModel });
    const rc = await prepareGenerationAsync(comm, content, { settings: SETTINGS('commentary'), llm: noModel });
    assert.deepEqual(rc.panels.map((p) => p.split('\n').slice(1)), rm.panels.map((p) => p.split('\n').slice(1)), 'the same receipt (its head names the mode)');
    // a commentary that invents a death, a find and a word: none of it is the world's
    const wild = 'Sera fell dead in the reeds, and beneath her Alaric found a gilded chest. "Run!" Dann cried, and fled.';
    const kept = await commentRound(comm, uc, content, commentator(wild));
    assert.deepEqual(kept.flags, ['speech']);
    settle(mech, rm);
    settle(comm, rc, kept.text);
    assert.deepEqual(events(comm, uc), events(mech, um), 'the same events');
    const a = foldChat(mech), b = foldChat(comm);
    assert.deepEqual(b.errors, []);
    assert.equal(JSON.stringify(b.state), JSON.stringify(a.state), 'the same state');
    assert.equal(b.state.entities['npc.sera']?.status ?? 'alive', a.state.entities['npc.sera']?.status ?? 'alive');
    assert.equal(pendingExtraction(comm), -1, 'no reading pending');
    assert.equal(rereadableReply(comm), -1, 'nothing to read again');
    assert.ok(!events(comm, uc).some((e) => /^extract\./.test(e.t)));
});

test('Kampfforschung III commentary: fail-soft: a failed or empty call leaves a mechanical round', async () => {
    for (const llm of [async () => { throw Object.assign(new Error('provider down'), { code: 'LLM_PROVIDER', status: 503 }); }, commentator('   ')]) {
        const chat = PARTY();
        const u = hudRound(chat);
        const r = await prepareGenerationAsync(chat, content, { settings: SETTINGS('commentary'), llm: noModel });
        const before = structuredClone(events(chat, u));
        const kept = await commentRound(chat, u, content, llm);
        assert.ok(kept.error, 'kept as an error');
        assert.equal(kept.text, undefined);
        assert.deepEqual(events(chat, u), before);
        settle(chat, r);
        assert.deepEqual(foldChat(chat).errors, []);
    }
});

test('Kampfforschung III commentary: a chat that moved on keeps nothing; a regenerate asks for a new commentary, the booking unchanged', async () => {
    const chat = PARTY();
    const u = hudRound(chat);
    const r = await prepareGenerationAsync(chat, content, { settings: SETTINGS('commentary'), llm: noModel });
    assert.equal(await commentRound(chat, u, content, commentator(SAID), { isCurrent: () => false }), null);
    assert.equal(rec(chat[u]).combat_local.comment, undefined, 'nothing written');
    await commentRound(chat, u, content, commentator(SAID));
    settle(chat, r, SAID);
    const booked = structuredClone(events(chat, u));
    for (const type of ['swipe', 'continue']) assert.equal((await prepareGenerationAsync(chat, content, { type, settings: SETTINGS('commentary'), llm: noModel })).action, 'abort', type);
    chat.pop(); // ST's Regenerate removes the panel first
    const back = await prepareGenerationAsync(chat, content, { type: 'regenerate', settings: SETTINGS('commentary'), llm: noModel });
    assert.equal(back.action, 'panels');
    assert.equal(back.comment, true, 'a new commentary is asked');
    assert.deepEqual(back.panels, r.panels);
    const again = 'Light again, a second telling of the same blows: the lizards writhed and Alaric stood firm.';
    const seen = [];
    await commentRound(chat, u, content, commentator(again, seen));
    assert.match(seen[0].messages[1].content, /WHAT HAPPENED, IN ORDER:/);
    assert.equal(rec(chat[u]).combat_local.comment.text, again);
    assert.deepEqual(events(chat, u), booked, 'the booking is unchanged');
});

test('Kampfforschung III adaptive: the beats choose the voice: a beast\'s last stand a commentary, the end beside companions told', async () => {
    const chat = PARTY();
    const u1 = hudRound(chat);
    calls.length = 0;
    const r1 = await prepareGenerationAsync(chat, content, { settings: SETTINGS('adaptive'), llm: noModel });
    assert.equal(r1.action, 'panels');
    assert.equal(r1.comment, true);
    assert.deepEqual(rec(chat[u1]).combat_local.beats.map((b) => [b.beat, b.weight]), [['last', 'beat']]);
    await commentRound(chat, u1, content, commentator(SAID));
    settle(chat, r1, SAID);
    const u2 = hudRound(chat);
    const r2 = await prepareGenerationAsync(chat, content, { settings: SETTINGS('adaptive'), llm: noModel });
    assert.equal(r2.action, 'context', 'the end of a fight beside his companions is told');
    assert.deepEqual(rec(chat[u2]).combat_cue.beats.map((b) => [b.beat, b.weight]), [['closing', 'social']]);
    assert.equal(rec(chat[u2]).combat_cue.reason, 'social');
    // the told turn hears the untold round and the commentary the player read, as colour that binds nothing
    assert.match(r2.context.text, /COMBAT SINCE THE LAST REPLY — one turn of his/);
    assert.match(r2.context.text, /LAST COMMENTARY THE PLAYER READ \(colour only, binding nothing; where it differs from the steps, the steps are right; do not repeat it\): "Arcane light rolled through the reeds\./);
    assert.deepEqual(calls.filter((p) => p !== 'comment'), [], 'no model call to choose a voice');
});

test('Kampfforschung III adaptive: a round without a beat stays on the stage alone; a boss badly hurt and a development are told', async () => {
    const chat = structuredClone(scenarios.s07_kampf.chat.slice(0, 75));
    const u1 = hudRound(chat, 'mage.flame_lance');
    const r1 = await prepareGenerationAsync(chat, content, { settings: SETTINGS('adaptive'), llm: noModel });
    assert.equal(r1.action, 'panels');
    assert.equal(r1.comment, undefined, 'no commentary: nothing turned');
    assert.equal(rec(chat[u1]).combat_local.voice, undefined);
    settle(chat, r1);
    const u2 = hudRound(chat, 'mage.flame_lance');
    const r2 = await prepareGenerationAsync(chat, content, { settings: SETTINGS('adaptive'), llm: noModel });
    assert.equal(r2.action, 'context');
    assert.deepEqual(rec(chat[u2]).combat_cue.beats.map((b) => [b.beat, b.weight]), [['champion', 'social']], 'a boss is story');
    // the same round in the commentary mode: a commentary (only what is always told is told there)
    const alt = structuredClone(scenarios.s07_kampf.chat.slice(0, 75));
    hudRound(alt, 'mage.flame_lance');
    settle(alt, await prepareGenerationAsync(alt, content, { settings: SETTINGS('commentary'), llm: noModel }));
    const v2 = hudRound(alt, 'mage.flame_lance');
    const a2 = await prepareGenerationAsync(alt, content, { settings: SETTINGS('commentary'), llm: noModel });
    assert.equal(a2.action, 'panels');
    assert.equal(rec(alt[v2]).combat_local.voice, 'comment');
});

test('Kampfforschung III adaptive: own words always open the story; a known face or a mind makes a beat social', () => {
    const chat = structuredClone(scenarios.s07_kampf.chat.slice(0, 77));
    const { state: before } = foldChat(chat, 75);
    const { state: after } = foldChat(chat, 77);
    const r = rec(chat[76]);
    const input = { mode: 'hud_roleplay', generated: false, text: 'Hold on, Ossen!', label: 'Angriff' };
    assert.equal(combatCue({ before, after, record: r, input, mode: 'adaptive', content }).reason, 'own_words');
    assert.equal(combatCue({ before, after, record: r, input: { ...input, narrate: true }, mode: 'commentary', content }).reason, 'own_words');
});

test('Kampfforschung III: the commentary text is cleaned and cut at a sentence; what it was asked not to do is flagged, not corrected', () => {
    assert.deepEqual(commentText('```\n"The ghoul reeled."\n```'), { text: 'The ghoul reeled.', words: 3 });
    const long = Array.from({ length: 40 }, (_, i) => `Sentence ${'word '.repeat(4)}end.`).join(' ');
    const cut = commentText(long);
    assert.ok(cut.words <= COMMENT_WORDS.cut && cut.text.endsWith('.'));
    assert.deepEqual(commentText('Alaric lost 12 HP to the claws.').flags, ['number', 'term']);
    assert.equal(proseTail('First he waited. Then the ghoul came on, claws scraping stone. His Turn.', 50), 'Then the ghoul came on, claws scraping stone.');
});

test('Kampfforschung III: the request names a hit in words, a fight\'s end, the last commentary and the scene as the story left it', () => {
    const chat = scenarios.s07_kampf.chat;
    const { state: before } = foldChat(chat, 79);
    const { state: after } = foldChat(chat, 80);
    const outcome = rec(chat[79]).events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
    const { facts } = commentRequest(before, after, outcome, content, { previous: 'Fire answered fire.', lastProse: 'The gallery stank of old bone.' });
    assert.match(facts, /THE STORY LAST LEFT THE SCENE SO: "The gallery stank of old bone\."/);
    assert.match(facts, /- Ossuary Lord \(foe, boss\): ghoul lord, Ghoul \/ flesh-eating undead, rending claws; now /);
    assert.match(facts, /- Ossen \(at his side\): lean man in a patched leather jerkin, smell of cheap ale about him, dice cup in hand; now dead\n/);
    assert.match(facts, /^PLACE: Old Crown Catacombs — undead catacombs/);
    assert.match(facts, /\(the player's character\): a mage, fine arcane staff, dark ashwood/);
    assert.match(facts, /: (a graze|a solid hit|a heavy hit|a crushing hit|missed)/);
    assert.match(facts, /THE LAST COMMENTARY \(do not repeat its images\): "Fire answered fire\."/);
    assert.doesNotMatch(facts.replace(/^\d+\. /gm, ''), /\d/);
});

test('Kampfforschung III fight time: a fought round has the engine\'s time only; an attack that fought nothing keeps the reply\'s time', async () => {
    const { applyWorld } = await import('../../src/v4/world.js');
    const s = foldChat(scenarios.s07_kampf.chat.slice(0, 77)).state;
    const told = (outcome) => {
        const st = structuredClone(s);
        st.last = { ...(st.last || {}), outcome };
        const r = applyWorld(st, content, { expected: {}, deltas: [{ type: 'time', minutes: 5, seq: 1 }] }, { msg: null, prose: 'Five minutes passed.' });
        return [r.events.filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), (r.rejected || []).map((x) => x.rule)];
    };
    assert.deepEqual(told({ kind: 'combat', records: [{ round: 1, actor: 'pc', kind: 'hold' }] }), [[], ['time_authority']]);
    assert.deepEqual(told({ kind: 'combat', records: [], ended: { rounds: 2 } }), [[], ['time_authority']]);
    assert.deepEqual(told({ kind: 'combat', not_started: true }), [[5], []]);
    assert.deepEqual(told({ kind: 'combat', illegal: 'no target', records: [] }), [[5], []]);
});

test('Kampfforschung III adaptive: a face is known from before the round: the memory a fight\'s end books makes no foe known', async () => {
    const { socialBeat } = await import('../../src/v4/combat_director.js');
    const beast = { id: 'mon.x', side: 'hostile', model: 'creature', fixed: { type: 'normal', max_hp: 10 }, current: { hp: 0, defeated: true } };
    const before = { encounter: { combatants: { pc: { id: 'pc', side: 'pc', model: 'character', fixed: {}, current: {} }, 'mon.x': { ...beast, current: { hp: 4 } } } }, memories: [], entities: {} };
    const fightMemory = { kind: 'combat', who: ['pc', 'mon.x'] };
    const after = { encounter: null, memories: [fightMemory], entities: {} };
    const closing = { beat: 'closing', id: 'closing', weight: 'beat' };
    assert.equal(socialBeat(closing, { before, after, content }), false, 'the fight\'s own memory: a beast stays a beast');
    assert.equal(socialBeat({ beat: 'last', id: 'last:mon.x', weight: 'beat' }, { before, after: { ...after, encounter: before.encounter }, content }), false);
    const met = { ...before, memories: [{ kind: 'meeting', who: ['pc', 'mon.x'] }] };
    assert.equal(socialBeat(closing, { before: met, after, content }), true, 'a foe met before is a known face');
    assert.equal(socialBeat({ beat: 'peril', id: 'peril', weight: 'beat' }, { before: met, after, content }), false, 'his own peril is no social moment');
});
