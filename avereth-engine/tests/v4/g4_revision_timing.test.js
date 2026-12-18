// G4 (GPT-Gegenreview Naturtest .305, P5): the revision stamp (actionPrefix) holds the play, not the run's clock. A local
// combat round kept its own timing (combat_local.ms, end_ms) and its commentary's (comment.ms, comment.call); a resumed
// or replayed campaign books the same round with other times, and the next HUD action ("Die Welt hat sich seit der
// Auswahl geändert") was refused. Round, beats, voice and the commentary's words stay in the stamp.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec, setRec } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { actionPrefix, availableActions } from '../../src/action_input.js';
import { naturalText } from '../../src/action_text.js';
import { ENGINE_VERSION } from '../../src/util.js';
import { campaignStart, compactCampaign } from '../../src/v4/campaign_start.js';

const content = await loadProductContent();
const scenarios = JSON.parse(gunzipSync(readFileSync(new URL('../ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const noModel = async () => null;
const SETTINGS = { planner: true, combatNarration: 'hybrid', combatStage: true };
/** The fight scenario as a campaign of this build (a compact stamp, as every campaign since .305). */
function fight() {
    const chat = structuredClone(scenarios.s07_kampf.chat.slice(0, 75));
    campaignStart(chat).engine_version = ENGINE_VERSION;
    assert.ok(compactCampaign(chat));
    return chat;
}

function hudRound(chat) {
    const s = foldChat(chat).state;
    const target = availableActions(s, content).targets.find((t) => t.hostile).id;
    const selection = { id: `h${chat.length}`, kind: 'attack', skill: 'mage.flame_lance', target, approach: true };
    const mes = naturalText(selection, s, content);
    chat.push({ is_user: true, mes, extra: { avereth_action_input: { v: 1, id: `i${chat.length}`, revision: 1, selection, mode: 'hud_roleplay', base_revision: actionPrefix(chat), text: mes, label: 'Angriff', generated: true } } });
    return chat.length - 1;
}
async function localRound(chat) {
    const u = hudRound(chat);
    const r = await prepareGenerationAsync(chat, content, { settings: SETTINGS, llm: noModel });
    assert.equal(r.action, 'panels', r.notice);
    chat[r.index].is_system = true;
    chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: '```\n' + r.panels.join('\n\n') + '\n```', extra: { type: 'comment', avereth_panel: true } });
    assert.ok(rec(chat[u]).combat_local, 'a local round');
    return u;
}
/** The same booked round as another run records it: other timing, another commentary call. */
function retimed(chat, u, { text = 'Flame takes the bone lord square.', ms = 1 } = {}) {
    const other = structuredClone(chat);
    const r = rec(other[u]);
    r.combat_local = { ...r.combat_local, ms: 7 * ms, end_ms: 3 * ms, voice: 'comment',
        comment: { text, words: text.split(' ').length, ms: 1900 * ms, call: { purpose: 'comment', ms: 1900 * ms, finish: 'stop', prompt: 400 + ms, completion: 30 + ms, reasoning: 12 * ms } } };
    setRec(other[u], r);
    return other;
}

test('G4: timing and token counts of a local round and its commentary are not part of the revision stamp', async () => {
    const chat = fight();
    const u = await localRound(chat);
    const a = retimed(chat, u, { ms: 1 }), b = retimed(chat, u, { ms: 5 });
    assert.notDeepEqual(rec(a[u]).combat_local, rec(b[u]).combat_local);
    assert.equal(actionPrefix(a), actionPrefix(b), 'the same round, other clocks: one stamp');
    // what the round is stays in it: another commentary, another booking
    assert.notEqual(actionPrefix(retimed(chat, u, { text: 'The lord staggers.' })), actionPrefix(a), 'the commentary\'s words count');
    const booked = structuredClone(a);
    const r = rec(booked[u]);
    r.combat_local = { ...r.combat_local, reason: 'beat' };
    setRec(booked[u], r);
    assert.notEqual(actionPrefix(booked), actionPrefix(a), 'the round itself counts');
});

test('G4: after a resume with other timing the next HUD round is booked, not refused as a changed world', async () => {
    const chat = fight();
    const u = await localRound(chat);
    const live = retimed(chat, u, { ms: 1 });
    const v = hudRound(live);                       // chosen in the live run: its stamp holds the live times
    const resumed = retimed(chat, u, { ms: 9 });    // the same campaign continued in another run
    resumed.push(structuredClone(live[v]));
    const r = await prepareGenerationAsync(resumed, content, { settings: SETTINGS, llm: noModel });
    assert.notEqual(r.action, 'not_executed', r.notice);
    assert.ok(rec(resumed[v]).events.some((e) => e.t === 'outcome.recorded'), 'the second round is booked');
});
