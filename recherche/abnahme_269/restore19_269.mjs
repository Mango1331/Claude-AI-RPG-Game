// .269 restoration probe on the original User19 save (offline, archived answers; two synthetic answers labelled).
// Steps: re-extract M16 (archived answer, no PULSE roll) -> re-extract M18 -> edit M20 prose (Mossback claim removed)
// and re-extract it -> delete M21/M22 -> resend T11 (archived plan; synthetic narration text; synthetic X: stair below the
// door) -> a later return to the fork and on to Mossback (synthetic plan). Checks sheet, inventory, quests, RNG, reload.
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const [root, chatPath, answersPath] = process.argv.slice(2);
const {engineAt} = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const {host, runtime, content} = await engineAt(root);
const A = JSON.parse(fs.readFileSync(answersPath, 'utf8')).answers;
const original = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse);
const before = host.foldChat(original).state;
const chat = structuredClone(original).slice(0, 21);                     // M21/M22 deleted
async function reextract(i, answer) {
    delete chat[i].extra.avereth;
    runtime.processReplyAny(chat.slice(0, i + 1), i, content, {});
    const calls = [];
    await runtime.runExtraction(chat.slice(0, i + 1), i, content, async ({purpose}) => { calls.push(purpose); return answer; });
    const ev = host.rec(chat[i]).events;
    return {calls, rolls: ev.filter(e => e.t === 'pulse.rolled').length, rejected: ev.filter(e => e.t === 'delta.rejected').map(e => e.d.item.type + ':' + e.d.rule), corrections: host.rec(chat[i]).corrections || []};
}
// later records are kept as stored: re-extracting M16 changes the present people, so the fold of M17+ must still work
const r16 = await reextract(16, A[16][0].content);
const r18 = await reextract(18, A[18][0].content);
chat[20].mes = chat[20].mes.replace("Mossback Warrens' true entrance, or a way into it, though the pool", 'A way on, though the pool');
const r20 = await reextract(20, A[20][0].content);
let s = host.foldChat(chat).state;
const mid = {at: s.scene.at, present: s.scene.present, minute: s.clock.minute, woodcutter: !!s.entities['npc.woodcutter_fork'], approaching: s.scene.approaching, approaching_at: s.scene.approaching_at};
// T11 again: the archived plan; the narration is synthetic (no provider); the X answer is synthetic (stair below the door)
chat.push({...structuredClone(original[21]), extra: {}});
const q21 = structuredClone(A[21]);
const t11 = await runtime.prepareGenerationAsync(chat, content, {type: 'normal', llm: async ({purpose}) => { assert.equal(purpose, q21[0].purpose); return q21.shift().content; }});
const roll11 = host.rec(chat[21]).events.find(e => e.t === 'pulse.rolled')?.d;
const prose = 'He kept to the edge of the pool and went under the stone door-frame. The steps took him down in a slow spiral, and the spiral ended at a landing and a short passage of old worked stone.';
chat.push({name: 'Avereth', is_user: false, send_date: 'x', mes: prose, extra: {}});
const synthX = {expected: {'1': {arrived: true}}, deltas: [
    {seq: 1, type: 'time', during: 'travel', evidence: 'The steps took him down in a slow spiral', minutes: 10},
    {seq: 2, type: 'arrive', at: {new: {name: 'the stair below the stone door', kind: 'interior', parent: 'loc.the_fork_on_the_old_quarry_track.the_flooded_den_under_the_brambles'}}, evidence: 'the spiral ended at a landing and a short passage of old worked stone', with: null}]};
const r22 = await reextract(22, JSON.stringify(synthX));
s = host.foldChat(chat).state;
const side = {at: s.scene.at, minute: s.clock.minute, approaching: s.scene.approaching, approaching_at: s.scene.approaching_at};
// return: back to the fork and on to Mossback (synthetic plan answer)
chat.push({name: 'User', is_user: true, is_system: false, send_date: 'x', mes: '*i climb back out and go back to the fork, then continue to the dungeon*', extra: {}});
const plan = JSON.stringify({commands: [{seq: 1, type: 'go', to: 'loc.mossback_warrens', quote: 'continue to the dungeon', within: null}]});
await runtime.prepareGenerationAsync(chat, content, {type: 'normal', llm: async ({purpose}) => { assert.equal(purpose, 'plan'); return plan; }});
const back = host.foldChat(chat).state.last.outcome;
// what must not change: character sheet, inventory, coin, quests; RNG only advanced by the new turns' own draws
const sheet = (x) => { const p = x.entities.pc.sheet; return JSON.stringify({level: p.level, xp: p.xp, hp: p.hp, mp: p.mp, sta: p.sta, stats: p.stats, coin: p.coin_cp, inventory: p.inventory, equipment: p.equipment}); };
const quests = (x) => JSON.stringify(Object.values(x.quests).map(q => [q.id, q.status]));
const at20 = host.foldChat(chat.slice(0, 21)).state;
const reload = host.foldChat(JSON.parse(JSON.stringify(chat)));
console.log(JSON.stringify({
    m16: r16, m18: r18, m20: r20, after_m20: mid,
    t11_roll: roll11 && {frame: roll11.frame, region: roll11.region, count: roll11.misses_before, p: roll11.p, roll: roll11.roll, open: roll11.open},
    t11_lines: host.foldChat(chat.slice(0, 22)).state.last.outcome.actions, m22: r22, side_matter: side,
    return_turn: back.actions,
    sheet_unchanged: sheet(before) === sheet(at20), quests_unchanged: quests(before) === quests(at20),
    rng_before_t11: {original_m22: before.rng.n, restored_m20: at20.rng.n},
    reload_equal: JSON.stringify(reload.state) === JSON.stringify(host.foldChat(chat).state), fold_errors: reload.errors.length,
}, null, 1));
