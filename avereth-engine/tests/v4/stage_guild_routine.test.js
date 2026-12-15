import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { actionPrefix, validateActionSelection } from '../../src/action_input.js';
import { naturalText } from '../../src/action_text.js';
import { PLATE_ID, SLIP_DONE, slipId } from '../../src/v4/guild.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';

const content = await loadProductContent();
const city = JSON.parse(gunzipSync(readFileSync(new URL('../ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios.s01_stadt.chat;
const clerk = 'npc.npcguild_clerk_ashbridge';
const quest = 'quest.clear_mossback_warrens_level_1';
const register = { kind: 'guild.register', clerk, fee: 20 };
const accept = { kind: 'quest.accept', quest };
const turnIn = { kind: 'quest.turn_in', quest };

function prefix(n) { return structuredClone(city.slice(0, n)); }

async function run(chat, selection, { open = false, ...change } = {}) {
    const rules = structuredClone(content);
    rules.rules.pulse.force = { open, kind: 'life' };
    const input = {
        selection: { id: 'selection', ...selection }, mode: 'hud_roleplay', base_revision: actionPrefix(chat),
        text: naturalText(selection, foldChat(chat).state, rules), generated: true, guildRoutine: true, ...change,
    };
    chat.push({ is_user: true, mes: input.text, extra: { avereth_action_input: input } });
    const calls = [];
    const opts = { llm: async ({ purpose }) => { calls.push(purpose); return ''; } };
    const result = await prepareGenerationAsync(chat, rules, opts);
    assert.deepEqual(calls, []);
    const events = rec(chat.at(-1)).events;
    const { state, errors } = foldChat(JSON.parse(JSON.stringify(chat)));
    assert.deepEqual(errors, []);
    if (result.action === 'panels') {
        chat.at(-1).is_system = true;
        const before = structuredClone(chat);
        const repeat = await prepareGenerationAsync(chat, rules, opts);
        assert.equal(repeat.action, 'abort');
        assert.equal(repeat.dirty, false);
        assert.deepEqual(chat, before);
        assert.equal(events.filter(e => e.t === 'turn.begun').length, 1);
    }
    return { result, events, state };
}

test('Stage Guild · a clerk takes the one canon fee and learns his name, no planner, narration or extraction', async () => {
    const { result, events, state } = await run(prefix(7), register);
    assert.equal(result.action, 'panels');
    assert.match(result.panels[0], /-20 Gold.*Novice.*Power Rank F.*Guild Plate/);
    assert.equal(state.entities.pc.sheet.gold, 30);
    assert.equal(state.guild.membership.rank, 'Novice');
    assert.equal(state.objects[PLATE_ID].holder.entity, 'pc');
    assert.equal(events.filter(e => e.t === 'transaction.completed').length, 1);
    assert.deepEqual(events.filter(e => e.t === 'knowledge.gained' && e.d.about === 'f.pc.name').map(e => e.d.who), [clerk]);
    assert.equal(validateActionSelection({ id: 'again', ...register }, state, content).ok, false);
});

test('Stage Guild · registration needs fresh permission, a living clerk, a hall and enough gold', async () => {
    const s = () => foldChat(prefix(7)).state;
    for (const edit of [st => { st.scene.awareness[clerk] = 'unaware'; }, st => { st.entities[clerk].status = 'dead'; },
        st => { st.entities.pc.sheet.gold = 19; }, st => { st.scene.present = []; }, st => { st.pending_combat = ['foe']; }]) {
        const state = structuredClone(s());
        edit(state);
        assert.equal(validateActionSelection({ id: 'check', ...register }, state, content).ok, false);
    }
    for (const [selection, change] of [[{ ...register, fee: 1 }], [{ ...register, clerk: 'pc' }],
        [register, { text: 'What does it cost?' }], [register, { generated: false }], [register, { guildRoutine: false }],
        [register, { base_revision: 'stale' }]]) {
        const { result, state } = await run(prefix(7), selection, change);
        assert.equal(result.action, 'not_executed');
        assert.equal(state.entities.pc.sheet.gold, 50);
        assert.equal(state.guild.membership, null);
    }
});

test('Stage Guild · only an actual arrival discloses the generated notices and their places', async () => {
    const chat = prefix(5);
    const calls = [];
    const llm = async ({ purpose }) => {
        calls.push(purpose);
        return purpose === 'board' ? readFileSync(new URL('./fixtures/user29_board_day1.json', import.meta.url), 'utf8') : '{"type":"nothing"}';
    };
    chat.push({ is_user: true, mes: '#go loc.ashbridge.guild_hall', extra: {} });
    assert.equal((await prepareGenerationAsync(chat, content, { llm })).action, 'context');
    const posted = rec(chat.at(-1)).events;
    assert.ok(posted.some(e => e.t === 'board.refreshed'));
    assert.ok(!posted.some(e => e.t === 'board.shown'));
    assert.ok(calls.length && calls.every(c => c === 'board'));
    const at = calls.length;
    const classic = structuredClone(chat);
    for (const current of [classic, chat]) {
        current.push({ is_user: false, mes: 'He enters the guild hall.', extra: {} });
        assert.ok(processReplyAny(current, 6, content).extract);
        const enabled = current === chat;
        assert.ok((await runExtraction(current, 6, content, llm, { readGuildOnArrival: enabled })).applied);
        const reply = rec(current.at(-1)).events;
        assert.equal(reply.some(e => e.t === 'board.shown'), enabled);
        assert.equal(reply.some(e => e.t === 'place.updated'), enabled);
        assert.equal(reply.at(-1).t, 'extract.applied');
    }
    assert.deepEqual(calls.slice(at), ['extract', 'extract']);
    const { result, events } = await run(classic, { kind: 'board.read' });
    assert.equal(result.action, 'panels');
    assert.deepEqual(events.find(e => e.t === 'board.shown').d, rec(chat.at(-1)).events.find(e => e.t === 'board.shown').d);
});

test('Stage Guild · a witnessed acceptance, a personal payout, XP, level and the final slip seal', async () => {
    const taken = await run(prefix(13), accept);
    assert.equal(taken.result.action, 'panels');
    assert.equal(taken.state.quests[quest].status, 'active');
    assert.equal(taken.state.objects[slipId({ id: quest })].holder.entity, 'pc');
    assert.ok(taken.events.some(e => e.t === 'knowledge.gained' && e.d.who === clerk && e.d.about === 'f.pc.accepted.' + quest));
    const paid = await run(prefix(67), turnIn);
    assert.equal(paid.result.action, 'panels');
    assert.match(paid.result.panels[0], /180 Gold.*900 XP.*Stufe 7/);
    assert.equal(paid.state.quests[quest].status, 'completed');
    assert.equal(paid.events.filter(e => e.t === 'quest.status' && e.d.id === quest && e.d.to === 'completed').length, 1);
    assert.deepEqual(paid.events.filter(e => e.t === 'transaction.completed' && e.d.quest === quest)
        .map(e => [e.d.from, e.d.to, e.d.gold]), [['guild', 'pc', 180]]);
    assert.equal(paid.state.entities.pc.sheet.gold, 224);
    assert.equal(paid.state.entities.pc.sheet.level, 7);
    assert.equal(paid.state.objects[slipId({ id: quest })].marks.at(-1).text, SLIP_DONE);
    assert.equal(validateActionSelection({ id: 'again', ...turnIn }, paid.state, content).ok, false);
});

test('Stage Guild · PULSE opening, authored prose and classic actions stay narrated', async () => {
    for (const [n, selection] of [[7, register], [13, accept], [67, turnIn]]) {
        const { result, events } = await run(prefix(n), selection, { open: true });
        assert.equal(result.action, 'context');
        assert.match(result.context.text, /PULSE/);
        assert.equal(events.filter(e => e.t === 'pulse.rolled' && e.d.open).length, 1);
        assert.equal(events.filter(e => e.t === 'turn.begun').length, 1);
    }
    assert.equal((await run(prefix(13), accept, { text: 'Could you tell me more?' })).result.action, 'context');
    assert.equal((await run(prefix(13), accept, { guildRoutine: false })).result.action, 'context');
});
